import {
  AlertOutlined,
  ApiOutlined,
  AppstoreOutlined,
  BuildOutlined,
  ClockCircleOutlined,
  CodeOutlined,
  DatabaseOutlined,
  DeploymentUnitOutlined,
  ExperimentOutlined,
  FileTextOutlined,
  FolderOpenOutlined,
  MessageOutlined,
  RadarChartOutlined,
  SearchOutlined,
  ThunderboltOutlined,
  ToolOutlined,
} from "@ant-design/icons";

import type {
  WorkbenchChromeSceneDefinition,
  WorkbenchChromeScenario,
} from "./workbenchChromeTypes.js";

export const workbenchChromeScenes: Record<
  WorkbenchChromeScenario,
  WorkbenchChromeSceneDefinition
> = {
  "operator-console": {
    activityItems: [
      { icon: AppstoreOutlined, isActive: true, label: "Workbench" },
      { icon: FolderOpenOutlined, label: "Explorer" },
      { icon: SearchOutlined, label: "Search" },
      { count: "4", icon: MessageOutlined, label: "Threads" },
      { icon: DeploymentUnitOutlined, label: "Graph" },
      { icon: RadarChartOutlined, label: "Telemetry" },
    ],
    breadcrumbs: ["signal-ui", "src", "stories", "workbenchChrome", "WorkbenchChromeScene.tsx"],
    brandCode: "SG/IDE",
    brandName: "Operator Console",
    commandHint: "Jump to symbol, issue, agent, or command lane",
    commandKeyHint: "Cmd+K",
    dock: {
      entries: [
        {
          detail: "Imports resolve cleanly after the chrome split. No type drift in the scene graph.",
          label: "Typecheck",
          meta: "00 errors",
          tone: "success",
        },
        {
          detail: "The workbench shell is holding density without collapsing the editor viewport.",
          label: "Layout audit",
          meta: "stable",
          tone: "primary",
        },
        {
          detail: "Accent usage stays sparse enough to feel intentional instead of caffeinated.",
          label: "Visual restraint",
          meta: "green",
          tone: "violet",
        },
      ],
      tabs: [
        { isActive: true, label: "diagnostics", meta: "3" },
        { label: "terminal", meta: "1" },
        { label: "agents", meta: "2", tone: "violet" },
        { label: "ship checks", meta: "clean", tone: "success" },
      ],
    },
    editor: {
      chips: [
        { label: "focus lane", tone: "primary" },
        { label: "2 agents attached", tone: "violet" },
        { label: "typecheck clean", tone: "success" },
      ],
      description:
        "A quiet shell with a strong center of gravity. The chrome should tell the truth fast, then get out of the operator's way.",
      eyebrow: "Focused Workspace",
      footnotes: [
        { label: "owners", value: "ui-core / design-systems" },
        { label: "latency", tone: "primary", value: "42ms p95 command path" },
        { label: "drift", tone: "success", value: "0.2% visual delta" },
        { label: "agents", tone: "violet", value: "2 live threads" },
      ],
      lines: [
        {
          content: "export function stabilizeWorkbenchChrome(session: OperatorSession) {",
          number: "01",
        },
        {
          content: '  const focusLane = session.pin("developer-task");',
          number: "02",
        },
        {
          content: "  const shell = chromeMesh.compose({ density: \"tight\", noise: \"low\" });",
          marker: "change",
          number: "03",
          tone: "primary",
        },
        {
          content: "  shell.mount({ activityRail: true, inspector: \"contextual\", dock: \"persistent\" });",
          marker: "add",
          number: "04",
          tone: "success",
        },
        {
          content: "  shell.route(\"status\", { visibility: \"ambient\", priority: \"honest\" });",
          marker: "change",
          number: "05",
          tone: "primary",
        },
        {
          content: "  // Keep the interface quiet unless the operator is about to trip a wire.",
          number: "06",
          tone: "muted",
        },
        {
          content: '  shell.reject("marketing-shell");',
          marker: "callout",
          number: "07",
          tone: "warning",
        },
        {
          content: "  return shell.render({ accentBursts: \"surgical\", chromeWeight: \"recessed\" });",
          marker: "add",
          number: "08",
          tone: "success",
        },
        {
          content: "}",
          number: "09",
        },
      ],
      minimap: [
        { height: "18%", tone: "muted", top: "8%" },
        { height: "9%", tone: "primary", top: "18%" },
        { height: "12%", tone: "success", top: "30%" },
        { height: "8%", tone: "violet", top: "49%" },
        { height: "10%", tone: "warning", top: "64%" },
      ],
      title: "command-router.tsx",
    },
    inspectorPanels: [
      {
        description:
          "This shell should feel built for long editing sessions, not launch-day screenshots.",
        eyebrow: "Operator Context",
        items: [
          { label: "intent", tone: "primary", value: "make status ambient, never absent" },
          { label: "density", value: "compact chrome / generous task canvas" },
          { label: "motion", tone: "violet", value: "subtle pulse, no idle fireworks" },
        ],
        title: "Session posture",
        tone: "primary",
      },
      {
        description:
          "Developer-facing support systems stay docked close to the code instead of hiding behind modal detours.",
        eyebrow: "Automation Gate",
        items: [
          { label: "lint", tone: "success", value: "hot watcher attached" },
          { label: "snapshot", tone: "violet", value: "capture after visual pass" },
          { label: "handoff", value: "story-first prototype branch" },
        ],
        title: "Auxiliary systems",
        tone: "violet",
      },
      {
        description: "The shell keeps warnings legible without turning the whole frame into an alarm bell.",
        eyebrow: "Merge Horizon",
        items: [
          { label: "branch", tone: "primary", value: "codex/ide-ui-2099" },
          { label: "upstream", value: "41 commits behind main" },
          { label: "risk", tone: "warning", value: "visual QA still pending" },
        ],
        title: "Release edge",
        tone: "warning",
      },
    ],
    metrics: [
      { label: "p95 command", tone: "primary", value: "42ms" },
      { label: "watchers", tone: "violet", value: "18" },
      { label: "drift", tone: "success", value: "0.2%" },
    ],
    operatorLabel: "Belmonti // focus lane",
    primaryActionLabel: "Spawn agent",
    sidebar: {
      branch: "codex/ide-ui-2099",
      sections: [
        {
          items: [
            {
              icon: ThunderboltOutlined,
              isActive: true,
              label: "shell / workbench",
              meta: "active",
              tone: "primary",
            },
            { icon: DatabaseOutlined, label: "theme / palette mesh", meta: "stable", tone: "violet" },
            { icon: ApiOutlined, label: "story / pattern lab", meta: "watching", tone: "info" },
          ],
          title: "Pinned lanes",
        },
        {
          items: [
            { depth: 0, icon: FolderOpenOutlined, label: "src", meta: "open" },
            {
              depth: 1,
              icon: FolderOpenOutlined,
              isActive: true,
              label: "stories",
              meta: "focus",
              tone: "primary",
            },
            {
              depth: 2,
              icon: FileTextOutlined,
              label: "WorkbenchChrome.stories.tsx",
              meta: "new",
              tone: "primary",
            },
            {
              depth: 2,
              icon: FileTextOutlined,
              label: "workbenchChrome.css",
              meta: "dirty",
              tone: "warning",
            },
            { depth: 2, icon: FileTextOutlined, label: "workbenchChromeFixtures.ts", meta: "new" },
            { depth: 2, icon: FileTextOutlined, label: "WorkbenchChromeScene.tsx", meta: "dirty" },
          ],
          title: "Workspace",
        },
        {
          items: [
            { icon: MessageOutlined, label: "design / ergonomic pass", meta: "in flight", tone: "violet" },
            { icon: AlertOutlined, label: "panel density audit", meta: "queued", tone: "warning" },
          ],
          title: "Threads",
        },
      ],
      shortcuts: [
        { label: "agents", tone: "primary", value: "02 attached" },
        { label: "tests", tone: "success", value: "clean" },
        { label: "focus", tone: "violet", value: "chrome" },
      ],
      title: "Explorer",
      workspace: "signal-ui",
    },
    statusItemsLeft: [
      { label: "branch", tone: "primary", value: "codex/ide-ui-2099" },
      { label: "mode", tone: "violet", value: "story-driven" },
      { label: "runtime", tone: "success", value: "hot" },
    ],
    statusItemsRight: [
      { label: "watchers", value: "18" },
      { label: "tests", value: "pending visual qa" },
      { label: "focus", value: "workbench chrome" },
    ],
    tabs: [
      { isActive: true, isDirty: true, label: "WorkbenchChromeScene.tsx", meta: "design", tone: "primary" },
      { isDirty: true, label: "workbenchChrome.css", meta: "style" },
      { label: "workbenchChromeFixtures.ts", meta: "data", tone: "violet" },
      { label: "navigationChrome.css", meta: "reference" },
    ],
    tone: "primary",
  },
  "review-bay": {
    activityItems: [
      { icon: MessageOutlined, isActive: true, label: "Threads", count: "12" },
      { icon: SearchOutlined, label: "Search" },
      { icon: FolderOpenOutlined, label: "Changed files" },
      { icon: CodeOutlined, label: "Diff" },
      { icon: RadarChartOutlined, label: "Signals" },
      { icon: AlertOutlined, label: "Risks" },
    ],
    breadcrumbs: ["signal-ui", "pulls", "chrome-pass", "review-bay", "useReviewDiff.ts"],
    brandCode: "SG/REV",
    brandName: "Review Bay",
    commandHint: "Find thread, symbol, owner, or risky surface",
    commandKeyHint: "Cmd+Shift+P",
    dock: {
      entries: [
        {
          detail: "Two unresolved comments still point at density regressions in the sidebar cluster.",
          label: "Review threads",
          meta: "02 open",
          tone: "warning",
        },
        {
          detail: "Visual diffs stay localized to the new workbench files; older navigation stories remain untouched.",
          label: "Change blast radius",
          meta: "narrow",
          tone: "success",
        },
        {
          detail: "The new shell reads denser without becoming harder to scan. That is the whole trick.",
          label: "Ergonomic verdict",
          meta: "good",
          tone: "violet",
        },
      ],
      tabs: [
        { isActive: true, label: "threads", meta: "12", tone: "warning" },
        { label: "snapshots", meta: "1", tone: "violet" },
        { label: "owners", meta: "3" },
        { label: "checklist", meta: "queued" },
      ],
    },
    editor: {
      chips: [
        { label: "inline review", tone: "violet" },
        { label: "2 unresolved", tone: "warning" },
        { label: "owner mapped", tone: "success" },
      ],
      description:
        "Review tooling should keep context welded to the code. No bouncing between full-page cards like a confused Roomba.",
      eyebrow: "Diff Workspace",
      footnotes: [
        { label: "author", value: "codex" },
        { label: "lane", tone: "violet", value: "ui.chrome.review" },
        { label: "risk", tone: "warning", value: "sidebar density / tab readability" },
        { label: "resolution", tone: "success", value: "2 comments landed" },
      ],
      lines: [
        {
          content: "export function resolveReviewThreads(frame: ReviewFrame) {",
          number: "18",
        },
        {
          content: '  const densityBudget = frame.audit("workbench-density");',
          number: "19",
        },
        {
          content: "  frame.pinContext({ inspector: true, breadcrumbs: true, history: true });",
          marker: "add",
          number: "20",
          tone: "success",
        },
        {
          content: "  densityBudget.reject(frame.heroCopy);",
          marker: "callout",
          number: "21",
          tone: "warning",
        },
        {
          content: "  frame.overlayThreads({ placement: \"inline\", tone: \"recessed\" });",
          marker: "change",
          number: "22",
          tone: "violet",
        },
        {
          content: "  frame.emitStatus({ language: \"brief\", honesty: \"high\" });",
          marker: "change",
          number: "23",
          tone: "primary",
        },
        {
          content: "  return frame.commit();",
          marker: "add",
          number: "24",
          tone: "success",
        },
        {
          content: "}",
          number: "25",
        },
      ],
      minimap: [
        { height: "14%", tone: "muted", top: "10%" },
        { height: "10%", tone: "violet", top: "24%" },
        { height: "12%", tone: "warning", top: "40%" },
        { height: "10%", tone: "primary", top: "58%" },
        { height: "8%", tone: "success", top: "74%" },
      ],
      title: "useReviewDiff.ts",
    },
    inspectorPanels: [
      {
        description: "The right rail becomes a review cockpit: authorship, risk, and checkpoints in one glance.",
        eyebrow: "Review lattice",
        items: [
          { label: "owner", tone: "violet", value: "design systems" },
          { label: "threads", tone: "warning", value: "2 unresolved / 10 closed" },
          { label: "scope", value: "new story + workbench slices" },
        ],
        title: "Context mesh",
        tone: "violet",
      },
      {
        description: "Reviewers need the author's intent nearby or they start inventing fan fiction.",
        eyebrow: "Author intent",
        items: [
          { label: "goal", value: "task-first app chrome" },
          { label: "constraint", tone: "primary", value: "minimal but legible" },
          { label: "signature", tone: "success", value: "signal accents only where earned" },
        ],
        title: "Intent notes",
        tone: "primary",
      },
      {
        description: "Warnings stay visible, but the workspace does not turn into a caution-themed casino.",
        eyebrow: "Risk sweep",
        items: [
          { label: "contrast", tone: "success", value: "passing" },
          { label: "mobile stack", tone: "warning", value: "verify in browser" },
          { label: "snapshot", tone: "violet", value: "capture after polish" },
        ],
        title: "Verification edge",
        tone: "warning",
      },
    ],
    metrics: [
      { label: "threads", tone: "warning", value: "12" },
      { label: "owners", tone: "violet", value: "03" },
      { label: "delta", tone: "success", value: "tight" },
    ],
    operatorLabel: "Belmonti // review sweep",
    primaryActionLabel: "Apply patch",
    sidebar: {
      branch: "codex/ide-ui-2099",
      sections: [
        {
          items: [
            { icon: MessageOutlined, isActive: true, label: "sidebar density", meta: "open", tone: "warning" },
            { icon: CodeOutlined, label: "tab readability", meta: "resolved", tone: "success" },
            { icon: RadarChartOutlined, label: "mobile stack", meta: "watch", tone: "violet" },
          ],
          title: "Open threads",
        },
        {
          items: [
            { icon: FileTextOutlined, label: "useReviewDiff.ts", meta: "+22 -6", tone: "warning" },
            { icon: FileTextOutlined, label: "workbenchChrome.css", meta: "+318", tone: "primary" },
            { icon: FileTextOutlined, label: "WorkbenchChromeScene.tsx", meta: "+41", tone: "violet" },
          ],
          title: "Hot files",
        },
        {
          items: [
            { icon: ToolOutlined, label: "ergonomic shell", meta: "approved", tone: "success" },
            { icon: ExperimentOutlined, label: "accent restraint", meta: "reviewing", tone: "violet" },
            { icon: BuildOutlined, label: "snapshot capture", meta: "queued", tone: "warning" },
          ],
          title: "Checkpoint ladder",
        },
      ],
      shortcuts: [
        { label: "open", tone: "warning", value: "02" },
        { label: "resolved", tone: "success", value: "10" },
        { label: "owners", tone: "violet", value: "03" },
      ],
      title: "Review Explorer",
      workspace: "chrome-pass / pr-2099",
    },
    statusItemsLeft: [
      { label: "review", tone: "violet", value: "inline" },
      { label: "focus", tone: "warning", value: "density" },
      { label: "snapshot", value: "pending" },
    ],
    statusItemsRight: [
      { label: "threads", value: "12" },
      { label: "blast radius", value: "narrow" },
      { label: "target", value: "patterns/workbench" },
    ],
    tabs: [
      { isActive: true, isDirty: true, label: "useReviewDiff.ts", meta: "diff", tone: "violet" },
      { label: "reviewThreads.ts", meta: "helper" },
      { label: "workbenchChrome.css", meta: "style", isDirty: true, tone: "warning" },
      { label: "snapshot.png", meta: "capture" },
    ],
    tone: "violet",
  },
  "release-bridge": {
    activityItems: [
      { icon: DeploymentUnitOutlined, isActive: true, label: "Ship lanes" },
      { icon: RadarChartOutlined, label: "Telemetry" },
      { icon: AlertOutlined, label: "Incidents", count: "1" },
      { icon: DatabaseOutlined, label: "State" },
      { icon: MessageOutlined, label: "Runbook" },
      { icon: ToolOutlined, label: "Fallbacks" },
    ],
    breadcrumbs: ["signal-ui", "ops", "release-bridge", "lane-budget.ts"],
    brandCode: "SG/OPS",
    brandName: "Release Bridge",
    commandHint: "Jump to lane, alert, runbook, or rollback control",
    commandKeyHint: "Cmd+Alt+K",
    dock: {
      entries: [
        {
          detail: "Release lane is green, but one mobile breakpoint still wants a human eyeball.",
          label: "Launch gate",
          meta: "at risk",
          tone: "warning",
        },
        {
          detail: "Storybook shell holds 60fps in the active scene with dock, inspector, and minimap online.",
          label: "Viewport health",
          meta: "solid",
          tone: "success",
        },
        {
          detail: "Rollback notes remain one click away because optimism is not a deployment strategy.",
          label: "Fallback posture",
          meta: "armed",
          tone: "primary",
        },
      ],
      tabs: [
        { isActive: true, label: "launch gate", meta: "1", tone: "warning" },
        { label: "telemetry", meta: "live", tone: "success" },
        { label: "runbook", meta: "ready" },
        { label: "rollback", meta: "armed", tone: "primary" },
      ],
    },
    editor: {
      chips: [
        { label: "ship window", tone: "warning" },
        { label: "rollback armed", tone: "primary" },
        { label: "telemetry live", tone: "success" },
      ],
      description:
        "A release shell should surface what matters immediately: route health, rollback posture, and the one panel that can still bite you.",
      eyebrow: "Launch Control",
      footnotes: [
        { label: "lane", tone: "warning", value: "ui.chrome.release" },
        { label: "window", value: "23m remaining" },
        { label: "fallback", tone: "primary", value: "warm" },
        { label: "slo", tone: "success", value: "99.94%" },
      ],
      lines: [
        {
          content: "export async function authorizeReleaseBridge(frame: ReleaseFrame) {",
          number: "31",
        },
        {
          content: "  const laneBudget = await frame.lockBudget(\"workbench-shell\");",
          number: "32",
        },
        {
          content: "  frame.mountTelemetry({ dock: true, inspector: \"release\" });",
          marker: "add",
          number: "33",
          tone: "success",
        },
        {
          content: "  frame.assert({ mobileStack: \"verified\", contrast: \"passing\" });",
          marker: "change",
          number: "34",
          tone: "primary",
        },
        {
          content: "  frame.warnIf({ visualQa: \"pending\" });",
          marker: "callout",
          number: "35",
          tone: "warning",
        },
        {
          content: "  return frame.dispatch({ rollback: \"armed\", narrative: \"brief\" });",
          marker: "change",
          number: "36",
          tone: "warning",
        },
        {
          content: "}",
          number: "37",
        },
      ],
      minimap: [
        { height: "16%", tone: "muted", top: "12%" },
        { height: "12%", tone: "success", top: "27%" },
        { height: "10%", tone: "primary", top: "46%" },
        { height: "11%", tone: "warning", top: "61%" },
      ],
      title: "lane-budget.ts",
    },
    inspectorPanels: [
      {
        description: "Ship decisions live on the right: no scavenger hunt during a release window.",
        eyebrow: "Launch envelope",
        items: [
          { label: "health", tone: "success", value: "99.94% slo" },
          { label: "hold", tone: "warning", value: "mobile stack visual qa" },
          { label: "rollback", tone: "primary", value: "armed + rehearsed" },
        ],
        title: "Release state",
        tone: "warning",
      },
      {
        description: "The runbook panel keeps real next actions visible instead of dumping them into a wiki graveyard.",
        eyebrow: "Runbook links",
        items: [
          { label: "smoke", value: "storybook / workbench chrome" },
          { label: "capture", tone: "violet", value: "playwright screenshot" },
          { label: "handoff", value: "attach artifact to PR" },
        ],
        title: "Flight notes",
        tone: "violet",
      },
      {
        description: "Fallback paths stay present but recessed. That is the mood for every good control room.",
        eyebrow: "Fallback mesh",
        items: [
          { label: "last good", tone: "success", value: "navigation chrome baseline" },
          { label: "delta", value: "new workbench story only" },
          { label: "blast radius", tone: "primary", value: "contained" },
        ],
        title: "Recovery posture",
        tone: "primary",
      },
    ],
    metrics: [
      { label: "window", tone: "warning", value: "23m" },
      { label: "slo", tone: "success", value: "99.94%" },
      { label: "rollback", tone: "primary", value: "armed" },
    ],
    operatorLabel: "Belmonti // ship bridge",
    primaryActionLabel: "Dispatch lane",
    sidebar: {
      branch: "codex/ide-ui-2099",
      sections: [
        {
          items: [
            { icon: DeploymentUnitOutlined, isActive: true, label: "ui.chrome.release", meta: "launch", tone: "warning" },
            { icon: RadarChartOutlined, label: "telemetry sweep", meta: "live", tone: "success" },
            { icon: ToolOutlined, label: "rollback rehearsal", meta: "armed", tone: "primary" },
          ],
          title: "Ship lanes",
        },
        {
          items: [
            { icon: AlertOutlined, label: "mobile breakpoint audit", meta: "pending", tone: "warning" },
            { icon: FileTextOutlined, label: "incident-runbook.md", meta: "ready" },
            { icon: ClockCircleOutlined, label: "window timer", meta: "23m" },
          ],
          title: "Blockers",
        },
        {
          items: [
            { icon: DatabaseOutlined, label: "story baseline", meta: "saved", tone: "success" },
            { icon: ApiOutlined, label: "artifact link", meta: "attach after capture", tone: "violet" },
            { icon: BuildOutlined, label: "typecheck", meta: "queue", tone: "primary" },
          ],
          title: "Flight deck",
        },
      ],
      shortcuts: [
        { label: "hold", tone: "warning", value: "01" },
        { label: "slo", tone: "success", value: "99.94%" },
        { label: "rollback", tone: "primary", value: "warm" },
      ],
      title: "Release Explorer",
      workspace: "ops / ship-control",
    },
    statusItemsLeft: [
      { label: "window", tone: "warning", value: "23m" },
      { label: "rollback", tone: "primary", value: "armed" },
      { label: "telemetry", tone: "success", value: "live" },
    ],
    statusItemsRight: [
      { label: "hold", value: "mobile visual qa" },
      { label: "artifact", value: "capture pending" },
      { label: "scope", value: "workbench chrome" },
    ],
    tabs: [
      { isActive: true, label: "lane-budget.ts", meta: "ops", tone: "warning" },
      { label: "incident-runbook.md", meta: "runbook" },
      { label: "workbenchChrome.css", meta: "style", isDirty: true, tone: "primary" },
      { label: "screenshot.png", meta: "artifact" },
    ],
    tone: "warning",
  },
};
