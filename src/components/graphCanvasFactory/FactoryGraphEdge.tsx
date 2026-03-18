import { BaseEdge, getSmoothStepPath } from "@xyflow/react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { EdgeProps } from "@xyflow/react";

import type {
  FactoryEdgePackage,
  FactoryConveyorSpeed,
  FactoryGraphEdgeDefinition,
} from "./factoryGraphTypes.js";
import { getFactoryEdgePackagePoses } from "./getFactoryEdgePackagePose.js";

function joinClassNames(...classNames: Array<string | false | null | undefined>) {
  return classNames.filter(Boolean).join(" ");
}

function encodeMarkerIdPart(value: string) {
  return encodeURIComponent(value).replace(/%/g, "_");
}

function getSpeedClassName(speed: FactoryConveyorSpeed | undefined) {
  switch (speed) {
    case "fast":
      return "factory-graph-edge__track--fast";
    case "slow":
      return "factory-graph-edge__track--slow";
    default:
      return "factory-graph-edge__track--steady";
  }
}

function getPackageKindClassName(kind: FactoryEdgePackage["kind"]) {
  switch (kind) {
    case "cooled":
      return "factory-graph-edge__package--cooled";
    case "crate":
      return "factory-graph-edge__package--crate";
    case "heated":
      return "factory-graph-edge__package--heated";
    case "ore":
      return "factory-graph-edge__package--ore";
    case "plate":
      return "factory-graph-edge__package--plate";
    default:
      return undefined;
  }
}

export function FactoryGraphEdge({
  data,
  id,
  interactionWidth,
  label,
  selected,
  sourcePosition,
  sourceX,
  sourceY,
  targetPosition,
  targetX,
  targetY,
}: EdgeProps<FactoryGraphEdgeDefinition>) {
  const edgeInstanceId = useId();
  const trackRef = useRef<SVGPathElement | null>(null);
  const markerId = `factory-graph-crate-${encodeMarkerIdPart(edgeInstanceId)}-${encodeMarkerIdPart(id)}`;
  const [path, labelX, labelY] = getSmoothStepPath({
    borderRadius: 22,
    offset: 24,
    sourcePosition,
    sourceX,
    sourceY,
    targetPosition,
    targetX,
    targetY,
  });
  const packages = data?.packages ?? [];
  const packageSignature = useMemo(
    () =>
      packages
        .map((pkg) => `${pkg.id}:${pkg.kind ?? "default"}:${pkg.label ?? ""}:${pkg.progress}`)
        .join("|"),
    [packages],
  );
  const [packagePoses, setPackagePoses] = useState(() =>
    trackRef.current ? getFactoryEdgePackagePoses(trackRef.current, packages) : [],
  );

  useEffect(() => {
    if (!trackRef.current) {
      setPackagePoses([]);
      return;
    }

    setPackagePoses(getFactoryEdgePackagePoses(trackRef.current, packages));
  }, [packageSignature, path, packages]);

  const edgeLabel = data?.cargo ? `${data?.label ?? label ?? "lane"} ${data.cargo}` : data?.label ?? label;

  return (
    <>
      <defs>
        <marker
          id={markerId}
          markerHeight="12"
          markerUnits="userSpaceOnUse"
          markerWidth="12"
          orient="auto"
          refX="10.5"
          refY="6"
          viewBox="0 0 12 12"
        >
          <rect
            fill={selected ? "#f7c66c" : "#d1973d"}
            height="8"
            rx="1.5"
            stroke="#21160a"
            strokeWidth="1"
            width="8"
            x="2"
            y="2"
          />
          <path d="M 3.2 6 H 8.8" stroke="#21160a" strokeWidth="1" />
        </marker>
      </defs>

      <path className="factory-graph-edge__track factory-graph-edge__track--shadow" d={path} />
      <path className="factory-graph-edge__track factory-graph-edge__track--rail" d={path} ref={trackRef} />
      <path className="factory-graph-edge__track factory-graph-edge__track--belt" d={path} />
      <path
        className={joinClassNames(
          "factory-graph-edge__track factory-graph-edge__track--slats",
          getSpeedClassName(data?.speed),
          selected && "factory-graph-edge__track--selected",
        )}
        d={path}
        markerEnd={`url(#${markerId})`}
      />
      {packagePoses.map((pkg) => (
        <g
          className={joinClassNames(
            "factory-graph-edge__package",
            getPackageKindClassName(pkg.kind),
          )}
          key={pkg.id}
          transform={`translate(${pkg.x} ${pkg.y}) rotate(${pkg.angle})`}
        >
          <rect className="factory-graph-edge__package-shadow" height="14" rx="4" width="24" x="-12" y="-7" />
          <rect className="factory-graph-edge__package-body" height="12" rx="3" width="22" x="-11" y="-6" />
          <path className="factory-graph-edge__package-straps" d="M -5.5 -6 V 6 M 0 -6 V 6 M 5.5 -6 V 6" />
          {pkg.label ? (
            <text
              className="factory-graph-edge__package-label"
              dominantBaseline="central"
              textAnchor="middle"
              x="0"
              y="0.5"
            >
              {pkg.label}
            </text>
          ) : null}
        </g>
      ))}

      <BaseEdge
        className="factory-graph-edge__interaction"
        interactionWidth={interactionWidth ?? 28}
        label={edgeLabel}
        labelBgBorderRadius={4}
        labelBgPadding={[10, 5]}
        labelBgStyle={{
          fill: "rgba(24, 17, 11, 0.96)",
          stroke: selected ? "rgba(247, 198, 108, 0.8)" : "rgba(255, 214, 155, 0.24)",
          strokeWidth: 1,
        }}
        labelShowBg={Boolean(edgeLabel)}
        labelStyle={{
          fill: selected ? "#ffe3b1" : "rgba(255, 232, 194, 0.82)",
          fontFamily: "var(--signal-ui-font-ui)",
          fontSize: 9,
          fontWeight: 700,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
        }}
        labelX={labelX}
        labelY={labelY}
        path={path}
        style={{
          stroke: "rgba(0, 0, 0, 0)",
          strokeWidth: 18,
        }}
      />
    </>
  );
}
