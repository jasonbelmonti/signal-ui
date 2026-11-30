import { Grid, Typography } from "antd";
import type { Meta, StoryObj } from "@storybook/react-webpack5";
import type { CSSProperties } from "react";

import { signalPalette } from "../theme/signalTheme.js";

type AlienTerminalMode = "dispatch-deck" | "surge-state";
type AccentTone = "primary" | "warning" | "violet" | "critical" | "neutral";

interface AlienTerminalNavItem {
  count?: string;
  isActive?: boolean;
  label: string;
  tone?: AccentTone;
}

interface AlienTerminalMetric {
  label: string;
  tone: AccentTone;
  value: string;
}

interface AlienTerminalAction {
  detail: string;
  label: string;
  tone: AccentTone;
}

interface AlienTerminalListItem {
  detail: string;
  label: string;
  meta: string;
  tone: AccentTone;
}

interface AlienTerminalEditorLine {
  content: string;
  line: string;
  tone?: AccentTone;
}

interface AlienTerminalSceneDefinition {
  actions: AlienTerminalAction[];
  commandHint: string;
  currentPath: string[];
  editorEyebrow: string;
  editorLines: AlienTerminalEditorLine[];
  editorTitle: string;
  laneItems: AlienTerminalListItem[];
  metrics: AlienTerminalMetric[];
  modeLabel: string;
  navItems: AlienTerminalNavItem[];
  railLabel: string;
  rightColumnLabel: string;
  statusItems: AlienTerminalListItem[];
  summary: string;
  tabs: AlienTerminalNavItem[];
  title: string;
}

const sceneDefinitions: Record<AlienTerminalMode, AlienTerminalSceneDefinition> = {
  "dispatch-deck": {
    actions: [
      { detail: "route the next six jobs into the live queue", label: "stage dispatch", tone: "primary" },
      { detail: "pin blocked lanes next to the active command pane", label: "surface blockers", tone: "warning" },
      { detail: "keep tooling and system chatter in a separate color lane", label: "demote noise", tone: "violet" },
    ],
    commandHint: "jump to lane, file, issue, or operator",
    currentPath: ["signal-ui", "console", "dispatch", "relay-router.ts"],
    editorEyebrow: "active workspace",
    editorLines: [
      { content: "const surgeQueue = orchestrator.openLane(\"dispatch\");", line: "01", tone: "primary" },
      { content: "surgeQueue.pin(\"blocked-lanes\", { weight: \"hard\" });", line: "02", tone: "warning" },
      { content: "surgeQueue.color(\"meta\", palette.violet);", line: "03", tone: "violet" },
      { content: "surgeQueue.route(\"operators\", { density: \"tight\" });", line: "04" },
      { content: "surgeQueue.reject(\"comfort-padding\");", line: "05", tone: "critical" },
      { content: "return surgeQueue.commit({ priority: \"command-first\" });", line: "06", tone: "primary" },
    ],
    editorTitle: "relay-router.ts",
    laneItems: [
      { detail: "workspace / relay-router.ts", label: "active file", meta: "write", tone: "primary" },
      { detail: "queue / six live routes", label: "dispatch lane", meta: "hot", tone: "warning" },
      { detail: "systems / scheduler, watchers, gate checks", label: "adjacent systems", meta: "stable", tone: "violet" },
      { detail: "alerts / one unstable downstream consumer", label: "critical edge", meta: "watch", tone: "critical" },
    ],
    metrics: [
      { label: "open lanes", tone: "primary", value: "07" },
      { label: "blocked", tone: "warning", value: "01" },
      { label: "agents", tone: "violet", value: "03" },
      { label: "drift", tone: "neutral", value: "0.2%" },
    ],
    modeLabel: "dispatch",
    navItems: [
      { isActive: true, label: "workbench", tone: "primary" },
      { count: "06", label: "queues", tone: "warning" },
      { label: "threads", tone: "violet" },
      { label: "assets" },
      { count: "01", label: "alerts", tone: "critical" },
    ],
    railLabel: "lane stack",
    rightColumnLabel: "system pressure",
    statusItems: [
      { detail: "primary work stays lime and occupies the widest surface", label: "priority", meta: "command", tone: "primary" },
      { detail: "warnings stay dense and local instead of tinting the whole UI", label: "warning logic", meta: "bounded", tone: "warning" },
      { detail: "violet is reserved for meta systems and orchestration", label: "control lane", meta: "secondary", tone: "violet" },
      { detail: "the shell keeps passive information on solid graphite", label: "background", meta: "quiet", tone: "neutral" },
    ],
    summary:
      "Alien terminal minimalism for fast operators. Color is hierarchy, not garnish. Every slab earns its footprint.",
    tabs: [
      { isActive: true, label: "relay-router.ts", tone: "primary" },
      { label: "queue-policy.ts", tone: "warning" },
      { label: "event-map.ts", tone: "violet" },
    ],
    title: "Alien Terminal 2099",
  },
  "surge-state": {
    actions: [
      { detail: "collapse secondary context and widen live issue handling", label: "expand hot lane", tone: "warning" },
      { detail: "surface only the operators and systems that can unblock now", label: "trim chrome", tone: "primary" },
      { detail: "keep audits and historical readouts compressed but visible", label: "retain trace", tone: "violet" },
    ],
    commandHint: "jump to failing subsystem, escalation lane, or trace",
    currentPath: ["signal-ui", "ops", "surge", "ingress-control.ts"],
    editorEyebrow: "surge shell",
    editorLines: [
      { content: "const incidentShell = commandGrid.enter(\"surge\");", line: "01", tone: "warning" },
      { content: "incidentShell.expand(\"failure-lane\", { width: \"dominant\" });", line: "02", tone: "critical" },
      { content: "incidentShell.demote(\"historical-panels\", { visibility: \"compressed\" });", line: "03" },
      { content: "incidentShell.reserve(\"violet\", \"meta-systems\");", line: "04", tone: "violet" },
      { content: "incidentShell.promote(\"lime\", \"ready-operators\");", line: "05", tone: "primary" },
      { content: "return incidentShell.lock(\"comfortable-layouts\");", line: "06", tone: "critical" },
    ],
    editorTitle: "ingress-control.ts",
    laneItems: [
      { detail: "mission / ingress-control", label: "failure lane", meta: "critical", tone: "critical" },
      { detail: "watchers / three queues now saturated", label: "fanout pressure", meta: "warning", tone: "warning" },
      { detail: "operators / one lead, two support lanes", label: "crew posture", meta: "compact", tone: "primary" },
      { detail: "trace / event journal stays pinned", label: "evidence trail", meta: "intact", tone: "violet" },
    ],
    metrics: [
      { label: "critical", tone: "critical", value: "03" },
      { label: "queued", tone: "warning", value: "14" },
      { label: "ready", tone: "primary", value: "02" },
      { label: "meta", tone: "violet", value: "sync" },
    ],
    modeLabel: "surge",
    navItems: [
      { label: "workbench" },
      { count: "14", label: "queues", tone: "warning" },
      { label: "threads", tone: "violet" },
      { isActive: true, label: "containment", tone: "critical" },
      { count: "03", label: "alerts", tone: "critical" },
    ],
    railLabel: "pressure map",
    rightColumnLabel: "containment frame",
    statusItems: [
      { detail: "the critical slab goes loud because action must move there first", label: "red lane", meta: "act now", tone: "critical" },
      { detail: "warnings flank the hot lane without stealing the entire canvas", label: "amber lane", meta: "queue", tone: "warning" },
      { detail: "primary lime becomes readiness and forward motion, not everything", label: "green lane", meta: "move", tone: "primary" },
      { detail: "violet keeps system intelligence separate from mission urgency", label: "violet lane", meta: "orchestrate", tone: "violet" },
    ],
    summary:
      "When the terminal goes hot, the hierarchy should sharpen. Bigger command slab. Harder warning blocks. Less furniture.",
    tabs: [
      { isActive: true, label: "ingress-control.ts", tone: "critical" },
      { label: "queue-watch.ts", tone: "warning" },
      { label: "event-journal.ts", tone: "violet" },
    ],
    title: "Alien Terminal 2099",
  },
};

const meta = {
  title: "Lab/Alien Terminal 2099",
  args: {
    mode: "dispatch-deck",
  },
  argTypes: {
    mode: {
      control: "inline-radio",
      options: ["dispatch-deck", "surge-state"],
    },
  },
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  render: (args) => <AlienTerminal2099Scene mode={args.mode} />,
} satisfies Meta<typeof AlienTerminal2099Scene>;

export default meta;

type Story = StoryObj<typeof meta>;

export const DispatchDeck: Story = {};

export const SurgeState: Story = {
  args: {
    mode: "surge-state",
  },
};

function AlienTerminal2099Scene({ mode }: { mode: AlienTerminalMode }) {
  const screens = Grid.useBreakpoint();
  const scene = sceneDefinitions[mode];
  const stacked = !screens.lg;
  const accentTone = mode === "surge-state" ? "warning" : "primary";

  return (
    <div style={canvasStyle}>
      <div style={createShellStyle(accentTone)}>
        <header style={createTopNavStyle(stacked)}>
          <div style={brandBlockStyle}>
            <span style={brandCodeStyle}>SG/2099</span>
            <span style={brandLabelStyle}>{scene.modeLabel}</span>
          </div>

          <nav aria-label="primary" style={navStripStyle}>
            {scene.navItems.map((item) => (
              <NavChip count={item.count} isActive={item.isActive} key={item.label} label={item.label} tone={item.tone ?? "neutral"} />
            ))}
          </nav>

          <div style={commandStripStyle}>
            <span style={commandLabelStyle}>cmd</span>
            <span style={commandValueStyle}>{scene.commandHint}</span>
          </div>
        </header>

        <section style={createWorkspaceBarStyle(stacked)}>
          <div style={workspaceHeadingStyle}>
            <Typography.Title level={2} className="signal-ui-text-display-secondary" style={workspaceTitleStyle}>
              {scene.title}
            </Typography.Title>
            <Typography.Paragraph style={workspaceSummaryStyle}>{scene.summary}</Typography.Paragraph>
          </div>

          <div style={breadcrumbsStyle}>
            {scene.currentPath.map((segment, index) => (
              <span key={`${segment}-${index}`} style={createBreadcrumbStyle(index === scene.currentPath.length - 1)}>
                {segment}
              </span>
            ))}
          </div>
        </section>

        <div style={createBodyStyle(stacked)}>
          <aside style={sidebarStyle}>
            <SectionHeader label={scene.railLabel} tone="violet" />
            <div style={stackStyle}>
              {scene.laneItems.map((item) => (
                <DenseBlock
                  detail={item.detail}
                  key={item.label}
                  label={item.label}
                  meta={item.meta}
                  tone={item.tone}
                />
              ))}
            </div>
          </aside>

          <main style={mainColumnStyle}>
            <section style={editorShellStyle}>
              <div style={tabStripStyle}>
                {scene.tabs.map((tab) => (
                  <NavChip count={tab.count} isActive={tab.isActive} key={tab.label} label={tab.label} tone={tab.tone ?? "neutral"} />
                ))}
              </div>

              <div style={editorHeaderStyle}>
                <div style={editorTitleBlockStyle}>
                  <span style={editorEyebrowStyle}>{scene.editorEyebrow}</span>
                  <span style={editorTitleStyle}>{scene.editorTitle}</span>
                </div>

                <div style={editorControlStripStyle}>
                  <span style={createMicroPillStyle("primary")}>focus</span>
                  <span style={createMicroPillStyle("warning")}>queue</span>
                  <span style={createMicroPillStyle("violet")}>meta</span>
                </div>
              </div>

              <div style={editorBodyStyle}>
                <div style={codePaneStyle}>
                  {scene.editorLines.map((line) => (
                    <div key={line.line} style={codeLineStyle}>
                      <span style={lineNumberStyle}>{line.line}</span>
                      <span style={createCodeTextStyle(line.tone ?? "neutral")}>{line.content}</span>
                    </div>
                  ))}
                </div>

                <div style={actionsPaneStyle}>
                  <SectionHeader label="action lattice" tone={accentTone} />
                  <div style={stackStyle}>
                    {scene.actions.map((action) => (
                      <div key={action.label} style={createActionCellStyle(action.tone)}>
                        <span style={actionLabelStyle}>{action.label}</span>
                        <span style={actionDetailStyle}>{action.detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section style={metricsSectionStyle}>
              {scene.metrics.map((metric) => (
                <div key={metric.label} style={createMetricStyle(metric.tone)}>
                  <span style={metricLabelStyle}>{metric.label}</span>
                  <span className="signal-ui-text-display-secondary" style={metricValueStyle}>
                    {metric.value}
                  </span>
                </div>
              ))}
            </section>
          </main>

          <aside style={inspectorStyle}>
            <SectionHeader label={scene.rightColumnLabel} tone={accentTone} />
            <div style={stackStyle}>
              {scene.statusItems.map((item) => (
                <DenseBlock
                  detail={item.detail}
                  key={item.label}
                  label={item.label}
                  meta={item.meta}
                  tone={item.tone}
                />
              ))}
            </div>
          </aside>
        </div>

        <footer style={footerStyle}>
          <StatusKey label="F1" value="queue next lane" />
          <StatusKey label="F4" value="collapse noise" />
          <StatusKey label="F8" value="open trace" />
          <StatusKey label="CMD+K" value="jump anywhere" />
        </footer>
      </div>
    </div>
  );
}

function NavChip({
  count,
  isActive,
  label,
  tone,
}: {
  count?: string;
  isActive?: boolean;
  label: string;
  tone: AccentTone;
}) {
  return (
    <div style={createNavChipStyle(tone, Boolean(isActive))}>
      <span style={navChipLabelStyle}>{label}</span>
      {count ? <span style={navChipCountStyle}>{count}</span> : null}
    </div>
  );
}

function DenseBlock({
  detail,
  label,
  meta,
  tone,
}: {
  detail: string;
  label: string;
  meta: string;
  tone: AccentTone;
}) {
  return (
    <div style={createDenseBlockStyle(tone)}>
      <div style={denseBlockHeaderStyle}>
        <span style={denseBlockLabelStyle}>{label}</span>
        <span style={denseBlockMetaStyle}>{meta}</span>
      </div>
      <Typography.Paragraph style={denseBlockCopyStyle}>{detail}</Typography.Paragraph>
    </div>
  );
}

function SectionHeader({ label, tone }: { label: string; tone: AccentTone }) {
  return (
    <div style={createSectionHeaderStyle(tone)}>
      <span style={sectionHeaderTextStyle}>{label}</span>
    </div>
  );
}

function StatusKey({ label, value }: { label: string; value: string }) {
  return (
    <div style={keylineStyle}>
      <span style={keycapStyle}>{label}</span>
      <span style={footerCopyStyle}>{value}</span>
    </div>
  );
}

function createShellStyle(accentTone: AccentTone): CSSProperties {
  return {
    background: "#050505",
    border: `2px solid ${toneColors[accentTone].solid}`,
    boxSizing: "border-box",
    color: signalPalette.text,
    display: "grid",
    gap: 8,
    gridTemplateRows: "auto auto minmax(0, 1fr) auto",
    minHeight: "100vh",
    padding: 10,
    width: "100%",
  };
}

function createTopNavStyle(stacked: boolean): CSSProperties {
  return {
    display: "grid",
    gap: 8,
    gridTemplateColumns: stacked ? "1fr" : "118px minmax(0, 1fr) 300px",
    minHeight: 0,
  };
}

function createWorkspaceBarStyle(stacked: boolean): CSSProperties {
  return {
    background: "#0a0a0a",
    border: "1px solid rgba(245, 245, 240, 0.08)",
    display: "grid",
    gap: 8,
    gridTemplateColumns: stacked ? "1fr" : "minmax(0, 1fr) 320px",
    padding: 8,
  };
}

function createBodyStyle(stacked: boolean): CSSProperties {
  return {
    display: "grid",
    gap: 8,
    gridTemplateColumns: stacked ? "1fr" : "248px minmax(0, 1fr) 312px",
    minHeight: 0,
  };
}

function createSectionHeaderStyle(tone: AccentTone): CSSProperties {
  const colors = toneColors[tone];

  return {
    background: colors.solid,
    color: colors.inverse,
    padding: "7px 10px",
  };
}

function createNavChipStyle(tone: AccentTone, isActive: boolean): CSSProperties {
  const colors = toneColors[tone];

  if (isActive) {
    return {
      alignItems: "center",
      background: colors.solid,
      color: colors.inverse,
      display: "flex",
      gap: 8,
      minHeight: 34,
      padding: "0 10px",
    };
  }

  return {
    alignItems: "center",
    background: "#111111",
    border: `1px solid ${colors.deep}`,
    color: colors.solid,
    display: "flex",
    gap: 8,
    minHeight: 34,
    padding: "0 10px",
  };
}

function createDenseBlockStyle(tone: AccentTone): CSSProperties {
  const colors = toneColors[tone];

  return {
    background: "#101010",
    borderLeft: `4px solid ${colors.solid}`,
    color: signalPalette.text,
    display: "grid",
    gap: 8,
    padding: 10,
  };
}

function createActionCellStyle(tone: AccentTone): CSSProperties {
  const colors = toneColors[tone];

  return {
    background: colors.deep,
    borderTop: `3px solid ${colors.solid}`,
    color: colors.inverse,
    display: "grid",
    gap: 6,
    minHeight: 96,
    padding: 10,
  };
}

function createMetricStyle(tone: AccentTone): CSSProperties {
  const colors = toneColors[tone];

  return {
    background: "#111111",
    borderTop: `4px solid ${colors.solid}`,
    color: signalPalette.text,
    display: "grid",
    gap: 6,
    minHeight: 88,
    padding: 10,
  };
}

function createCodeTextStyle(tone: AccentTone): CSSProperties {
  return {
    color: toneColors[tone].solid,
    fontFamily: "var(--signal-ui-font-ui)",
    fontSize: 12,
    lineHeight: 1.45,
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
  };
}

function createMicroPillStyle(tone: AccentTone): CSSProperties {
  return {
    background: toneColors[tone].deep,
    color: toneColors[tone].inverse,
    fontFamily: "var(--signal-ui-font-ui)",
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: "0.14em",
    padding: "5px 8px",
    textTransform: "uppercase",
  };
}

function createBreadcrumbStyle(isCurrent: boolean): CSSProperties {
  return {
    color: isCurrent ? signalPalette.primary : "rgba(245, 245, 240, 0.62)",
    fontFamily: "var(--signal-ui-font-ui)",
    fontSize: 11,
    fontWeight: isCurrent ? 700 : 500,
    letterSpacing: "0.04em",
  };
}

const toneColors: Record<AccentTone, { deep: string; inverse: string; solid: string }> = {
  primary: {
    deep: "#7ea900",
    inverse: "#030303",
    solid: signalPalette.primary,
  },
  warning: {
    deep: "#c7761b",
    inverse: "#030303",
    solid: signalPalette.warning,
  },
  violet: {
    deep: "#6a33aa",
    inverse: "#f8f4ff",
    solid: signalPalette.accentViolet,
  },
  critical: {
    deep: "#b63c20",
    inverse: "#fff2eb",
    solid: signalPalette.error,
  },
  neutral: {
    deep: "#2a2a2a",
    inverse: signalPalette.text,
    solid: "#6d6d6d",
  },
};

const pixelChromeFont = "var(--signal-ui-font-pixel)";

const canvasStyle: CSSProperties = {
  background:
    "linear-gradient(180deg, rgba(255, 255, 255, 0.02), transparent 18%), linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px), #020202",
  backgroundSize: "100% 100%, 28px 28px",
  minHeight: "100vh",
};

const brandBlockStyle: CSSProperties = {
  background: signalPalette.primary,
  color: "#030303",
  display: "grid",
  gap: 4,
  minHeight: 58,
  padding: 10,
};

const brandCodeStyle: CSSProperties = {
  fontFamily: pixelChromeFont,
  fontSize: 26,
  fontWeight: 800,
  letterSpacing: "0.06em",
  lineHeight: 0.9,
};

const brandLabelStyle: CSSProperties = {
  fontFamily: "var(--signal-ui-font-ui)",
  fontSize: 10,
  fontWeight: 700,
  letterSpacing: "0.22em",
  textTransform: "uppercase",
};

const navStripStyle: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: 6,
  minWidth: 0,
};

const commandStripStyle: CSSProperties = {
  alignItems: "center",
  background: "#0f0f0f",
  border: "1px solid rgba(245, 245, 240, 0.08)",
  display: "flex",
  gap: 10,
  minHeight: 58,
  padding: "0 10px",
};

const commandLabelStyle: CSSProperties = {
  background: signalPalette.warning,
  color: "#030303",
  fontFamily: pixelChromeFont,
  fontSize: 18,
  fontWeight: 800,
  letterSpacing: "0.06em",
  lineHeight: 0.9,
  padding: "6px 8px",
  textTransform: "uppercase",
};

const commandValueStyle: CSSProperties = {
  color: "rgba(245, 245, 240, 0.82)",
  fontFamily: "var(--signal-ui-font-ui)",
  fontSize: 12,
  letterSpacing: "0.04em",
  textTransform: "lowercase",
};

const workspaceHeadingStyle: CSSProperties = {
  display: "grid",
  gap: 4,
  minWidth: 0,
};

const workspaceTitleStyle: CSSProperties = {
  color: signalPalette.text,
  fontSize: "clamp(1.55rem, 2.4vw, 2.4rem)",
  lineHeight: 0.98,
  margin: 0,
};

const workspaceSummaryStyle: CSSProperties = {
  color: "rgba(245, 245, 240, 0.72)",
  margin: 0,
  maxWidth: 760,
};

const breadcrumbsStyle: CSSProperties = {
  alignContent: "start",
  display: "flex",
  flexDirection: "column",
  gap: 4,
  justifyContent: "center",
  minWidth: 0,
};

const sidebarStyle: CSSProperties = {
  background: "#090909",
  border: "1px solid rgba(245, 245, 240, 0.08)",
  display: "grid",
  gap: 8,
  padding: 8,
};

const inspectorStyle: CSSProperties = {
  background: "#090909",
  border: "1px solid rgba(245, 245, 240, 0.08)",
  display: "grid",
  gap: 8,
  padding: 8,
};

const mainColumnStyle: CSSProperties = {
  display: "grid",
  gap: 8,
  minHeight: 0,
};

const editorShellStyle: CSSProperties = {
  background: "#090909",
  border: "1px solid rgba(245, 245, 240, 0.08)",
  display: "grid",
  gap: 8,
  minHeight: 0,
  padding: 8,
};

const tabStripStyle: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: 6,
};

const editorHeaderStyle: CSSProperties = {
  alignItems: "center",
  display: "flex",
  gap: 10,
  justifyContent: "space-between",
};

const editorTitleBlockStyle: CSSProperties = {
  display: "grid",
  gap: 2,
  minWidth: 0,
};

const editorEyebrowStyle: CSSProperties = {
  color: signalPalette.primary,
  fontFamily: pixelChromeFont,
  fontSize: 16,
  fontWeight: 700,
  letterSpacing: "0.06em",
  lineHeight: 0.9,
  textTransform: "uppercase",
};

const editorTitleStyle: CSSProperties = {
  color: signalPalette.text,
  fontFamily: "var(--signal-ui-font-ui)",
  fontSize: 14,
  fontWeight: 700,
  letterSpacing: "0.04em",
};

const editorControlStripStyle: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: 6,
};

const editorBodyStyle: CSSProperties = {
  display: "grid",
  gap: 8,
  gridTemplateColumns: "minmax(0, 1.3fr) minmax(260px, 0.9fr)",
  minHeight: 0,
};

const codePaneStyle: CSSProperties = {
  background: "#050505",
  border: "1px solid rgba(245, 245, 240, 0.08)",
  display: "grid",
  gap: 6,
  minHeight: 340,
  padding: 10,
};

const codeLineStyle: CSSProperties = {
  display: "grid",
  gap: 10,
  gridTemplateColumns: "36px minmax(0, 1fr)",
};

const lineNumberStyle: CSSProperties = {
  color: "rgba(245, 245, 240, 0.38)",
  fontFamily: pixelChromeFont,
  fontSize: 16,
  lineHeight: 0.9,
  paddingTop: 1,
  textAlign: "right",
};

const actionsPaneStyle: CSSProperties = {
  display: "grid",
  gap: 8,
};

const stackStyle: CSSProperties = {
  display: "grid",
  gap: 8,
};

const actionLabelStyle: CSSProperties = {
  fontFamily: "var(--signal-ui-font-ui)",
  fontSize: 10,
  fontWeight: 700,
  letterSpacing: "0.18em",
  textTransform: "uppercase",
};

const actionDetailStyle: CSSProperties = {
  fontFamily: "var(--signal-ui-font-ui)",
  fontSize: 13,
  fontWeight: 700,
  lineHeight: 1.35,
};

const metricsSectionStyle: CSSProperties = {
  display: "grid",
  gap: 8,
  gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
};

const metricLabelStyle: CSSProperties = {
  color: "rgba(245, 245, 240, 0.68)",
  fontFamily: pixelChromeFont,
  fontSize: 16,
  fontWeight: 700,
  letterSpacing: "0.06em",
  lineHeight: 0.9,
  textTransform: "uppercase",
};

const metricValueStyle: CSSProperties = {
  color: signalPalette.text,
  fontSize: 34,
  lineHeight: 0.9,
};

const navChipLabelStyle: CSSProperties = {
  fontFamily: pixelChromeFont,
  fontSize: 16,
  fontWeight: 700,
  letterSpacing: "0.06em",
  lineHeight: 0.9,
  textTransform: "uppercase",
};

const navChipCountStyle: CSSProperties = {
  fontFamily: pixelChromeFont,
  fontSize: 16,
  fontWeight: 800,
  lineHeight: 0.9,
  marginLeft: "auto",
};

const denseBlockHeaderStyle: CSSProperties = {
  alignItems: "baseline",
  display: "flex",
  gap: 8,
  justifyContent: "space-between",
};

const denseBlockLabelStyle: CSSProperties = {
  fontFamily: "var(--signal-ui-font-ui)",
  fontSize: 10,
  fontWeight: 700,
  letterSpacing: "0.16em",
  textTransform: "uppercase",
};

const denseBlockMetaStyle: CSSProperties = {
  color: "rgba(245, 245, 240, 0.54)",
  fontFamily: pixelChromeFont,
  fontSize: 16,
  fontWeight: 700,
  lineHeight: 0.9,
  textTransform: "uppercase",
};

const denseBlockCopyStyle: CSSProperties = {
  color: "rgba(245, 245, 240, 0.88)",
  fontFamily: "var(--signal-ui-font-ui)",
  fontSize: 12,
  lineHeight: 1.45,
  margin: 0,
};

const sectionHeaderTextStyle: CSSProperties = {
  fontFamily: pixelChromeFont,
  fontSize: 16,
  fontWeight: 800,
  letterSpacing: "0.06em",
  lineHeight: 0.9,
  textTransform: "uppercase",
};

const footerStyle: CSSProperties = {
  alignItems: "center",
  background: "#090909",
  border: "1px solid rgba(245, 245, 240, 0.08)",
  display: "flex",
  flexWrap: "wrap",
  gap: 8,
  padding: 8,
};

const keylineStyle: CSSProperties = {
  alignItems: "center",
  display: "flex",
  gap: 8,
};

const keycapStyle: CSSProperties = {
  background: "#1b1b1b",
  border: "1px solid rgba(245, 245, 240, 0.12)",
  color: signalPalette.text,
  fontFamily: pixelChromeFont,
  fontSize: 16,
  fontWeight: 700,
  letterSpacing: "0.06em",
  lineHeight: 0.9,
  minWidth: 56,
  padding: "6px 8px",
  textAlign: "center",
};

const footerCopyStyle: CSSProperties = {
  color: "rgba(245, 245, 240, 0.72)",
  fontFamily: "var(--signal-ui-font-ui)",
  fontSize: 11,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
};
