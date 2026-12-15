import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const ThemeContext = createContext(null);
const STORAGE_KEY = 'ys-tech-theme';
const VALID_THEMES = ['light', 'dark', 'system'];

function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return VALID_THEMES.includes(saved) ? saved : 'light';
  } catch {
    return 'light';
  }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const resolved = theme === 'system'
        ? (media.matches ? 'dark' : 'light')
        : theme;

      root.dataset.theme = resolved;
      root.dataset.themePreference = theme;
      root.style.colorScheme = resolved;
    };

    applyTheme();

    if (theme !== 'system') return undefined;

    media.addEventListener?.('change', applyTheme);
    return () => media.removeEventListener?.('change', applyTheme);
  }, [theme]);

  const changeTheme = (nextTheme) => {
    if (!VALID_THEMES.includes(nextTheme)) return;
    setTheme(nextTheme);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // The selected theme still works when browser storage is unavailable.
    }
  };

  const value = useMemo(() => ({ theme, setTheme: changeTheme }), [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider.');
  return context;
}
