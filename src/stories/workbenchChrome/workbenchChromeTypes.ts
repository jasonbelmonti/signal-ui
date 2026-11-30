import type { ComponentType } from "react";

import type { SignalStatusTagTone } from "../../components/SignalStatusTag.js";

export type WorkbenchChromeScenario =
  | "operator-console"
  | "review-bay"
  | "release-bridge";

export type WorkbenchChromeTone = "primary" | "violet" | "warning";

export type WorkbenchChromeIcon = ComponentType<{ className?: string }>;

export interface WorkbenchChromeMetric {
  label: string;
  tone: SignalStatusTagTone;
  value: string;
}

export interface WorkbenchChromeRailItem {
  count?: string;
  icon: WorkbenchChromeIcon;
  isActive?: boolean;
  label: string;
}

export interface WorkbenchChromeSidebarShortcut {
  label: string;
  tone: SignalStatusTagTone;
  value: string;
}

export interface WorkbenchChromeSidebarItem {
  depth?: number;
  icon?: WorkbenchChromeIcon;
  isActive?: boolean;
  label: string;
  meta?: string;
  tone?: SignalStatusTagTone;
}

export interface WorkbenchChromeSidebarSection {
  items: WorkbenchChromeSidebarItem[];
  title: string;
}

export interface WorkbenchChromeTab {
  isActive?: boolean;
  isDirty?: boolean;
  label: string;
  meta?: string;
  tone?: SignalStatusTagTone;
}

export interface WorkbenchChromeChip {
  label: string;
  tone: SignalStatusTagTone;
}

export interface WorkbenchChromeEditorLine {
  content: string;
  marker?: "add" | "change" | "callout";
  number: string;
  tone?: SignalStatusTagTone | "muted";
}

export interface WorkbenchChromeMinimapSegment {
  height: string;
  tone: SignalStatusTagTone | "muted";
  top: string;
}

export interface WorkbenchChromeLabeledValue {
  label: string;
  tone?: SignalStatusTagTone;
  value: string;
}

export interface WorkbenchChromeInspectorPanel {
  description?: string;
  eyebrow: string;
  items: WorkbenchChromeLabeledValue[];
  title: string;
  tone: SignalStatusTagTone;
}

export interface WorkbenchChromeDockEntry {
  detail: string;
  label: string;
  meta: string;
  tone: SignalStatusTagTone;
}

export interface WorkbenchChromeSceneDefinition {
  activityItems: WorkbenchChromeRailItem[];
  breadcrumbs: string[];
  brandCode: string;
  brandName: string;
  commandHint: string;
  commandKeyHint: string;
  dock: {
    entries: WorkbenchChromeDockEntry[];
    tabs: WorkbenchChromeTab[];
  };
  editor: {
    chips: WorkbenchChromeChip[];
    description: string;
    footnotes: WorkbenchChromeLabeledValue[];
    eyebrow: string;
    lines: WorkbenchChromeEditorLine[];
    minimap: WorkbenchChromeMinimapSegment[];
    title: string;
  };
  inspectorPanels: WorkbenchChromeInspectorPanel[];
  metrics: WorkbenchChromeMetric[];
  operatorLabel: string;
  primaryActionLabel: string;
  sidebar: {
    branch: string;
    sections: WorkbenchChromeSidebarSection[];
    shortcuts: WorkbenchChromeSidebarShortcut[];
    title: string;
    workspace: string;
  };
  statusItemsLeft: WorkbenchChromeLabeledValue[];
  statusItemsRight: WorkbenchChromeLabeledValue[];
  tabs: WorkbenchChromeTab[];
  tone: WorkbenchChromeTone;
}
