import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext.jsx';

const OPTIONS = [
  { value: 'dark', label: 'Dark', Icon: Moon },
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'system', label: 'System', Icon: Monitor },
];

/** Accessible theme menu. Closes on outside click, Escape, or selection. */
export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    const closeOnOutside = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event) => event.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', closeOnOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  const CurrentIcon = OPTIONS.find((option) => option.value === theme)?.Icon ?? Sun;
  return (
    <div className="theme-switcher" ref={rootRef}>
      <button className="theme-switcher__trigger" type="button" aria-label="Choose appearance"
        aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        <CurrentIcon size={20} /><span className="theme-switcher__trigger-label">{OPTIONS.find((option) => option.value === theme)?.label}</span><ChevronDown size={14} />
      </button>
      {open && <div className="theme-switcher__menu" role="menu" aria-label="Appearance">
        <p className="theme-switcher__caption">Appearance</p>
        {OPTIONS.map(({ value, label, Icon }) => (
          <button key={value} className="theme-switcher__option" type="button" role="menuitemradio"
            aria-checked={theme === value} onClick={() => { setTheme(value); setOpen(false); }}>
            <Icon size={15} /><span>{label}</span>{theme === value && <Check className="theme-switcher__check" size={15} />}
          </button>
        ))}
      </div>}
    </div>
  );
}
