import { joinClassNames } from "../../utils/joinClassNames.js";

import type { WorkbenchChromeSceneDefinition } from "./workbenchChromeTypes.js";

export interface WorkbenchChromeDockProps {
  dock: WorkbenchChromeSceneDefinition["dock"];
}

export function WorkbenchChromeDock({
  dock,
}: WorkbenchChromeDockProps) {
  return (
    <section className="signal-ui-workbench__dock" aria-label="Workbench dock">
      <div className="signal-ui-workbench__dock-tabs">
        {dock.tabs.map((tab) => (
          <button
            key={tab.label}
            type="button"
            className={joinClassNames(
              "signal-ui-workbench__dock-tab",
              tab.isActive && "signal-ui-workbench__dock-tab--active",
              tab.tone && `signal-ui-workbench__dock-tab--${tab.tone}`,
            )}
          >
            <span>{tab.label}</span>
            {tab.meta ? (
              <span className="signal-ui-workbench__dock-tab-meta">{tab.meta}</span>
            ) : null}
          </button>
        ))}
      </div>

      <div className="signal-ui-workbench__dock-list">
        {dock.entries.map((entry) => (
          <div
            key={entry.label}
            className={joinClassNames(
              "signal-ui-workbench__dock-row",
              `signal-ui-workbench__dock-row--${entry.tone}`,
            )}
          >
            <div className="signal-ui-workbench__dock-row-copy">
              <span className="signal-ui-workbench__dock-row-label">{entry.label}</span>
              <p className="signal-ui-workbench__dock-row-detail">{entry.detail}</p>
            </div>

            <span className="signal-ui-workbench__dock-row-meta">{entry.meta}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
