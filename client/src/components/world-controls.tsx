import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import gsap from "gsap";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useSiteStore } from "@/store/site-store";
import { playUiSound } from "@/lib/sound";
import { brand } from "@shared/brand";

export function CustomCursor() {
  const cursor = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const finePointer =
    typeof window !== "undefined" && window.matchMedia("(pointer:fine)").matches;

  useEffect(() => {
    if (shouldReduceMotion || !finePointer) return;
    const element = cursor.current;
    if (!element) return;
    let targetX = -100;
    let targetY = -100;
    let currentX = targetX;
    let currentY = targetY;

    const move = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
    };
    const over = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest("a,button") : null;
      const text = target?.getAttribute("data-cursor") ?? (target ? "VIEW" : "");
      element.dataset.active = target ? "true" : "false";
      if (label.current) label.current.textContent = text;
    };
    const tick = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      element.style.transform = `translate3d(${currentX}px,${currentY}px,0)`;
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over);
    gsap.ticker.add(tick);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      gsap.ticker.remove(tick);
    };
  }, [finePointer, shouldReduceMotion]);

  if (shouldReduceMotion || !finePointer) return null;
  return <div ref={cursor} className="custom-cursor" aria-hidden="true"><span ref={label} /></div>;
}

export function SoundToggle() {
  const enabled = useSiteStore((state) => state.soundEnabled);
  const setEnabled = useSiteStore((state) => state.setSoundEnabled);
  const [open, setOpen] = useState(false);

  return (
    <div className="settings-menu">
      <button
        className="sound-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="settings-panel"
        aria-label="Open settings"
        onClick={() => setOpen((value) => !value)}
      >
        Settings
      </button>
      {open && (
        <div className="settings-panel" id="settings-panel" role="group" aria-label="Interface settings">
          <button
            type="button"
            aria-pressed={enabled}
            onClick={() => {
              const next = !enabled;
              setEnabled(next);
              window.localStorage.setItem("perfect-sound", next ? "on" : "off");
              if (next) window.setTimeout(() => playUiSound(660), 0);
            }}
          >
            {enabled ? <Volume2 size={14} aria-hidden="true" /> : <VolumeX size={14} aria-hidden="true" />}
            Sound {enabled ? "on" : "off"}
          </button>
        </div>
      )}
    </div>
  );
}

export function HireTerminal() {
  const [open, setOpen] = useState(false);
  const [command, setCommand] = useState("");
  const [output, setOutput] = useState("ready");
  const [celebration, setCelebration] = useState(0);
  const triggerContactBurst = useSiteStore((state) => state.triggerContactBurst);
  const setModalOpen = useSiteStore((state) => state.setModalOpen);
  const theme = useSiteStore((state) => state.theme);
  const setTheme = useSiteStore((state) => state.setTheme);

  useEffect(() => {
    const openTerminal = (event: KeyboardEvent) => {
      if (
        ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") ||
        (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === "p")
      ) {
        event.preventDefault();
        setOpen(true);
        setModalOpen(true);
      }
    };
    window.addEventListener("keydown", openTerminal);
    return () => window.removeEventListener("keydown", openTerminal);
  }, []);

  function runCommand(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (command.trim().toLowerCase() !== "sudo hire deepak") {
      setOutput(`command not found: ${command.trim() || "(empty)"}`);
      setCommand("");
      return;
    }
    setOutput("opening a new project channel...");
    setOpen(false);
    setModalOpen(false);
    setCommand("");
    setCelebration((value) => value + 1);
    triggerContactBurst();
    playUiSound(780);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    window.setTimeout(() => document.getElementById("contact-name")?.focus({ preventScroll: true }), 850);
  }

  return (
    <>
      <button
        className="terminal-launch"
        type="button"
        onClick={() => {
          setOpen(true);
          setModalOpen(true);
        }}
        aria-label="Open command palette"
      >
        <span aria-hidden="true">&gt;_</span><small>COMMANDS</small>
      </button>
      <Dialog
        open={open}
        onOpenChange={(nextOpen) => {
          setOpen(nextOpen);
          setModalOpen(nextOpen);
        }}
      >
        <DialogContent className="terminal-dialog">
          <DialogTitle className="terminal-title">Command palette</DialogTitle>
          <DialogDescription className="terminal-description">Navigate or copy a useful action.</DialogDescription>
          <div className="command-grid" role="menu">
            <button type="button" role="menuitem" onClick={() => { const next = theme === "dark" ? "light" : "dark"; setTheme(next); window.localStorage.setItem("perfect-theme", next); }}>Toggle theme</button>
            <button type="button" role="menuitem" onClick={() => navigator.clipboard?.writeText(brand.email)}>Copy email</button>
            <button type="button" role="menuitem" onClick={() => window.open("/Deepak-Nishad-Resume.pdf", "_blank")}>Download resume</button>
            <button type="button" role="menuitem" onClick={() => window.open(brand.whatsapp, "_blank", "noopener,noreferrer")}>Open WhatsApp</button>
            <button type="button" role="menuitem" onClick={() => { setOpen(false); setModalOpen(false); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}>Start a project</button>
          </div>
          <form onSubmit={runCommand}>
            <label className="terminal-command">
              <span aria-hidden="true">$</span>
              <input autoFocus value={command} onChange={(event) => setCommand(event.target.value)} aria-label="Terminal command" autoComplete="off" spellCheck={false} />
            </label>
            <Button type="submit" size="small">Run command</Button>
          </form>
          <p className="terminal-hint" role="status">{output} · Hint: try <code>sudo hire deepak</code></p>
        </DialogContent>
      </Dialog>
      <AnimatePresence>
        {celebration > 0 && (
          <motion.div
            key={celebration}
            className="terminal-confetti"
            aria-hidden="true"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.8 }}
          >
            {Array.from({ length: 34 }, (_, index) => {
              const style = {
                "--x": `${((index * 37) % 100)}vw`,
                "--turn": `${((index * 61) % 540) - 270}deg`,
                "--delay": `${(index % 8) * 0.035}s`,
                "--color": ["#3B82F6", "#8B5CF6", "#22D3EE", "#F472B6"][index % 4],
              } as CSSProperties;
              return <i style={style} key={`${celebration}-${index}`} />;
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
