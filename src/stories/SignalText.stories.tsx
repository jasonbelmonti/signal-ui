import type { Meta, StoryObj } from "@storybook/react-webpack5";
import { SignalTextPlayground } from "./signalText/SignalTextPlayground.js";
import { SignalTextShowcase } from "./signalText/SignalTextShowcase.js";
import { signalTextToneOptions } from "./signalText/signalTextStoryStyles.js";

const meta = {
  title: "Lab/Signal Text",
  component: SignalTextPlayground,
  args: {
    text: "GRID UPLINK ONLINE",
    tone: "primary",
    fontSize: 64,
    letterSpacing: 0.12,
    noiseSize: 72,
    noiseOpacity: 0.24,
    scanOpacity: 0.18,
    flickerDepth: 0.075,
    sweepSpeed: 1900,
    noiseSpeed: 240,
    flickerSpeed: 640,
  },
  argTypes: {
    tone: {
      control: "inline-radio",
      options: signalTextToneOptions,
    },
    fontSize: {
      control: {
        type: "range",
        min: 18,
        max: 96,
        step: 1,
      },
    },
    letterSpacing: {
      control: {
        type: "range",
        min: 0.04,
        max: 0.3,
        step: 0.01,
      },
    },
    noiseSize: {
      control: {
        type: "range",
        min: 24,
        max: 160,
        step: 1,
      },
    },
    noiseOpacity: {
      control: {
        type: "range",
        min: 0,
        max: 0.4,
        step: 0.01,
      },
    },
    scanOpacity: {
      control: {
        type: "range",
        min: 0,
        max: 0.4,
        step: 0.01,
      },
    },
    flickerDepth: {
      control: {
        type: "range",
        min: 0,
        max: 0.2,
        step: 0.005,
      },
    },
    sweepSpeed: {
      control: {
        type: "range",
        min: 400,
        max: 4000,
        step: 50,
      },
    },
    noiseSpeed: {
      control: {
        type: "range",
        min: 80,
        max: 1000,
        step: 20,
      },
    },
    flickerSpeed: {
      control: {
        type: "range",
        min: 120,
        max: 1600,
        step: 20,
      },
    },
  },
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  render: () => <SignalTextShowcase />,
} satisfies Meta<typeof SignalTextPlayground>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => <SignalTextPlayground {...args} />,
};

export const DefaultSignalText: Story = {};
