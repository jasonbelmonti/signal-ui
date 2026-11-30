import { Card, Flex, Space, Typography } from "antd";

import {
  type SignalTextTone,
  buildSignalTextStyle,
  copyStyle,
  eyebrowStyle,
  getPlaygroundCardStyle,
  signalTonePresets,
} from "./signalTextStoryStyles.js";

export interface SignalTextPlaygroundProps {
  text: string;
  tone: SignalTextTone;
  fontSize: number;
  letterSpacing: number;
  noiseSize: number;
  noiseOpacity: number;
  scanOpacity: number;
  flickerDepth: number;
  sweepSpeed: number;
  noiseSpeed: number;
  flickerSpeed: number;
}

export function SignalTextPlayground({
  text,
  tone,
  fontSize,
  letterSpacing,
  noiseSize,
  noiseOpacity,
  scanOpacity,
  flickerDepth,
  sweepSpeed,
  noiseSpeed,
  flickerSpeed,
}: SignalTextPlaygroundProps) {
  const tonePreset = signalTonePresets[tone];
  const previewStyle = buildSignalTextStyle({
    accent: tonePreset.accent,
    flickerDepth,
    flickerSpeed,
    fontSize,
    glow: tonePreset.glow,
    letterSpacing,
    noiseOpacity,
    noiseSize,
    noiseSpeed,
    scanOpacity,
    sweepSpeed,
  });
  const inlinePreviewStyle = buildSignalTextStyle({
    accent: tonePreset.accent,
    flickerDepth,
    flickerSpeed,
    fontSize: 15,
    glow: tonePreset.glow,
    letterSpacing: 0.12,
    noiseOpacity,
    noiseSize,
    noiseSpeed,
    scanOpacity,
    sweepSpeed,
  });

  return (
    <Flex vertical gap={24} style={{ maxWidth: 980, margin: "0 auto" }}>
      <Card style={getPlaygroundCardStyle(tonePreset.border, tonePreset.rim)}>
        <Space direction="vertical" size={16}>
          <Typography.Text style={{ ...eyebrowStyle, color: tonePreset.accent }}>
            Live Playground
          </Typography.Text>
          <Typography.Title level={2} style={{ margin: 0 }}>
            Tune the shared signal-text variables in-place
          </Typography.Title>
          <Typography.Paragraph style={copyStyle}>
            Controls drive the same class and CSS custom properties used by the showcase samples,
            so this is a faster way to judge intensity, cadence, and readability than repeatedly
            editing stylesheet constants and hoping the browser forgives you.
          </Typography.Paragraph>
          <span className="signal-ui-signal-text" style={previewStyle}>
            {text}
          </span>
          <Typography.Paragraph style={copyStyle}>
            Inline preview:{" "}
            <Typography.Text className="signal-ui-signal-text" style={inlinePreviewStyle}>
              SIGNAL FEED LOCKED
            </Typography.Text>
          </Typography.Paragraph>
        </Space>
      </Card>
    </Flex>
  );
}
