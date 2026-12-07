import { useEffect, useState } from "react";

export function LoaderCurtain() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timeout = window.setTimeout(() => setVisible(false), 720);
    return () => window.clearTimeout(timeout);
  }, []);

  if (!visible) return null;

  return (
    <div className="loader-curtain" role="status" aria-label="Loading portfolio">
      <div className="loader-content">
        <span className="loader-mark">D.</span>
        <p><span>npm</span> run dev</p>
        <div className="loader-track"><span /></div>
        <small>INITIALIZING EXPERIENCE</small>
      </div>
    </div>
  );
}
