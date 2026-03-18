import type { Edge, Node } from "@xyflow/react";

export const FACTORY_GRAPH_NODE_TYPE = "factory-machine-node";
export const FACTORY_GRAPH_EDGE_TYPE = "factory-conveyor-edge";

export const factoryMachineStatuses = ["idle", "running", "warning", "blocked"] as const;
export type FactoryMachineStatus = (typeof factoryMachineStatuses)[number];

export type FactoryMetricTone = "good" | "neutral" | "warning";
export type FactoryConveyorSpeed = "slow" | "steady" | "fast";
export const factoryPackageKinds = ["ore", "heated", "plate", "cooled", "crate"] as const;
export type FactoryPackageKind = (typeof factoryPackageKinds)[number];

export interface FactoryMachineMetric {
  label: string;
  tone?: FactoryMetricTone;
  value: string;
}

export interface FactoryEdgePackage {
  id: string;
  kind?: FactoryPackageKind;
  label?: string;
  progress: number;
}

export interface FactoryGraphNodeData extends Record<string, unknown> {
  chips?: string[];
  detail?: string;
  eyebrow?: string;
  inputLabel?: string;
  machineId?: string;
  metrics?: FactoryMachineMetric[];
  outputLabel?: string;
  status?: FactoryMachineStatus;
  title?: string;
}

export interface FactoryGraphEdgeData extends Record<string, unknown> {
  cargo?: string;
  label?: string;
  packages?: FactoryEdgePackage[];
  speed?: FactoryConveyorSpeed;
}

export type FactoryGraphNodeDefinition = Node<
  FactoryGraphNodeData,
  typeof FACTORY_GRAPH_NODE_TYPE
>;
export type FactoryGraphEdgeDefinition = Edge<
  FactoryGraphEdgeData,
  typeof FACTORY_GRAPH_EDGE_TYPE
>;
