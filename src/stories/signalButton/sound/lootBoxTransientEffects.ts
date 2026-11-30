import {
  CONFIRMATION_NOTE_OFFSETS,
  CONFIRMATION_ROOT_MIDI,
  MIN_LEVEL,
  midiToFrequency,
  scheduleFilterAccent,
  scheduleOneShotPulse,
} from "./audioMath.js";

export function playAbortSweep(context: AudioContext, destination: AudioNode, charge: number) {
  const now = context.currentTime + 0.001;
  const sweepGain = new GainNode(context, { gain: MIN_LEVEL });
  const sweepFilter = new BiquadFilterNode(context, {
    frequency: 1_600 + charge * 1_000,
    Q: 1.8,
    type: "lowpass",
  });
  const lowVoice = new OscillatorNode(context, {
    frequency: midiToFrequency(57 + charge * 2),
    type: "triangle",
  });
  const highVoice = new OscillatorNode(context, {
    frequency: midiToFrequency(64 + charge * 2),
    type: "sine",
  });

  lowVoice.connect(sweepFilter);
  highVoice.connect(sweepFilter);
  sweepFilter.connect(sweepGain);
  sweepGain.connect(destination);

  sweepGain.gain.setValueAtTime(MIN_LEVEL, now);
  sweepGain.gain.exponentialRampToValueAtTime(0.085 + charge * 0.05, now + 0.02);
  sweepGain.gain.exponentialRampToValueAtTime(MIN_LEVEL, now + 0.26);

  sweepFilter.frequency.setValueAtTime(1_600 + charge * 1_000, now);
  sweepFilter.frequency.exponentialRampToValueAtTime(340, now + 0.26);

  lowVoice.frequency.setValueAtTime(midiToFrequency(57 + charge * 2), now);
  lowVoice.frequency.exponentialRampToValueAtTime(midiToFrequency(45), now + 0.26);

  highVoice.frequency.setValueAtTime(midiToFrequency(64 + charge * 2), now);
  highVoice.frequency.exponentialRampToValueAtTime(midiToFrequency(52), now + 0.22);

  lowVoice.start(now);
  highVoice.start(now);
  lowVoice.stop(now + 0.3);
  highVoice.stop(now + 0.28);
}

export function playConfirmationChime(
  context: AudioContext,
  destination: AudioNode,
  noiseBuffer: AudioBuffer,
) {
  playPinballSparkle(context, destination, noiseBuffer);
  playTwoToneChirpConfirmation(context, destination);
  playConfirmationHalo(context, destination);
}

function playPinballSparkle(
  context: AudioContext,
  destination: AudioNode,
  noiseBuffer: AudioBuffer,
) {
  const now = context.currentTime + 0.002;
  const source = new AudioBufferSourceNode(context, { buffer: noiseBuffer });
  const highpass = new BiquadFilterNode(context, {
    frequency: 2_600,
    Q: 0.9,
    type: "highpass",
  });
  const bandpass = new BiquadFilterNode(context, {
    frequency: 4_200,
    Q: 2.1,
    type: "bandpass",
  });
  const gain = new GainNode(context, { gain: MIN_LEVEL });

  source.connect(highpass);
  highpass.connect(bandpass);
  bandpass.connect(gain);
  gain.connect(destination);

  gain.gain.setValueAtTime(MIN_LEVEL, now);
  gain.gain.exponentialRampToValueAtTime(0.11, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(MIN_LEVEL, now + 0.16);

  bandpass.frequency.setValueAtTime(4_200, now);
  bandpass.frequency.exponentialRampToValueAtTime(6_100, now + 0.08);

  source.start(now);
  source.stop(now + 0.2);
}

function playTwoToneChirpConfirmation(context: AudioContext, destination: AudioNode) {
  const baseTime = context.currentTime + 0.014;

  playChirpClusterNote(
    context,
    destination,
    CONFIRMATION_ROOT_MIDI + CONFIRMATION_NOTE_OFFSETS[0],
    baseTime,
    -0.1,
    0.108,
    [0, 0.05],
  );
  playChirpClusterNote(
    context,
    destination,
    CONFIRMATION_ROOT_MIDI + CONFIRMATION_NOTE_OFFSETS[1],
    baseTime + 0.155,
    0.12,
    0.132,
    [0, 0.042, 0.094],
  );
}

function playChirpClusterNote(
  context: AudioContext,
  destination: AudioNode,
  midi: number,
  startTime: number,
  pan: number,
  peakLevel: number,
  pulseOffsets: readonly number[],
) {
  const bandpass = new BiquadFilterNode(context, {
    frequency: 2_800,
    Q: 1.5,
    type: "bandpass",
  });
  const lowpass = new BiquadFilterNode(context, {
    frequency: 5_300,
    Q: 0.9,
    type: "lowpass",
  });
  const highpass = new BiquadFilterNode(context, {
    frequency: 860,
    Q: 0.8,
    type: "highpass",
  });
  const panner = new StereoPannerNode(context, { pan });
  const gain = new GainNode(context, { gain: MIN_LEVEL });
  const baseFrequency = midiToFrequency(midi);
  const partials = [
    { detune: -2.5, gain: 1, ratio: 1, type: "triangle" as const },
    { detune: 2.5, gain: 0.54, ratio: 1.002, type: "sine" as const },
    { detune: -1.5, gain: 0.2, ratio: 2.01, type: "sine" as const },
  ];

  bandpass.connect(lowpass);
  lowpass.connect(highpass);
  highpass.connect(panner);
  panner.connect(gain);
  gain.connect(destination);

  gain.gain.setValueAtTime(MIN_LEVEL, startTime);
  bandpass.frequency.setValueAtTime(2_800, startTime);
  lowpass.frequency.setValueAtTime(5_300, startTime);

  for (const [index, pulseOffset] of pulseOffsets.entries()) {
    const pulseStart = startTime + pulseOffset;
    const durationSeconds = index === pulseOffsets.length - 1 ? 0.062 : 0.05;
    const pulsePeak = peakLevel * (index === pulseOffsets.length - 1 ? 1.08 : 0.88 + index * 0.07);
    const pulseTail = peakLevel * (0.18 + index * 0.02);
    const bandpassPeak = 3_200 + index * 360;
    const lowpassPeak = 6_000 + index * 450;

    scheduleOneShotPulse(gain.gain, pulseStart, pulsePeak, pulseTail, durationSeconds);
    scheduleFilterAccent(bandpass.frequency, pulseStart, 2_700, bandpassPeak, durationSeconds);
    scheduleFilterAccent(lowpass.frequency, pulseStart, 4_900, lowpassPeak, durationSeconds);
    bandpass.Q.setValueAtTime(1.45 + index * 0.08, pulseStart);
  }

  const finalPulseOffset = pulseOffsets.at(-1) ?? 0;
  const endTime = startTime + finalPulseOffset + 0.38;
  lowpass.frequency.linearRampToValueAtTime(2_600, endTime);

  for (const partial of partials) {
    const oscillator = new OscillatorNode(context, {
      frequency: baseFrequency * partial.ratio,
      detune: partial.detune,
      type: partial.type,
    });
    const partialGain = new GainNode(context, { gain: peakLevel * partial.gain });

    oscillator.connect(partialGain);
    partialGain.connect(bandpass);

    oscillator.start(startTime);
    oscillator.stop(endTime);
  }
}

function playConfirmationHalo(context: AudioContext, destination: AudioNode) {
  const now = context.currentTime + 0.28;
  const filter = new BiquadFilterNode(context, {
    frequency: 4_800,
    Q: 1.7,
    type: "bandpass",
  });
  const gain = new GainNode(context, { gain: MIN_LEVEL });
  const left = new OscillatorNode(context, {
    frequency: midiToFrequency(CONFIRMATION_ROOT_MIDI + CONFIRMATION_NOTE_OFFSETS[1]),
    type: "sine",
  });
  const right = new OscillatorNode(context, {
    frequency: midiToFrequency(CONFIRMATION_ROOT_MIDI + CONFIRMATION_NOTE_OFFSETS[1]),
    type: "sine",
  });
  const leftPan = new StereoPannerNode(context, { pan: -0.32 });
  const rightPan = new StereoPannerNode(context, { pan: 0.32 });

  left.connect(leftPan);
  right.connect(rightPan);
  leftPan.connect(filter);
  rightPan.connect(filter);
  filter.connect(gain);
  gain.connect(destination);

  gain.gain.setValueAtTime(MIN_LEVEL, now);
  gain.gain.exponentialRampToValueAtTime(0.024, now + 0.035);
  gain.gain.exponentialRampToValueAtTime(MIN_LEVEL, now + 0.74);

  left.frequency.setValueAtTime(
    midiToFrequency(CONFIRMATION_ROOT_MIDI + CONFIRMATION_NOTE_OFFSETS[1]),
    now,
  );
  left.frequency.exponentialRampToValueAtTime(
    midiToFrequency(CONFIRMATION_ROOT_MIDI + CONFIRMATION_NOTE_OFFSETS[1]) * 0.998,
    now + 0.64,
  );

  right.frequency.setValueAtTime(
    midiToFrequency(CONFIRMATION_ROOT_MIDI + CONFIRMATION_NOTE_OFFSETS[1]),
    now,
  );
  right.frequency.exponentialRampToValueAtTime(
    midiToFrequency(CONFIRMATION_ROOT_MIDI + CONFIRMATION_NOTE_OFFSETS[1]) * 1.002,
    now + 0.64,
  );

  left.start(now);
  right.start(now);
  left.stop(now + 0.8);
  right.stop(now + 0.8);
}
