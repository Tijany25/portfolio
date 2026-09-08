"use client";

import { useSyncExternalStore } from "react";
import { Sun, Moon } from "lucide-react";

function subscribe(callback: () => void) {
  const syncStorage = (event: StorageEvent) => {
    if (event.key === "theme") {
      document.documentElement.dataset.theme =
        event.newValue === "light" ? "light" : "dark";
      callback();
    }
  };
  window.addEventListener("portfolio-theme", callback);
  window.addEventListener("storage", syncStorage);
  return () => {
    window.removeEventListener("portfolio-theme", callback);
    window.removeEventListener("storage", syncStorage);
  };
}
const snapshot = () =>
  document.documentElement.dataset.theme === "light" ? "light" : "dark";
const serverSnapshot = () => "dark";

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* Theme still works without storage. */
    }
    window.dispatchEvent(new Event("portfolio-theme"));
  }
  return (
    <button
      className="theme-toggle"
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
