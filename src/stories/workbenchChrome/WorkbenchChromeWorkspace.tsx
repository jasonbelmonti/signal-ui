import { SignalStatusTag } from "../../components/SignalStatusTag.js";
import { joinClassNames } from "../../utils/joinClassNames.js";

import type {
  WorkbenchChromeEditorLine,
  WorkbenchChromeSceneDefinition,
  WorkbenchChromeTab,
} from "./workbenchChromeTypes.js";

export interface WorkbenchChromeWorkspaceProps {
  editor: WorkbenchChromeSceneDefinition["editor"];
  tabs: WorkbenchChromeSceneDefinition["tabs"];
}

export function WorkbenchChromeWorkspace({
  editor,
  tabs,
}: WorkbenchChromeWorkspaceProps) {
  return (
    <main className="signal-ui-workbench__workspace" aria-label="Workbench editor">
      <div className="signal-ui-workbench__tab-strip">
        {tabs.map((tab) => (
          <WorkbenchChromeTabButton key={tab.label} tab={tab} />
        ))}
      </div>

      <section className="signal-ui-workbench__editor">
        <div className="signal-ui-workbench__editor-header">
          <div className="signal-ui-workbench__editor-copy">
            <span className="signal-ui-workbench__eyebrow">{editor.eyebrow}</span>
            <h2 className="signal-ui-workbench__editor-title">{editor.title}</h2>
            <p className="signal-ui-workbench__editor-description">
              {editor.description}
            </p>
          </div>

          <div className="signal-ui-workbench__chip-row">
            {editor.chips.map((chip) => (
              <SignalStatusTag key={chip.label} tone={chip.tone}>
                {chip.label}
              </SignalStatusTag>
            ))}
          </div>
        </div>

        <div className="signal-ui-workbench__editor-surface">
          <div className="signal-ui-workbench__code-lines">
            {editor.lines.map((line) => (
              <WorkbenchChromeCodeLine key={line.number} line={line} />
            ))}
          </div>

          <div className="signal-ui-workbench__minimap" aria-hidden="true">
            {editor.minimap.map((segment, index) => (
              <span
                key={`${segment.top}-${index}`}
                className={joinClassNames(
                  "signal-ui-workbench__minimap-segment",
                  `signal-ui-workbench__minimap-segment--${segment.tone}`,
                )}
                style={{ height: segment.height, top: segment.top }}
              />
            ))}
          </div>
        </div>

        <div className="signal-ui-workbench__footnote-grid">
          {editor.footnotes.map((item) => (
            <div
              key={item.label}
              className={joinClassNames(
                "signal-ui-workbench__footnote",
                item.tone && `signal-ui-workbench__footnote--${item.tone}`,
              )}
            >
              <span className="signal-ui-workbench__footnote-label">{item.label}</span>
              <span className="signal-ui-workbench__footnote-value">{item.value}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function WorkbenchChromeTabButton({ tab }: { tab: WorkbenchChromeTab }) {
  return (
    <button
      type="button"
      className={joinClassNames(
        "signal-ui-workbench__tab",
        tab.isActive && "signal-ui-workbench__tab--active",
        tab.isDirty && "signal-ui-workbench__tab--dirty",
        tab.tone && `signal-ui-workbench__tab--${tab.tone}`,
      )}
    >
      <span className="signal-ui-workbench__tab-label">{tab.label}</span>
      {tab.meta ? (
        <span className="signal-ui-workbench__tab-meta">{tab.meta}</span>
      ) : null}
    </button>
  );
}

function WorkbenchChromeCodeLine({ line }: { line: WorkbenchChromeEditorLine }) {
  return (
    <div
      className={joinClassNames(
        "signal-ui-workbench__code-line",
        line.marker && `signal-ui-workbench__code-line--${line.marker}`,
        line.tone && `signal-ui-workbench__code-line--${line.tone}`,
      )}
    >
      <span className="signal-ui-workbench__code-number">{line.number}</span>
      <span className="signal-ui-workbench__code-content">{line.content}</span>
    </div>
  );
}
