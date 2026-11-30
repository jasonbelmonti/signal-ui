import { joinClassNames } from "../../utils/joinClassNames.js";

import type { WorkbenchChromeRailItem } from "./workbenchChromeTypes.js";

export interface WorkbenchChromeActivityRailProps {
  items: WorkbenchChromeRailItem[];
}

export function WorkbenchChromeActivityRail({
  items,
}: WorkbenchChromeActivityRailProps) {
  return (
    <aside className="signal-ui-workbench__activity-rail" aria-label="Workbench activity">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <button
            key={item.label}
            type="button"
            className={joinClassNames(
              "signal-ui-workbench__activity-button",
              item.isActive && "signal-ui-workbench__activity-button--active",
            )}
            aria-label={item.label}
            title={item.label}
          >
            <Icon className="signal-ui-workbench__activity-icon" />
            {item.count ? (
              <span className="signal-ui-workbench__activity-count">{item.count}</span>
            ) : null}
          </button>
        );
      })}
    </aside>
  );
}
