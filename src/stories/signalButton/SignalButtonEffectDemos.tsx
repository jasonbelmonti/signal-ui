import { GiftOutlined, ThunderboltOutlined } from "@ant-design/icons";
import { Button, Flex, Space, Typography } from "antd";
import { startTransition, useEffect, useState } from "react";
import type { CSSProperties } from "react";

import { SignalButton } from "../../components/SignalButton.js";
import {
  getLootBoxEffectState,
  type LootBoxEffectState,
} from "./lootBoxEffect.js";
import { useHoldToTriggerController } from "./useHoldToTriggerController.js";
import { useHoldToTriggerLootBoxSound } from "./sound/useHoldToTriggerLootBoxSound.js";

export function LoopingSignalButton() {
  const [fillPercent, setFillPercent] = useState(18);

  useEffect(() => {
    const startedAt = Date.now();
    const intervalId = window.setInterval(() => {
      const cycleMs = 2800;
      const phase = ((Date.now() - startedAt) % cycleMs) / cycleMs;
      const mirroredPhase = phase <= 0.5 ? phase * 2 : (1 - phase) * 2;
      const easedFill = 14 + mirroredPhase * 76;

      setFillPercent(Math.round(easedFill / 2) * 2);
    }, 90);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <SignalButton
      block
      edgeWidth={28}
      fillPercent={fillPercent}
      icon={<ThunderboltOutlined />}
      size="large"
    >
      Prime Reactor
    </SignalButton>
  );
}

export function LootBoxSignalButton() {
  const [effectState, setEffectState] = useState<LootBoxEffectState>(() => getLootBoxEffectState(0));

  useEffect(() => {
    const startedAt = performance.now();
    const intervalId = window.setInterval(() => {
      const elapsedMs = (performance.now() - startedAt) % 2400;
      const nextState = getLootBoxEffectState(elapsedMs);

      startTransition(() => {
        setEffectState(nextState);
      });
    }, 70);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <SignalButton
      block
      cooldownPercent={effectState.cooldownPercent}
      edgeWidth={30}
      fillPercent={effectState.fillPercent}
      icon={<GiftOutlined />}
      pulseBurst={effectState.pulseBurst}
      rewardColor="#54ecff"
      size="large"
      wakePercent={effectState.wakePercent}
    >
      {effectState.label}
    </SignalButton>
  );
}

export function HoldToTriggerSignalButton() {
  const sound = useHoldToTriggerLootBoxSound();
  const { reset, startHolding, stopHolding, visualState } = useHoldToTriggerController({
    onFrame: sound.handleFrame,
    onHoldStart: sound.handleHoldStart,
    onHoldStop: sound.handleHoldStop,
    onReset: sound.handleReset,
  });

  const releaseHold = (event?: { currentTarget: EventTarget & HTMLElement; pointerId?: number }) => {
    if (
      event &&
      typeof event.pointerId === "number" &&
      event.currentTarget.hasPointerCapture(event.pointerId)
    ) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    stopHolding();
  };

  return (
    <Space direction="vertical" size={16} style={{ width: "100%" }}>
      <div style={{ maxWidth: 420 }}>
        <SignalButton
          block
          onBlur={() => {
            stopHolding();
          }}
          cooldownPercent={visualState.cooldownPercent}
          edgeWidth={30}
          fillPercent={visualState.fillPercent}
          icon={<GiftOutlined />}
          onContextMenu={(event) => event.preventDefault()}
          onKeyDown={(event) => {
            if (event.repeat) {
              return;
            }

            if (event.key === " " || event.key === "Enter") {
              event.preventDefault();
              startHolding();
            }
          }}
          onKeyUp={(event) => {
            if (event.key === " " || event.key === "Enter") {
              event.preventDefault();
              stopHolding();
            }
          }}
          onPointerCancel={(event) => {
            releaseHold(event);
          }}
          onPointerDown={(event) => {
            event.preventDefault();
            event.currentTarget.setPointerCapture(event.pointerId);
            startHolding();
          }}
          onPointerUp={(event) => {
            releaseHold(event);
          }}
          pulseBurst={visualState.pulseBurst}
          rewardColor="#54ecff"
          size="large"
          wakePercent={visualState.wakePercent}
        >
          {visualState.label}
        </SignalButton>
      </div>

      <Flex align="center" gap={12} wrap="wrap">
        <Typography.Text style={copyStyle}>{visualState.status}</Typography.Text>
        <Typography.Text style={{ ...copyStyle, color: "rgba(84, 236, 255, 0.88)" }}>
          Triggered: {visualState.triggerCount}
        </Typography.Text>
        <Typography.Text style={copyStyle}>{sound.status}</Typography.Text>
        <Button disabled={!sound.isSupported} onClick={sound.toggleEnabled} size="small">
          {sound.enabled ? "Mute Sound" : "Enable Sound"}
        </Button>
        <Button onClick={reset} size="small">
          Reset Demo
        </Button>
      </Flex>
    </Space>
  );
}

const copyStyle: CSSProperties = {
  margin: 0,
  color: "rgba(245, 245, 240, 0.84)",
  maxWidth: 680,
};
