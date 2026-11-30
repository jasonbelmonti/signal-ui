import type { CSSProperties } from "react";

import { SignalStatusTag } from "../../components/SignalStatusTag.js";
import { joinClassNames } from "../../utils/joinClassNames.js";

import type { WorkbenchChromeSceneDefinition } from "./workbenchChromeTypes.js";

type SidebarItemStyle = CSSProperties & {
  "--signal-ui-workbench-depth"?: string;
};

export interface WorkbenchChromeSidebarProps {
  sidebar: WorkbenchChromeSceneDefinition["sidebar"];
}

export function WorkbenchChromeSidebar({
  sidebar,
}: WorkbenchChromeSidebarProps) {
  return (
    <aside className="signal-ui-workbench__sidebar" aria-label={sidebar.title}>
      <div className="signal-ui-workbench__sidebar-shell">
        <div className="signal-ui-workbench__sidebar-header">
          <div>
            <div className="signal-ui-workbench__eyebrow">{sidebar.title}</div>
            <div className="signal-ui-workbench__sidebar-workspace">{sidebar.workspace}</div>
          </div>

          <SignalStatusTag tone="primary">{sidebar.branch}</SignalStatusTag>
        </div>

        <div className="signal-ui-workbench__shortcut-grid">
          {sidebar.shortcuts.map((shortcut) => (
            <div
              key={shortcut.label}
              className={joinClassNames(
                "signal-ui-workbench__shortcut",
                `signal-ui-workbench__shortcut--${shortcut.tone}`,
              )}
            >
              <span className="signal-ui-workbench__shortcut-label">{shortcut.label}</span>
              <span className="signal-ui-workbench__shortcut-value">{shortcut.value}</span>
            </div>
          ))}
        </div>

        <div className="signal-ui-workbench__sidebar-scroll">
          <div className="signal-ui-workbench__sidebar-sections">
            {sidebar.sections.map((section) => (
              <section
                key={section.title}
                className="signal-ui-workbench__sidebar-section"
                aria-label={section.title}
              >
                <header className="signal-ui-workbench__sidebar-section-header">
                  {section.title}
                </header>

                <div className="signal-ui-workbench__sidebar-list">
                  {section.items.map((item) => {
                    const Icon = item.icon;
                    const itemStyle: SidebarItemStyle = {
                      "--signal-ui-workbench-depth": `${item.depth ?? 0}`,
                    };

                    return (
                      <button
                        key={`${section.title}-${item.label}`}
                        type="button"
                        className={joinClassNames(
                          "signal-ui-workbench__sidebar-item",
                          item.isActive && "signal-ui-workbench__sidebar-item--active",
                          item.tone && `signal-ui-workbench__sidebar-item--${item.tone}`,
                        )}
                        style={itemStyle}
                      >
                        <span className="signal-ui-workbench__sidebar-item-main">
                          {Icon ? (
                            <Icon className="signal-ui-workbench__sidebar-item-icon" />
                          ) : null}
                          <span className="signal-ui-workbench__sidebar-item-label">
                            {item.label}
                          </span>
                        </span>

                        {item.meta ? (
                          <span className="signal-ui-workbench__sidebar-item-meta">
                            {item.meta}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
