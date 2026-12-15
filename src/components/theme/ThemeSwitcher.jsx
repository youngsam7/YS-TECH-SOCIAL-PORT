import { useEffect, useRef, useState } from 'react';
import { Check, Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext.jsx';

const OPTIONS = [
  { value: 'dark', label: 'Dark', Icon: Moon },
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'system', label: 'System', Icon: Monitor },
];

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const [systemDark, setSystemDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches);
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const update = (event) => setSystemDark(event.matches);
    media.addEventListener?.('change', update);
    return () => media.removeEventListener?.('change', update);
  }, []);
  const effectiveTheme = theme === 'system' ? (systemDark ? 'dark' : 'light') : theme;
  const current = OPTIONS.find((option) => option.value === effectiveTheme) ?? OPTIONS[1];
  const CurrentIcon = current.Icon;

  useEffect(() => {
    const closeOnOutside = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('pointerdown', closeOnOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  return (
    <div className="theme-switcher" ref={rootRef}>
      <button
        className="theme-switcher__trigger"
        type="button"
        aria-label={`Current appearance: ${current.label}. Choose appearance`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <CurrentIcon size={20} aria-hidden="true" />
      </button>
      {open && (
        <div className="theme-switcher__menu" role="menu" aria-label="Appearance">
          <p className="theme-switcher__caption">Appearance</p>
          {OPTIONS.map(({ value, label, Icon }) => (
            <button
              key={value}
              className="theme-switcher__option"
              type="button"
              role="menuitemradio"
              aria-checked={theme === value}
              onClick={() => {
                setTheme(value);
                setOpen(false);
              }}
            >
              <Icon size={16} aria-hidden="true" />
              <span>{label}</span>
              {theme === value && <Check className="theme-switcher__check" size={16} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
