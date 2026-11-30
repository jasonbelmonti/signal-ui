import { MinusOutlined, PlusOutlined } from "@ant-design/icons";
import type { KeyboardEventHandler, PointerEventHandler } from "react";

import { joinClassNames } from "../../utils/joinClassNames.js";

export interface WorkbenchChromePaneHandleProps {
  isCollapsed: boolean;
  isDragging?: boolean;
  label: string;
  max: number;
  min: number;
  onNudgeBackward: () => void;
  onNudgeForward: () => void;
  onPointerCancel?: PointerEventHandler<HTMLDivElement>;
  onPointerDown?: PointerEventHandler<HTMLDivElement>;
  onPointerMove?: PointerEventHandler<HTMLDivElement>;
  onPointerUp?: PointerEventHandler<HTMLDivElement>;
  onReset: () => void;
  onToggle: () => void;
  orientation: "horizontal" | "vertical";
  size: number;
}

export function WorkbenchChromePaneHandle({
  isCollapsed,
  isDragging,
  label,
  max,
  min,
  onNudgeBackward,
  onNudgeForward,
  onPointerCancel,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onReset,
  onToggle,
  orientation,
  size,
}: WorkbenchChromePaneHandleProps) {
  const handleKeyDown: KeyboardEventHandler<HTMLDivElement> = (event) => {
    const backwardKey = orientation === "vertical" ? "ArrowLeft" : "ArrowUp";
    const forwardKey = orientation === "vertical" ? "ArrowRight" : "ArrowDown";

    if (event.key === backwardKey) {
      event.preventDefault();
      onNudgeBackward();
      return;
    }

    if (event.key === forwardKey) {
      event.preventDefault();
      onNudgeForward();
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      onReset();
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onToggle();
    }
  };

  return (
    <div
      className={joinClassNames(
        "signal-ui-workbench__pane-handle",
        `signal-ui-workbench__pane-handle--${orientation}`,
        isCollapsed && "signal-ui-workbench__pane-handle--collapsed",
        isDragging && "signal-ui-workbench__pane-handle--dragging",
      )}
    >
      <div
        aria-label={`${label} size`}
        aria-orientation={orientation}
        aria-valuemax={max}
        aria-valuemin={min}
        aria-valuenow={isCollapsed ? 0 : Math.round(size)}
        className="signal-ui-workbench__pane-handle-drag"
        onKeyDown={handleKeyDown}
        onPointerCancel={onPointerCancel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        role="separator"
        tabIndex={0}
      >
        <span className="signal-ui-workbench__pane-handle-grip" aria-hidden="true" />
      </div>

      <button
        type="button"
        className="signal-ui-workbench__pane-handle-toggle"
        aria-label={`${isCollapsed ? "Show" : "Hide"} ${label}`}
        onClick={onToggle}
      >
        {isCollapsed ? <PlusOutlined /> : <MinusOutlined />}
      </button>
    </div>
  );
}
