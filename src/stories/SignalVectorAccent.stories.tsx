import type { Meta, StoryObj } from "@storybook/react-webpack5";
import { Button, Space } from "antd";
import type { CSSProperties } from "react";

import { SignalButton } from "../components/SignalButton.js";
import { SignalHeaderLockup } from "../components/SignalHeaderLockup.js";
import { SignalStatusTag } from "../components/SignalStatusTag.js";
import { SignalVectorAccent } from "../components/SignalVectorAccent.js";

const meta = {
  title: "Components/SignalVectorAccent",
  component: SignalVectorAccent,
  parameters: {
    layout: "fullscreen",
  },
  args: {
    animated: true,
    height: 380,
    intensity: "medium",
    tone: "primary",
    variant: "hero-sweep",
  },
  argTypes: {
    intensity: {
      control: "select",
      options: ["low", "medium", "high"],
    },
    tone: {
      control: "select",
      options: ["primary", "violet"],
    },
    variant: {
      control: "radio",
      options: ["hero-sweep"],
    },
  },
  tags: ["autodocs"],
  render: (args) => (
    <div style={viewportStyle}>
      <div style={surfaceWrapStyle}>
        <SignalVectorAccent {...args}>
          <div style={surfaceContentStyle}>
            <SignalHeaderLockup
              accentLabel="Paper.js vector prototype"
              accentTone={args.tone === "violet" ? "violet" : "primary"}
              aside={
                <Space wrap size={[8, 8]}>
                  <SignalStatusTag context="status" value="vector_ready" />
                  <SignalStatusTag context="provider" tone={args.tone === "violet" ? "info" : "neutral"}>
                    flat contour sweep
                  </SignalStatusTag>
                </Space>
              }
              description="A broad, flat-color hero accent with sweep motion, contour lanes, and orbit rings. The goal is to feel like instrumentation wrapped around the content instead of a background trying to become the lead singer."
              eyebrow="Hero Surface"
              title="Mission frame with Paper.js motion"
              titleFont={args.tone === "violet" ? "display-secondary" : "display"}
              titleLevel={1}
            >
              <Space wrap size={[12, 12]}>
                <SignalButton tone={args.tone === "violet" ? "violet" : "primary"}>
                  Arm uplink
                </SignalButton>
                <Button ghost>Inspect trace lanes</Button>
              </Space>
            </SignalHeaderLockup>
          </div>
        </SignalVectorAccent>
      </div>
    </div>
  ),
} satisfies Meta<typeof SignalVectorAccent>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const VioletTone: Story = {
  args: {
    intensity: "high",
    tone: "violet",
  },
};

const viewportStyle: CSSProperties = {
  minHeight: "100vh",
  padding: "clamp(24px, 4vw, 48px)",
  background:
    "radial-gradient(circle at top, rgba(192, 254, 4, 0.08), transparent 28%), linear-gradient(180deg, rgba(255, 255, 255, 0.02), transparent 24%), #020202",
};

const surfaceWrapStyle: CSSProperties = {
  maxWidth: 1280,
  margin: "0 auto",
};

const surfaceContentStyle: CSSProperties = {
  minHeight: 380,
  padding: "clamp(28px, 4vw, 48px)",
  display: "flex",
  alignItems: "flex-end",
};
