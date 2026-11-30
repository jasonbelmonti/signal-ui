import { Button, Flex, Space, Typography } from "antd";
import { useEffect, useState } from "react";

import { FullScreenWipe } from "../../components/FullScreenWipe.js";
import type { FullScreenWipeProps, FullScreenWipeState } from "../../components/FullScreenWipe.js";
import { Panel } from "../../components/Panel.js";
import { SignalBackdrop } from "../../components/SignalBackdrop.js";
import { SignalButton } from "../../components/SignalButton.js";
import { SignalHeaderLockup } from "../../components/SignalHeaderLockup.js";
import { SignalStatusTag } from "../../components/SignalStatusTag.js";
import { signalPalette } from "../../theme/signalTheme.js";
import {
  backdropStyle,
  contentStyle,
  controlPanelStyle,
  copyStyle,
  demoShellStyle,
  externalControlDockStyle,
  eyebrowStyle,
  heroStyle,
  metricPanelStyle,
  storyGlowStyle,
  viewportStyle,
} from "./fullScreenWipeStoryStyles.js";

export function FullScreenWipeDemo({
  accentColor,
  coverColor,
  durationMs = 140,
  overlayLabel,
  state = "open",
  variant = "flat-iris",
}: FullScreenWipeProps) {
  const [wipeState, setWipeState] = useState<FullScreenWipeState>(state);
  const [autoCycle, setAutoCycle] = useState(false);

  useEffect(() => {
    setWipeState(state);
  }, [state]);

  useEffect(() => {
    if (!autoCycle) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setWipeState((currentState) => (currentState === "open" ? "closed" : "open"));
    }, Math.max(durationMs + 900, 1800));

    return () => {
      window.clearInterval(intervalId);
    };
  }, [autoCycle, durationMs]);

  const titleTone = variant === "procedural-pixel" ? "display-secondary" : "display";
  const laneColor = accentColor ?? signalPalette.primary;
  const laneLabel = variant === "procedural-pixel" ? "Procedural Pixel" : "Flat Color Iris";

  return (
    <div style={demoShellStyle}>
      <FullScreenWipe
        accentColor={accentColor}
        coverColor={coverColor}
        durationMs={durationMs}
        overlayLabel={overlayLabel}
        state={wipeState}
        variant={variant}
      >
        <div style={viewportStyle}>
          <SignalBackdrop
            animated
            className="signal-ui-full-screen-wipe-story__backdrop"
            height="100%"
            style={backdropStyle}
            telemetry={{
              activity: variant === "procedural-pixel" ? 0.58 : 0.36,
              alert: variant === "procedural-pixel" ? 0.2 : 0.08,
              focus: 0.52,
            }}
            tone={variant === "procedural-pixel" ? "violet" : "primary"}
            variant="contour"
          />

          <div aria-hidden="true" style={storyGlowStyle(laneColor)} />

          <div style={contentStyle}>
            <Flex align="flex-start" justify="space-between" gap={16} wrap>
              <Space size={[10, 10]} wrap>
                <SignalStatusTag tone="neutral">{laneLabel}</SignalStatusTag>
                <SignalStatusTag tone={variant === "procedural-pixel" ? "info" : "warning"}>
                  {wipeState === "open" ? "content revealed" : "screen occluded"}
                </SignalStatusTag>
              </Space>

              <Panel
                cutCornerPreset="tactical"
                frame="reticle"
                frameColor={laneColor}
                style={controlPanelStyle}
                title="Motion readout"
              >
                <Space direction="vertical" size={12} style={{ width: "100%" }}>
                  <Typography.Text style={eyebrowStyle}>Prototype behavior</Typography.Text>
                  <Typography.Paragraph style={copyStyle}>
                    The flat iris is the cleaner, more graphic shutter. The procedural pixel
                    variant behaves like a contaminated display buffer swallowing the view.
                  </Typography.Paragraph>
                </Space>
              </Panel>
            </Flex>

            <div style={heroStyle}>
              <SignalHeaderLockup
                accentLabel={`${laneLabel} transition`}
                accentTone={variant === "procedural-pixel" ? "violet" : "primary"}
                description="The same full-viewport shell can either split into hard diagonal shutters or resolve into a low-resolution pixel mask. This is prototype territory: the point is motion character, not API ceremony."
                eyebrow="Transition lab"
                title="Screen wipe studies with two very different kinds of attitude"
                titleFont={titleTone}
                titleLevel={1}
              >
                <Space wrap size={[12, 12]}>
                  <SignalButton
                    onClick={() => {
                      setWipeState((currentState) => (currentState === "open" ? "closed" : "open"));
                    }}
                    tone={variant === "procedural-pixel" ? "violet" : "primary"}
                  >
                    Toggle wipe
                  </SignalButton>
                  <Button ghost>Stage launch</Button>
                </Space>
              </SignalHeaderLockup>
            </div>

            <Flex align="stretch" gap={18} wrap>
              <Panel
                cutCornerPreset="tactical"
                frame="reticle"
                frameColor={laneColor}
                style={metricPanelStyle}
                title="Intent"
              >
                <Space direction="vertical" size={10}>
                  <Typography.Text style={eyebrowStyle}>Visual role</Typography.Text>
                  <Typography.Paragraph style={copyStyle}>
                    Full-screen wipe motions should read like system intent, not just decorative
                    loading. One feels like armored shutters; the other feels like a display fault
                    gaining control of the frame.
                  </Typography.Paragraph>
                </Space>
              </Panel>

              <Panel
                cutCornerPreset="architectural"
                frame="reticle"
                frameColor={laneColor}
                style={metricPanelStyle}
                title="Tuning targets"
              >
                <Space direction="vertical" size={10}>
                  <Typography.Text style={eyebrowStyle}>Next pass</Typography.Text>
                  <Typography.Paragraph style={copyStyle}>
                    If this direction holds, the next pass is timing polish, tone presets, and a
                    cleaner public API. If it does not, we learned that before shipping a dramatic
                    rectangle with confidence.
                  </Typography.Paragraph>
                </Space>
              </Panel>
            </Flex>
          </div>
        </div>
      </FullScreenWipe>

      <Panel
        cutCornerPreset="tactical"
        frame="reticle"
        frameColor={laneColor}
        style={externalControlDockStyle}
        title="Motion rail"
      >
        <Space direction="vertical" size={12} style={{ width: "100%" }}>
          <Typography.Text style={eyebrowStyle}>Always-on controls</Typography.Text>
          <Space wrap size={[10, 10]}>
            <SignalButton
              onClick={() => {
                setWipeState("open");
              }}
              tone={variant === "procedural-pixel" ? "violet" : "primary"}
            >
              Open
            </SignalButton>
            <Button
              onClick={() => {
                setWipeState("closed");
              }}
              type={wipeState === "closed" ? "primary" : "default"}
            >
              Close
            </Button>
            <Button
              onClick={() => {
                setAutoCycle((currentValue) => !currentValue);
              }}
            >
              {autoCycle ? "Stop cycle" : "Auto cycle"}
            </Button>
          </Space>
          <Typography.Paragraph style={copyStyle}>
            This dock sits above the wipe so the story cannot trap itself like a smart lock with a
            brick for a keypad.
          </Typography.Paragraph>
        </Space>
      </Panel>
    </div>
  );
}
