import type { ComponentType } from "react";

import type { SignalButtonTone } from "../../components/SignalButton.js";
import type {
  SignalStatusTagContext,
  SignalStatusTagTone,
} from "../../components/SignalStatusTag.js";

type NavigationIcon = ComponentType<{ className?: string }>;

export type NavigationChromeScenario =
  | "top-navigation"
  | "workspace-shell"
  | "mission-control";

export type NavigationChromeShellTone = "primary" | "violet" | "warning";

export interface NavigationChromeSection {
  badge?: string;
  icon: NavigationIcon;
  isActive?: boolean;
  label: string;
  tone?: SignalStatusTagTone;
}

export interface NavigationChromeContextChip {
  label: string;
  tone: SignalStatusTagTone;
}

export interface NavigationChromeUtilityStat {
  label: string;
  tone: SignalStatusTagTone;
  value: string;
}

export interface NavigationChromeHeroAction {
  icon?: NavigationIcon;
  kind: "default" | "primary" | "signal";
  label: string;
  tone?: SignalButtonTone;
}

export interface NavigationChromeHeroTag {
  context?: SignalStatusTagContext;
  label?: string;
  tone?: SignalStatusTagTone;
  value?: string;
}

export interface NavigationChromeMetric {
  label: string;
  note: string;
  tone: SignalStatusTagTone;
  value: string;
}

export interface NavigationChromeListItem {
  detail: string;
  label: string;
  meta: string;
  tone: SignalStatusTagTone;
}

export interface NavigationChromePanel {
  description?: string;
  eyebrow: string;
  items: NavigationChromeListItem[];
  title: string;
  tone: SignalStatusTagTone;
}

export interface NavigationChromeSceneDefinition {
  brandCode: string;
  brandName: string;
  chromeTone: NavigationChromeShellTone;
  contextChips: NavigationChromeContextChip[];
  contextTrail: string[];
  hero: {
    accentLabel: string;
    actions: NavigationChromeHeroAction[];
    description: string;
    eyebrow: string;
    tags: NavigationChromeHeroTag[];
    title: string;
  };
  metrics: NavigationChromeMetric[];
  operatorLabel: string;
  panels: NavigationChromePanel[];
  railPanels: NavigationChromePanel[];
  searchPlaceholder: string;
  sections: NavigationChromeSection[];
  utilityStats: NavigationChromeUtilityStat[];
}
