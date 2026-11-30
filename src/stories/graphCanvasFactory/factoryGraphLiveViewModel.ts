import type {
  FactoryEdgePackage,
  FactoryGraphEdgeDefinition,
  FactoryPackageKind,
} from "../../components/graphCanvasFactory/factoryGraphTypes.js";

export const factoryLiveRouteIds = ["main-line", "cooling-loop"] as const;
export type FactoryLiveRouteId = (typeof factoryLiveRouteIds)[number];

interface FactoryLiveRouteSegment {
  durationMs: number;
  edgeId: string;
  kind: FactoryPackageKind;
}

export interface FactoryLiveRouteDefinition {
  buttonLabel: string;
  copy: string;
  id: FactoryLiveRouteId;
  prefix: string;
  segments: readonly FactoryLiveRouteSegment[];
}

export interface FactoryLiveShipment {
  code: string;
  id: string;
  routeId: FactoryLiveRouteId;
  startedAtMs: number;
  totalDurationMs: number;
}

const FACTORY_MACHINE_HANDOFF_MS = 180;

const factoryLiveRoutes: readonly FactoryLiveRouteDefinition[] = [
  {
    buttonLabel: "Dispatch Main Line",
    copy: "ore to forge to press to final crate",
    id: "main-line",
    prefix: "ML",
    segments: [
      { durationMs: 1700, edgeId: "hopper-smelter", kind: "ore" },
      { durationMs: 1500, edgeId: "smelter-press", kind: "heated" },
      { durationMs: 1300, edgeId: "press-inspect", kind: "plate" },
      { durationMs: 1150, edgeId: "inspect-pack", kind: "crate" },
    ],
  },
  {
    buttonLabel: "Dispatch Cooling Loop",
    copy: "heat spill to quench return to outbound",
    id: "cooling-loop",
    prefix: "CL",
    segments: [
      { durationMs: 1500, edgeId: "smelter-quench", kind: "heated" },
      { durationMs: 1350, edgeId: "quench-inspect", kind: "cooled" },
      { durationMs: 1100, edgeId: "inspect-pack", kind: "crate" },
    ],
  },
] as const;

function getFactoryLiveRoute(routeId: FactoryLiveRouteId) {
  const route = factoryLiveRoutes.find((candidate) => candidate.id === routeId);

  if (!route) {
    throw new Error(`Unknown factory live route: ${routeId}`);
  }

  return route;
}

function getFactoryShipmentCode(route: FactoryLiveRouteDefinition, sequence: number) {
  return `${route.prefix}${String(sequence).padStart(2, "0")}`;
}

export function isFactoryLiveShipmentActive(shipment: FactoryLiveShipment, nowMs: number) {
  return nowMs - shipment.startedAtMs < shipment.totalDurationMs;
}

export function createFactoryLiveShipment(
  routeId: FactoryLiveRouteId,
  sequence: number,
  startedAtMs: number,
): FactoryLiveShipment {
  const route = getFactoryLiveRoute(routeId);
  const totalDurationMs = route.segments.reduce(
    (sum, segment, index) =>
      sum + segment.durationMs + (index < route.segments.length - 1 ? FACTORY_MACHINE_HANDOFF_MS : 0),
    0,
  );

  return {
    code: getFactoryShipmentCode(route, sequence),
    id: `${routeId}-${sequence}`,
    routeId,
    startedAtMs,
    totalDurationMs,
  };
}

function getFactoryLiveShipmentPackage(
  shipment: FactoryLiveShipment,
  nowMs: number,
): { edgeId: string; package: FactoryEdgePackage } | null {
  const elapsedMs = nowMs - shipment.startedAtMs;

  if (elapsedMs < 0 || elapsedMs >= shipment.totalDurationMs) {
    return null;
  }

  const route = getFactoryLiveRoute(shipment.routeId);
  let segmentStartMs = 0;

  for (const [index, segment] of route.segments.entries()) {
    const segmentEndMs = segmentStartMs + segment.durationMs;

    if (elapsedMs < segmentEndMs) {
      const segmentProgress = (elapsedMs - segmentStartMs) / segment.durationMs;

      return {
        edgeId: segment.edgeId,
        package: {
          id: shipment.id,
          kind: segment.kind,
          label: shipment.code,
          progress: segmentProgress,
        },
      };
    }

    segmentStartMs = segmentEndMs;

    const isLastSegment = index === route.segments.length - 1;

    if (!isLastSegment) {
      const handoffEndMs = segmentStartMs + FACTORY_MACHINE_HANDOFF_MS;

      if (elapsedMs < handoffEndMs) {
        return null;
      }

      segmentStartMs = handoffEndMs;
    }
  }

  return null;
}

export function stripFactoryEdgePackages(
  edges: FactoryGraphEdgeDefinition[],
): FactoryGraphEdgeDefinition[] {
  return edges.map((edge) => ({
    ...edge,
    data: {
      ...edge.data,
      packages: [],
    },
    selected: false,
  }));
}

export function materializeFactoryLiveEdges(
  baseEdges: FactoryGraphEdgeDefinition[],
  shipments: FactoryLiveShipment[],
  nowMs: number,
): FactoryGraphEdgeDefinition[] {
  const packagesByEdge = new Map<string, FactoryEdgePackage[]>();

  for (const shipment of shipments) {
    const livePackage = getFactoryLiveShipmentPackage(shipment, nowMs);

    if (!livePackage) {
      continue;
    }

    const currentPackages = packagesByEdge.get(livePackage.edgeId) ?? [];
    currentPackages.push(livePackage.package);
    packagesByEdge.set(livePackage.edgeId, currentPackages);
  }

  return baseEdges.map((edge) => {
    const livePackages = [...(packagesByEdge.get(edge.id) ?? [])].sort(
      (left, right) => left.progress - right.progress,
    );

    return {
      ...edge,
      data: {
        ...edge.data,
        packages: livePackages,
      },
      selected: livePackages.length > 0,
    };
  });
}

export { factoryLiveRoutes };
