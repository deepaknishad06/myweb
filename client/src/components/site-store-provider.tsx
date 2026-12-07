import { useEffect, type ReactNode } from "react";
import { useSiteStore } from "@/store/site-store";

export function SiteStoreProvider({ children }: { children: ReactNode }) {
  const theme = useSiteStore((state) => state.theme);
  const setTheme = useSiteStore((state) => state.setTheme);
  const setSoundEnabled = useSiteStore((state) => state.setSoundEnabled);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("perfect-theme");
    const savedSound = window.localStorage.getItem("perfect-sound");
    const initialTheme = savedTheme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = initialTheme;
    document.documentElement.style.colorScheme = initialTheme;
    setTheme(initialTheme);
    if (savedSound === "on") setSoundEnabled(true);
  }, [setSoundEnabled, setTheme]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  return children;
}
