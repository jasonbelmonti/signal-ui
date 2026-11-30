import { joinClassNames } from "../../utils/joinClassNames.js";

import type { WorkbenchChromeSceneDefinition } from "./workbenchChromeTypes.js";

export interface WorkbenchChromeStatusbarProps {
  statusItemsLeft: WorkbenchChromeSceneDefinition["statusItemsLeft"];
  statusItemsRight: WorkbenchChromeSceneDefinition["statusItemsRight"];
}

export function WorkbenchChromeStatusbar({
  statusItemsLeft,
  statusItemsRight,
}: WorkbenchChromeStatusbarProps) {
  return (
    <footer className="signal-ui-workbench__statusbar">
      <div className="signal-ui-workbench__status-cluster">
        {statusItemsLeft.map((item) => (
          <span
            key={item.label}
            className={joinClassNames(
              "signal-ui-workbench__status-item",
              item.tone && `signal-ui-workbench__status-item--${item.tone}`,
            )}
          >
            <span className="signal-ui-workbench__status-item-label">{item.label}</span>
            <span className="signal-ui-workbench__status-item-value">{item.value}</span>
          </span>
        ))}
      </div>

      <div className="signal-ui-workbench__status-cluster">
        {statusItemsRight.map((item) => (
          <span
            key={item.label}
            className={joinClassNames(
              "signal-ui-workbench__status-item",
              item.tone && `signal-ui-workbench__status-item--${item.tone}`,
            )}
          >
            <span className="signal-ui-workbench__status-item-label">{item.label}</span>
            <span className="signal-ui-workbench__status-item-value">{item.value}</span>
          </span>
        ))}
      </div>
    </footer>
  );
}
