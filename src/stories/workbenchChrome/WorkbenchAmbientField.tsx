import { SignalWireframe } from "../../components/SignalWireframe.js";

import type { WorkbenchChromeTone } from "./workbenchChromeTypes.js";

export interface WorkbenchAmbientFieldProps {
  tone: WorkbenchChromeTone;
}

export function WorkbenchAmbientField({
  tone,
}: WorkbenchAmbientFieldProps) {
  const wireframeTone =
    tone === "warning" ? "warning" : tone === "violet" ? "violet" : "primary";

  return (
    <div
      aria-hidden="true"
      className={`signal-ui-workbench__ambient signal-ui-workbench__ambient--${tone}`}
    >
      <SignalWireframe
        animated
        className="signal-ui-workbench__ambient-wireframe"
        dpr={[1, 1.25]}
        height={920}
        intensity={0.42}
        motionScale={0.18}
        showLegend={false}
        tone={wireframeTone}
        usage="decorative"
      />
    </div>
  );
}
