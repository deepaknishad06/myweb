import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";

export function DeferredContent({
  children,
  className = "",
  minHeight,
}: {
  children: ReactNode;
  className?: string;
  minHeight: string;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      setReady(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "900px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`deferred-content ${className}`} ref={container} style={{ minHeight }}>
      {ready && (
        <Suspense fallback={<p className="section-loading" role="status">Loading section…</p>}>
          {children}
        </Suspense>
      )}
    </div>
  );
}
