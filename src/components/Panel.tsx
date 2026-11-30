import { Card } from "antd";
import type { CardProps } from "antd";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

export type PanelCutCorner = "accent" | "notch";
export type PanelCutCornerPreset = "tactical" | "architectural";
export type PanelPixelRevealBlendMode = "normal" | "plus-lighter" | "screen";
export type PanelPixelRevealTone = "primary" | "violet";
export type PanelPixelRevealVariance = "none" | "soft" | "high";

export type PanelCutCornerPlacement =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";

export interface PanelProps extends CardProps {
  cutCornerPreset?: PanelCutCornerPreset;
  cutCorner?: PanelCutCorner;
  cutCornerPlacement?: PanelCutCornerPlacement;
  cutCornerSize?: number | string;
  cutCornerColor?: string;
  pixelReveal?: boolean;
  pixelRevealActive?: boolean;
  pixelRevealAppear?: boolean;
  pixelRevealBlendMode?: PanelPixelRevealBlendMode;
  pixelRevealDurationMs?: number;
  pixelRevealDelayMs?: number;
  pixelRevealTone?: PanelPixelRevealTone;
  pixelRevealVariance?: PanelPixelRevealVariance;
}

type PanelStyle = CSSProperties & {
  "--marathon-panel-cut-color"?: string;
  "--marathon-panel-cut-size"?: string;
  "--marathon-panel-pixel-reveal-delay"?: string;
  "--marathon-panel-pixel-reveal-duration"?: string;
};

type PanelCutCornerPresetDefinition = {
  cutCorner: PanelCutCorner;
  cutCornerColor: string;
  cutCornerPlacement: PanelCutCornerPlacement;
  cutCornerSize: number | string;
};

export const panelCutCornerPresets = {
  tactical: {
    cutCorner: "accent",
    cutCornerColor: "var(--marathon-primary)",
    cutCornerPlacement: "top-right",
    cutCornerSize: 26,
  },
  architectural: {
    cutCorner: "notch",
    cutCornerColor: "var(--marathon-primary)",
    cutCornerPlacement: "bottom-left",
    cutCornerSize: 24,
  },
} satisfies Record<PanelCutCornerPreset, PanelCutCornerPresetDefinition>;

function toCssLength(value: PanelProps["cutCornerSize"]) {
  if (value === undefined) {
    return undefined;
  }

  return typeof value === "number" ? `${value}px` : value;
}

function toCssDuration(value: number | undefined) {
  if (value === undefined) {
    return undefined;
  }

  return `${value}ms`;
}

function joinClassNames(...classNames: Array<string | undefined>) {
  return classNames.filter(Boolean).join(" ");
}

export function Panel({
  className,
  cutCorner,
  cutCornerColor,
  cutCornerPreset,
  cutCornerPlacement,
  cutCornerSize,
  pixelReveal,
  pixelRevealActive = true,
  pixelRevealAppear = true,
  pixelRevealBlendMode = "normal",
  pixelRevealDelayMs,
  pixelRevealDurationMs,
  pixelRevealTone = "primary",
  pixelRevealVariance = "soft",
  style,
  ...cardProps
}: PanelProps) {
  const preset = cutCornerPreset ? panelCutCornerPresets[cutCornerPreset] : undefined;
  const resolvedCutCorner = cutCorner ?? preset?.cutCorner;
  const resolvedCutCornerColor = cutCornerColor ?? preset?.cutCornerColor ?? "var(--marathon-primary)";
  const resolvedCutCornerPlacement = cutCornerPlacement ?? preset?.cutCornerPlacement ?? "top-right";
  const resolvedCutCornerSize = cutCornerSize ?? preset?.cutCornerSize ?? 26;
  const [pixelRevealState, setPixelRevealState] = useState<"hidden" | "revealed">(() =>
    pixelReveal
      ? pixelRevealActive
        ? pixelRevealAppear
          ? "hidden"
          : "revealed"
        : "hidden"
      : "revealed",
  );
  const hasMountedRef = useRef(false);

  useEffect(() => {
    if (!pixelReveal) {
      setPixelRevealState("revealed");
      return;
    }

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;

      if (pixelRevealActive && pixelRevealAppear) {
        const frameId = requestAnimationFrame(() => {
          setPixelRevealState("revealed");
        });

        return () => {
          cancelAnimationFrame(frameId);
        };
      }
    }

    setPixelRevealState(pixelRevealActive ? "revealed" : "hidden");
  }, [pixelReveal, pixelRevealActive, pixelRevealAppear]);

  const panelStyle: PanelStyle = {
    ...style,
    ...(resolvedCutCorner
      ? {
          "--marathon-panel-cut-color": resolvedCutCornerColor,
          "--marathon-panel-cut-size": toCssLength(resolvedCutCornerSize) ?? "26px",
        }
      : {}),
    ...(pixelReveal
      ? {
          "--marathon-panel-pixel-reveal-duration":
            toCssDuration(pixelRevealDurationMs) ?? "680ms",
          "--marathon-panel-pixel-reveal-delay": toCssDuration(pixelRevealDelayMs) ?? "0ms",
        }
      : {}),
  };

  return (
    <Card
      {...cardProps}
      className={joinClassNames(
        "marathon-panel",
        resolvedCutCorner ? `marathon-panel--cut-${resolvedCutCorner}` : undefined,
        resolvedCutCorner ? `marathon-panel--corner-${resolvedCutCornerPlacement}` : undefined,
        pixelReveal ? "marathon-panel--pixel-reveal" : undefined,
        pixelReveal ? `marathon-panel--pixel-reveal-blend-${pixelRevealBlendMode}` : undefined,
        pixelReveal ? `marathon-panel--pixel-reveal-${pixelRevealTone}` : undefined,
        pixelReveal ? `marathon-panel--pixel-reveal-variance-${pixelRevealVariance}` : undefined,
        className,
      )}
      data-pixel-reveal-state={pixelReveal ? pixelRevealState : undefined}
      style={panelStyle}
    />
  );
}
