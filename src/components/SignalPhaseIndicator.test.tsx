import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";

import { SignalPhaseIndicator } from "./SignalPhaseIndicator.js";

describe("SignalPhaseIndicator", () => {
  test("marks the current phase and renders per-phase progress and loading details", () => {
    const markup = renderToStaticMarkup(
      <SignalPhaseIndicator
        currentPhase="execute"
        phases={[
          { id: "plan", label: "Plan", status: "Intent locked" },
          { id: "execute", label: "Execute", loading: true, progress: 62, status: "Tools in flight" },
          { id: "verify", label: "Verify" },
          { id: "ship", label: "Ship" },
        ]}
        title="Agent workflow"
      />,
    );

    expect(markup).toContain("signal-ui-phase-indicator__phase--completed");
    expect(markup).toContain("signal-ui-phase-indicator__phase--current");
    expect(markup).toContain("signal-ui-phase-indicator__phase--upcoming");
    expect(markup).toContain('aria-current="step"');
    expect(markup).toContain('aria-valuenow="62"');
    expect(markup).toContain(">062%<");
    expect(markup).toContain("signal-ui-pixel-cube-loader");
    expect(markup).toContain(">phase 02 / 04<");
  });

  test("falls back to the first phase when the requested phase id is missing", () => {
    const markup = renderToStaticMarkup(
      <SignalPhaseIndicator
        currentPhase="missing"
        phases={[
          { id: "plan", label: "Plan", progress: Number.NaN },
          { id: "execute", label: "Execute" },
          { id: "verify", label: "Verify" },
        ]}
        title="Agent workflow"
      />,
    );

    expect(markup).toContain(">phase 01 / 03<");
    expect(markup).toContain('aria-valuenow="0"');
    expect(markup).toContain(">000%<");
    expect(markup.match(/aria-current="step"/g)).toHaveLength(1);
  });
});
