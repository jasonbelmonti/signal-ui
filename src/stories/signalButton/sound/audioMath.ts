export const MIN_LEVEL = 0.0001;
export const BUILD_ROOT_MIDI = 50;
export const CONFIRMATION_ROOT_MIDI = 45;
export const CONFIRMATION_NOTE_OFFSETS = [24, 28] as const;

export function schedulePulseEnvelope(
  audioParam: AudioParam,
  now: number,
  sustainLevel: number,
  peakLevel: number,
  durationSeconds: number,
) {
  const safeSustain = Math.max(sustainLevel, MIN_LEVEL);
  const safePeak = Math.max(peakLevel, safeSustain);

  audioParam.cancelScheduledValues(now);
  audioParam.setValueAtTime(Math.max(audioParam.value, MIN_LEVEL), now);
  audioParam.linearRampToValueAtTime(safePeak, now + durationSeconds * 0.34);
  audioParam.linearRampToValueAtTime(safeSustain, now + durationSeconds);
}

export function scheduleOneShotPulse(
  audioParam: AudioParam,
  startTime: number,
  peakLevel: number,
  tailLevel: number,
  durationSeconds: number,
) {
  audioParam.setValueAtTime(MIN_LEVEL, startTime);
  audioParam.linearRampToValueAtTime(Math.max(peakLevel, MIN_LEVEL), startTime + durationSeconds * 0.24);
  audioParam.linearRampToValueAtTime(
    Math.max(tailLevel, MIN_LEVEL),
    startTime + durationSeconds * 0.72,
  );
  audioParam.exponentialRampToValueAtTime(MIN_LEVEL, startTime + durationSeconds);
}

export function scheduleFilterAccent(
  audioParam: AudioParam,
  startTime: number,
  baseValue: number,
  peakValue: number,
  durationSeconds: number,
) {
  audioParam.setValueAtTime(baseValue, startTime);
  audioParam.linearRampToValueAtTime(peakValue, startTime + durationSeconds * 0.26);
  audioParam.linearRampToValueAtTime(baseValue * 0.94, startTime + durationSeconds);
}

export function armGainNode(gainNode: GainNode, context: AudioContext, target = 1) {
  const now = context.currentTime;

  gainNode.gain.cancelScheduledValues(now);
  gainNode.gain.setValueAtTime(Math.max(gainNode.gain.value, MIN_LEVEL), now);
  gainNode.gain.setTargetAtTime(target, now, 0.016);
}

export function createDriveCurve(amount: number) {
  const curve = new Float32Array(2_048);
  const gain = Math.max(1, amount);

  for (let index = 0; index < curve.length; index += 1) {
    const normalized = index / (curve.length - 1) * 2 - 1;
    curve[index] = Math.tanh(normalized * gain);
  }

  return curve;
}

export function createImpulseResponseBuffer(
  context: BaseAudioContext,
  durationSeconds: number,
  decay: number,
) {
  const frameCount = Math.max(1, Math.floor(context.sampleRate * durationSeconds));
  const buffer = context.createBuffer(2, frameCount, context.sampleRate);

  for (let channelIndex = 0; channelIndex < buffer.numberOfChannels; channelIndex += 1) {
    const data = buffer.getChannelData(channelIndex);

    for (let sampleIndex = 0; sampleIndex < frameCount; sampleIndex += 1) {
      const progress = sampleIndex / frameCount;
      const noise = Math.random() * 2 - 1;
      data[sampleIndex] = noise * Math.pow(1 - progress, decay) * 0.42;
    }
  }

  return buffer;
}

export function midiToFrequency(note: number) {
  return 440 * Math.pow(2, (note - 69) / 12);
}

export function sampleSteppedNoise(time: number, rate: number, seed: number) {
  const step = Math.floor(time * rate);
  const value = Math.sin((step + 1) * 12.9898 + seed * 78.233) * 43_758.545_312_3;
  return (value - Math.floor(value)) * 2 - 1;
}

export function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}
