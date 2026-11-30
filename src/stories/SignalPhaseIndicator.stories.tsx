import { Col, Row } from "antd";
import type { Meta, StoryObj } from "@storybook/react-webpack5";

import {
  SignalPhaseIndicator,
  type SignalPhaseIndicatorPhase,
} from "../components/SignalPhaseIndicator.js";

const primaryPhases: SignalPhaseIndicatorPhase[] = [
  {
    id: "scope",
    label: "Scope",
    status: "The request surface is locked and the output constraints are pinned.",
  },
  {
    id: "execute",
    label: "Execute",
    loading: true,
    progress: 68,
    status: "Tool runs and local edits are converging on the active diff.",
  },
  {
    id: "verify",
    label: "Verify",
    status: "Tests and type surfaces are staged behind the active lane.",
  },
  {
    id: "deliver",
    label: "Deliver",
    status: "Final packaging waits for the verification seal.",
  },
];

const violetPhases: SignalPhaseIndicatorPhase[] = [
  {
    id: "ingest",
    label: "Ingest",
    status: "New traces are already folded into the review buffer.",
  },
  {
    id: "triage",
    label: "Triage",
    status: "Severity clustering is frozen and ready for the handoff lane.",
  },
  {
    id: "remediate",
    label: "Remediate",
    loading: true,
    progress: 41,
    status: "Patch candidates are still being ranked against the live stack.",
  },
  {
    id: "soak",
    label: "Soak",
    status: "Canary telemetry remains queued behind the active fix lane.",
  },
  {
    id: "release",
    label: "Release",
    status: "Publication stays dormant until the soak window clears.",
  },
];

const meta = {
  title: "Components/SignalPhaseIndicator",
  component: SignalPhaseIndicator,
  args: {
    eyebrow: "Agent Workflow",
    title: "Coordinate execution envelope",
    description:
      "High-level workflow tracker for sequential agent phases where you want the active step, the trail behind it, and the quiet queue ahead of it all visible at once.",
    currentPhase: "execute",
    phases: primaryPhases,
    status: "phase 02 / 04",
    tone: "primary",
  },
  argTypes: {
    currentPhase: {
      control: "inline-radio",
      options: primaryPhases.map((phase) => phase.id),
    },
    tone: {
      control: "inline-radio",
      options: ["primary", "violet"],
    },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof SignalPhaseIndicator>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const DualLanes: Story = {
  render: () => (
    <Row gutter={[16, 16]}>
      <Col xs={24}>
        <SignalPhaseIndicator
          currentPhase="execute"
          description="The primary lane leans into active execution and keeps the next verification hop visible without flattening everything into a boring wizard bar."
          eyebrow="Primary Lane"
          phases={primaryPhases}
          reveal="holographic"
          revealIntro="point"
          status="phase 02 / 04"
          title="Coordinate execution envelope"
        />
      </Col>

      <Col xs={24}>
        <SignalPhaseIndicator
          currentPhase="remediate"
          description="The violet lane reads like a side-channel operation: distinct enough to feel separate, still unmistakably part of the same signal stack."
          eyebrow="Secondary Lane"
          phases={violetPhases}
          reveal="holographic"
          revealIntro="point"
          status="phase 03 / 05"
          title="Stabilize anomaly response lane"
          tone="violet"
        />
      </Col>
    </Row>
  ),
};
