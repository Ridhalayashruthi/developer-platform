"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { themeStorageKey } from "@/lib/theme";

const themeChange = "devtoolkit-theme-change";
const isLight = () => document.documentElement.dataset.theme === "light";

function subscribe(callback: () => void) {
  window.addEventListener(themeChange, callback);
  function syncPreference(event: StorageEvent) {
    if (event.key !== themeStorageKey && event.key !== null) return;
    document.documentElement.dataset.theme =
      event.newValue === "light" || event.newValue === "dark"
        ? event.newValue
        : matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    callback();
  }
  window.addEventListener("storage", syncPreference);
  return () => {
    window.removeEventListener(themeChange, callback);
    window.removeEventListener("storage", syncPreference);
  };
}

export default function ThemeToggle() {
  const light = useSyncExternalStore(subscribe, isLight, () => false);
  function toggle() {
    const next = isLight() ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(themeStorageKey, next); } catch {}
    window.dispatchEvent(new Event(themeChange));
  }

  return (
    <button
      type="button"
      aria-label="Light theme"
      aria-pressed={light}
      title={light ? "Switch to dark mode" : "Switch to light mode"}
      onClick={toggle}
      className="grid size-11 shrink-0 place-items-center rounded-xl border border-control-border bg-card text-brand transition-colors hover:bg-brand-soft"
    >
      <Sun aria-hidden="true" className="theme-icon-sun size-[18px]" />
      <Moon aria-hidden="true" className="theme-icon-moon size-[18px]" />
    </button>
  );
}
