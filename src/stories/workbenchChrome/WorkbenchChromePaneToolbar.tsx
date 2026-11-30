import { joinClassNames } from "../../utils/joinClassNames.js";

interface WorkbenchChromePaneToolbarItem {
  isVisible: boolean;
  label: string;
  onToggle: () => void;
}

export interface WorkbenchChromePaneToolbarProps {
  items: WorkbenchChromePaneToolbarItem[];
}

export function WorkbenchChromePaneToolbar({
  items,
}: WorkbenchChromePaneToolbarProps) {
  return (
    <div className="signal-ui-workbench__pane-toolbar" aria-label="Pane visibility">
      {items.map((item) => (
        <button
          key={item.label}
          type="button"
          aria-pressed={item.isVisible}
          className={joinClassNames(
            "signal-ui-workbench__pane-toolbar-button",
            item.isVisible && "signal-ui-workbench__pane-toolbar-button--active",
          )}
          onClick={item.onToggle}
        >
          <span className="signal-ui-workbench__pane-toolbar-label">{item.label}</span>
          <span className="signal-ui-workbench__pane-toolbar-state">
            {item.isVisible ? "visible" : "hidden"}
          </span>
        </button>
      ))}
    </div>
  );
}
