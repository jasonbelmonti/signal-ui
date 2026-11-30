import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from "react";
import { useEffect, useRef } from "react";

import { joinClassNames } from "../utils/joinClassNames.js";

export type SignalVectorAccentIntensity = "low" | "medium" | "high";
export type SignalVectorAccentTone = "primary" | "violet";
export type SignalVectorAccentVariant = "hero-sweep";

type SignalVectorAccentStyle = CSSProperties &
  Record<`--signal-ui-vector-accent-${string}`, string | number>;

export interface SignalVectorAccentProps
  extends Omit<ComponentPropsWithoutRef<"div">, "style"> {
  animated?: boolean;
  children?: ReactNode;
  height?: number | string;
  intensity?: SignalVectorAccentIntensity;
  style?: SignalVectorAccentStyle;
  tone?: SignalVectorAccentTone;
  variant?: SignalVectorAccentVariant;
}

type PaperNamespace = typeof import("paper");

type VectorAccentColors = {
  fillStrong: string;
  fillSoft: string;
  frame: string;
  glow: string;
  marker: string;
  solid: string;
  strokeSoft: string;
  strokeStrong: string;
};

type SceneInstance = {
  animate: ((time: number) => void) | null;
};

type IntensityTuning = {
  beamRange: number;
  beamSpeed: number;
  drift: number;
  orbitSpeed: number;
};

const primaryRgbFallback = [192, 254, 4] as const;
const violetRgbFallback = [159, 77, 255] as const;

export function SignalVectorAccent({
  animated = true,
  children,
  className,
  height = 360,
  intensity = "medium",
  style,
  tone = "primary",
  variant = "hero-sweep",
  ...props
}: SignalVectorAccentProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rootStyle: SignalVectorAccentStyle = {
    "--signal-ui-vector-accent-height":
      typeof height === "number" ? `${height}px` : height,
    ...style,
  };

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;

    if (!root || !canvas || typeof window === "undefined") {
      return;
    }

    let cancelled = false;
    let paperScope: InstanceType<PaperNamespace["PaperScope"]> | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let frameRequestId = 0;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderAnimated = animated && !prefersReducedMotion;

    const renderScene = () => {
      if (!paperScope || cancelled) {
        return;
      }

      const bounds = root.getBoundingClientRect();
      const width = Math.max(1, Math.round(bounds.width));
      const heightPx = Math.max(1, Math.round(bounds.height));

      if (canvas.width !== width) {
        canvas.width = width;
      }

      if (canvas.height !== heightPx) {
        canvas.height = heightPx;
      }

      paperScope.view.viewSize = new paperScope.Size(width, heightPx);
      paperScope.project.clear();

      const scene = createVectorAccentScene(paperScope, {
        animated: renderAnimated,
        colors: resolveVectorAccentColors(root, tone),
        height: heightPx,
        intensity,
        variant,
        width,
      });

      paperScope.view.onFrame = scene.animate
        ? ({ time }: { time: number }) => {
            scene.animate?.(time);
          }
        : null;
      paperScope.view.update();
    };

    const queueRender = () => {
      if (frameRequestId) {
        return;
      }

      frameRequestId = window.requestAnimationFrame(() => {
        frameRequestId = 0;
        renderScene();
      });
    };

    void (async () => {
      const paper = await loadPaperModule();

      if (cancelled) {
        return;
      }

      paperScope = new paper.PaperScope();
      paperScope.setup(canvas);
      renderScene();

      resizeObserver = new ResizeObserver(queueRender);
      resizeObserver.observe(root);
    })();

    return () => {
      cancelled = true;

      if (frameRequestId) {
        window.cancelAnimationFrame(frameRequestId);
      }

      resizeObserver?.disconnect();

      if (paperScope) {
        paperScope.view.onFrame = null;
        paperScope.project.remove();
      }
    };
  }, [animated, intensity, tone, variant]);

  return (
    <div
      className={joinClassNames(
        "signal-ui-vector-accent",
        `signal-ui-vector-accent--${tone}`,
        `signal-ui-vector-accent--${variant}`,
        className,
      )}
      ref={rootRef}
      style={rootStyle}
      {...props}
    >
      <canvas
        aria-hidden="true"
        className="signal-ui-vector-accent__canvas"
        ref={canvasRef}
      />
      {children ? <div className="signal-ui-vector-accent__content">{children}</div> : null}
    </div>
  );
}

async function loadPaperModule(): Promise<PaperNamespace> {
  const paperModule = await import("paper");

  return ((paperModule as { default?: PaperNamespace }).default ??
    paperModule) as PaperNamespace;
}

function createVectorAccentScene(
  scope: InstanceType<PaperNamespace["PaperScope"]>,
  options: {
    animated: boolean;
    colors: VectorAccentColors;
    height: number;
    intensity: SignalVectorAccentIntensity;
    variant: SignalVectorAccentVariant;
    width: number;
  },
): SceneInstance {
  if (options.variant === "hero-sweep") {
    return createHeroSweepScene(scope, options);
  }

  return { animate: null };
}

function createHeroSweepScene(
  scope: InstanceType<PaperNamespace["PaperScope"]>,
  options: {
    animated: boolean;
    colors: VectorAccentColors;
    height: number;
    intensity: SignalVectorAccentIntensity;
    width: number;
  },
): SceneInstance {
  const { colors, height, width } = options;
  const tuning = resolveIntensityTuning(options.intensity);
  const frameColor = createPaperColor(scope, colors.frame);
  const fillStrongColor = createPaperColor(scope, colors.fillStrong);
  const fillSoftColor = createPaperColor(scope, colors.fillSoft);
  const solidColor = createPaperColor(scope, colors.solid);
  const glowColor = createPaperColor(scope, colors.glow);
  const strokeSoftColor = createPaperColor(scope, colors.strokeSoft);
  const strokeStrongColor = createPaperColor(scope, colors.strokeStrong);
  const markerColor = createPaperColor(scope, colors.marker);
  const framePath = createFramePath(scope, width, height);
  framePath.strokeColor = frameColor;
  framePath.strokeWidth = 1.25;

  const clipMask = createFramePath(scope, width - 2, height - 2);
  clipMask.position = new scope.Point(width / 2, height / 2);
  clipMask.fillColor = createPaperColor(scope, "#ffffff");
  clipMask.strokeColor = null;

  const artwork = new scope.Group([clipMask]);
  artwork.clipped = true;

  const mainPlate = createClosedPath(scope, [
    [0, height * 0.08],
    [width * 0.48, height * 0.08],
    [width * 0.34, height * 0.42],
    [0, height * 0.42],
  ]);
  mainPlate.fillColor = fillStrongColor;

  const lowerPlate = createClosedPath(scope, [
    [0, height * 0.5],
    [width * 0.38, height * 0.5],
    [width * 0.28, height * 0.78],
    [0, height * 0.78],
  ]);
  lowerPlate.fillColor = fillSoftColor;

  const accentBlock = createClosedPath(scope, [
    [width * 0.08, height * 0.15],
    [width * 0.21, height * 0.15],
    [width * 0.17, height * 0.27],
    [width * 0.04, height * 0.27],
  ]);
  accentBlock.fillColor = solidColor;
  accentBlock.opacity = 0.9;

  const sweepBeam = createClosedPath(scope, [
    [-width * 0.18, 0],
    [-width * 0.04, 0],
    [width * 0.12, height],
    [-width * 0.02, height],
  ]);
  sweepBeam.fillColor = glowColor;
  sweepBeam.blendMode = "screen";

  const contourA = createOpenPath(scope, [
    [width * 0.02, height * 0.26],
    [width * 0.36, height * 0.26],
    [width * 0.44, height * 0.19],
    [width * 0.74, height * 0.19],
    [width * 0.88, height * 0.11],
  ]);
  const contourB = createOpenPath(scope, [
    [width * 0.06, height * 0.56],
    [width * 0.34, height * 0.56],
    [width * 0.46, height * 0.46],
    [width * 0.78, height * 0.46],
    [width * 0.93, height * 0.34],
  ]);
  const contourC = createOpenPath(scope, [
    [width * 0.18, height * 0.78],
    [width * 0.48, height * 0.78],
    [width * 0.62, height * 0.68],
    [width * 0.92, height * 0.68],
  ]);

  for (const contour of [contourA, contourB, contourC]) {
    contour.strokeColor = strokeSoftColor;
    contour.strokeWidth = 2;
    contour.strokeCap = "square";
    contour.strokeJoin = "bevel";
  }

  const orbitOuter = new scope.Path.Circle(
    new scope.Point(width * 0.82, height * 0.44),
    height * 0.38,
  );
  orbitOuter.strokeColor = strokeSoftColor;
  orbitOuter.strokeWidth = 2;
  orbitOuter.dashArray = [18, 14];
  orbitOuter.opacity = 0.72;

  const orbitInner = new scope.Path.Circle(
    new scope.Point(width * 0.82, height * 0.44),
    height * 0.2,
  );
  orbitInner.strokeColor = strokeStrongColor;
  orbitInner.strokeWidth = 2;
  orbitInner.dashArray = [10, 10];
  orbitInner.opacity = 0.84;

  const ringCore = new scope.Path.Circle(
    new scope.Point(width * 0.82, height * 0.44),
    height * 0.04,
  );
  ringCore.fillColor = markerColor;

  const markers = Array.from({ length: 6 }, (_, index) => {
    const markerWidth = width * 0.026;
    const markerHeight = height * 0.022;
    const marker = new scope.Path.Rectangle(
      new scope.Rectangle(
        new scope.Point(
          width * 0.08 + index * (markerWidth + width * 0.012),
          height * 0.84 + (index % 2 === 0 ? 0 : height * 0.02),
        ),
        new scope.Size(markerWidth, markerHeight),
      ),
    );
    marker.fillColor = index === 2 ? solidColor : markerColor;
    marker.opacity = index === 2 ? 0.96 : 0.46;

    return marker;
  });

  const baseline = createOpenPath(scope, [
    [width * 0.08, height * 0.88],
    [width * 0.44, height * 0.88],
  ]);
  baseline.strokeColor = frameColor;
  baseline.strokeWidth = 1.5;

  artwork.addChildren([
    mainPlate,
    lowerPlate,
    accentBlock,
    sweepBeam,
    contourA,
    contourB,
    contourC,
    orbitOuter,
    orbitInner,
    ringCore,
    baseline,
    ...markers,
  ]);

  if (!options.animated) {
    sweepBeam.position.x = width * 0.52;
    orbitOuter.dashOffset = -24;
    orbitInner.dashOffset = 18;

    return { animate: null };
  }

  return {
    animate: (time) => {
      const beamTravel = width * tuning.beamRange;
      sweepBeam.position.x =
        ((time * width * tuning.beamSpeed) % beamTravel) - width * 0.24;
      orbitOuter.dashOffset = time * -48 * tuning.orbitSpeed;
      orbitInner.dashOffset = time * 34 * tuning.orbitSpeed;
      contourA.position.x = Math.sin(time * 0.52) * width * tuning.drift;
      contourB.position.x = Math.cos(time * 0.38) * width * tuning.drift * 0.7;
      contourC.position.x = Math.sin(time * 0.31 + 1.1) * width * tuning.drift * 0.45;

      markers.forEach((marker, index) => {
        const pulse = Math.sin(time * 1.8 + index * 0.52) * 0.18;
        marker.opacity = index === 2 ? 0.82 + pulse * 0.3 : 0.28 + pulse * 0.4;
      });
    },
  };
}

function createFramePath(
  scope: InstanceType<PaperNamespace["PaperScope"]>,
  width: number,
  height: number,
) {
  const inset = 18;
  const cut = Math.max(44, Math.round(Math.min(width, height) * 0.18));

  return createClosedPath(scope, [
    [inset, 0],
    [width - cut, 0],
    [width, cut],
    [width, height - inset],
    [width - inset, height],
    [0, height],
    [0, inset],
  ]);
}

function createClosedPath(
  scope: InstanceType<PaperNamespace["PaperScope"]>,
  points: ReadonlyArray<readonly [number, number]>,
) {
  const path = new scope.Path();

  for (const [x, y] of points) {
    path.add(new scope.Point(x, y));
  }

  path.closed = true;
  path.strokeJoin = "bevel";

  return path;
}

function createOpenPath(
  scope: InstanceType<PaperNamespace["PaperScope"]>,
  points: ReadonlyArray<readonly [number, number]>,
) {
  const path = new scope.Path();

  for (const [x, y] of points) {
    path.add(new scope.Point(x, y));
  }

  path.strokeJoin = "bevel";

  return path;
}

function resolveIntensityTuning(intensity: SignalVectorAccentIntensity): IntensityTuning {
  if (intensity === "low") {
    return {
      beamRange: 1.18,
      beamSpeed: 0.08,
      drift: 0.007,
      orbitSpeed: 0.7,
    };
  }

  if (intensity === "high") {
    return {
      beamRange: 1.48,
      beamSpeed: 0.15,
      drift: 0.018,
      orbitSpeed: 1.25,
    };
  }

  return {
    beamRange: 1.32,
    beamSpeed: 0.11,
    drift: 0.012,
    orbitSpeed: 1,
  };
}

function createPaperColor(
  scope: InstanceType<PaperNamespace["PaperScope"]>,
  value: string,
) {
  return new scope.Color(value);
}

function resolveVectorAccentColors(
  element: HTMLElement,
  tone: SignalVectorAccentTone,
): VectorAccentColors {
  const styles = getComputedStyle(element);
  const channels = parseRgbChannels(
    styles.getPropertyValue(
      tone === "violet" ? "--signal-ui-accent-violet-rgb" : "--signal-ui-primary-rgb",
    ),
    tone === "violet" ? violetRgbFallback : primaryRgbFallback,
  );
  const solid = readCssColor(
    styles,
    tone === "violet" ? "--signal-ui-field-violet" : "--signal-ui-field-primary",
    tone === "violet" ? "#9f4dff" : "#d9ff67",
  );

  return {
    fillSoft: toRgba(channels, 0.14),
    fillStrong: toRgba(channels, 0.22),
    frame: toRgba(channels, 0.5),
    glow: toRgba(channels, 0.2),
    marker: toRgba(channels, 0.8),
    solid,
    strokeSoft: toRgba(channels, 0.34),
    strokeStrong: toRgba(channels, 0.92),
  };
}

function parseRgbChannels(
  value: string,
  fallback: readonly [number, number, number],
): readonly [number, number, number] {
  const matches = value
    .trim()
    .match(/\d+(?:\.\d+)?/g)
    ?.slice(0, 3)
    .map((channel) => Number(channel));

  if (!matches || matches.length !== 3 || matches.some((channel) => Number.isNaN(channel))) {
    return fallback;
  }

  const red = matches[0] ?? fallback[0];
  const green = matches[1] ?? fallback[1];
  const blue = matches[2] ?? fallback[2];

  return [red, green, blue];
}

function readCssColor(styles: CSSStyleDeclaration, propertyName: string, fallback: string) {
  const value = styles.getPropertyValue(propertyName).trim();

  return value || fallback;
}

function toRgba(channels: readonly [number, number, number], alpha: number) {
  return `rgba(${channels[0]}, ${channels[1]}, ${channels[2]}, ${alpha})`;
}
