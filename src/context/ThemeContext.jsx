import { createContext, useContext, useEffect, useMemo, useState } from "react";

const ThemeContext = createContext(null);
const STORAGE_KEY = "ys-tech-theme";
const VALID_THEMES = ["light", "dark", "system"];

/** Read the saved preference safely; Light is the first-visit default. */
function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return VALID_THEMES.includes(saved) ? saved : "light";
  } catch {
    return "light";
  }
}

/** Owns the visitor's theme preference and applies the resolved theme globally. */
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const applyTheme = () => {
      const resolved =
        theme === "system" ? (media.matches ? "dark" : "light") : theme;
      root.dataset.theme = resolved;
      root.style.colorScheme = resolved;
    };

    applyTheme();
    if (theme === "system") {
      media.addEventListener?.("change", applyTheme);
      return () => media.removeEventListener?.("change", applyTheme);
    }
  }, [theme]);

  const changeTheme = (nextTheme) => {
    if (!VALID_THEMES.includes(nextTheme)) return;
    setTheme(nextTheme);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      /* Storage may be unavailable. */
    }
  };

  const value = useMemo(() => ({ theme, setTheme: changeTheme }), [theme]);
  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside ThemeProvider.");
  return context;
}
