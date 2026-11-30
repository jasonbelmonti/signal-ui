import type { Meta, StoryObj } from "@storybook/react-webpack5";

import { WorkbenchChromeScene } from "./workbenchChrome/WorkbenchChromeScene.js";
import "./workbenchChrome/workbenchChrome.css";

const meta = {
  title: "Patterns/Workbench Chrome",
  component: WorkbenchChromeScene,
  args: {
    scenario: "operator-console",
  },
  argTypes: {
    scenario: {
      control: "select",
      options: ["operator-console", "review-bay", "release-bridge"],
    },
  },
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof WorkbenchChromeScene>;

export default meta;

type Story = StoryObj<typeof meta>;

export const OperatorConsole: Story = {};

export const ReviewBay: Story = {
  args: {
    scenario: "review-bay",
  },
};

export const ReleaseBridge: Story = {
  args: {
    scenario: "release-bridge",
  },
};
