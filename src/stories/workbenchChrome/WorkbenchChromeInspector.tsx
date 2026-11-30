import type { CSSProperties } from "react";

import { Panel } from "../../components/Panel.js";
import { SignalStatusTag } from "../../components/SignalStatusTag.js";
import { signalPalette } from "../../theme/signalTheme.js";
import { joinClassNames } from "../../utils/joinClassNames.js";

import type {
  WorkbenchChromeInspectorPanel,
  WorkbenchChromeSceneDefinition,
} from "./workbenchChromeTypes.js";

type InspectorPanelStyle = CSSProperties & {
  "--signal-ui-workbench-panel-accent"?: string;
  "--signal-ui-workbench-panel-glow"?: string;
};

export interface WorkbenchChromeInspectorProps {
  panels: WorkbenchChromeSceneDefinition["inspectorPanels"];
}

export function WorkbenchChromeInspector({
  panels,
}: WorkbenchChromeInspectorProps) {
  return (
    <aside className="signal-ui-workbench__inspector" aria-label="Workbench inspector">
      {panels.map((panel) => (
        <Panel
          key={panel.title}
          className={joinClassNames(
            "signal-ui-workbench__inspector-panel",
            "signal-ui-panel-tab",
            panel.tone === "violet" && "signal-ui-panel-tab--secondary",
            `signal-ui-workbench__inspector-panel--${panel.tone}`,
          )}
          cutCornerPreset={panel.tone === "warning" ? "architectural" : "tactical"}
          extra={<span className="signal-ui-workbench__panel-eyebrow">{panel.eyebrow}</span>}
          size="small"
          style={panelToneStyle(panel)}
          title={panel.title}
        >
          {panel.description ? (
            <p className="signal-ui-workbench__panel-description">{panel.description}</p>
          ) : null}

          <div className="signal-ui-workbench__panel-list">
            {panel.items.map((item) => (
              <div key={`${panel.title}-${item.label}`} className="signal-ui-workbench__panel-row">
                <div className="signal-ui-workbench__panel-row-copy">
                  <span className="signal-ui-workbench__panel-row-label">{item.label}</span>
                  <span className="signal-ui-workbench__panel-row-value">{item.value}</span>
                </div>

                {item.tone ? (
                  <SignalStatusTag tone={item.tone}>{item.tone}</SignalStatusTag>
                ) : null}
              </div>
            ))}
          </div>
        </Panel>
      ))}
    </aside>
  );
}

function panelToneStyle(panel: WorkbenchChromeInspectorPanel): InspectorPanelStyle {
  const paletteByTone: Record<
    WorkbenchChromeInspectorPanel["tone"],
    InspectorPanelStyle
  > = {
    danger: {
      "--signal-ui-workbench-panel-accent": signalPalette.error,
      "--signal-ui-workbench-panel-glow": "rgba(242, 71, 35, 0.14)",
    },
    info: {
      "--signal-ui-workbench-panel-accent": "#54ecff",
      "--signal-ui-workbench-panel-glow": "rgba(84, 236, 255, 0.14)",
    },
    neutral: {
      "--signal-ui-workbench-panel-accent": "rgba(245, 245, 240, 0.78)",
      "--signal-ui-workbench-panel-glow": "rgba(255, 255, 255, 0.06)",
    },
    primary: {
      "--signal-ui-workbench-panel-accent": signalPalette.primary,
      "--signal-ui-workbench-panel-glow": "rgba(192, 254, 4, 0.14)",
    },
    success: {
      "--signal-ui-workbench-panel-accent": "#34d399",
      "--signal-ui-workbench-panel-glow": "rgba(52, 211, 153, 0.12)",
    },
    violet: {
      "--signal-ui-workbench-panel-accent": signalPalette.accentViolet,
      "--signal-ui-workbench-panel-glow": "rgba(159, 77, 255, 0.14)",
    },
    warning: {
      "--signal-ui-workbench-panel-accent": signalPalette.warning,
      "--signal-ui-workbench-panel-glow": "rgba(255, 155, 47, 0.14)",
    },
  };

  return paletteByTone[panel.tone];
}
