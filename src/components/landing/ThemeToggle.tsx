"use client";

import { useEffect, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";

type Theme = "light" | "dark" | "system";

function getStoredTheme(): Theme {
  const stored = window.localStorage.getItem("desk-theme");
  if (stored === "light" || stored === "dark" || stored === "system") {
    return stored;
  }
  return "light";
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  return () => window.removeEventListener("storage", onStoreChange);
}

function applyTheme(theme: Theme) {
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.classList.toggle(
    "dark",
    theme === "dark" || (theme === "system" && systemDark),
  );
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getStoredTheme, () => "light");

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  function choose(next: Theme) {
    window.localStorage.setItem("desk-theme", next);
    applyTheme(next);
    window.dispatchEvent(new Event("storage"));
  }

  const options: { id: Theme; label: string }[] = [
    { id: "light", label: "Light" },
    { id: "dark", label: "Dark" },
    { id: "system", label: "System" },
  ];

  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className="inline-flex rounded-full border border-line bg-mist p-0.5"
    >
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          role="radio"
          aria-checked={theme === option.id}
          onClick={() => choose(option.id)}
          className={cn(
            "rounded-full px-2.5 py-1 text-[11px] font-medium",
            theme === option.id ? "bg-paper text-ink shadow-sm" : "text-muted",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
