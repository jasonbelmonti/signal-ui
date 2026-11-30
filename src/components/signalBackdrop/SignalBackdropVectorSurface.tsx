import { useEffect, useRef } from "react";

import { signalPalette } from "../../theme/signalTheme.js";
import type {
  SignalBackdropDensity,
  SignalBackdropFocusPoint,
  SignalBackdropTelemetry,
  SignalBackdropTone,
} from "./types.js";

type PaperNamespace = typeof import("paper");
type PaperPath = InstanceType<PaperNamespace["Path"]>;
type PaperPoint = InstanceType<PaperNamespace["Point"]>;

interface SignalBackdropVectorSurfaceProps {
  animated: boolean;
  density: SignalBackdropDensity;
  focusPoint?: SignalBackdropFocusPoint;
  seed?: number | string;
  telemetry?: SignalBackdropTelemetry;
  tone: SignalBackdropTone;
}

type BackdropSceneColors = {
  accentFill: string;
  accentGlow: string;
  accentSolid: string;
  accentStroke: string;
  frame: string;
  marker: string;
  panelFill: string;
  warning: string;
  warningGlow: string;
};

type DynamicBackdropState = {
  focusPoint?: SignalBackdropFocusPoint;
  telemetry?: SignalBackdropTelemetry;
};

type SceneHandle = {
  render: (time: number, state: DynamicBackdropState) => void;
};

type SceneContour = {
  path: PaperPath;
  points: Array<{ x: number; y: number; weight: number }>;
  waveFrequency: number;
  wavePhase: number;
};

type SceneMarker = {
  baseOpacity: number;
  shape: PaperPath;
};

type SceneReticle = {
  centerDot: PaperPath;
  horizontal: PaperPath;
  innerRing: PaperPath;
  outerRing: PaperPath;
  vertical: PaperPath;
};

const PRIMARY_RGB_FALLBACK = [192, 254, 4] as const;
const VIOLET_RGB_FALLBACK = [159, 77, 255] as const;
const WARNING_RGB_FALLBACK = [255, 155, 47] as const;
const STATIC_TIME_SECONDS = 3.6;

export function SignalBackdropVectorSurface({
  animated,
  density,
  focusPoint,
  seed,
  telemetry,
  tone,
}: SignalBackdropVectorSurfaceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const runtimeRef = useRef<{
    paperScope: InstanceType<PaperNamespace["PaperScope"]>;
    scene: SceneHandle;
  } | null>(null);
  const dynamicStateRef = useRef<DynamicBackdropState>({
    focusPoint,
    telemetry,
  });

  dynamicStateRef.current = {
    focusPoint,
    telemetry,
  };

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas || typeof window === "undefined") {
      return;
    }

    let cancelled = false;
    let resizeObserver: ResizeObserver | null = null;
    let frameRequestId = 0;
    let paperScope: InstanceType<PaperNamespace["PaperScope"]> | null = null;

    const rebuildScene = async () => {
      if (!paperScope || cancelled) {
        return;
      }

      const bounds = canvas.getBoundingClientRect();
      const width = Math.max(1, Math.round(bounds.width));
      const height = Math.max(1, Math.round(bounds.height));

      if (canvas.width !== width) {
        canvas.width = width;
      }

      if (canvas.height !== height) {
        canvas.height = height;
      }

      paperScope.view.viewSize = new paperScope.Size(width, height);
      paperScope.project.clear();
      const colors = resolveBackdropColors(canvas, tone);
      const scene = createVectorBackdropScene(paperScope, {
        colors,
        density,
        height,
        seed,
        width,
      });
      runtimeRef.current = {
        paperScope,
        scene,
      };

      if (animated) {
        paperScope.view.onFrame = ({ time }: { time: number }) => {
          scene.render(time, dynamicStateRef.current);
        };
      } else {
        paperScope.view.onFrame = null;
        scene.render(STATIC_TIME_SECONDS, dynamicStateRef.current);
      }

      paperScope.view.update();
    };

    const queueRebuild = () => {
      if (frameRequestId) {
        return;
      }

      frameRequestId = window.requestAnimationFrame(() => {
        frameRequestId = 0;
        void rebuildScene();
      });
    };

    void (async () => {
      const paper = await loadPaperModule();

      if (cancelled) {
        return;
      }

      paperScope = new paper.PaperScope();
      paperScope.setup(canvas);
      await rebuildScene();
      resizeObserver = new ResizeObserver(queueRebuild);
      resizeObserver.observe(canvas);
    })();

    return () => {
      cancelled = true;

      if (frameRequestId) {
        window.cancelAnimationFrame(frameRequestId);
      }

      resizeObserver?.disconnect();
      runtimeRef.current = null;

      if (paperScope) {
        paperScope.view.onFrame = null;
        paperScope.project.remove();
      }
    };
  }, [animated, density, seed, tone]);

  useEffect(() => {
    if (animated) {
      return;
    }

    const runtime = runtimeRef.current;

    if (!runtime) {
      return;
    }

    runtime.scene.render(STATIC_TIME_SECONDS, dynamicStateRef.current);
    runtime.paperScope.view.update();
  }, [
    animated,
    focusPoint?.radius,
    focusPoint?.strength,
    focusPoint?.x,
    focusPoint?.y,
    telemetry?.activity,
    telemetry?.alert,
    telemetry?.focus,
  ]);

  return (
    <canvas
      aria-hidden="true"
      className="signal-ui-signal-backdrop__vector-canvas"
      ref={canvasRef}
    />
  );
}

async function loadPaperModule(): Promise<PaperNamespace> {
  const paperModule = await import("paper");

  return ((paperModule as { default?: PaperNamespace }).default ??
    paperModule) as PaperNamespace;
}

function createVectorBackdropScene(
  scope: InstanceType<PaperNamespace["PaperScope"]>,
  options: {
    colors: BackdropSceneColors;
    density: SignalBackdropDensity;
    height: number;
    seed?: number | string;
    width: number;
  },
): SceneHandle {
  const { colors, density, height, width } = options;
  const seedValue = hashSeed(options.seed);
  const contourCount = density === "low" ? 4 : density === "high" ? 8 : 6;
  const sampleCount = density === "low" ? 7 : density === "high" ? 11 : 9;
  const leftPlate = new scope.Path.Rectangle(
    new scope.Rectangle(new scope.Point(0, height * 0.08), new scope.Size(width * 0.42, height * 0.28)),
  );
  leftPlate.fillColor = createPaperColor(scope, colors.panelFill);

  const lowerPlate = new scope.Path.Rectangle(
    new scope.Rectangle(new scope.Point(0, height * 0.52), new scope.Size(width * 0.34, height * 0.22)),
  );
  lowerPlate.fillColor = createPaperColor(scope, colors.accentFill);

  const accentTab = new scope.Path.Rectangle(
    new scope.Rectangle(new scope.Point(width * 0.06, height * 0.12), new scope.Size(width * 0.12, height * 0.06)),
  );
  accentTab.fillColor = createPaperColor(scope, colors.accentSolid);

  const beam = new scope.Path.Rectangle(
    new scope.Rectangle(new scope.Point(-width * 0.18, 0), new scope.Size(width * 0.1, height)),
  );
  beam.fillColor = createPaperColor(scope, colors.accentGlow);
  beam.blendMode = "screen";

  const beamEcho = new scope.Path.Rectangle(
    new scope.Rectangle(new scope.Point(-width * 0.26, 0), new scope.Size(width * 0.04, height)),
  );
  beamEcho.fillColor = createPaperColor(scope, colors.accentFill);
  beamEcho.blendMode = "screen";
  beamEcho.opacity = 0.68;

  const warningStripe = new scope.Path.Rectangle(
    new scope.Rectangle(
      new scope.Point(width * 0.78, height * 0.12),
      new scope.Size(width * 0.14, height * 0.038),
    ),
  );
  warningStripe.fillColor = createPaperColor(scope, colors.warningGlow);
  warningStripe.opacity = 0.12;

  const framePath = createOpenPath(scope, [
    [width * 0.03, height * 0.06],
    [width * 0.76, height * 0.06],
    [width * 0.9, height * 0.16],
    [width * 0.97, height * 0.16],
    [width * 0.97, height * 0.94],
    [width * 0.04, height * 0.94],
    [width * 0.04, height * 0.82],
  ]);
  framePath.strokeColor = createPaperColor(scope, colors.frame);
  framePath.strokeWidth = 1.4;
  framePath.strokeCap = "square";

  const reticleCenter = new scope.Point(width * 0.76, height * 0.42);
  const reticle = createReticle(scope, reticleCenter, colors);

  const contours = createContours(scope, {
    colors,
    contourCount,
    height,
    sampleCount,
    seedValue,
    width,
  });

  const markers = createMarkers(scope, {
    colors,
    count: density === "high" ? 7 : density === "low" ? 4 : 5,
    height,
    width,
  });

  const baseline = createOpenPath(scope, [
    [width * 0.08, height * 0.82],
    [width * 0.36, height * 0.82],
    [width * 0.42, height * 0.78],
    [width * 0.58, height * 0.78],
  ]);
  baseline.strokeColor = createPaperColor(scope, colors.frame);
  baseline.strokeWidth = 1.2;
  baseline.dashArray = [12, 10];

  return {
    render: (time, state) => {
      const activity = clamp01(state.telemetry?.activity ?? 0.34);
      const alert = clamp01(state.telemetry?.alert ?? 0.08);
      const focusTelemetry = clamp01(state.telemetry?.focus ?? 0.44);
      const resolvedFocus = resolveBackdropFocus({
        focusPoint: state.focusPoint,
        focusTelemetry,
        height,
        time,
        width,
      });
      const beamSpeed = 0.16 + activity * 0.2;
      const beamTravel = width * 1.44;
      const beamPosition = ((time * width * beamSpeed) % beamTravel) - width * 0.24;
      beam.position.x = beamPosition;
      beamEcho.position.x = beamPosition - width * 0.09;
      warningStripe.opacity = 0.08 + alert * 0.42;
      warningStripe.fillColor = createPaperColor(
        scope,
        alert > 0.18 ? colors.warning : colors.warningGlow,
      );

      reticle.outerRing.position.x = resolvedFocus.x;
      reticle.outerRing.position.y = resolvedFocus.y;
      reticle.innerRing.position.x = resolvedFocus.x;
      reticle.innerRing.position.y = resolvedFocus.y;
      reticle.centerDot.position.x = resolvedFocus.x;
      reticle.centerDot.position.y = resolvedFocus.y;
      reticle.horizontal.position.y = resolvedFocus.y;
      reticle.vertical.position.x = resolvedFocus.x;
      reticle.outerRing.dashOffset = -time * (28 + activity * 30);
      reticle.innerRing.dashOffset = time * (18 + focusTelemetry * 18);

      const amplitude = 6 + activity * 11;
      const focusRadius = Math.max(width * 0.06, Math.min(width, height) * (0.12 + focusTelemetry * 0.1));

      contours.forEach((contour, contourIndex) => {
        contour.path.opacity = 0.36 + contourIndex / Math.max(1, contourCount - 1) * 0.28;

        contour.points.forEach((point, pointIndex) => {
          const segment = contour.path.segments[pointIndex];

          if (!segment) {
            return;
          }

          const dx = point.x - resolvedFocus.x;
          const dy = point.y - resolvedFocus.y;
          const distanceFactor = Math.exp(-((dx * dx + dy * dy) / (focusRadius * focusRadius)));
          const wave =
            Math.sin(point.x * contour.waveFrequency + time * (0.75 + activity * 0.9) + contour.wavePhase) *
            amplitude *
            point.weight;
          const drift =
            Math.cos(pointIndex * 0.7 + time * (0.28 + contourIndex * 0.04) + contour.wavePhase) *
            amplitude *
            0.22;
          segment.point.y = point.y + wave + drift - distanceFactor * (8 + focusTelemetry * 18);
          segment.point.x =
            point.x + Math.sin(time * 0.34 + contour.wavePhase + pointIndex) * 1.6 * point.weight;
        });
      });

      markers.forEach((marker, markerIndex) => {
        const pulse = Math.sin(time * 1.4 + markerIndex * 0.8) * 0.18;
        marker.shape.opacity =
          marker.baseOpacity + pulse + alert * (markerIndex === 1 ? 0.36 : 0.08);
      });
    },
  };
}

function createContours(
  scope: InstanceType<PaperNamespace["PaperScope"]>,
  options: {
    colors: BackdropSceneColors;
    contourCount: number;
    height: number;
    sampleCount: number;
    seedValue: number;
    width: number;
  },
): SceneContour[] {
  const { colors, contourCount, height, sampleCount, seedValue, width } = options;
  const contours: SceneContour[] = [];

  for (let contourIndex = 0; contourIndex < contourCount; contourIndex += 1) {
    const contourPath = new scope.Path();
    contourPath.strokeColor = createPaperColor(
      scope,
      contourIndex === contourCount - 1 ? colors.accentStroke : colors.frame,
    );
    contourPath.strokeWidth = contourIndex === contourCount - 1 ? 2.1 : 1.4;
    contourPath.strokeCap = "square";
    contourPath.strokeJoin = "bevel";

    const points: Array<{ x: number; y: number; weight: number }> = [];
    const baseY = height * (0.16 + contourIndex * (0.62 / Math.max(1, contourCount - 1)));

    for (let pointIndex = 0; pointIndex < sampleCount; pointIndex += 1) {
      const x = width * (-0.04 + (1.08 * pointIndex) / Math.max(1, sampleCount - 1));
      const seedPhase = seededUnit(seedValue + contourIndex * 97 + pointIndex * 37);
      const y = baseY + (seedPhase - 0.5) * height * 0.03;
      contourPath.add(new scope.Point(x, y));
      points.push({
        weight: 0.48 + seededUnit(seedValue + contourIndex * 53 + pointIndex * 71) * 0.72,
        x,
        y,
      });
    }

    contours.push({
      path: contourPath,
      points,
      waveFrequency: 0.006 + contourIndex * 0.0009,
      wavePhase: seededUnit(seedValue + contourIndex * 131) * Math.PI * 2,
    });
  }

  return contours;
}

function createMarkers(
  scope: InstanceType<PaperNamespace["PaperScope"]>,
  options: {
    colors: BackdropSceneColors;
    count: number;
    height: number;
    width: number;
  },
): SceneMarker[] {
  const { colors, count, height, width } = options;
  const markers: SceneMarker[] = [];

  for (let markerIndex = 0; markerIndex < count; markerIndex += 1) {
    const marker = new scope.Path.Rectangle(
      new scope.Rectangle(
        new scope.Point(width * (0.08 + markerIndex * 0.048), height * (0.86 + (markerIndex % 2) * 0.024)),
        new scope.Size(width * 0.024, height * 0.016),
      ),
    );
    marker.fillColor = createPaperColor(
      scope,
      markerIndex === 1 ? colors.warningGlow : colors.marker,
    );

    markers.push({
      baseOpacity: markerIndex === 1 ? 0.28 : 0.18,
      shape: marker,
    });
  }

  return markers;
}

function createReticle(
  scope: InstanceType<PaperNamespace["PaperScope"]>,
  center: PaperPoint,
  colors: BackdropSceneColors,
): SceneReticle {
  const outerRing = new scope.Path.Circle(center, 74);
  outerRing.strokeColor = createPaperColor(scope, colors.frame);
  outerRing.strokeWidth = 1.5;
  outerRing.dashArray = [18, 14];

  const innerRing = new scope.Path.Circle(center, 34);
  innerRing.strokeColor = createPaperColor(scope, colors.accentStroke);
  innerRing.strokeWidth = 2;
  innerRing.dashArray = [10, 9];

  const centerDot = new scope.Path.Circle(center, 5);
  centerDot.fillColor = createPaperColor(scope, colors.accentSolid);

  const horizontal = createOpenPath(scope, [
    [center.x - 118, center.y],
    [center.x - 22, center.y],
    [center.x + 22, center.y],
    [center.x + 118, center.y],
  ]);
  horizontal.strokeColor = createPaperColor(scope, colors.frame);
  horizontal.strokeWidth = 1.2;
  horizontal.dashArray = [18, 10];

  const vertical = createOpenPath(scope, [
    [center.x, center.y - 84],
    [center.x, center.y - 18],
    [center.x, center.y + 18],
    [center.x, center.y + 84],
  ]);
  vertical.strokeColor = createPaperColor(scope, colors.frame);
  vertical.strokeWidth = 1.2;
  vertical.dashArray = [14, 8];

  return {
    centerDot,
    horizontal,
    innerRing,
    outerRing,
    vertical,
  };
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
  path.strokeCap = "square";

  return path;
}

function resolveBackdropFocus({
  focusPoint,
  focusTelemetry,
  height,
  time,
  width,
}: {
  focusPoint?: SignalBackdropFocusPoint;
  focusTelemetry: number;
  height: number;
  time: number;
  width: number;
}) {
  const autoX = 0.74 + Math.sin(time * 0.16) * 0.06;
  const autoY = 0.42 + Math.cos(time * 0.14 + 0.8) * 0.08;
  const strength = clamp01((focusPoint?.strength ?? 0.82) * (0.42 + focusTelemetry * 0.38));
  const resolvedX = autoX + ((focusPoint?.x ?? autoX) - autoX) * strength;
  const resolvedY = autoY + ((focusPoint?.y ?? autoY) - autoY) * strength;

  return {
    x: resolvedX * width,
    y: resolvedY * height,
  };
}

function resolveBackdropColors(element: HTMLElement, tone: SignalBackdropTone): BackdropSceneColors {
  const styles = getComputedStyle(element);
  const accentChannels = parseRgbChannels(
    styles.getPropertyValue(
      tone === "violet" ? "--signal-ui-accent-violet-rgb" : "--signal-ui-primary-rgb",
    ),
    tone === "violet" ? VIOLET_RGB_FALLBACK : PRIMARY_RGB_FALLBACK,
  );
  const warningChannels = parseRgbChannels(
    styles.getPropertyValue("--signal-ui-warning-rgb"),
    WARNING_RGB_FALLBACK,
  );

  return {
    accentFill: toRgba(accentChannels, 0.14),
    accentGlow: toRgba(accentChannels, 0.16),
    accentSolid:
      tone === "violet" ? signalPalette.accentViolet : signalPalette.fieldPrimary,
    accentStroke: toRgba(accentChannels, 0.88),
    frame: toRgba(accentChannels, 0.36),
    marker: toRgba(accentChannels, 0.62),
    panelFill: toRgba(accentChannels, 0.22),
    warning: toRgba(warningChannels, 0.74),
    warningGlow: toRgba(warningChannels, 0.22),
  };
}

function createPaperColor(
  scope: InstanceType<PaperNamespace["PaperScope"]>,
  value: string,
) {
  return new scope.Color(value);
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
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

  return [
    matches[0] ?? fallback[0],
    matches[1] ?? fallback[1],
    matches[2] ?? fallback[2],
  ];
}

function toRgba(channels: readonly [number, number, number], alpha: number) {
  return `rgba(${channels[0]}, ${channels[1]}, ${channels[2]}, ${alpha})`;
}

function hashSeed(seed: number | string | undefined) {
  const value = `${seed ?? "signal-backdrop-vector"}`;
  let hash = 2166136261;

  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }

  return hash >>> 0;
}

function seededUnit(seed: number) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;

  return value - Math.floor(value);
}
