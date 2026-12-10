import { Suspense, lazy, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { getGPUTier } from "detect-gpu";
import type { WebGLRenderer } from "three";
import { useWorldRuntime } from "@/hooks/use-world-runtime";
import { useSiteStore, type DeviceTier } from "@/store/site-store";

const ExperienceCanvas = lazy(() =>
  import("@/canvas/experience-canvas").then((module) => ({
    default: module.ExperienceCanvas,
  })),
);

export function ExperienceRuntime() {
  const [ready, setReady] = useState(false);
  const [canRender3D, setCanRender3D] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [renderer, setRenderer] = useState<WebGLRenderer | null>(null);
  const [viewport, setViewport] = useState({ width: window.innerWidth, height: window.innerHeight });
  const tier = useSiteStore((state) => state.deviceTier);
  const setTier = useSiteStore((state) => state.setDeviceTier);
  useWorldRuntime();

  useEffect(() => {
    const updateViewport = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener("resize", updateViewport, { passive: true });
    window.addEventListener("orientationchange", updateViewport);
    return () => {
      window.removeEventListener("resize", updateViewport);
      window.removeEventListener("orientationchange", updateViewport);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const browserCapabilities = navigator as Navigator & {
      connection?: { saveData?: boolean };
      deviceMemory?: number;
    };
    const saveData = Boolean(browserCapabilities.connection?.saveData);
    const lowMemory =
      browserCapabilities.deviceMemory !== undefined && browserCapabilities.deviceMemory < 2;
    const lowHardware = navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency < 4;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const lowCapacity = lowMemory || (lowHardware && coarsePointer);
    const testCanvas = document.createElement("canvas");
    const supportsWebGL = Boolean(
      testCanvas.getContext("webgl2") || testCanvas.getContext("webgl"),
    );

    if (reducedMotion || saveData || !supportsWebGL || lowCapacity) {
      setCanRender3D(false);
      setTier("low");
      setReady(true);
      return () => {
        cancelled = true;
      };
    }

    void getGPUTier()
      .then((result) => {
        if (cancelled) return;
        const nextTier: DeviceTier = result.tier >= 3 ? "high" : result.tier >= 2 ? "medium" : "low";
        setTier(nextTier);
        setCanRender3D(true);
        setReady(true);
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        console.error("GPU tier detection failed; using the medium-quality scene:", error);
        setTier("medium");
        setCanRender3D(true);
        setReady(true);
      });

    return () => {
      cancelled = true;
    };
  }, [setTier]);

  function lowerQuality() {
    const current = useSiteStore.getState().deviceTier;
    if (current === "high") setTier("medium");
    else if (current === "medium") setTier("low");
  }

  function raiseQuality() {
    const current = useSiteStore.getState().deviceTier;
    const nextTier = current === "low" ? "medium" : "high";
    setTier(nextTier);
    setCanRender3D(true);
  }

  const phoneViewport =
    viewport.width <= 599 ||
    (viewport.height <= 500 && viewport.width <= 1023);

  useEffect(() => {
    if (!renderer) return;
    const canvas = renderer.domElement;
    const onContextLost = (event: Event) => {
      event.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => setContextLost(false);
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);
    return () => {
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
    };
  }, [renderer]);

  useEffect(() => {
    if (!canRender3D) setRenderer(null);
  }, [canRender3D]);

  useEffect(() => {
    document.documentElement.dataset.deviceTier = tier;
  }, [tier]);

  useEffect(() => {
    if (!canRender3D || tier === "low") return;
    let frames = 0;
    let startedAt = performance.now();
    let frame = 0;
    const measure = () => {
      frames += 1;
      const elapsed = performance.now() - startedAt;
      if (elapsed >= 3000) {
        const fps = frames * 1000 / elapsed;
        const current = useSiteStore.getState().deviceTier;
        if (fps < 30 && current === "medium") setTier("low");
        else if (fps < 45 && current === "high") setTier("medium");
        frames = 0;
        startedAt = performance.now();
      }
      frame = window.requestAnimationFrame(measure);
    };
    frame = window.requestAnimationFrame(measure);
    return () => window.cancelAnimationFrame(frame);
  }, [canRender3D, tier, setTier]);

  return (
    <div className="experience-canvas" aria-hidden="true">
      {(!ready || !canRender3D || contextLost) && <div className="canvas-loading" />}
      {ready && canRender3D && (
        <Suspense fallback={<div className="canvas-loading" />}>
          <Canvas
            frameloop="demand"
            dpr={
              phoneViewport
                ? [1, 1.5]
                : viewport.width <= 1279
                  ? [1, 2]
                  : tier === "high"
                    ? [1, 1.5]
                    : [1, 1.25]
            }
            camera={{ position: [0, 0, 7], fov: 42, near: 0.1, far: 100 }}
            gl={{
              alpha: true,
              antialias: viewport.width > 1023,
              powerPreference: "high-performance",
            }}
            onCreated={({ gl }) => setRenderer(gl)}
          >
            <PerformanceMonitor onDecline={lowerQuality} onIncline={raiseQuality} />
            <ExperienceCanvas />
          </Canvas>
        </Suspense>
      )}
    </div>
  );
}
