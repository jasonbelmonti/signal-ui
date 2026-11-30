import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { FullScreenWipe } from "../components/FullScreenWipe.js";
import { signalPalette } from "../theme/signalTheme.js";
import { FullScreenWipeDemo } from "./fullScreenWipe/FullScreenWipeDemo.js";
import { FullScreenWipeVariantShowcase } from "./fullScreenWipe/FullScreenWipeVariantShowcase.js";

const meta = {
  title: "Lab/Full Screen Wipe",
  component: FullScreenWipe,
  parameters: {
    layout: "fullscreen",
  },
  args: {
    accentColor: signalPalette.primary,
    coverColor: "rgb(5 6 10 / 0.98)",
    durationMs: 140,
    overlayLabel: "Screen wipe prototype",
    state: "open",
    variant: "flat-iris",
  },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["flat-iris", "procedural-pixel"],
    },
    state: {
      control: "inline-radio",
      options: ["open", "closed"],
    },
    accentColor: {
      control: "color",
    },
    coverColor: {
      control: "color",
    },
    durationMs: {
      control: {
        type: "range",
        min: 320,
        max: 1600,
        step: 20,
      },
    },
  },
  render: (args) => <FullScreenWipeDemo {...args} />,
  tags: ["autodocs"],
} satisfies Meta<typeof FullScreenWipe>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const VariantShowcase: Story = {
  render: () => <FullScreenWipeVariantShowcase />,
};

export const FlatColorIris: Story = {
  args: {
    overlayLabel: "Flat iris",
    state: "closed",
    variant: "flat-iris",
  },
};

export const ProceduralPixel: Story = {
  args: {
    accentColor: signalPalette.accentViolet,
    coverColor: "rgb(6 4 10 / 0.98)",
    overlayLabel: "Procedural pixel",
    state: "closed",
    variant: "procedural-pixel",
  },
};
