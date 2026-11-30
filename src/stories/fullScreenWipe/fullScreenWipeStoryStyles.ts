import type { CSSProperties } from "react";

import type { SignalBackdropStyle } from "../../components/SignalBackdrop.js";

export const demoShellStyle: CSSProperties = {
  position: "relative",
  minHeight: "100vh",
};

export const showcasePageStyle: CSSProperties = {
  minHeight: "100vh",
  padding: "clamp(1rem, 3vw, 2rem)",
  background:
    "radial-gradient(circle at top, rgba(192, 254, 4, 0.08), transparent 26%), #020202",
};

export const showcaseHeaderStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "0.8rem",
  maxWidth: "52rem",
  marginBottom: "1.5rem",
};

export const showcaseCopyStyle: CSSProperties = {
  margin: 0,
  maxWidth: "44rem",
};

export const showcaseGridStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
  gap: "1rem",
  alignItems: "stretch",
};

export const showcaseCardStyle: CSSProperties = {
  height: "100%",
  background: "rgba(0, 0, 0, 0.46)",
};

export const showcasePreviewShellStyle: CSSProperties = {
  position: "relative",
  minHeight: 560,
};

export const showcaseWipeStyle: CSSProperties = {
  minHeight: 520,
};

export const showcaseViewportStyle: CSSProperties = {
  position: "relative",
  minHeight: 520,
  overflow: "hidden",
  background:
    "radial-gradient(circle at top, rgba(192, 254, 4, 0.08), transparent 34%), #020202",
};

export const showcaseInnerContentStyle: CSSProperties = {
  position: "relative",
  zIndex: 1,
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  minHeight: 520,
  padding: "1.2rem",
};

export const showcaseHeadlineStyle: CSSProperties = {
  maxWidth: "24rem",
  display: "flex",
  flexDirection: "column",
  gap: "0.7rem",
};

export const showcaseTitleStyle: CSSProperties = {
  margin: 0,
  color: "var(--signal-ui-text)",
};

export const showcaseBodyStyle: CSSProperties = {
  margin: 0,
  maxWidth: "34ch",
};

export const showcaseDockStyle: CSSProperties = {
  position: "absolute",
  left: "1rem",
  right: "1rem",
  bottom: "1rem",
  zIndex: 4,
  background: "rgba(0, 0, 0, 0.72)",
  backdropFilter: "blur(12px)",
};

export const viewportStyle: CSSProperties = {
  position: "relative",
  minHeight: "100vh",
  overflow: "hidden",
  background:
    "radial-gradient(circle at top, rgba(192, 254, 4, 0.08), transparent 34%), #020202",
};

export const backdropStyle: SignalBackdropStyle = {
  position: "absolute",
  inset: 0,
};

export const contentStyle: CSSProperties = {
  position: "relative",
  zIndex: 1,
  display: "flex",
  flexDirection: "column",
  gap: "2rem",
  minHeight: "100vh",
  padding: "clamp(1.25rem, 3vw, 2.75rem)",
};

export const heroStyle: CSSProperties = {
  maxWidth: "min(58rem, 100%)",
  paddingTop: "clamp(1rem, 4vw, 4rem)",
};

export const controlPanelStyle: CSSProperties = {
  width: "min(28rem, 100%)",
  minWidth: "min(100%, 20rem)",
  background: "rgba(0, 0, 0, 0.54)",
};

export const externalControlDockStyle: CSSProperties = {
  position: "absolute",
  top: "clamp(1rem, 2.2vw, 1.75rem)",
  right: "clamp(1rem, 2.2vw, 1.75rem)",
  zIndex: 4,
  width: "min(30rem, calc(100vw - 2rem))",
  background: "rgba(0, 0, 0, 0.74)",
  backdropFilter: "blur(12px)",
};

export const metricPanelStyle: CSSProperties = {
  flex: "1 1 18rem",
  minHeight: 200,
  background: "rgba(0, 0, 0, 0.5)",
};

export const eyebrowStyle: CSSProperties = {
  color: "var(--signal-ui-muted)",
  fontSize: "0.74rem",
  letterSpacing: "0.16em",
  textTransform: "uppercase",
};

export const copyStyle: CSSProperties = {
  margin: 0,
  maxWidth: "42ch",
};

export function storyGlowStyle(color: string): CSSProperties {
  return {
    position: "absolute",
    inset: "-10%",
    background: `radial-gradient(circle at top left, ${color}22, transparent 24%)`,
    filter: "blur(24px)",
    pointerEvents: "none",
  };
}
