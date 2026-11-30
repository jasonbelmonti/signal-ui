import "./graphCanvasFactory/factoryGraphPrototype.css";

import { Card, Flex, Space, Typography } from "antd";
import type { Meta, StoryObj } from "@storybook/react-webpack5";
import { Position } from "@xyflow/react";
import type { Node } from "@xyflow/react";
import type { CSSProperties } from "react";

import { GraphCanvas } from "../components/GraphCanvas.js";
import type { GraphCanvasProps } from "../components/GraphCanvas.js";
import { FactoryGraphEdge } from "../components/graphCanvasFactory/FactoryGraphEdge.js";
import { FactoryGraphNode } from "../components/graphCanvasFactory/FactoryGraphNode.js";
import type { FactoryMachineStatus } from "../components/graphCanvasFactory/factoryGraphTypes.js";
import {
  FACTORY_GRAPH_EDGE_TYPE,
  FACTORY_GRAPH_NODE_TYPE,
} from "../components/graphCanvasFactory/factoryGraphTypes.js";
import type {
  FactoryGraphEdgeDefinition,
  FactoryGraphNodeDefinition,
} from "../components/graphCanvasFactory/factoryGraphTypes.js";
import { FactoryGraphLiveView } from "./graphCanvasFactory/FactoryGraphLiveView.js";

type FactoryGraphStoryArgs = GraphCanvasProps<FactoryGraphNodeDefinition, FactoryGraphEdgeDefinition>;

const nodeTypes = {
  [FACTORY_GRAPH_NODE_TYPE]: FactoryGraphNode,
};

const edgeTypes = {
  [FACTORY_GRAPH_EDGE_TYPE]: FactoryGraphEdge,
};

const factoryNodes: FactoryGraphNodeDefinition[] = [
  {
    data: {
      chips: ["bulk", "iron"],
      detail: "feeds raw ore onto lane A before the hot section",
      eyebrow: "Raw Intake",
      inputLabel: "hopper",
      machineId: "ST-01",
      metrics: [
        { label: "load", value: "82%" },
        { label: "flow", tone: "good", value: "14/s" },
        { label: "dust", value: "low" },
      ],
      outputLabel: "ore lane",
      status: "idle",
      title: "Ore Hopper",
    },
    id: "hopper",
    position: { x: 80, y: 214 },
    sourcePosition: Position.Right,
    targetPosition: Position.Left,
    type: FACTORY_GRAPH_NODE_TYPE,
  },
  {
    data: {
      chips: ["heat", "forge"],
      detail: "keeps the billet stream inside the amber band without slagging",
      eyebrow: "Thermal Zone",
      inputLabel: "ore lane",
      machineId: "ST-02",
      metrics: [
        { label: "temp", tone: "warning", value: "912c" },
        { label: "burn", tone: "good", value: "stable" },
        { label: "slag", value: "2%" },
      ],
      outputLabel: "ingot lane",
      status: "warning",
      title: "Arc Smelter",
    },
    id: "smelter",
    position: { x: 410, y: 42 },
    sourcePosition: Position.Right,
    targetPosition: Position.Left,
    type: FACTORY_GRAPH_NODE_TYPE,
  },
  {
    data: {
      chips: ["stamp", "shape"],
      detail: "presses the heated stock into clean shell plates at line speed",
      eyebrow: "Forming",
      inputLabel: "ingot lane",
      machineId: "ST-03",
      metrics: [
        { label: "rpm", tone: "good", value: "148" },
        { label: "force", value: "18t" },
        { label: "scrap", value: "0.6%" },
      ],
      outputLabel: "primary lane",
      status: "running",
      title: "Press Array",
    },
    id: "press",
    position: { x: 860, y: 38 },
    selected: true,
    sourcePosition: Position.Right,
    targetPosition: Position.Left,
    type: FACTORY_GRAPH_NODE_TYPE,
  },
  {
    data: {
      chips: ["coolant", "buffer"],
      detail: "drops thermal load before the parts rejoin the main inspection lane",
      eyebrow: "Cooling Loop",
      inputLabel: "spill lane",
      machineId: "ST-04",
      metrics: [
        { label: "cool", tone: "good", value: "38c" },
        { label: "queue", value: "11" },
        { label: "pump", value: "91%" },
      ],
      outputLabel: "merge lane",
      status: "running",
      title: "Quench Tank",
    },
    id: "quench",
    position: { x: 860, y: 408 },
    sourcePosition: Position.Right,
    targetPosition: Position.Left,
    type: FACTORY_GRAPH_NODE_TYPE,
  },
  {
    data: {
      chips: ["vision", "qa"],
      detail: "rejects warped plates and flags seam drift before packing",
      eyebrow: "Inspection",
      inputLabel: "merge lane",
      machineId: "ST-05",
      metrics: [
        { label: "pass", tone: "good", value: "97%" },
        { label: "drift", value: "0.3mm" },
        { label: "alerts", value: "2" },
      ],
      outputLabel: "pack lane",
      status: "running",
      title: "Vision Gate",
    },
    id: "inspect",
    position: { x: 1300, y: 206 },
    sourcePosition: Position.Right,
    targetPosition: Position.Left,
    type: FACTORY_GRAPH_NODE_TYPE,
  },
  {
    data: {
      chips: ["crate", "seal"],
      detail: "stages finished units for outbound pallets and final handoff",
      eyebrow: "Outbound",
      inputLabel: "pack lane",
      machineId: "ST-06",
      metrics: [
        { label: "seal", tone: "good", value: "ok" },
        { label: "queue", value: "6" },
        { label: "dock", value: "west" },
      ],
      outputLabel: "dock",
      status: "blocked",
      title: "Crate Bay",
    },
    id: "pack",
    position: { x: 1670, y: 206 },
    sourcePosition: Position.Right,
    targetPosition: Position.Left,
    type: FACTORY_GRAPH_NODE_TYPE,
  },
];

const factoryEdges: FactoryGraphEdgeDefinition[] = [
  {
    data: {
      cargo: "ore",
      label: "feed",
      packages: [
        { id: "ore-01", kind: "ore", label: "fe", progress: 0.2 },
        { id: "ore-02", kind: "ore", label: "fe", progress: 0.56 },
      ],
      speed: "slow",
    },
    id: "hopper-smelter",
    source: "hopper",
    target: "smelter",
    type: FACTORY_GRAPH_EDGE_TYPE,
  },
  {
    data: {
      cargo: "ingots",
      label: "cast",
      packages: [
        { id: "ingot-01", kind: "heated", label: "ht", progress: 0.28 },
        { id: "ingot-02", kind: "heated", label: "ht", progress: 0.74 },
      ],
      speed: "steady",
    },
    id: "smelter-press",
    source: "smelter",
    target: "press",
    type: FACTORY_GRAPH_EDGE_TYPE,
  },
  {
    data: {
      cargo: "overflow",
      label: "bleed",
      packages: [{ id: "coolant-01", kind: "cooled", label: "cw", progress: 0.48 }],
      speed: "slow",
    },
    id: "smelter-quench",
    source: "smelter",
    target: "quench",
    type: FACTORY_GRAPH_EDGE_TYPE,
  },
  {
    data: {
      cargo: "plates",
      label: "main line",
      packages: [
        { id: "plate-01", kind: "plate", label: "p1", progress: 0.18 },
        { id: "plate-02", kind: "plate", label: "p2", progress: 0.5 },
        { id: "plate-03", kind: "plate", label: "p3", progress: 0.8 },
      ],
      speed: "fast",
    },
    id: "press-inspect",
    selected: true,
    source: "press",
    target: "inspect",
    type: FACTORY_GRAPH_EDGE_TYPE,
  },
  {
    data: {
      cargo: "cooled",
      label: "return",
      packages: [
        { id: "return-01", kind: "cooled", label: "qt", progress: 0.32 },
        { id: "return-02", kind: "cooled", label: "qt", progress: 0.7 },
      ],
      speed: "steady",
    },
    id: "quench-inspect",
    source: "quench",
    target: "inspect",
    type: FACTORY_GRAPH_EDGE_TYPE,
  },
  {
    data: {
      cargo: "crates",
      label: "seal",
      packages: [
        { id: "crate-01", kind: "crate", label: "bx", progress: 0.24 },
        { id: "crate-02", kind: "crate", label: "bx", progress: 0.66 },
      ],
      speed: "fast",
    },
    id: "inspect-pack",
    source: "inspect",
    target: "pack",
    type: FACTORY_GRAPH_EDGE_TYPE,
  },
];

const meta = {
  title: "Concepts/Factory Graph Canvas",
  component: GraphCanvas,
  args: {
    className: "factory-graph-canvas",
    edgeTypes,
    edges: factoryEdges,
    fitViewOptions: { padding: 0.12 },
    miniMapProps: {
      bgColor: "rgba(16, 11, 7, 0.96)",
      maskColor: "rgba(8, 5, 3, 0.76)",
      maskStrokeColor: "rgba(247, 198, 108, 0.42)",
      nodeColor: (node: Node) => getMiniMapNodeColor((node.data as { status?: unknown } | undefined)?.status),
      nodeStrokeColor: (node: Node) =>
        node.selected ? "rgba(255, 237, 204, 0.94)" : "rgba(255, 214, 155, 0.24)",
    },
    nodeTypes,
    nodes: factoryNodes,
    showBackground: true,
    showControls: true,
    showMiniMap: true,
    style: { height: 720 },
  },
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  render: (args) =>
    renderShowcase({
      args,
      cardTitle: "Machine Line",
      copy:
        "This prototype treats nodes like industrial stations and edges like moving conveyor runs, with live package instances rendered from edge data instead of decorative-only motion.",
      extra: "Visual Prototype",
      eyebrow: "Factory Theme",
      title: "An assembly line hiding inside React Flow.",
    }),
} satisfies Meta<FactoryGraphStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const AssemblyLine: Story = {};

export const LiveDispatch: Story = {
  render: () => (
    <FactoryGraphLiveView
      edgeTypes={edgeTypes}
      edges={factoryEdges}
      nodeTypes={nodeTypes}
      nodes={factoryNodes}
    />
  ),
};

function getMiniMapNodeColor(status: unknown) {
  switch (status as FactoryMachineStatus | undefined) {
    case "blocked":
      return "#ff7d6b";
    case "idle":
      return "#92b9d8";
    case "warning":
      return "#f0b25d";
    default:
      return "#7bdba5";
  }
}

function renderShowcase({
  args,
  cardTitle,
  copy,
  extra,
  eyebrow,
  title,
}: {
  args: FactoryGraphStoryArgs;
  cardTitle: string;
  copy: string;
  extra: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <Flex className="factory-graph-story" vertical gap={24} style={{ margin: "0 auto", maxWidth: 1720 }}>
      <Card className="factory-graph-story__hero">
        <Space direction="vertical" size={10}>
          <Typography.Text className="factory-graph-story__eyebrow">{eyebrow}</Typography.Text>
          <Typography.Title level={1} className="signal-ui-text-display" style={titleStyle}>
            {title}
          </Typography.Title>
          <Typography.Paragraph className="factory-graph-story__copy">{copy}</Typography.Paragraph>
        </Space>
      </Card>

      <Card className="factory-graph-story__canvas-card" extra={extra} title={cardTitle}>
        <GraphCanvas<FactoryGraphNodeDefinition, FactoryGraphEdgeDefinition> {...args} />
      </Card>
    </Flex>
  );
}

const titleStyle: CSSProperties = {
  margin: 0,
  maxWidth: 760,
};
