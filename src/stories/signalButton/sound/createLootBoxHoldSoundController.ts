import type { HoldToTriggerFrame } from "../holdToTriggerState.js";

import { createSeededNoiseBuffer } from "./createSeededNoiseBuffer.js";
import {
  MIN_LEVEL,
  armGainNode,
  createDriveCurve,
  createImpulseResponseBuffer,
} from "./audioMath.js";
import {
  createBuildVoice,
  destroyBuildVoice,
  fadeBuildVoice,
  updateBuildVoice,
} from "./lootBoxBuildVoice.js";
import {
  playAbortSweep,
  playConfirmationChime,
} from "./lootBoxTransientEffects.js";

export type LootBoxHoldSoundController = {
  destroy: () => void;
  reset: () => void;
  resume: () => Promise<void>;
  startHolding: (charge: number) => void;
  stopHolding: (charge: number) => void;
  syncFrame: (nextFrame: HoldToTriggerFrame, previousFrame: HoldToTriggerFrame) => void;
};

const HOLD_TIME_CONSTANT = 0.036;
const DRAIN_TIME_CONSTANT = 0.11;

export function createLootBoxHoldSoundController(): LootBoxHoldSoundController {
  const context = new window.AudioContext({ latencyHint: "interactive" });
  const dryBus = new GainNode(context, { gain: 1 });
  const mixBus = new GainNode(context, { gain: 1 });
  const buildBus = new GainNode(context, { gain: 0.76 });
  const transientBus = new GainNode(context, { gain: 1 });
  const effectsGain = new GainNode(context, { gain: 1 });
  const master = new GainNode(context, { gain: 0.68 });
  const lowShelf = new BiquadFilterNode(context, {
    frequency: 170,
    gain: 6,
    type: "lowshelf",
  });
  const highShelf = new BiquadFilterNode(context, {
    frequency: 4_400,
    gain: -3.4,
    type: "highshelf",
  });
  const drive = new WaveShaperNode(context, {
    curve: createDriveCurve(13),
    oversample: "4x",
  });
  const compressor = new DynamicsCompressorNode(context, {
    attack: 0.004,
    knee: 24,
    ratio: 7,
    release: 0.26,
    threshold: -24,
  });
  const reverb = new ConvolverNode(context, {
    buffer: createImpulseResponseBuffer(context, 2.8, 2.4),
  });
  const buildReverbSend = new GainNode(context, { gain: 0.028 });
  const transientReverbSend = new GainNode(context, { gain: 0.42 });
  const reverbWet = new GainNode(context, { gain: 0.24 });
  const transientEchoSend = new GainNode(context, { gain: 0.28 });
  const echoDelay = new DelayNode(context, { delayTime: 0.23 });
  const echoFilter = new BiquadFilterNode(context, {
    frequency: 2_450,
    Q: 0.7,
    type: "lowpass",
  });
  const echoFeedback = new GainNode(context, { gain: 0.34 });
  const echoWet = new GainNode(context, { gain: 0.14 });
  const noiseBuffer = createSeededNoiseBuffer(context, 2.1);
  const buildVoice = createBuildVoice(context, buildBus, noiseBuffer);

  buildBus.connect(dryBus);
  transientBus.connect(dryBus);
  dryBus.connect(lowShelf);
  lowShelf.connect(highShelf);
  highShelf.connect(drive);
  drive.connect(mixBus);

  buildBus.connect(buildReverbSend);
  buildReverbSend.connect(reverb);
  transientBus.connect(transientReverbSend);
  transientReverbSend.connect(reverb);
  reverb.connect(reverbWet);
  reverbWet.connect(effectsGain);

  transientBus.connect(transientEchoSend);
  transientEchoSend.connect(echoDelay);
  echoDelay.connect(echoWet);
  echoWet.connect(effectsGain);
  echoDelay.connect(echoFilter);
  echoFilter.connect(echoFeedback);
  echoFeedback.connect(echoDelay);

  effectsGain.connect(mixBus);
  mixBus.connect(compressor);
  compressor.connect(master);
  master.connect(context.destination);

  return {
    async resume() {
      if (context.state === "suspended") {
        await context.resume();
      }
    },
    startHolding(charge) {
      armGainNode(effectsGain, context);
      updateBuildVoice(buildVoice, context, charge, HOLD_TIME_CONSTANT, false);
    },
    stopHolding(charge) {
      armGainNode(transientBus, context);
      armGainNode(effectsGain, context);
      updateBuildVoice(buildVoice, context, charge, DRAIN_TIME_CONSTANT, true);
      playAbortSweep(context, transientBus, charge);
    },
    syncFrame(nextFrame, previousFrame) {
      if (nextFrame.phase === "holding") {
        armGainNode(effectsGain, context);
        updateBuildVoice(buildVoice, context, nextFrame.charge, HOLD_TIME_CONSTANT, false);
        return;
      }

      if (nextFrame.phase === "draining") {
        updateBuildVoice(buildVoice, context, nextFrame.charge, DRAIN_TIME_CONSTANT, true);
        return;
      }

      if (nextFrame.phase === "resolving") {
        fadeBuildVoice(buildVoice, context, HOLD_TIME_CONSTANT);

        if (previousFrame.phase !== "resolving") {
          armGainNode(transientBus, context);
          armGainNode(effectsGain, context);
          playConfirmationChime(context, transientBus, noiseBuffer);
        }

        return;
      }

      if (nextFrame.phase === "completed" || nextFrame.phase === "idle") {
        fadeBuildVoice(
          buildVoice,
          context,
          nextFrame.phase === "completed" ? HOLD_TIME_CONSTANT : DRAIN_TIME_CONSTANT,
        );
      }
    },
    reset() {
      const now = context.currentTime;

      fadeBuildVoice(buildVoice, context, DRAIN_TIME_CONSTANT);

      transientBus.gain.cancelScheduledValues(now);
      transientBus.gain.setValueAtTime(Math.max(transientBus.gain.value, MIN_LEVEL), now);
      transientBus.gain.setTargetAtTime(MIN_LEVEL, now, 0.014);

      effectsGain.gain.cancelScheduledValues(now);
      effectsGain.gain.setValueAtTime(Math.max(effectsGain.gain.value, MIN_LEVEL), now);
      effectsGain.gain.setTargetAtTime(MIN_LEVEL, now, 0.02);
    },
    destroy() {
      destroyBuildVoice(buildVoice, context);
      void context.close();
    },
  };
}
