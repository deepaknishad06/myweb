"use client";

import { create } from "zustand";

type SiteState = {
  scrollProgress: number;
  theme: "dark" | "light";
  setScrollProgress: (progress: number) => void;
  setTheme: (theme: "dark" | "light") => void;
};

export const useSiteStore = create<SiteState>((set) => ({
  scrollProgress: 0,
  theme: "dark",
  setScrollProgress: (scrollProgress) => set({ scrollProgress }),
  setTheme: (theme) => set({ theme }),
}));
