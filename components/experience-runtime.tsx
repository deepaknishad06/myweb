"use client";

import dynamic from "next/dynamic";
import { Suspense, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useSiteStore } from "@/store/site-store";
import { LoaderCurtain } from "@/components/loader-curtain";
import { AssistantWidget } from "@/components/assistant-widget";
import { CursorFollower } from "@/components/cursor-follower";

const ExperienceCanvas = dynamic(
  () => import("@/components/canvas/experience-canvas").then((module) => module.ExperienceCanvas),
  { ssr: false, loading: () => <div className="canvas-loading" aria-hidden="true" /> },
);

export function ExperienceRuntime() {
  const [motionAllowed, setMotionAllowed] = useState(
    () =>
      typeof window !== "undefined" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const setProgress = useSiteStore((state) => state.setScrollProgress);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".section-label").forEach((label) => {
        gsap.fromTo(
          label,
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: { trigger: label, start: "top 91%", once: true },
          },
        );
      });
    });
    return () => context.revert();
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = (event: MediaQueryListEvent) => setMotionAllowed(!event.matches);
    reducedMotion.addEventListener("change", updateMotion);
    return () => reducedMotion.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    if (!motionAllowed) {
      const update = () => {
        const total = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(total > 0 ? window.scrollY / total : 0);
      };
      update();
      window.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
      return () => {
        window.removeEventListener("scroll", update);
        window.removeEventListener("resize", update);
      };
    }
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.35,
    });

    const onScroll = ({ progress }: { progress: number }) => setProgress(progress);
    lenis.on("scroll", onScroll);
    lenis.on("scroll", ScrollTrigger.update);
    setProgress(lenis.progress);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      gsap.ticker.lagSmoothing(500, 33);
    };
  }, [motionAllowed, setProgress]);

  return (
    <>
      <Suspense fallback={null}>
        <ExperienceCanvas />
      </Suspense>
      <LoaderCurtain />
      <AssistantWidget />
      <CursorFollower />
    </>
  );
}
