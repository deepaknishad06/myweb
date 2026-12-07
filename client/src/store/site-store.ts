import { create } from "zustand";

type Theme = "dark" | "light";
type ContactStatus = { kind: "idle" | "sending" | "success" | "error"; message: string };
type PointerState = { x: number; y: number; vx: number; vy: number };
type SkillThrow = { skill: string; vx: number; vy: number; count: number };
export type DeviceTier = "high" | "medium" | "low";

type SiteState = {
  theme: Theme;
  scrollProgress: number;
  deviceTier: DeviceTier;
  soundEnabled: boolean;
  menuOpen: boolean;
  modalOpen: boolean;
  contactActivity: number;
  burstSignal: number;
  contactStatus: ContactStatus;
  pointer: PointerState;
  draggedSkill: string | null;
  skillThrow: SkillThrow;
  hoveredProject: string | null;
  setTheme: (theme: Theme) => void;
  setDeviceTier: (tier: DeviceTier) => void;
  setSoundEnabled: (enabled: boolean) => void;
  setMenuOpen: (open: boolean) => void;
  setModalOpen: (open: boolean) => void;
  setScrollProgress: (progress: number) => void;
  setContactActivity: (activity: number) => void;
  triggerContactBurst: () => void;
  setContactStatus: (status: ContactStatus) => void;
  setPointer: (x: number, y: number) => void;
  beginSkillDrag: (skill: string) => void;
  releaseSkillDrag: (keyboard?: boolean) => void;
  setHoveredProject: (slug: string | null) => void;
};

export const useSiteStore = create<SiteState>((set) => ({
  theme: "dark",
  scrollProgress: 0,
  deviceTier: "medium",
  soundEnabled: false,
  menuOpen: false,
  modalOpen: false,
  contactActivity: 0,
  burstSignal: 0,
  contactStatus: { kind: "idle", message: "" },
  pointer: { x: 0, y: 0, vx: 0, vy: 0 },
  draggedSkill: null,
  skillThrow: { skill: "", vx: 0, vy: 0, count: 0 },
  hoveredProject: null,
  setTheme: (theme) => set({ theme }),
  setDeviceTier: (deviceTier) => set({ deviceTier }),
  setSoundEnabled: (soundEnabled) => set({ soundEnabled }),
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  setModalOpen: (modalOpen) => set({ modalOpen }),
  setScrollProgress: (scrollProgress) => set({ scrollProgress }),
  setContactActivity: (contactActivity) => set({ contactActivity }),
  triggerContactBurst: () => set((state) => ({ burstSignal: state.burstSignal + 1 })),
  setContactStatus: (contactStatus) => set({ contactStatus }),
  setPointer: (x, y) => set((state) => ({
    pointer: { x, y, vx: x - state.pointer.x, vy: y - state.pointer.y },
  })),
  beginSkillDrag: (draggedSkill) => set({ draggedSkill }),
  releaseSkillDrag: (keyboard = false) => set((state) => {
    if (!state.draggedSkill) return {};
    return {
      draggedSkill: null,
      skillThrow: {
        skill: state.draggedSkill,
        vx: keyboard ? 0.16 : state.pointer.vx * 7,
        vy: keyboard ? 0.12 : -state.pointer.vy * 7,
        count: state.skillThrow.count + 1,
      },
    };
  }),
  setHoveredProject: (hoveredProject) => set({ hoveredProject }),
}));
