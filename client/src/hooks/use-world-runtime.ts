import { useEffect } from "react";
import { advance } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useSiteStore } from "@/store/site-store";

gsap.registerPlugin(ScrollTrigger);

export function useWorldRuntime() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const setScrollProgress = useSiteStore.getState().setScrollProgress;
    const setPointer = useSiteStore.getState().setPointer;
    const releaseSkillDrag = useSiteStore.getState().releaseSkillDrag;
    const lenis = reducedMotion
      ? null
      : new Lenis({
          autoRaf: false,
          smoothWheel: true,
          syncTouch: false,
          lerp: 0.09,
        });

    const progressTrigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 0,
      end: "max",
      onUpdate: (self) => setScrollProgress(self.progress),
    });
    const updateScroll = () => ScrollTrigger.update();
    const updatePointer = (event: PointerEvent) => {
      setPointer(
        (event.clientX / window.innerWidth) * 2 - 1,
        1 - (event.clientY / window.innerHeight) * 2,
      );
    };
    const endPointer = () => releaseSkillDrag();
    window.addEventListener("pointermove", updatePointer, { passive: true });
    window.addEventListener("pointerup", endPointer);
    window.addEventListener("pointercancel", endPointer);
    if (lenis) {
      lenis.on("scroll", updateScroll);
    } else {
      window.addEventListener("scroll", updateScroll, { passive: true });
    }
    const unsubscribeOverlayState = useSiteStore.subscribe((state, previousState) => {
      const overlayOpen = state.menuOpen || state.modalOpen;
      const previousOverlayOpen = previousState.menuOpen || previousState.modalOpen;
      if (overlayOpen === previousOverlayOpen) return;
      if (overlayOpen) lenis?.stop();
      else lenis?.start();
    });

    let visible = document.visibilityState === "visible";
    const updateVisibility = () => {
      visible = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", updateVisibility);

    const tick = (time: number) => {
      const site = useSiteStore.getState();
      if (!visible || site.menuOpen || site.modalOpen) return;
      const timestamp = time * 1000;
      lenis?.raf(timestamp);
      advance(timestamp);
    };
    gsap.ticker.lagSmoothing(0);
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      lenis?.off("scroll", updateScroll);
      lenis?.destroy();
      unsubscribeOverlayState();
      progressTrigger.kill();
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("pointermove", updatePointer);
      window.removeEventListener("pointerup", endPointer);
      window.removeEventListener("pointercancel", endPointer);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);
}
