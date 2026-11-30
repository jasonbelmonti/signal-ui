import { Button, Col, Row, Space, Typography } from "antd";
import type { Meta, StoryObj } from "@storybook/react-webpack5";
import { useState } from "react";

import { Panel } from "../components/Panel";
import { marathonDosPalette } from "../theme/marathonDosTheme";

const meta = {
  title: "Components/Panel",
  component: Panel,
  args: {
    title: "Signal Panel",
    cutCornerPreset: "tactical",
  },
  argTypes: {
    cutCornerPreset: {
      control: "inline-radio",
      options: ["tactical", "architectural"],
    },
    cutCorner: {
      control: "inline-radio",
      options: ["accent", "notch"],
    },
    cutCornerPlacement: {
      control: "select",
      options: ["top-left", "top-right", "bottom-left", "bottom-right"],
    },
    cutCornerSize: {
      control: {
        type: "range",
        min: 16,
        max: 40,
        step: 2,
      },
    },
    cutCornerColor: {
      control: "color",
    },
  },
  tags: ["autodocs"],
  render: (args) => (
    <div style={{ maxWidth: 540 }}>
      <Panel {...args}>
        <Space direction="vertical" size={10}>
          <Typography.Text style={eyebrowStyle}>Optional Panel Treatment</Typography.Text>
          <Typography.Paragraph style={{ margin: 0 }}>
            Presets give the system a shared diagonal vocabulary, while the raw cut-corner props
            still let you override placement, size, and color when a panel needs special handling.
          </Typography.Paragraph>
        </Space>
      </Panel>
    </div>
  ),
} satisfies Meta<typeof Panel>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const PresetPairs: Story = {
  render: () => (
    <Row gutter={[16, 16]}>
      <Col xs={24} md={12}>
        <Panel title="Tactical Preset" cutCornerPreset="tactical" style={{ height: "100%" }}>
          <Typography.Paragraph style={{ margin: 0 }}>
            Accent triangle at the top-right for operator tags, telemetry modules, and more active
            surfaces.
          </Typography.Paragraph>
        </Panel>
      </Col>
      <Col xs={24} md={12}>
        <Panel
          title="Architectural Preset"
          cutCornerPreset="architectural"
          cutCornerColor={marathonDosPalette.accentViolet}
          style={{ height: "100%" }}
        >
          <Typography.Paragraph style={{ margin: 0 }}>
            Notched lower corner for quieter structure, with an optional accent tint when the panel
            belongs to a special lane.
          </Typography.Paragraph>
        </Panel>
      </Col>
    </Row>
  ),
};

export const CornerRhythm: Story = {
  render: () => (
    <Row gutter={[16, 16]}>
      {cornerPanels.map((panel) => (
        <Col xs={24} md={12} key={`${panel.cutCorner}-${panel.cutCornerPlacement}`}>
          <Panel
            title={panel.title}
            cutCornerPreset={panel.cutCornerPreset}
            cutCorner={panel.cutCorner}
            cutCornerPlacement={panel.cutCornerPlacement}
            cutCornerColor={panel.cutCornerColor}
            style={{ height: "100%" }}
          >
            <Typography.Paragraph style={{ margin: 0 }}>
              {panel.copy}
            </Typography.Paragraph>
          </Panel>
        </Col>
      ))}
    </Row>
  ),
};

export const PixelReveal: Story = {
  render: () => <PixelRevealDemo />,
};

const eyebrowStyle = {
  display: "block",
  marginBottom: 6,
  color: marathonDosPalette.primary,
  fontSize: 11,
  letterSpacing: "0.16em",
  textTransform: "uppercase" as const,
};

const cornerPanels = [
  {
    title: "Top-Right Accent",
    cutCornerPreset: "tactical" as const,
    cutCorner: "accent" as const,
    cutCornerPlacement: "top-right" as const,
    cutCornerColor: marathonDosPalette.primary,
    copy: "Reads like a tactical tag bolted onto the panel frame.",
  },
  {
    title: "Top-Left Accent",
    cutCornerPreset: "tactical" as const,
    cutCorner: "accent" as const,
    cutCornerPlacement: "top-left" as const,
    cutCornerColor: marathonDosPalette.warning,
    copy: "Good when a stack needs a directional lean without changing the whole shape.",
  },
  {
    title: "Bottom-Right Notch",
    cutCornerPreset: "architectural" as const,
    cutCorner: "notch" as const,
    cutCornerPlacement: "bottom-right" as const,
    cutCornerColor: marathonDosPalette.primary,
    copy: "Feels more architectural than decorative and keeps the panel quieter.",
  },
  {
    title: "Bottom-Left Notch",
    cutCornerPreset: "architectural" as const,
    cutCorner: "notch" as const,
    cutCornerPlacement: "bottom-left" as const,
    cutCornerColor: marathonDosPalette.accentViolet,
    copy: "Lets violet behave like a special-state accent instead of a default token.",
  },
];

function PixelRevealDemo() {
  const [sequence, setSequence] = useState(0);

  return (
    <Space direction="vertical" size={16} style={{ width: "100%" }}>
      <Button onClick={() => setSequence((value) => value + 1)} type="primary">
        Retrigger field sync
      </Button>
      <Row gutter={[16, 16]}>
        <Col span={24}>
          <Panel
            key={`field-sync-${sequence}`}
            title="Field Sync"
            cutCornerPreset="tactical"
            pixelReveal
            pixelRevealBlendMode="normal"
            pixelRevealDurationMs={920}
            pixelRevealTone="primary"
            pixelRevealVariance="soft"
            style={{ minHeight: 180 }}
          >
            <Typography.Paragraph style={{ margin: 0 }}>
              The panel comes online through the same field language as the shell: scanlines, grid,
              blunt lime cells, then a quick settle back into the normal surface.
            </Typography.Paragraph>
          </Panel>
        </Col>
        {fieldSyncSupportPanels.map((panel) => (
          <Col xs={24} md={12} key={`${panel.title}-${sequence}`}>
            <Panel
              key={`${panel.title}-${sequence}`}
              title={panel.title}
              cutCornerPreset={panel.cutCornerPreset}
              cutCornerColor={panel.cutCornerColor}
              pixelReveal
              pixelRevealBlendMode={panel.pixelRevealBlendMode}
              pixelRevealDurationMs={panel.pixelRevealDurationMs}
              pixelRevealTone={panel.pixelRevealTone}
              pixelRevealVariance={panel.pixelRevealVariance}
              style={{ height: "100%" }}
            >
              <Typography.Paragraph style={{ margin: 0 }}>{panel.copy}</Typography.Paragraph>
            </Panel>
          </Col>
        ))}
      </Row>
    </Space>
  );
}

const fieldSyncSupportPanels = [
  {
    title: "Event Channel",
    cutCornerPreset: "architectural" as const,
    cutCornerColor: marathonDosPalette.accentViolet,
    pixelRevealBlendMode: "screen" as const,
    pixelRevealDurationMs: 1040,
    pixelRevealTone: "violet" as const,
    pixelRevealVariance: "high" as const,
    copy: "Same field behavior on the violet lane, pushed brighter so the event channel feels hotter without becoming a separate texture.",
  },
  {
    title: "Quiet Boot",
    cutCornerPreset: "tactical" as const,
    pixelRevealBlendMode: "normal" as const,
    pixelRevealDurationMs: 760,
    pixelRevealTone: "primary" as const,
    pixelRevealVariance: "none" as const,
    copy: "The restrained version. Less glow, fewer active cells, still clearly from the same procedural field family.",
  },
];
