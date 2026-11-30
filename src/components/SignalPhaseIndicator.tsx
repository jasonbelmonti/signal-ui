import { Typography } from "antd";
import type { CSSProperties, ReactNode } from "react";

import { joinClassNames } from "../utils/joinClassNames.js";
import { Panel, type PanelProps } from "./Panel.js";
import { PixelCubeLoader } from "./PixelCubeLoader.js";
import { SignalStatusTag } from "./SignalStatusTag.js";

type SignalPhaseIndicatorStyle = CSSProperties & {
  "--signal-ui-phase-indicator-phase-count"?: string;
  "--signal-ui-phase-indicator-progress"?: string;
};

type SignalPhaseState = "completed" | "current" | "upcoming";

export type SignalPhaseIndicatorTone = "primary" | "violet";

export interface SignalPhaseIndicatorPhase {
  id: string;
  label: ReactNode;
  loading?: boolean;
  progress?: number;
  status?: ReactNode;
}

export interface SignalPhaseIndicatorProps extends Omit<PanelProps, "children" | "title"> {
  currentPhase: number | string;
  description?: ReactNode;
  eyebrow?: ReactNode;
  phases: readonly SignalPhaseIndicatorPhase[];
  status?: ReactNode;
  title: ReactNode;
  tone?: SignalPhaseIndicatorTone;
}

export function SignalPhaseIndicator({
  className,
  currentPhase,
  cutCornerColor,
  cutCornerPreset,
  description,
  eyebrow,
  frame,
  frameColor,
  phases,
  status,
  style,
  title,
  tone = "primary",
  ...panelProps
}: SignalPhaseIndicatorProps) {
  if (!phases.length) {
    return null;
  }

  const firstPhaseEntry = phases[0];

  if (!firstPhaseEntry) {
    return null;
  }

  const currentPhaseIndex = resolveCurrentPhaseIndex(phases, currentPhase);
  const currentPhaseEntry = phases[currentPhaseIndex] ?? firstPhaseEntry;
  const phasePositionLabel = `phase ${formatOrdinal(currentPhaseIndex + 1)} / ${formatOrdinal(phases.length)}`;
  const rootStyle: SignalPhaseIndicatorStyle = {
    ...style,
    "--signal-ui-phase-indicator-phase-count": phases.length.toString(),
    "--signal-ui-phase-indicator-progress": `${calculateOverallProgress(
      phases,
      currentPhaseIndex,
      firstPhaseEntry,
    )}%`,
  };
  const header = (
    <div className="signal-ui-phase-indicator__header">
      <div className="signal-ui-phase-indicator__header-copy">
        {eyebrow ? (
          <Typography.Text className="signal-ui-phase-indicator__eyebrow">
            {eyebrow}
          </Typography.Text>
        ) : null}
        <span className="signal-ui-phase-indicator__title">{title}</span>
      </div>
      <SignalStatusTag
        className="signal-ui-phase-indicator__header-tag"
        tone={tone === "violet" ? "violet" : "primary"}
      >
        {status ?? phasePositionLabel}
      </SignalStatusTag>
    </div>
  );

  return (
    <Panel
      {...panelProps}
      className={joinClassNames(
        "signal-ui-phase-indicator",
        tone === "violet" && "signal-ui-phase-indicator--violet",
        className,
      )}
      cutCornerColor={cutCornerColor ?? toneAccentColor[tone]}
      cutCornerPreset={cutCornerPreset ?? toneCutCornerPreset[tone]}
      frame={frame ?? "reticle"}
      frameColor={frameColor ?? toneAccentColor[tone]}
      style={rootStyle}
      title={header}
    >
      <div className="signal-ui-phase-indicator__body">
        {description ? (
          <Typography.Paragraph className="signal-ui-phase-indicator__description">
            {description}
          </Typography.Paragraph>
        ) : null}

        <div className="signal-ui-phase-indicator__rail" role="list" aria-label="Workflow phases">
          {phases.map((phase, index) => {
            const state = resolvePhaseState(index, currentPhaseIndex);
            const progress = normalizeProgress(phase.progress);

            return (
              <div
                aria-current={state === "current" ? "step" : undefined}
                className={joinClassNames(
                  "signal-ui-phase-indicator__phase",
                  `signal-ui-phase-indicator__phase--${state}`,
                  phase.loading && "signal-ui-phase-indicator__phase--loading",
                )}
                key={phase.id}
                role="listitem"
              >
                <span className="signal-ui-phase-indicator__phase-index">
                  {formatOrdinal(index + 1)}
                </span>

                <div className="signal-ui-phase-indicator__phase-main">
                  <div className="signal-ui-phase-indicator__phase-top">
                    <span className="signal-ui-phase-indicator__phase-label">{phase.label}</span>
                    <SignalStatusTag
                      className="signal-ui-phase-indicator__phase-tag"
                      tone={resolvePhaseTagTone(state, tone)}
                    >
                      {resolvePhaseTagLabel(phase, state)}
                    </SignalStatusTag>
                  </div>

                  <span className="signal-ui-phase-indicator__phase-status">
                    {phase.status ?? resolvePhaseStatus(phase, state)}
                  </span>

                  <div className="signal-ui-phase-indicator__phase-footer">
                    <span className="signal-ui-phase-indicator__phase-activity">
                      {phase.loading ? (
                        <PixelCubeLoader
                          aria-hidden="true"
                          compact
                          detail="phase stream active"
                          label="phase loader"
                          showLegend={false}
                          size={28}
                          tone={tone}
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="signal-ui-phase-indicator__phase-activity-dot"
                        />
                      )}
                      <span>{resolvePhaseActivity(phase, state)}</span>
                    </span>

                    {progress === undefined ? (
                      <span className="signal-ui-phase-indicator__phase-hint">
                        {resolvePhaseHint(state)}
                      </span>
                    ) : (
                      <div
                        aria-label={`${resolvePhaseAriaLabel(phase, index)} progress`}
                        aria-valuemax={100}
                        aria-valuemin={0}
                        aria-valuenow={Math.floor(progress)}
                        className="signal-ui-phase-indicator__phase-progress"
                        role="progressbar"
                      >
                        <span
                          className="signal-ui-phase-indicator__phase-progress-fill"
                          style={{ width: `${progress}%` }}
                        />
                        <span className="signal-ui-phase-indicator__phase-progress-value">
                          {formatPercent(progress)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="signal-ui-phase-indicator__summary">
          <div className="signal-ui-phase-indicator__summary-copy">
            <span className="signal-ui-phase-indicator__summary-label">Current vector</span>
            <span className="signal-ui-phase-indicator__summary-value">
              {currentPhaseEntry.label}
            </span>
            <span className="signal-ui-phase-indicator__summary-detail">
              {currentPhaseEntry.status ?? resolvePhaseStatus(currentPhaseEntry, "current")}
            </span>
          </div>
          <span className="signal-ui-phase-indicator__summary-code">{phasePositionLabel}</span>
        </div>
      </div>
    </Panel>
  );
}

function calculateOverallProgress(
  phases: readonly SignalPhaseIndicatorPhase[],
  currentPhaseIndex: number,
  firstPhaseEntry: SignalPhaseIndicatorPhase,
) {
  const currentPhaseProgress = resolveCurrentPhaseProgress(
    phases[currentPhaseIndex] ?? firstPhaseEntry,
  );

  return clamp(((currentPhaseIndex + currentPhaseProgress) / phases.length) * 100, 0, 100);
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function formatOrdinal(value: number) {
  return value.toString().padStart(2, "0");
}

function formatPercent(value: number) {
  return `${Math.floor(value).toString().padStart(3, "0")}%`;
}

function normalizeProgress(value: number | undefined) {
  if (value === undefined) {
    return undefined;
  }

  if (Number.isNaN(value)) {
    return 0;
  }

  return clamp(value, 0, 100);
}

function resolveCurrentPhaseIndex(
  phases: readonly SignalPhaseIndicatorPhase[],
  currentPhase: number | string,
) {
  if (typeof currentPhase === "number") {
    return clamp(Math.round(currentPhase), 0, phases.length - 1);
  }

  const matchedIndex = phases.findIndex((phase) => phase.id === currentPhase);

  return matchedIndex === -1 ? 0 : matchedIndex;
}

function resolveCurrentPhaseProgress(phase: SignalPhaseIndicatorPhase) {
  const progress = normalizeProgress(phase.progress);

  if (progress !== undefined) {
    return progress / 100;
  }

  return phase.loading ? 0.58 : 0.36;
}

function resolvePhaseActivity(phase: SignalPhaseIndicatorPhase, state: SignalPhaseState) {
  if (phase.loading) {
    return "stream live";
  }

  if (state === "completed") {
    return "locked";
  }

  if (state === "current") {
    return "in focus";
  }

  return "queued";
}

function resolvePhaseAriaLabel(phase: SignalPhaseIndicatorPhase, index: number) {
  return typeof phase.label === "string" || typeof phase.label === "number"
    ? phase.label.toString()
    : `Phase ${index + 1}`;
}

function resolvePhaseHint(state: SignalPhaseState) {
  if (state === "completed") {
    return "sealed";
  }

  if (state === "current") {
    return "active lane";
  }

  return "standby";
}

function resolvePhaseState(index: number, currentPhaseIndex: number): SignalPhaseState {
  if (index < currentPhaseIndex) {
    return "completed";
  }

  if (index === currentPhaseIndex) {
    return "current";
  }

  return "upcoming";
}

function resolvePhaseStatus(phase: SignalPhaseIndicatorPhase, state: SignalPhaseState) {
  if (phase.loading) {
    return "Runtime channels are still moving through this phase.";
  }

  if (state === "completed") {
    return "Completed phases stay bright enough to confirm the trail without stealing focus.";
  }

  if (state === "current") {
    return "The active step carries the live emphasis lane for the workflow.";
  }

  return "Queued phases stay armed but quiet until the lane advances.";
}

function resolvePhaseTagLabel(phase: SignalPhaseIndicatorPhase, state: SignalPhaseState) {
  if (state === "completed") {
    return "sealed";
  }

  if (state === "current") {
    return phase.loading ? "live" : "active";
  }

  return "queued";
}

function resolvePhaseTagTone(state: SignalPhaseState, tone: SignalPhaseIndicatorTone) {
  if (state === "completed") {
    return "success" as const;
  }

  if (state === "current") {
    return tone === "violet" ? "violet" : "primary";
  }

  return "neutral" as const;
}

const toneAccentColor: Record<SignalPhaseIndicatorTone, string> = {
  primary: "var(--signal-ui-primary)",
  violet: "var(--signal-ui-accent-violet)",
};

const toneCutCornerPreset: Record<SignalPhaseIndicatorTone, PanelProps["cutCornerPreset"]> = {
  primary: "tactical",
  violet: "architectural",
};
