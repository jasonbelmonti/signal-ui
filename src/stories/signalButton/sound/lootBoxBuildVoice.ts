import {
  BUILD_ROOT_MIDI,
  MIN_LEVEL,
  clamp,
  midiToFrequency,
  sampleSteppedNoise,
  schedulePulseEnvelope,
} from "./audioMath.js";

type SpreadOscillatorVoice = {
  baseDetuneCents: number;
  gain: GainNode;
  intervalRatio: number;
  level: number;
  oscillator: OscillatorNode;
  pan: StereoPannerNode;
};

export type BuildVoice = {
  airFilter: BiquadFilterNode;
  airGain: GainNode;
  harmonyGain: GainNode;
  harmonyOscillator: OscillatorNode;
  noiseSource: AudioBufferSourceNode;
  output: GainNode;
  stack: SpreadOscillatorVoice[];
  subGain: GainNode;
  subOscillator: OscillatorNode;
  toneFilter: BiquadFilterNode;
};

export function createBuildVoice(
  context: AudioContext,
  destination: AudioNode,
  noiseBuffer: AudioBuffer,
): BuildVoice {
  const output = new GainNode(context, { gain: MIN_LEVEL });
  const toneFilter = new BiquadFilterNode(context, {
    frequency: 1_180,
    Q: 2.1,
    type: "lowpass",
  });
  const stack = [
    createStackVoice(context, toneFilter, -0.58, -14, 0.4, "sine"),
    createStackVoice(context, toneFilter, -0.22, -5, 0.72, "triangle"),
    createStackVoice(context, toneFilter, 0.22, 5, 0.72, "triangle"),
    createStackVoice(context, toneFilter, 0.58, 14, 0.4, "sine"),
  ];
  const harmonyGain = new GainNode(context, { gain: MIN_LEVEL });
  const harmonyOscillator = new OscillatorNode(context, {
    frequency: midiToFrequency(BUILD_ROOT_MIDI + 7),
    type: "sine",
  });
  const subGain = new GainNode(context, { gain: MIN_LEVEL });
  const subOscillator = new OscillatorNode(context, {
    frequency: midiToFrequency(BUILD_ROOT_MIDI - 12),
    type: "triangle",
  });
  const airHighpass = new BiquadFilterNode(context, {
    frequency: 1_500,
    Q: 0.8,
    type: "highpass",
  });
  const airFilter = new BiquadFilterNode(context, {
    frequency: 2_200,
    Q: 1.8,
    type: "bandpass",
  });
  const airGain = new GainNode(context, { gain: MIN_LEVEL });
  const noiseSource = new AudioBufferSourceNode(context, {
    buffer: noiseBuffer,
    loop: true,
  });

  toneFilter.connect(output);
  harmonyOscillator.connect(harmonyGain);
  harmonyGain.connect(toneFilter);

  subOscillator.connect(subGain);
  subGain.connect(output);

  noiseSource.connect(airHighpass);
  airHighpass.connect(airFilter);
  airFilter.connect(airGain);
  airGain.connect(output);

  output.connect(destination);

  for (const stackVoice of stack) {
    stackVoice.oscillator.start();
  }

  harmonyOscillator.start();
  subOscillator.start();
  noiseSource.start();

  return {
    airFilter,
    airGain,
    harmonyGain,
    harmonyOscillator,
    noiseSource,
    output,
    stack,
    subGain,
    subOscillator,
    toneFilter,
  };
}

export function updateBuildVoice(
  voice: BuildVoice,
  context: AudioContext,
  charge: number,
  timeConstant: number,
  draining: boolean,
) {
  const now = context.currentTime;
  const progress = clamp(charge, 0, 1);
  const chirpRate = 5.6 + progress * 7.8;
  const chirpPulse = Math.pow(Math.max(0, Math.sin(now * Math.PI * 2 * chirpRate)), 5);
  const secondaryPulse = Math.pow(
    Math.max(0, Math.sin(now * Math.PI * 2 * (chirpRate * 0.54 + 1.2) + Math.PI * 0.3)),
    7,
  );
  const slowMotion = 0.5 + 0.5 * Math.sin(now * Math.PI * 2 * (0.14 + progress * 0.18));
  const glitchStep = sampleSteppedNoise(now, 7 + progress * 11, 17);
  const glitchGate = glitchStep > 0.25 ? 1 : glitchStep > -0.1 ? 0.7 : 0.4;
  const airAccent = Math.max(0, sampleSteppedNoise(now, 6 + progress * 8, 37));
  const vibrato = Math.sin(now * Math.PI * 2 * (3 + progress * 0.35)) * (0.35 + progress * 0.25);
  const rootFrequency = midiToFrequency(BUILD_ROOT_MIDI);
  const widthAmount = 1 + progress * 0.12;
  const toneLevel = draining ? 0.008 + progress * 0.04 : 0.02 + progress * 0.07;

  for (const stackVoice of voice.stack) {
    const detune =
      stackVoice.baseDetuneCents * widthAmount +
      vibrato +
      Math.sin(now * Math.PI * 2 * (0.08 + Math.abs(stackVoice.baseDetuneCents) * 0.0016)) * 0.5;
    const sustainLevel = (0.006 + progress * 0.006) * stackVoice.level;
    const pulseLevel =
      sustainLevel * (1.12 + glitchGate * 0.2) +
      (0.005 + progress * 0.012) * stackVoice.level * (0.55 + chirpPulse * 0.85);

    stackVoice.oscillator.frequency.setTargetAtTime(
      rootFrequency * stackVoice.intervalRatio,
      now,
      timeConstant,
    );
    stackVoice.oscillator.detune.setTargetAtTime(detune, now, timeConstant);
    schedulePulseEnvelope(stackVoice.gain.gain, now, sustainLevel, pulseLevel, 0.038);
  }

  voice.harmonyOscillator.frequency.setTargetAtTime(rootFrequency * 1.5, now, timeConstant);
  voice.harmonyOscillator.detune.setTargetAtTime(vibrato * 0.45, now, timeConstant);
  schedulePulseEnvelope(
    voice.harmonyGain.gain,
    now,
    0.0014 + progress * 0.004,
    0.0024 + progress * 0.008 * (0.7 + chirpPulse * 0.8),
    0.034,
  );

  voice.subOscillator.frequency.setTargetAtTime(rootFrequency / 2, now, timeConstant * 1.35);
  voice.subGain.gain.setTargetAtTime(
    0.008 + progress * 0.02 + chirpPulse * 0.003,
    now,
    timeConstant * 1.6,
  );

  voice.toneFilter.frequency.setTargetAtTime(
    980 + chirpPulse * 1_350 + secondaryPulse * 520 + slowMotion * 110,
    now,
    timeConstant * 1.2,
  );
  voice.toneFilter.Q.setTargetAtTime(1.35 + chirpPulse * 1.15, now, timeConstant * 1.2);

  voice.airFilter.frequency.setTargetAtTime(
    2_650 + chirpPulse * 2_300 + secondaryPulse * 900 + airAccent * 220,
    now,
    timeConstant,
  );
  voice.airFilter.Q.setTargetAtTime(1.05 + chirpPulse * 1.2, now, timeConstant * 1.2);
  schedulePulseEnvelope(
    voice.airGain.gain,
    now,
    0.0006 + progress * 0.0018,
    0.0014 + progress * 0.0046 + chirpPulse * 0.004 + airAccent * 0.0014,
    0.03,
  );

  voice.output.gain.setTargetAtTime(toneLevel, now, timeConstant);
}

export function fadeBuildVoice(voice: BuildVoice, context: AudioContext, timeConstant: number) {
  const now = context.currentTime;

  voice.output.gain.cancelScheduledValues(now);
  voice.output.gain.setValueAtTime(Math.max(voice.output.gain.value, MIN_LEVEL), now);
  voice.output.gain.setTargetAtTime(MIN_LEVEL, now, timeConstant);
}

export function destroyBuildVoice(voice: BuildVoice, context: AudioContext, timeConstant = 0.02) {
  fadeBuildVoice(voice, context, timeConstant);

  for (const stackVoice of voice.stack) {
    stackVoice.oscillator.stop();
  }

  voice.harmonyOscillator.stop();
  voice.subOscillator.stop();
  voice.noiseSource.stop();
}

function createStackVoice(
  context: AudioContext,
  destination: AudioNode,
  pan: number,
  baseDetuneCents: number,
  level: number,
  type: OscillatorType,
): SpreadOscillatorVoice {
  const gain = new GainNode(context, { gain: MIN_LEVEL });
  const stereoPan = new StereoPannerNode(context, { pan });
  const oscillator = new OscillatorNode(context, {
    frequency: midiToFrequency(BUILD_ROOT_MIDI),
    type,
  });

  oscillator.connect(gain);
  gain.connect(stereoPan);
  stereoPan.connect(destination);

  return {
    baseDetuneCents,
    gain,
    intervalRatio: 1,
    level,
    oscillator,
    pan: stereoPan,
  };
}
