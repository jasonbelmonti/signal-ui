import { Button, Card, Flex, Space, Typography } from "antd";
import { startTransition, useEffect, useMemo, useRef, useState } from "react";

import { GraphCanvas } from "../../components/GraphCanvas.js";
import type { GraphCanvasProps } from "../../components/GraphCanvas.js";
import { SignalStatusTag } from "../../components/SignalStatusTag.js";
import type { FactoryGraphEdgeDefinition, FactoryGraphNodeDefinition } from "../../components/graphCanvasFactory/factoryGraphTypes.js";
import {
  createFactoryLiveShipment,
  factoryLiveRoutes,
  materializeFactoryLiveEdges,
  stripFactoryEdgePackages,
  type FactoryLiveRouteId,
  type FactoryLiveShipment,
  isFactoryLiveShipmentActive,
} from "./factoryGraphLiveViewModel.js";

export interface FactoryGraphLiveViewProps {
  edgeTypes: GraphCanvasProps<FactoryGraphNodeDefinition, FactoryGraphEdgeDefinition>["edgeTypes"];
  edges: FactoryGraphEdgeDefinition[];
  nodeTypes: GraphCanvasProps<FactoryGraphNodeDefinition, FactoryGraphEdgeDefinition>["nodeTypes"];
  nodes: FactoryGraphNodeDefinition[];
}

const autoDispatchOrder: FactoryLiveRouteId[] = ["main-line", "cooling-loop"];

function getAutoDispatchRoute(index: number): FactoryLiveRouteId {
  return autoDispatchOrder[index % autoDispatchOrder.length] ?? "main-line";
}

export function FactoryGraphLiveView({
  edgeTypes,
  edges,
  nodeTypes,
  nodes,
}: FactoryGraphLiveViewProps) {
  const [autoStream, setAutoStream] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);
  const [nowMs, setNowMs] = useState(0);
  const [shipments, setShipments] = useState<FactoryLiveShipment[]>([]);
  const autoRouteIndexRef = useRef(0);
  const nextSequenceRef = useRef(1);
  const shipmentsRef = useRef<FactoryLiveShipment[]>(shipments);
  const emptyEdges = useMemo(() => stripFactoryEdgePackages(edges), [edges]);
  const liveEdges = useMemo(
    () => materializeFactoryLiveEdges(emptyEdges, shipments, nowMs),
    [emptyEdges, nowMs, shipments],
  );

  shipmentsRef.current = shipments;
  const routeCounts = useMemo(() => {
    const counts = new Map<FactoryLiveRouteId, number>();

    for (const shipment of shipments) {
      counts.set(shipment.routeId, (counts.get(shipment.routeId) ?? 0) + 1);
    }

    return counts;
  }, [shipments]);

  useEffect(() => {
    if (shipments.length === 0) {
      return undefined;
    }

    let animationFrameId = 0;

    const tick = (frameNowMs: number) => {
      const currentShipments = shipmentsRef.current;
      const activeShipments = currentShipments.filter((shipment) =>
        isFactoryLiveShipmentActive(shipment, frameNowMs),
      );
      const completedDuringFrame = currentShipments.length - activeShipments.length;

      startTransition(() => {
        setNowMs(frameNowMs);

        if (completedDuringFrame > 0) {
          setShipments(activeShipments);
        }
      });

      if (completedDuringFrame > 0) {
        setCompletedCount((currentCount) => currentCount + completedDuringFrame);
      }

      animationFrameId = window.requestAnimationFrame(tick);
    };

    animationFrameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [shipments.length]);

  useEffect(() => {
    if (!autoStream) {
      return undefined;
    }

    const queueRoute = (routeId: FactoryLiveRouteId) => {
      const startedAtMs = performance.now();
      const shipment = createFactoryLiveShipment(routeId, nextSequenceRef.current, startedAtMs);

      nextSequenceRef.current += 1;

      startTransition(() => {
        setNowMs(startedAtMs);
        setShipments((currentShipments) => [...currentShipments, shipment]);
      });
    };

    queueRoute(getAutoDispatchRoute(autoRouteIndexRef.current));
    autoRouteIndexRef.current += 1;

    const intervalId = window.setInterval(() => {
      const routeId = getAutoDispatchRoute(autoRouteIndexRef.current);

      autoRouteIndexRef.current += 1;
      queueRoute(routeId);
    }, 2100);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [autoStream]);

  const dispatchRoute = (routeId: FactoryLiveRouteId) => {
    const startedAtMs = performance.now();
    const shipment = createFactoryLiveShipment(routeId, nextSequenceRef.current, startedAtMs);

    nextSequenceRef.current += 1;

    startTransition(() => {
      setNowMs(startedAtMs);
      setShipments((currentShipments) => [...currentShipments, shipment]);
    });
  };

  const resetLane = () => {
    autoRouteIndexRef.current = 0;
    nextSequenceRef.current = 1;

    startTransition(() => {
      setAutoStream(false);
      setCompletedCount(0);
      setNowMs(0);
      setShipments([]);
    });
  };

  return (
    <Flex className="factory-graph-story" vertical gap={24} style={{ margin: "0 auto", maxWidth: 1720 }}>
      <Card className="factory-graph-story__hero">
        <Space direction="vertical" size={10}>
          <Typography.Text className="factory-graph-story__eyebrow">Live Dispatch</Typography.Text>
          <Typography.Title level={1} className="signal-ui-text-display" style={titleStyle}>
            Trigger real artifacts and watch them move between stations.
          </Typography.Title>
          <Typography.Paragraph className="factory-graph-story__copy">
            Packages are now driven from story state. Dispatch buttons enqueue batches onto defined
            routes, and the edge renderer paints each artifact at a live progress point on the
            conveyor path.
          </Typography.Paragraph>
        </Space>
      </Card>

      <Card className="factory-graph-story__canvas-card" extra="Interactive Prototype" title="Operator Deck">
        <Space direction="vertical" size={18} style={{ width: "100%" }}>
          <Flex align="flex-start" className="factory-graph-live-view__controls" gap={18} wrap="wrap">
            <Space className="factory-graph-live-view__actions" size={[10, 10]} wrap>
              {factoryLiveRoutes.map((route) => (
                <Button key={route.id} onClick={() => dispatchRoute(route.id)} size="small">
                  {route.buttonLabel}
                </Button>
              ))}
              <Button
                onClick={() => setAutoStream((currentValue) => !currentValue)}
                size="small"
                type={autoStream ? "primary" : "default"}
              >
                {autoStream ? "Stop Auto Stream" : "Start Auto Stream"}
              </Button>
              <Button onClick={resetLane} size="small">
                Reset Lane
              </Button>
            </Space>

            <Space className="factory-graph-live-view__tags" size={[8, 8]} wrap>
              <SignalStatusTag tone={autoStream ? "warning" : "neutral"}>
                {autoStream ? "auto stream on" : "manual dispatch"}
              </SignalStatusTag>
              <SignalStatusTag tone={shipments.length > 0 ? "info" : "neutral"}>
                active {shipments.length}
              </SignalStatusTag>
              <SignalStatusTag tone={completedCount > 0 ? "primary" : "neutral"}>
                completed {completedCount}
              </SignalStatusTag>
              {factoryLiveRoutes.map((route) => (
                <SignalStatusTag key={route.id} tone={(routeCounts.get(route.id) ?? 0) > 0 ? "info" : "neutral"}>
                  {route.id} {(routeCounts.get(route.id) ?? 0)}
                </SignalStatusTag>
              ))}
            </Space>
          </Flex>

          <div className="factory-graph-live-view__route-grid">
            {factoryLiveRoutes.map((route) => (
              <div className="factory-graph-live-view__route-card" key={route.id}>
                <div className="factory-graph-live-view__route-label">{route.buttonLabel}</div>
                <div className="factory-graph-live-view__route-copy">{route.copy}</div>
              </div>
            ))}
          </div>

          <GraphCanvas<FactoryGraphNodeDefinition, FactoryGraphEdgeDefinition>
            className="factory-graph-canvas"
            edgeTypes={edgeTypes}
            edges={liveEdges}
            fitViewOptions={{ padding: 0.12 }}
            miniMapProps={{
              bgColor: "rgba(16, 11, 7, 0.96)",
              maskColor: "rgba(8, 5, 3, 0.76)",
              maskStrokeColor: "rgba(247, 198, 108, 0.42)",
            }}
            nodeTypes={nodeTypes}
            nodes={nodes}
            showBackground
            showControls
            showMiniMap
            style={{ height: 720 }}
          />
        </Space>
      </Card>
    </Flex>
  );
}

const titleStyle = {
  margin: 0,
  maxWidth: 760,
} as const;
