import {
  BellOutlined,
  SearchOutlined,
  SettingOutlined,
  UserOutlined,
} from "@ant-design/icons";

import { joinClassNames } from "../../utils/joinClassNames.js";

import type { WorkbenchChromeSceneDefinition } from "./workbenchChromeTypes.js";

export interface WorkbenchChromeTopbarProps {
  scene: WorkbenchChromeSceneDefinition;
}

export function WorkbenchChromeTopbar({
  scene,
}: WorkbenchChromeTopbarProps) {
  return (
    <header className="signal-ui-workbench__topbar">
      <div className="signal-ui-workbench__topbar-group signal-ui-workbench__topbar-group--identity">
        <span className="signal-ui-workbench__group-label">Session</span>

        <div className="signal-ui-workbench__brand">
          <span className="signal-ui-accent-field">{scene.brandCode}</span>

          <div className="signal-ui-workbench__brand-copy">
            <span className="signal-ui-workbench__brand-name">{scene.brandName}</span>
            <span className="signal-ui-workbench__brand-subtitle">Workbench chrome</span>
          </div>
        </div>
      </div>

      <div className="signal-ui-workbench__topbar-group signal-ui-workbench__topbar-group--context">
        <span className="signal-ui-workbench__group-label">Context</span>

        <nav className="signal-ui-workbench__breadcrumbs" aria-label="Editor breadcrumbs">
          {scene.breadcrumbs.map((crumb, index) => (
            <span key={`${crumb}-${index}`} className="signal-ui-workbench__breadcrumb">
              {crumb}
            </span>
          ))}
        </nav>

        <button type="button" className="signal-ui-workbench__command-button">
          <span className="signal-ui-workbench__command-main">
            <SearchOutlined className="signal-ui-workbench__command-icon" />
            <span>{scene.commandHint}</span>
          </span>
          <kbd className="signal-ui-workbench__command-key">{scene.commandKeyHint}</kbd>
        </button>
      </div>

      <div className="signal-ui-workbench__topbar-group signal-ui-workbench__topbar-group--controls">
        <div className="signal-ui-workbench__control-cluster">
          <span className="signal-ui-workbench__group-label">Live</span>

          <div className="signal-ui-workbench__metric-strip">
            {scene.metrics.map((metric) => (
              <div
                key={metric.label}
                className={joinClassNames(
                  "signal-ui-workbench__metric",
                  `signal-ui-workbench__metric--${metric.tone}`,
                )}
              >
                <span className="signal-ui-workbench__metric-label">{metric.label}</span>
                <span className="signal-ui-workbench__metric-value">{metric.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="signal-ui-workbench__control-cluster signal-ui-workbench__control-cluster--actions">
          <span className="signal-ui-workbench__group-label">Controls</span>

          <button type="button" className="signal-ui-workbench__action-button">
            {scene.primaryActionLabel}
          </button>

          <button
            type="button"
            className="signal-ui-workbench__icon-button"
            aria-label="Notifications"
          >
            <BellOutlined />
          </button>
          <button
            type="button"
            className="signal-ui-workbench__icon-button"
            aria-label="Workspace settings"
          >
            <SettingOutlined />
          </button>

          <div className="signal-ui-workbench__operator">
            <span className="signal-ui-workbench__operator-dot" aria-hidden="true" />
            <UserOutlined />
            <span>{scene.operatorLabel}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
