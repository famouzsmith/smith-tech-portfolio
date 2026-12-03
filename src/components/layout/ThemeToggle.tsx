"use client";

import {
  useEffect,
  useLayoutEffect,
  useSyncExternalStore,
} from "react";
import {
  applyTheme,
  DEFAULT_THEME,
  getTheme,
  setTheme,
  THEME_CHANGE_EVENT,
  THEME_STORAGE_KEY,
  type Theme,
} from "@/lib/theme";

type ThemeToggleProps = {
  variant?: "icon" | "menu";
  className?: string;
};

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

function subscribeToTheme(onChange: () => void) {
  function handleStorage(event: StorageEvent) {
    if (event.key !== null && event.key !== THEME_STORAGE_KEY) {
      return;
    }

    applyTheme(event.newValue === "dark" ? "dark" : "light");
    onChange();
  }

  window.addEventListener("storage", handleStorage);
  window.addEventListener(THEME_CHANGE_EVENT, onChange);

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(THEME_CHANGE_EVENT, onChange);
  };
}

function getThemeSnapshot(): Theme {
  return getTheme();
}

function getThemeServerSnapshot(): Theme {
  return DEFAULT_THEME;
}

export default function ThemeToggle({
  variant = "icon",
  className = "",
}: ThemeToggleProps) {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getThemeServerSnapshot,
  );
  const isDark = theme === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";
  const variantClassName =
    variant === "menu"
      ? "min-h-11 w-full justify-between gap-3 px-4 py-3 text-base font-semibold"
      : "h-11 w-11 shrink-0";

  useIsomorphicLayoutEffect(() => {
    applyTheme(getTheme());
  }, []);

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={label}
      aria-pressed={isDark}
      className={`inline-flex items-center rounded-xl border border-line bg-surface text-ink transition-colors hover:bg-canvas ${variantClassName} ${className}`.trim()}
    >
      {variant === "menu" ? <span>Theme</span> : null}
      <span className="grid h-6 w-6 place-items-center">
        <svg
          aria-hidden="true"
          className="theme-icon-moon h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" />
        </svg>
        <svg
          aria-hidden="true"
          className="theme-icon-sun h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      </span>
    </button>
  );
}
