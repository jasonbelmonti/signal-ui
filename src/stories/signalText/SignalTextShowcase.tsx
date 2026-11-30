import { Card, Flex, Space, Typography } from "antd";

import { signalPalette } from "../../theme/signalTheme.js";
import {
  cardStyle,
  copyStyle,
  eyebrowStyle,
  heroStyle,
  inlineSignalStyle,
  overrideStyle,
  violetCardStyle,
  violetSignalStyle,
} from "./signalTextStoryStyles.js";

export function SignalTextShowcase() {
  return (
    <Flex vertical gap={24} style={{ maxWidth: 1200, margin: "0 auto" }}>
      <Card
        style={{
          background:
            "linear-gradient(135deg, rgba(192, 254, 4, 0.08), transparent 28%), #090909",
          borderColor: "rgba(192, 254, 4, 0.38)",
        }}
      >
        <Space direction="vertical" size={12}>
          <Typography.Text style={eyebrowStyle}>Motion Texture / Signal Type</Typography.Text>
          <Typography.Title level={1} className="signal-ui-signal-text" style={heroStyle}>
            GRID UPLINK ONLINE
          </Typography.Title>
          <Typography.Paragraph style={copyStyle}>
            Procedural scan grain and restrained flicker live in the shared theme stylesheet, so
            this stays an opt-in text treatment rather than a bespoke one-off effect.
          </Typography.Paragraph>
        </Space>
      </Card>

      <Flex gap={24} wrap="wrap" align="stretch">
        <Card title="Inline Usage" style={cardStyle}>
          <Space direction="vertical" size={10}>
            <Typography.Text style={eyebrowStyle}>Default Signal</Typography.Text>
            <Typography.Paragraph style={copyStyle}>
              Mission status:{" "}
              <Typography.Text className="signal-ui-signal-text" style={inlineSignalStyle}>
                GREEN-LINE STABLE
              </Typography.Text>
            </Typography.Paragraph>
            <Typography.Paragraph style={copyStyle}>
              Reduced-motion mode keeps the same tone, but freezes the shimmer instead of blinking
              at the viewer like a tiny cursed microwave.
            </Typography.Paragraph>
          </Space>
        </Card>

        <Card title="Scoped Override" style={cardStyle}>
          <Space direction="vertical" size={10}>
            <Typography.Text style={eyebrowStyle}>Local CSS Vars</Typography.Text>
            <Typography.Title level={2} className="signal-ui-signal-text" style={overrideStyle}>
              UPLINK FEED SYNCED
            </Typography.Title>
            <Typography.Paragraph style={copyStyle}>
              This example overrides only the local accent, glow, noise size, and flicker depth to
              prove the API can be customized per element without changing the base class.
            </Typography.Paragraph>
          </Space>
        </Card>

        <Card title="Violet Contrast Trial" style={violetCardStyle}>
          <Space direction="vertical" size={10}>
            <Typography.Text style={{ ...eyebrowStyle, color: signalPalette.accentViolet }}>
              Secondary Accent
            </Typography.Text>
            <Typography.Title level={2} className="signal-ui-signal-text" style={violetSignalStyle}>
              SLIPSTREAM WINDOW OPEN
            </Typography.Title>
            <Typography.Paragraph style={copyStyle}>
              This keeps lime as the interaction language and uses violet only as a display/event
              accent, which is the safest place to test whether it sharpens the system or muddies
              it.
            </Typography.Paragraph>
          </Space>
        </Card>
      </Flex>
    </Flex>
  );
}
