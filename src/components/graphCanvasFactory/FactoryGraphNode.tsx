import { Handle } from "@xyflow/react";
import type { NodeProps } from "@xyflow/react";

import type {
  FactoryGraphNodeDefinition,
  FactoryMachineMetric,
  FactoryMachineStatus,
} from "./factoryGraphTypes.js";

function joinClassNames(...classNames: Array<string | false | null | undefined>) {
  return classNames.filter(Boolean).join(" ");
}

function getStatusLabel(status: FactoryMachineStatus) {
  switch (status) {
    case "blocked":
      return "Halt";
    case "idle":
      return "Idle";
    case "warning":
      return "Heat";
    default:
      return "Run";
  }
}

function getMetricToneClassName(tone: FactoryMachineMetric["tone"]) {
  switch (tone) {
    case "good":
      return "factory-graph-node__metric--good";
    case "warning":
      return "factory-graph-node__metric--warning";
    default:
      return undefined;
  }
}

export function FactoryGraphNode({
  data,
  selected,
  sourcePosition,
  targetPosition,
}: NodeProps<FactoryGraphNodeDefinition>) {
  const status = data?.status ?? "running";
  const title = data?.title ?? "Unnamed Machine";

  return (
    <div
      className={joinClassNames(
        "factory-graph-node",
        `factory-graph-node--${status}`,
        selected && "factory-graph-node--selected",
      )}
    >
      {targetPosition ? (
        <Handle
          className="factory-graph-node__handle factory-graph-node__handle--target"
          isConnectable={false}
          position={targetPosition}
          type="target"
        />
      ) : null}

      <div className="factory-graph-node__cap">
        <span className="factory-graph-node__serial">{data?.machineId ?? "ST-00"}</span>
        <span aria-hidden className="factory-graph-node__lamp" />
      </div>

      <div className="factory-graph-node__body">
        {data?.eyebrow ? <div className="factory-graph-node__eyebrow">{data.eyebrow}</div> : null}

        <div className="factory-graph-node__title-row">
          <div className="factory-graph-node__title">{title}</div>
          <div className="factory-graph-node__status">{getStatusLabel(status)}</div>
        </div>

        {data?.detail ? <div className="factory-graph-node__detail">{data.detail}</div> : null}

        {data?.metrics?.length ? (
          <div className="factory-graph-node__metrics">
            {data.metrics.slice(0, 3).map((metric) => (
              <div
                className={joinClassNames(
                  "factory-graph-node__metric",
                  getMetricToneClassName(metric.tone),
                )}
                key={`${metric.label}-${metric.value}`}
              >
                <div className="factory-graph-node__metric-value">{metric.value}</div>
                <div className="factory-graph-node__metric-label">{metric.label}</div>
              </div>
            ))}
          </div>
        ) : null}

        {data?.chips?.length ? (
          <div className="factory-graph-node__chips">
            {data.chips.map((chip) => (
              <span className="factory-graph-node__chip" key={chip}>
                {chip}
              </span>
            ))}
          </div>
        ) : null}
      </div>

      <div className="factory-graph-node__ports">
        <span className="factory-graph-node__port">{data?.inputLabel ?? "intake"}</span>
        <span className="factory-graph-node__port">{data?.outputLabel ?? "output"}</span>
      </div>

      {sourcePosition ? (
        <Handle
          className="factory-graph-node__handle factory-graph-node__handle--source"
          isConnectable={false}
          position={sourcePosition}
          type="source"
        />
      ) : null}
    </div>
  );
}
