"use client";

import { useEffect, useState } from "react";
import { gsap } from "gsap";

export function LoaderCurtain() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const hide = () => {
        setProgress(100);
        setVisible(false);
        gsap.ticker.remove(hide);
      };
      gsap.ticker.add(hide);
      return () => gsap.ticker.remove(hide);
    }

    const started = performance.now();
    let timeout = 0;

    const update = () => {
      const elapsed = performance.now() - started;
      setProgress(Math.min(100, Math.round((elapsed / 900) * 100)));
      if (elapsed >= 900) {
        gsap.ticker.remove(update);
        timeout = window.setTimeout(() => setVisible(false), 180);
      }
    };

    gsap.ticker.add(update);
    return () => {
      gsap.ticker.remove(update);
      window.clearTimeout(timeout);
    };
  }, []);

  if (!visible) return null;
  return (
    <div className="loader-curtain" role="status" aria-label={`Loading experience ${progress}%`}>
      <div className="loader-inner">
        <span className="loader-mark">
          P<span>.</span>
        </span>
        <div className="loader-caption">
          <span>SETTING THE SCENE</span>
          <span>{String(progress).padStart(2, "0")}%</span>
        </div>
        <div className="loader-track">
          <span style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
      </div>
    </div>
  );
}
