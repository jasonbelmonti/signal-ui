import type { CSSProperties } from "react";

import { signalPalette } from "../../theme/signalTheme.js";

export type SignalStyle = CSSProperties &
  Record<`--signal-ui-fx-signal-${string}`, string | number>;

export const signalTonePresets = {
  primary: {
    accent: signalPalette.primary,
    border: "rgba(192, 254, 4, 0.42)",
    glow: "rgba(192, 254, 4, 0.42)",
    rim: "rgba(192, 254, 4, 0.12)",
  },
  violet: {
    accent: signalPalette.accentViolet,
    border: "rgba(159, 77, 255, 0.42)",
    glow: "rgba(159, 77, 255, 0.38)",
    rim: "rgba(159, 77, 255, 0.16)",
  },
  warning: {
    accent: signalPalette.warning,
    border: "rgba(255, 155, 47, 0.44)",
    glow: "rgba(255, 155, 47, 0.34)",
    rim: "rgba(255, 155, 47, 0.14)",
  },
} as const;

export type SignalTextTone = keyof typeof signalTonePresets;

export const signalTextToneOptions = Object.keys(signalTonePresets) as SignalTextTone[];

export function buildSignalTextStyle({
  accent,
  flickerDepth,
  flickerSpeed,
  fontSize,
  glow,
  letterSpacing,
  noiseOpacity,
  noiseSize,
  noiseSpeed,
  scanOpacity,
  sweepSpeed,
}: {
  accent: string;
  flickerDepth: number;
  flickerSpeed: number;
  fontSize: number;
  glow: string;
  letterSpacing: number;
  noiseOpacity: number;
  noiseSize: number;
  noiseSpeed: number;
  scanOpacity: number;
  sweepSpeed: number;
}): SignalStyle {
  return {
    "--signal-ui-fx-signal-accent": accent,
    "--signal-ui-fx-signal-flicker-depth": flickerDepth,
    "--signal-ui-fx-signal-flicker-speed": `${flickerSpeed}ms`,
    "--signal-ui-fx-signal-glow": glow,
    "--signal-ui-fx-signal-noise-opacity": noiseOpacity,
    "--signal-ui-fx-signal-noise-size": `${noiseSize}px`,
    "--signal-ui-fx-signal-noise-speed": `${noiseSpeed}ms`,
    "--signal-ui-fx-signal-scan-opacity": scanOpacity,
    "--signal-ui-fx-signal-sweep-speed": `${sweepSpeed}ms`,
    fontSize,
    letterSpacing: `${letterSpacing}em`,
    lineHeight: 1.04,
    margin: 0,
  };
}

export function getPlaygroundCardStyle(borderColor: string, rimColor: string): CSSProperties {
  return {
    borderColor,
    background: `linear-gradient(135deg, ${rimColor}, transparent 34%), linear-gradient(180deg, rgba(255, 255, 255, 0.04), transparent 54%), rgba(9, 9, 9, 0.98)`,
  };
}

export const eyebrowStyle: CSSProperties = {
  display: "block",
  color: signalPalette.primary,
  fontSize: 11,
  letterSpacing: "0.16em",
  marginBottom: 2,
  textTransform: "uppercase",
};

export const heroStyle: CSSProperties = {
  margin: 0,
  lineHeight: 1.02,
};

export const copyStyle: CSSProperties = {
  margin: 0,
  color: "rgba(245, 245, 240, 0.86)",
  maxWidth: 680,
};

export const cardStyle: CSSProperties = {
  flex: "1 1 320px",
  minHeight: 240,
  background:
    "linear-gradient(180deg, rgba(255, 255, 255, 0.035), transparent 52%), rgba(12, 12, 12, 0.94)",
};

export const violetCardStyle: CSSProperties = {
  ...cardStyle,
  background:
    "linear-gradient(135deg, rgba(159, 77, 255, 0.18), transparent 34%), linear-gradient(180deg, rgba(255, 255, 255, 0.035), transparent 52%), rgba(12, 12, 12, 0.94)",
  borderColor: "rgba(159, 77, 255, 0.42)",
};

export const inlineSignalStyle: SignalStyle = {
  display: "inline-block",
  fontSize: 15,
  letterSpacing: "0.12em",
};

export const overrideStyle: SignalStyle = {
  "--signal-ui-fx-signal-accent": "#74f1ff",
  "--signal-ui-fx-signal-glow": "rgba(116, 241, 255, 0.34)",
  "--signal-ui-fx-signal-noise-size": "108px",
  "--signal-ui-fx-signal-flicker-depth": 0.04,
  margin: 0,
};

export const violetSignalStyle: SignalStyle = {
  "--signal-ui-fx-signal-accent": signalPalette.accentViolet,
  "--signal-ui-fx-signal-glow": "rgba(159, 77, 255, 0.38)",
  "--signal-ui-fx-signal-noise-size": "92px",
  margin: 0,
};
