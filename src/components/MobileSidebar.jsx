import { NavLink } from 'react-router-dom';
import {
  X, LayoutDashboard, Newspaper, Folder, UserRound, Send,
  Moon, Sun, Monitor,
} from 'lucide-react';
import ProfileImage from '../assets/profile_image.jpg';
import { useTheme } from '../context/ThemeContext.jsx';

const links = [
  { to: '/', label: 'Feed', Icon: LayoutDashboard },
  { to: '/blogs', label: 'Blogs', Icon: Newspaper },
  { to: '/projects', label: 'Projects', Icon: Folder },
  { to: '/about', label: 'About', Icon: UserRound },
];

const themes = [
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
  { value: 'system', label: 'System', Icon: Monitor },
];

export default function MobileSidebar({ open, onClose, onContact }) {
  const { theme, setTheme } = useTheme();

  return (
    <>
      <button
        className={`mobile-sidebar__backdrop ${open ? 'is-open' : ''}`}
        type="button"
        aria-label="Close navigation"
        onClick={onClose}
        tabIndex={open ? 0 : -1}
      />
      <aside
        className={`mobile-sidebar ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
        aria-label="Site navigation"
      >
        <div className="mobile-sidebar__brand">
          <span className="brand-mark">YS</span>
          <span><strong>YS Tech<span className="brand-dot">•</span></strong><small>Your Tech Partner for Growth</small></span>
          <button className="mobile-sidebar__close" type="button" onClick={onClose} aria-label="Close menu"><X size={19} /></button>
        </div>

        <div className="mobile-sidebar__profile">
          <img src={ProfileImage} alt="" />
          <span><strong>Young Sam</strong><small>Founder &amp; web developer</small></span>
        </div>

        <nav className="mobile-sidebar__links" aria-label="Main navigation">
          {links.map(({ to, label, Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={onClose}>
              <Icon size={18} aria-hidden="true" /><span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="mobile-sidebar__services">
          <span className="eyebrow">WHAT I DO</span>
          {['Website design', 'Front-end development', 'Ecommerce setup', 'Performance & SEO', 'Ongoing site care'].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <div className="mobile-sidebar__appearance">
          <span className="eyebrow">APPEARANCE</span>
          <div className="theme-mode-options" role="group" aria-label="Choose colour theme">
            {themes.map(({ value, label, Icon }) => (
              <button
                key={value}
                className={`theme-mode-option ${theme === value ? 'is-active' : ''}`}
                type="button"
                aria-label={`${label} theme`}
                aria-pressed={theme === value}
                onClick={() => setTheme(value)}
              >
                <Icon size={19} aria-hidden="true" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mobile-sidebar__bottom">
          <span className="availability"><i /> Open to new projects</span>
          <button className="button button-primary" type="button" onClick={onContact}><Send size={15} /> Get in touch</button>
        </div>
      </aside>
    </>
  );
}
