import type { ButtonProps } from "antd";
import type { ReactNode } from "react";

export type SignalButtonTone = "primary" | "violet";
export type SignalButtonColor = [number, number, number] | string;
export type SignalButtonPayoffEffect = "none" | "vector-burst";

export interface SignalButtonProps extends Omit<ButtonProps, "icon"> {
  cooldownPercent?: number;
  fillPercent?: number;
  edgeWidth?: number | string;
  icon?: ReactNode;
  payoffEffect?: SignalButtonPayoffEffect;
  pulseBurst?: number;
  rewardColor?: SignalButtonColor;
  tone?: SignalButtonTone;
  wakePercent?: number;
}
