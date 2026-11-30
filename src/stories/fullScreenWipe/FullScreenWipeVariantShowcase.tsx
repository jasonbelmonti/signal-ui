import { Button, Space, Typography } from "antd";
import { useState } from "react";

import { FullScreenWipe } from "../../components/FullScreenWipe.js";
import type { FullScreenWipeProps, FullScreenWipeState } from "../../components/FullScreenWipe.js";
import { Panel } from "../../components/Panel.js";
import { SignalBackdrop } from "../../components/SignalBackdrop.js";
import { SignalButton } from "../../components/SignalButton.js";
import { SignalStatusTag } from "../../components/SignalStatusTag.js";
import { signalPalette } from "../../theme/signalTheme.js";
import {
  backdropStyle,
  eyebrowStyle,
  showcaseBodyStyle,
  showcaseCardStyle,
  showcaseCopyStyle,
  showcaseDockStyle,
  showcaseGridStyle,
  showcaseHeaderStyle,
  showcaseHeadlineStyle,
  showcaseInnerContentStyle,
  showcasePageStyle,
  showcasePreviewShellStyle,
  showcaseTitleStyle,
  showcaseViewportStyle,
  showcaseWipeStyle,
  storyGlowStyle,
} from "./fullScreenWipeStoryStyles.js";

type VariantPreviewTone = "primary" | "violet";

export function FullScreenWipeVariantShowcase() {
  return (
    <div style={showcasePageStyle}>
      <div style={showcaseHeaderStyle}>
        <Space size={[10, 10]} wrap>
          <SignalStatusTag tone="neutral">Variant showcase</SignalStatusTag>
          <SignalStatusTag tone="warning">flat iris</SignalStatusTag>
          <SignalStatusTag tone="info">procedural pixel</SignalStatusTag>
        </Space>
        <Typography.Paragraph style={showcaseCopyStyle}>
          Both wipe treatments are rendered here directly. The left study is the hard-edged
          diagonal shutter; the right study is the procedural pixel corruption pass.
        </Typography.Paragraph>
      </div>

      <div style={showcaseGridStyle}>
        <WipeVariantPreview
          accentColor={signalPalette.primary}
          coverColor="rgb(5 6 10 / 0.98)"
          label="Flat Color Iris"
          overlayLabel="Flat iris"
          tone="primary"
          variant="flat-iris"
        />
        <WipeVariantPreview
          accentColor={signalPalette.accentViolet}
          coverColor="rgb(6 4 10 / 0.98)"
          label="Procedural Pixel"
          overlayLabel="Procedural pixel"
          tone="violet"
          variant="procedural-pixel"
        />
      </div>
    </div>
  );
}

function WipeVariantPreview({
  accentColor,
  coverColor,
  label,
  overlayLabel,
  tone,
  variant,
}: {
  accentColor: string;
  coverColor: string;
  label: string;
  overlayLabel: string;
  tone: VariantPreviewTone;
  variant: NonNullable<FullScreenWipeProps["variant"]>;
}) {
  const [wipeState, setWipeState] = useState<FullScreenWipeState>("closed");
  const laneColor = accentColor;

  return (
    <Panel
      cutCornerPreset="tactical"
      frame="reticle"
      frameColor={laneColor}
      style={showcaseCardStyle}
      title={label}
    >
      <div style={showcasePreviewShellStyle}>
        <FullScreenWipe
          accentColor={accentColor}
          coverColor={coverColor}
          durationMs={940}
          overlayLabel={overlayLabel}
          state={wipeState}
          style={showcaseWipeStyle}
          variant={variant}
        >
          <div style={showcaseViewportStyle}>
            <SignalBackdrop
              animated
              height="100%"
              style={backdropStyle}
              telemetry={{
                activity: variant === "procedural-pixel" ? 0.58 : 0.34,
                alert: variant === "procedural-pixel" ? 0.22 : 0.06,
                focus: 0.48,
              }}
              tone={tone}
              variant="contour"
            />

            <div aria-hidden="true" style={storyGlowStyle(laneColor)} />

            <div style={showcaseInnerContentStyle}>
              <Space size={[8, 8]} wrap>
                <SignalStatusTag tone="neutral">{label}</SignalStatusTag>
                <SignalStatusTag tone={tone === "violet" ? "info" : "warning"}>
                  {wipeState === "open" ? "revealed" : "covered"}
                </SignalStatusTag>
              </Space>

              <div style={showcaseHeadlineStyle}>
                <Typography.Text style={eyebrowStyle}>Motion study</Typography.Text>
                <Typography.Title level={3} style={showcaseTitleStyle}>
                  {variant === "procedural-pixel"
                    ? "Pixelated corruption swallowing the viewport"
                    : "Diagonal shutters peeling off the frame"}
                </Typography.Title>
                <Typography.Paragraph style={showcaseBodyStyle}>
                  {variant === "procedural-pixel"
                    ? "This version leans into a dirty signal failure. The wipe edge is noisy, uneven, and lit like a failing display buffer."
                    : "This version is cleaner and more architectural. The panels behave like deliberate mechanical shutters instead of a rendered texture."}
                </Typography.Paragraph>
              </div>
            </div>
          </div>
        </FullScreenWipe>

        <Panel
          cutCornerPreset="architectural"
          frame="reticle"
          frameColor={laneColor}
          style={showcaseDockStyle}
          title="Controls"
        >
          <Space direction="vertical" size={10} style={{ width: "100%" }}>
            <Typography.Text style={eyebrowStyle}>Local preview</Typography.Text>
            <Space wrap size={[8, 8]}>
              <SignalButton
                onClick={() => {
                  setWipeState("open");
                }}
                tone={tone}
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
            </Space>
          </Space>
        </Panel>
      </div>
    </Panel>
  );
}
