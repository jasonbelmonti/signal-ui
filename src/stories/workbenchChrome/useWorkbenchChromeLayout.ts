import { startTransition, useEffectEvent, useRef, useState } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react";

const defaultPaneSizes = {
  dock: 188,
  inspector: 320,
  sidebar: 320,
} as const;

const minPaneSizes = {
  dock: 132,
  inspector: 280,
  sidebar: 288,
} as const;

const maxPaneSizes = {
  dock: 320,
  inspector: 380,
  sidebar: 380,
} as const;

const paneStepSizes = {
  dock: 20,
  inspector: 20,
  sidebar: 20,
} as const;

type WorkbenchChromePaneKey = keyof typeof defaultPaneSizes;

interface WorkbenchChromeLayoutState {
  dockSize: number;
  dockVisible: boolean;
  inspectorSize: number;
  inspectorVisible: boolean;
  sidebarSize: number;
  sidebarVisible: boolean;
}

interface WorkbenchChromeDragState {
  pane: WorkbenchChromePaneKey;
  pointerId: number;
  startSize: number;
  startX: number;
  startY: number;
}

type WorkbenchChromeLayoutStyle = CSSProperties & {
  "--signal-ui-workbench-dock-size"?: string;
  "--signal-ui-workbench-inspector-size"?: string;
  "--signal-ui-workbench-sidebar-size"?: string;
};

const initialLayoutState: WorkbenchChromeLayoutState = {
  dockSize: defaultPaneSizes.dock,
  dockVisible: true,
  inspectorSize: defaultPaneSizes.inspector,
  inspectorVisible: true,
  sidebarSize: defaultPaneSizes.sidebar,
  sidebarVisible: true,
};

export function useWorkbenchChromeLayout() {
  const [layout, setLayout] = useState(initialLayoutState);
  const [activePane, setActivePane] = useState<WorkbenchChromePaneKey | null>(null);
  const dragStateRef = useRef<WorkbenchChromeDragState | null>(null);

  const stopDrag = useEffectEvent(() => {
    dragStateRef.current = null;
    setActivePane(null);

    if (typeof document !== "undefined") {
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
    }
  });

  const updateDrag = useEffectEvent((clientX: number, clientY: number) => {
    const dragState = dragStateRef.current;

    if (!dragState) {
      return;
    }

    setLayout((previousLayout) => {
      switch (dragState.pane) {
        case "sidebar":
          return {
            ...previousLayout,
            sidebarSize: clampPaneSize(
              "sidebar",
              dragState.startSize + (clientX - dragState.startX),
            ),
          };
        case "inspector":
          return {
            ...previousLayout,
            inspectorSize: clampPaneSize(
              "inspector",
              dragState.startSize - (clientX - dragState.startX),
            ),
          };
        case "dock":
          return {
            ...previousLayout,
            dockSize: clampPaneSize(
              "dock",
              dragState.startSize - (clientY - dragState.startY),
            ),
          };
        default:
          return previousLayout;
      }
    });
  });

  const beginResize =
    (pane: WorkbenchChromePaneKey) =>
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (!isPaneVisible(layout, pane)) {
        return;
      }

      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);

      dragStateRef.current = {
        pane,
        pointerId: event.pointerId,
        startSize: getPaneSize(layout, pane),
        startX: event.clientX,
        startY: event.clientY,
      };

      setActivePane(pane);

      if (typeof document !== "undefined") {
        document.body.style.userSelect = "none";
        document.body.style.cursor = pane === "dock" ? "row-resize" : "col-resize";
      }
    };

  const handleResizeMove = useEffectEvent((event: ReactPointerEvent<HTMLDivElement>) => {
    const dragState = dragStateRef.current;

    if (!dragState || dragState.pointerId !== event.pointerId) {
      return;
    }

    event.preventDefault();
    updateDrag(event.clientX, event.clientY);
  });

  const handleResizeEnd = useEffectEvent((event: ReactPointerEvent<HTMLDivElement>) => {
    const dragState = dragStateRef.current;

    if (!dragState || dragState.pointerId !== event.pointerId) {
      return;
    }

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    stopDrag();
  });

  const togglePane = (pane: WorkbenchChromePaneKey) => {
    stopDrag();

    startTransition(() => {
      setLayout((previousLayout) => {
        switch (pane) {
          case "sidebar":
            return {
              ...previousLayout,
              sidebarSize: Math.max(previousLayout.sidebarSize, defaultPaneSizes.sidebar),
              sidebarVisible: !previousLayout.sidebarVisible,
            };
          case "inspector":
            return {
              ...previousLayout,
              inspectorSize: Math.max(previousLayout.inspectorSize, defaultPaneSizes.inspector),
              inspectorVisible: !previousLayout.inspectorVisible,
            };
          case "dock":
            return {
              ...previousLayout,
              dockSize: Math.max(previousLayout.dockSize, defaultPaneSizes.dock),
              dockVisible: !previousLayout.dockVisible,
            };
          default:
            return previousLayout;
        }
      });
    });
  };

  const resizePaneBy = (pane: WorkbenchChromePaneKey, delta: number) => {
    stopDrag();

    startTransition(() => {
      setLayout((previousLayout) => {
        switch (pane) {
          case "sidebar":
            return {
              ...previousLayout,
              sidebarSize: clampPaneSize(
                "sidebar",
                (previousLayout.sidebarVisible
                  ? previousLayout.sidebarSize
                  : defaultPaneSizes.sidebar) + delta,
              ),
              sidebarVisible: true,
            };
          case "inspector":
            return {
              ...previousLayout,
              inspectorSize: clampPaneSize(
                "inspector",
                (previousLayout.inspectorVisible
                  ? previousLayout.inspectorSize
                  : defaultPaneSizes.inspector) + delta,
              ),
              inspectorVisible: true,
            };
          case "dock":
            return {
              ...previousLayout,
              dockSize: clampPaneSize(
                "dock",
                (previousLayout.dockVisible
                  ? previousLayout.dockSize
                  : defaultPaneSizes.dock) + delta,
              ),
              dockVisible: true,
            };
          default:
            return previousLayout;
        }
      });
    });
  };

  const resetPane = (pane: WorkbenchChromePaneKey) => {
    stopDrag();

    startTransition(() => {
      setLayout((previousLayout) => {
        switch (pane) {
          case "sidebar":
            return {
              ...previousLayout,
              sidebarSize: defaultPaneSizes.sidebar,
              sidebarVisible: true,
            };
          case "inspector":
            return {
              ...previousLayout,
              inspectorSize: defaultPaneSizes.inspector,
              inspectorVisible: true,
            };
          case "dock":
            return {
              ...previousLayout,
              dockSize: defaultPaneSizes.dock,
              dockVisible: true,
            };
          default:
            return previousLayout;
        }
      });
    });
  };

  const style: WorkbenchChromeLayoutStyle = {
    "--signal-ui-workbench-dock-size": layout.dockVisible ? `${layout.dockSize}px` : "0px",
    "--signal-ui-workbench-inspector-size": layout.inspectorVisible
      ? `${layout.inspectorSize}px`
      : "0px",
    "--signal-ui-workbench-sidebar-size": layout.sidebarVisible
      ? `${layout.sidebarSize}px`
      : "0px",
  };

  return {
    activePane,
    beginResize,
    handleResizeEnd,
    handleResizeMove,
    dock: {
      decrease: () => {
        resizePaneBy("dock", -paneStepSizes.dock);
      },
      increase: () => {
        resizePaneBy("dock", paneStepSizes.dock);
      },
      isDragging: activePane === "dock",
      isVisible: layout.dockVisible,
      max: maxPaneSizes.dock,
      min: minPaneSizes.dock,
      reset: () => {
        resetPane("dock");
      },
      size: layout.dockSize,
      toggle: () => {
        togglePane("dock");
      },
    },
    inspector: {
      decrease: () => {
        resizePaneBy("inspector", -paneStepSizes.inspector);
      },
      increase: () => {
        resizePaneBy("inspector", paneStepSizes.inspector);
      },
      isDragging: activePane === "inspector",
      isVisible: layout.inspectorVisible,
      max: maxPaneSizes.inspector,
      min: minPaneSizes.inspector,
      reset: () => {
        resetPane("inspector");
      },
      size: layout.inspectorSize,
      toggle: () => {
        togglePane("inspector");
      },
    },
    sidebar: {
      decrease: () => {
        resizePaneBy("sidebar", -paneStepSizes.sidebar);
      },
      increase: () => {
        resizePaneBy("sidebar", paneStepSizes.sidebar);
      },
      isDragging: activePane === "sidebar",
      isVisible: layout.sidebarVisible,
      max: maxPaneSizes.sidebar,
      min: minPaneSizes.sidebar,
      reset: () => {
        resetPane("sidebar");
      },
      size: layout.sidebarSize,
      toggle: () => {
        togglePane("sidebar");
      },
    },
    style,
  };
}

function clampPaneSize(pane: WorkbenchChromePaneKey, value: number) {
  return Math.max(minPaneSizes[pane], Math.min(value, maxPaneSizes[pane]));
}

function getPaneSize(layout: WorkbenchChromeLayoutState, pane: WorkbenchChromePaneKey) {
  switch (pane) {
    case "sidebar":
      return layout.sidebarSize;
    case "inspector":
      return layout.inspectorSize;
    case "dock":
      return layout.dockSize;
    default:
      return defaultPaneSizes[pane];
  }
}

function isPaneVisible(layout: WorkbenchChromeLayoutState, pane: WorkbenchChromePaneKey) {
  switch (pane) {
    case "sidebar":
      return layout.sidebarVisible;
    case "inspector":
      return layout.inspectorVisible;
    case "dock":
      return layout.dockVisible;
    default:
      return true;
  }
}
