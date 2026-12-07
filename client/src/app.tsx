import { Suspense, lazy, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { AdminPanel } from "@/components/admin-panel";
import { HomePage } from "@/components/home-page";
import { LoaderCurtain } from "@/components/loader-curtain";
import { SiteHeader } from "@/components/site-header";
import { SiteStoreProvider } from "@/components/site-store-provider";
import { CustomCursor, HireTerminal, SoundToggle } from "@/components/world-controls";

const ExperienceRuntime = lazy(() =>
  import("@/components/experience-runtime").then((module) => ({
    default: module.ExperienceRuntime,
  })),
);

function AppRoutes() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const updatePath = () => setPath(window.location.pathname);
    window.addEventListener("popstate", updatePath);
    return () => window.removeEventListener("popstate", updatePath);
  }, []);

  if (path === "/admin" || path.startsWith("/admin/")) {
    return <AdminPanel />;
  }

  if (path !== "/" && path !== "/work" && path !== "/index.html") {
    return (
      <main className="not-found">
        <div className="lost-space" aria-hidden="true">
          <span className="lost-star lost-star-one" />
          <span className="lost-star lost-star-two" />
          <span className="lost-star lost-star-three" />
          <span className="lost-planet" />
        </div>
        <p className="eyebrow">404 · PAGE NOT FOUND</p>
        <h1>This page wandered<br /><span>off the path.</span></h1>
        <a className="button button-primary" href="/">Back to home <span aria-hidden="true">↗</span></a>
      </main>
    );
  }

  return (
    <>
      <Suspense fallback={<div className="experience-canvas"><div className="canvas-loading" /></div>}>
        <ExperienceRuntime />
      </Suspense>
      <SiteHeader />
      <SoundToggle />
      <HireTerminal />
      <CustomCursor />
      <main id="main"><HomePage /></main>
    </>
  );
}

export function App() {
  return (
    <SiteStoreProvider>
      <MotionConfig reducedMotion="user">
        <LoaderCurtain />
        <AppRoutes />
      </MotionConfig>
    </SiteStoreProvider>
  );
}
