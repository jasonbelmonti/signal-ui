import { useEffect, useEffectEvent, useRef } from "react";

import type { SignalButtonPayoffEffect } from "./types.js";
import { clamp, joinClassNames, type RgbChannels } from "./utils.js";

type PaperNamespace = typeof import("paper");
type PaperPath = InstanceType<PaperNamespace["Path"]>;

type BurstLayout = {
  centerGlowScale: number;
  innerRingDash: readonly [number, number];
  innerRingDriftScale: number;
  outerRingDash: readonly [number, number];
  outerRingDriftScale: number;
  radialMarkProfiles: BurstRadialMarkProfile[];
  traceInnerScale: number;
  traceOuterScale: number;
  traceDash: readonly [number, number];
  shardProfiles: BurstShardProfile[];
};

type BurstRadialMarkProfile = {
  alphaScale: number;
  angle: number;
  dashArray?: readonly [number, number];
  innerScale: number;
  outerScale: number;
  reward: boolean;
  strokeScale: number;
};

type BurstShardProfile = {
  direction: {
    x: number;
    y: number;
  };
  alphaScale: number;
  endHalfWidthScale: number;
  midHalfWidthScale: number;
  midpointScale: number;
  reward: boolean;
  startHalfWidthScale: number;
};

interface SignalButtonPayoffOverlayProps {
  accentChannels: RgbChannels;
  disabled?: boolean;
  effect: SignalButtonPayoffEffect;
  pulseBurst: number;
  rewardChannels: RgbChannels;
}

const burstLanes = [
  { x: 1, y: -0.22, reward: false },
  { x: 1, y: 0.22, reward: true },
  { x: -1, y: -0.22, reward: false },
  { x: -1, y: 0.22, reward: true },
  { x: 0.34, y: -1, reward: true },
  { x: -0.34, y: -1, reward: false },
] as const;

export function SignalButtonPayoffOverlay({
  accentChannels,
  disabled,
  effect,
  pulseBurst,
  rewardChannels,
}: SignalButtonPayoffOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const burstCounterRef = useRef(0);
  const burstLayoutRef = useRef<BurstLayout | null>(null);
  const previousPulseBurstRef = useRef(0);
  const runtimeRef = useRef<{
    paperScope: InstanceType<PaperNamespace["PaperScope"]>;
  } | null>(null);

  const drawFrame = useEffectEvent(() => {
    const canvas = canvasRef.current;
    const runtime = runtimeRef.current;

    if (!canvas || !runtime) {
      return;
    }

    const width = Math.max(
      1,
      Math.round(canvas.clientWidth || canvas.offsetWidth || canvas.parentElement?.clientWidth || 0),
    );
    const height = Math.max(
      1,
      Math.round(canvas.clientHeight || canvas.offsetHeight || canvas.parentElement?.clientHeight || 0),
    );

    if (canvas.width !== width) {
      canvas.width = width;
    }

    if (canvas.height !== height) {
      canvas.height = height;
    }

    runtime.paperScope.view.viewSize = new runtime.paperScope.Size(width, height);
    runtime.paperScope.project.clear();

    const isNewBurst =
      pulseBurst > 0 &&
      (!burstLayoutRef.current ||
        previousPulseBurstRef.current <= 0 ||
        pulseBurst < previousPulseBurstRef.current);

    if (isNewBurst) {
      burstCounterRef.current += 1;
      burstLayoutRef.current = createBurstLayout(burstCounterRef.current);
    } else if (pulseBurst <= 0) {
      burstLayoutRef.current = null;
    }

    previousPulseBurstRef.current = pulseBurst;

    if (disabled || effect === "none" || pulseBurst <= 0) {
      if (disabled || effect === "none") {
        burstLayoutRef.current = null;
        previousPulseBurstRef.current = 0;
      }

      runtime.paperScope.view.update();

      return;
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    renderPayoffScene(runtime.paperScope, {
      accentChannels,
      effect,
      layout: burstLayoutRef.current ?? createBurstLayout(burstCounterRef.current + 1),
      motionScale: prefersReducedMotion ? 0.52 : 1,
      pulseBurst,
      rewardChannels,
      width,
      height,
    });

    runtime.paperScope.view.update();
  });

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas || typeof window === "undefined") {
      return;
    }

    let cancelled = false;
    let resizeObserver: ResizeObserver | undefined;

    void (async () => {
      const paper = await loadPaperModule();

      if (cancelled) {
        return;
      }

      const paperScope = new paper.PaperScope();
      paperScope.setup(canvas);
      runtimeRef.current = { paperScope };
      drawFrame();

      if (typeof ResizeObserver !== "undefined") {
        resizeObserver = new ResizeObserver(() => {
          drawFrame();
        });
        resizeObserver.observe(canvas);
      }
    })();

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();

      const runtime = runtimeRef.current;

      if (runtime) {
        runtime.paperScope.view.onFrame = null;
        runtime.paperScope.project.remove();
      }

      runtimeRef.current = null;
    };
  }, [drawFrame]);

  useEffect(() => {
    drawFrame();
  }, [accentChannels, disabled, drawFrame, effect, pulseBurst, rewardChannels]);

  return (
    <span
      aria-hidden="true"
      className={joinClassNames(
        "signal-ui-signal-button__payoff",
        effect !== "none" ? `signal-ui-signal-button__payoff--${effect}` : undefined,
      )}
    >
      <canvas className="signal-ui-signal-button__payoff-canvas" ref={canvasRef} />
    </span>
  );
}

async function loadPaperModule(): Promise<PaperNamespace> {
  const paperModule = await import("paper");

  return ((paperModule as { default?: PaperNamespace }).default ??
    paperModule) as PaperNamespace;
}

function renderPayoffScene(
  scope: InstanceType<PaperNamespace["PaperScope"]>,
  options: {
    accentChannels: RgbChannels;
    effect: SignalButtonPayoffEffect;
    height: number;
    layout: BurstLayout;
    motionScale: number;
    pulseBurst: number;
    rewardChannels: RgbChannels;
    width: number;
  },
) {
  if (options.effect !== "vector-burst") {
    return;
  }

  renderVectorBurst(scope, options);
}

function renderVectorBurst(
  scope: InstanceType<PaperNamespace["PaperScope"]>,
  {
    accentChannels,
    height,
    layout,
    motionScale,
    pulseBurst,
    rewardChannels,
    width,
  }: {
    accentChannels: RgbChannels;
    height: number;
    layout: BurstLayout;
    motionScale: number;
    pulseBurst: number;
    rewardChannels: RgbChannels;
    width: number;
  },
) {
  const progress = clamp(pulseBurst / 100, 0, 1);

  if (progress <= 0) {
    return;
  }

  const flash = Math.pow(Math.sin(progress * Math.PI), 0.68) || 0;
  const center = new scope.Point(width / 2, height / 2);
  const minSize = Math.min(width, height);
  const outerRadius = minSize * (0.28 + progress * 0.92 * motionScale);
  const innerRadius = minSize * (0.16 + progress * 0.5 * motionScale);
  const accentColor = toRgba(accentChannels, 0.14 + flash * 0.64);
  const rewardColor = toRgba(rewardChannels, 0.22 + flash * 0.76);
  const tailColor = toRgba(accentChannels, 0.08 + flash * 0.22);
  const ringOuter = new scope.Path.Circle(center, outerRadius);
  ringOuter.strokeColor = createPaperColor(scope, accentColor);
  ringOuter.strokeWidth = 1.2 + flash * 2.2;
  ringOuter.dashArray = [
    layout.outerRingDash[0] + progress * 14,
    layout.outerRingDash[1] + progress * 10,
  ];
  ringOuter.dashOffset = -progress * 22 * layout.outerRingDriftScale;

  const ringInner = new scope.Path.Circle(center, innerRadius);
  ringInner.strokeColor = createPaperColor(scope, rewardColor);
  ringInner.strokeWidth = 1 + flash * 2.8;
  ringInner.dashArray = [
    layout.innerRingDash[0] + progress * 10,
    layout.innerRingDash[1] + progress * 6,
  ];
  ringInner.dashOffset = progress * 18 * layout.innerRingDriftScale;

  const centerGlow = new scope.Path.Circle(
    center,
    minSize * (0.072 + flash * 0.094) * layout.centerGlowScale,
  );
  centerGlow.fillColor = createPaperColor(scope, toRgba(rewardChannels, 0.1 + flash * 0.18));
  centerGlow.blendMode = "screen";

  const horizontalTrace = createOpenPath(scope, [
    [center.x - innerRadius * layout.traceOuterScale, center.y],
    [center.x - innerRadius * layout.traceInnerScale, center.y],
    [center.x + innerRadius * layout.traceInnerScale, center.y],
    [center.x + innerRadius * layout.traceOuterScale, center.y],
  ]);
  horizontalTrace.strokeColor = createPaperColor(scope, tailColor);
  horizontalTrace.strokeWidth = 1.2 + flash * 0.8;
  horizontalTrace.dashArray = [...layout.traceDash];

  const verticalTrace = createOpenPath(scope, [
    [center.x, center.y - innerRadius * (layout.traceOuterScale - 0.16)],
    [center.x, center.y - innerRadius * (layout.traceInnerScale - 0.08)],
    [center.x, center.y + innerRadius * (layout.traceInnerScale - 0.08)],
    [center.x, center.y + innerRadius * (layout.traceOuterScale - 0.16)],
  ]);
  verticalTrace.strokeColor = createPaperColor(scope, tailColor);
  verticalTrace.strokeWidth = 1 + flash * 0.7;
  verticalTrace.dashArray = [layout.traceDash[1], layout.traceDash[0]];

  layout.radialMarkProfiles.forEach((mark) => {
    const startPoint = pointOnRay(center, mark.angle, outerRadius * mark.innerScale);
    const endPoint = pointOnRay(center, mark.angle, outerRadius * mark.outerScale);
    const trace = createOpenPath(scope, [
      [startPoint.x, startPoint.y],
      [endPoint.x, endPoint.y],
    ]);
    trace.strokeColor = createPaperColor(
      scope,
      mark.reward
        ? toRgba(rewardChannels, 0.14 + flash * 0.5)
        : toRgba(accentChannels, 0.12 + flash * 0.4),
    );
    trace.strokeWidth = (1.1 + flash * 1.2) * mark.strokeScale;

    if (mark.dashArray) {
      trace.dashArray = [...mark.dashArray];
    }

    trace.opacity = clamp((0.2 + flash * 0.74) * mark.alphaScale, 0, 1);
  });

  layout.shardProfiles.forEach((spec, index) => {
    const direction = spec.direction;
    const perpendicular = { x: -direction.y, y: direction.x };
    const offset = minSize * (0.12 + progress * (0.14 + index * 0.012) * motionScale);
    const length = minSize * (0.18 + progress * (0.42 + (index % 2) * 0.06) * motionScale);
    const startHalfWidth = (4 + flash * 8) * spec.startHalfWidthScale;
    const midHalfWidth = (2.4 + flash * 5.2) * spec.midHalfWidthScale;
    const endHalfWidth = (1.8 + flash * 3.6) * spec.endHalfWidthScale;
    const startCenter = {
      x: center.x + direction.x * offset,
      y: center.y + direction.y * offset,
    };
    const midCenter = {
      x: startCenter.x + direction.x * length * spec.midpointScale,
      y: startCenter.y + direction.y * length * spec.midpointScale,
    };
    const endCenter = {
      x: center.x + direction.x * (offset + length),
      y: center.y + direction.y * (offset + length),
    };
    const shard = createClosedPath(scope, [
      [
        startCenter.x + perpendicular.x * startHalfWidth,
        startCenter.y + perpendicular.y * startHalfWidth,
      ],
      [
        startCenter.x - perpendicular.x * startHalfWidth,
        startCenter.y - perpendicular.y * startHalfWidth,
      ],
      [
        midCenter.x - perpendicular.x * midHalfWidth,
        midCenter.y - perpendicular.y * midHalfWidth,
      ],
      [
        endCenter.x - perpendicular.x * endHalfWidth,
        endCenter.y - perpendicular.y * endHalfWidth,
      ],
      [
        endCenter.x + perpendicular.x * endHalfWidth,
        endCenter.y + perpendicular.y * endHalfWidth,
      ],
      [
        midCenter.x + perpendicular.x * midHalfWidth,
        midCenter.y + perpendicular.y * midHalfWidth,
      ],
    ]);
    shard.fillColor = createPaperColor(
      scope,
      spec.reward
        ? toRgba(rewardChannels, 0.18 + flash * 0.62)
        : toRgba(accentChannels, 0.14 + flash * 0.5),
    );
    shard.opacity = clamp(0.16 + (0.22 + flash * 0.62) * spec.alphaScale, 0, 1);
  });
}

function createBurstLayout(seed: number): BurstLayout {
  const random = createSeededRandom(seed * 0x9e3779b1);

  return {
    centerGlowScale: 0.82 + random() * 0.56,
    innerRingDash: [5.6 + random() * 4.8, 4.8 + random() * 4.4],
    innerRingDriftScale: 0.78 + random() * 0.68,
    outerRingDash: [8.8 + random() * 6.2, 5.6 + random() * 5],
    outerRingDriftScale: 0.74 + random() * 0.72,
    radialMarkProfiles: createRadialMarkProfiles(random),
    traceInnerScale: 0.22 + random() * 0.18,
    traceOuterScale: 0.72 + random() * 0.22,
    traceDash: [5.8 + random() * 5.2, 4.4 + random() * 4.2],
    shardProfiles: createAnchoredShardProfiles(random),
  };
}

function createAnchoredShardProfiles(random: () => number): BurstShardProfile[] {
  const upperPair = createMirroredShardPair(random, 0);
  const lowerPair = createMirroredShardPair(random, 1);
  const topPair = createMirroredShardPair(random, 4);

  return [
    createShardProfile(burstLanes[0], upperPair),
    createShardProfile(burstLanes[1], lowerPair),
    createShardProfile(burstLanes[2], upperPair),
    createShardProfile(burstLanes[3], lowerPair),
    createShardProfile(burstLanes[4], topPair),
    createShardProfile(burstLanes[5], topPair),
  ];
}

function createMirroredShardPair(random: () => number, laneIndex: number) {
  return {
    alphaScale: 0.68 + random() * 0.64,
    endHalfWidthScale: 0.66 + random() * 0.5,
    midpointScale: 0.28 + random() * 0.38 + laneIndex * 0.01,
    midHalfWidthScale: 0.42 + random() * 0.82,
    startHalfWidthScale: 0.74 + random() * 0.54,
  };
}

function createRadialMarkProfiles(random: () => number): BurstRadialMarkProfile[] {
  const upperPair = createMirroredRadialMarkPair(random, -1.02, 0.22);
  const sidePair = createMirroredRadialMarkPair(random, -0.1, 0.16);
  const lowerPair = createMirroredRadialMarkPair(random, 0.78, 0.18);

  return [...upperPair, ...sidePair, ...lowerPair];
}

function createMirroredRadialMarkPair(
  random: () => number,
  baseAngle: number,
  jitter: number,
): [BurstRadialMarkProfile, BurstRadialMarkProfile] {
  const angle = baseAngle + (random() - 0.5) * jitter;
  const innerScale = 0.44 + random() * 0.22;
  const outerScale = innerScale + 0.16 + random() * 0.22;
  const strokeScale = 0.82 + random() * 0.72;
  const alphaScale = 0.7 + random() * 0.58;
  const reward = random() > 0.48;
  const dashArray =
    random() > 0.42
      ? ([2.4 + random() * 4.2, 2.2 + random() * 3.8] as const)
      : undefined;

  return [
    {
      alphaScale,
      angle,
      dashArray,
      innerScale,
      outerScale,
      reward,
      strokeScale,
    },
    {
      alphaScale,
      angle: Math.PI - angle,
      dashArray,
      innerScale,
      outerScale,
      reward,
      strokeScale,
    },
  ];
}

function createShardProfile(
  lane: (typeof burstLanes)[number],
  {
    alphaScale,
    endHalfWidthScale,
    midpointScale,
    midHalfWidthScale,
    startHalfWidthScale,
  }: {
    alphaScale: number;
    endHalfWidthScale: number;
    midpointScale: number;
    midHalfWidthScale: number;
    startHalfWidthScale: number;
  },
) {
  const normalizedDirection = normalizeVector(lane.x, lane.y);

  return {
    alphaScale,
    direction: normalizedDirection,
    endHalfWidthScale,
    midHalfWidthScale,
    midpointScale,
    reward: lane.reward,
    startHalfWidthScale,
  };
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

  return path as PaperPath;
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

  return path as PaperPath;
}

function normalizeVector(x: number, y: number) {
  const magnitude = Math.hypot(x, y) || 1;

  return {
    x: x / magnitude,
    y: y / magnitude,
  };
}

function pointOnRay(
  center: InstanceType<PaperNamespace["Point"]>,
  angle: number,
  radius: number,
) {
  return {
    x: center.x + Math.cos(angle) * radius,
    y: center.y + Math.sin(angle) * radius,
  };
}

function createSeededRandom(seed: number) {
  let state = seed >>> 0;

  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;

    return state / 4294967296;
  };
}

function createPaperColor(
  scope: InstanceType<PaperNamespace["PaperScope"]>,
  value: string,
) {
  return new scope.Color(value);
}

function toRgba(channels: RgbChannels, alpha: number) {
  return `rgba(${channels[0]}, ${channels[1]}, ${channels[2]}, ${alpha})`;
}
