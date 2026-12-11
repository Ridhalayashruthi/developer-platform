"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ShieldCheck } from "lucide-react";

export default function BrowserProcessingNote() {
  const id = useId();
  const wrapper = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pinned, setPinned] = useState(false);
  const open = hovered || focused || pinned;

  useEffect(() => {
    if (!open) return;

    function close() {
      setHovered(false);
      setFocused(false);
      setPinned(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") close();
    }
    function onOutsidePress(event: PointerEvent) {
      if (event.target instanceof Node && !wrapper.current?.contains(event.target)) close();
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onOutsidePress);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onOutsidePress);
    };
  }, [open]);

  return (
    <div ref={wrapper} className="relative min-w-0 shrink-0"
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") setHovered(false); }}>
      <button type="button" aria-describedby={id}
        className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-1 text-xs text-muted-foreground underline decoration-dotted underline-offset-4 hover:text-brand"
        onFocus={(event) => setFocused(event.currentTarget.matches(":focus-visible"))}
        onBlur={() => { setFocused(false); setPinned(false); }}
        onClick={() => setPinned((value) => !value)}>
        <ShieldCheck aria-hidden="true" className="size-3.5 shrink-0 text-brand" />
        Runs in your browser
      </button>
      <div id={id} role="tooltip" hidden={!open}
        className="absolute top-full right-0 z-40 w-64 max-w-[calc(100vw-2rem)] pt-1">
        <p className="rounded-xl border border-border bg-card p-3 text-xs leading-5 text-foreground shadow-lg">
          The tool processes your inputs and results on your device. Files and text you enter are not uploaded to our server. Site analytics may still record page visits.
        </p>
      </div>
    </div>
  );
}
