export const THEME_STORAGE_KEY = "theme";
export const THEME_CHANGE_EVENT = "smith-theme-change";
export const DEFAULT_THEME = "light" as const;

export type Theme = "light" | "dark";

export const THEME_COLORS: Record<Theme, string> = {
  light: "#f8fafc",
  dark: "#08111f",
};

let currentTheme: Theme | null = null;

export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");var d=t==="dark";document.documentElement.dataset.theme=d?"dark":"light";var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",d?"${THEME_COLORS.dark}":"${THEME_COLORS.light}")}catch(e){}})();`;

function readStoredTheme(): Theme | null {
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    return value === "dark" || value === "light" ? value : null;
  } catch {
    return null;
  }
}

export function getTheme(): Theme {
  if (typeof window === "undefined") {
    return DEFAULT_THEME;
  }

  const storedTheme = readStoredTheme();

  if (storedTheme) {
    currentTheme = storedTheme;
    return storedTheme;
  }

  if (currentTheme) {
    return currentTheme;
  }

  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function applyTheme(theme: Theme) {
  currentTheme = theme;

  if (typeof document === "undefined") {
    return;
  }

  document.documentElement.dataset.theme = theme;

  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  themeColorMeta?.setAttribute("content", THEME_COLORS[theme]);
}

function persistTheme(theme: Theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    return true;
  } catch {
    return false;
  }
}

export function setTheme(theme: Theme) {
  applyTheme(theme);
  persistTheme(theme);
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}
