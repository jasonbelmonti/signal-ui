import { joinClassNames } from "../../utils/joinClassNames.js";

import { WorkbenchAmbientField } from "./WorkbenchAmbientField.js";
import { WorkbenchChromeActivityRail } from "./WorkbenchChromeActivityRail.js";
import { WorkbenchChromeDock } from "./WorkbenchChromeDock.js";
import { WorkbenchChromeInspector } from "./WorkbenchChromeInspector.js";
import { WorkbenchChromePaneHandle } from "./WorkbenchChromePaneHandle.js";
import { WorkbenchChromePaneToolbar } from "./WorkbenchChromePaneToolbar.js";
import { workbenchChromeScenes } from "./workbenchChromeFixtures.js";
import { WorkbenchChromeSidebar } from "./WorkbenchChromeSidebar.js";
import { WorkbenchChromeStatusbar } from "./WorkbenchChromeStatusbar.js";
import { WorkbenchChromeTopbar } from "./WorkbenchChromeTopbar.js";
import type { WorkbenchChromeScenario } from "./workbenchChromeTypes.js";
import { WorkbenchChromeWorkspace } from "./WorkbenchChromeWorkspace.js";
import { useWorkbenchChromeLayout } from "./useWorkbenchChromeLayout.js";

export interface WorkbenchChromeSceneProps {
  scenario: WorkbenchChromeScenario;
}

export function WorkbenchChromeScene({
  scenario,
}: WorkbenchChromeSceneProps) {
  const scene = workbenchChromeScenes[scenario];
  const layout = useWorkbenchChromeLayout();

  return (
    <div
      className={joinClassNames(
        "signal-ui-workbench",
        `signal-ui-workbench--${scene.tone}`,
      )}
      style={layout.style}
    >
      <div className="signal-ui-workbench__frame">
        <WorkbenchAmbientField tone={scene.tone} />
        <WorkbenchChromeTopbar scene={scene} />
        <WorkbenchChromePaneToolbar
          items={[
            {
              isVisible: layout.sidebar.isVisible,
              label: "explorer",
              onToggle: layout.sidebar.toggle,
            },
            {
              isVisible: layout.inspector.isVisible,
              label: "inspector",
              onToggle: layout.inspector.toggle,
            },
            {
              isVisible: layout.dock.isVisible,
              label: "dock",
              onToggle: layout.dock.toggle,
            },
          ]}
        />

        <div className="signal-ui-workbench__main-grid">
          <WorkbenchChromeActivityRail items={scene.activityItems} />
          {layout.sidebar.isVisible ? (
            <WorkbenchChromeSidebar sidebar={scene.sidebar} />
          ) : null}
          <WorkbenchChromePaneHandle
            isCollapsed={!layout.sidebar.isVisible}
            isDragging={layout.sidebar.isDragging}
            label="explorer"
            max={layout.sidebar.max}
            min={layout.sidebar.min}
            onNudgeBackward={layout.sidebar.decrease}
            onNudgeForward={layout.sidebar.increase}
            onPointerCancel={layout.handleResizeEnd}
            onPointerDown={
              layout.sidebar.isVisible ? layout.beginResize("sidebar") : undefined
            }
            onPointerMove={layout.handleResizeMove}
            onPointerUp={layout.handleResizeEnd}
            onReset={layout.sidebar.reset}
            onToggle={layout.sidebar.toggle}
            orientation="vertical"
            size={layout.sidebar.size}
          />
          <WorkbenchChromeWorkspace editor={scene.editor} tabs={scene.tabs} />
          <WorkbenchChromePaneHandle
            isCollapsed={!layout.inspector.isVisible}
            isDragging={layout.inspector.isDragging}
            label="inspector"
            max={layout.inspector.max}
            min={layout.inspector.min}
            onNudgeBackward={layout.inspector.increase}
            onNudgeForward={layout.inspector.decrease}
            onPointerCancel={layout.handleResizeEnd}
            onPointerDown={
              layout.inspector.isVisible ? layout.beginResize("inspector") : undefined
            }
            onPointerMove={layout.handleResizeMove}
            onPointerUp={layout.handleResizeEnd}
            onReset={layout.inspector.reset}
            onToggle={layout.inspector.toggle}
            orientation="vertical"
            size={layout.inspector.size}
          />
          {layout.inspector.isVisible ? (
            <WorkbenchChromeInspector panels={scene.inspectorPanels} />
          ) : null}
        </div>

        <WorkbenchChromePaneHandle
          isCollapsed={!layout.dock.isVisible}
          isDragging={layout.dock.isDragging}
          label="dock"
          max={layout.dock.max}
          min={layout.dock.min}
          onNudgeBackward={layout.dock.increase}
          onNudgeForward={layout.dock.decrease}
          onPointerCancel={layout.handleResizeEnd}
          onPointerDown={layout.dock.isVisible ? layout.beginResize("dock") : undefined}
          onPointerMove={layout.handleResizeMove}
          onPointerUp={layout.handleResizeEnd}
          onReset={layout.dock.reset}
          onToggle={layout.dock.toggle}
          orientation="horizontal"
          size={layout.dock.size}
        />
        {layout.dock.isVisible ? (
          <WorkbenchChromeDock dock={scene.dock} />
        ) : null}
        <WorkbenchChromeStatusbar
          statusItemsLeft={scene.statusItemsLeft}
          statusItemsRight={scene.statusItemsRight}
        />
      </div>
    </div>
  );
}
