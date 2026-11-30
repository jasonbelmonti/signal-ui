import type { FactoryEdgePackage } from "./factoryGraphTypes.js";

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export interface FactoryEdgePackagePose extends FactoryEdgePackage {
  angle: number;
  x: number;
  y: number;
}

export function getFactoryEdgePackagePoses(
  pathElement: SVGPathElement,
  packages: FactoryEdgePackage[],
): FactoryEdgePackagePose[] {
  if (typeof pathElement.getTotalLength !== "function" || typeof pathElement.getPointAtLength !== "function") {
    return [];
  }

  const totalLength = pathElement.getTotalLength();

  if (!Number.isFinite(totalLength) || totalLength <= 0) {
    return [];
  }

  const tangentDistance = Math.min(totalLength * 0.08, Math.max(6, totalLength * 0.01));

  return packages.map((pkg) => {
    const progress = clamp(pkg.progress, 0, 1);
    const length = totalLength * progress;
    const point = pathElement.getPointAtLength(length);
    const behind = pathElement.getPointAtLength(Math.max(0, length - tangentDistance));
    const ahead = pathElement.getPointAtLength(Math.min(totalLength, length + tangentDistance));
    const angle = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI;

    return {
      ...pkg,
      angle,
      x: point.x,
      y: point.y,
    };
  });
}

export function getFactoryEdgePackagePosesForPath(
  path: string,
  packages: FactoryEdgePackage[],
): FactoryEdgePackagePose[] {
  if (typeof document === "undefined") {
    return [];
  }

  const pathElement = document.createElementNS("http://www.w3.org/2000/svg", "path");
  pathElement.setAttribute("d", path);

  return getFactoryEdgePackagePoses(pathElement, packages);
}
