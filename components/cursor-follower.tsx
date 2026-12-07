"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function CursorFollower() {
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const element = cursor.current;
    if (!element) return;

    gsap.set(element, { xPercent: -50, yPercent: -50 });
    const moveX = gsap.quickTo(element, "x", { duration: 0.35, ease: "power3" });
    const moveY = gsap.quickTo(element, "y", { duration: 0.35, ease: "power3" });
    const onMove = (event: PointerEvent) => {
      gsap.set(element, { opacity: 1 });
      moveX(event.clientX);
      moveY(event.clientY);
    };
    const onOver = (event: PointerEvent) => {
      const target = event.target;
      const interactive = target instanceof Element && target.closest("a, button, input, textarea");
      element.classList.toggle("cursor-active", Boolean(interactive));
    };
    const onBlur = () => gsap.set(element, { opacity: 0 });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("blur", onBlur);
    };
  }, []);

  return (
    <div className="custom-cursor" ref={cursor} aria-hidden="true">
      <span />
    </div>
  );
}
