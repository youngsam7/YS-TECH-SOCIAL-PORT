import { FlaskConical, Feather, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { posts } from '../../../data/content.js';

const HIGHLIGHTS = [
  { label: 'Work', to: '/projects', imageIndex: 0 },
  { label: 'Storefronts', to: '/projects', imageIndex: 1 },
  { label: 'Brand', to: '/about', imageIndex: 2 },
  { label: 'Concepts', to: '/projects', Icon: FlaskConical },
  { label: 'Notes', to: '/blogs', Icon: Feather },
  { label: 'Say hello', to: '#message', Icon: Send, action: true },
];

/** Circular topic shortcuts inspired by the supplied Feed reference. */
export default function Highlights({ onSayHello }) {
  return (
    <section className="feed-highlights panel" aria-label="Highlights">
      <div className="feed-highlights__heading">
        <span className="eyebrow">HIGHLIGHTS</span>
        <span className="muted">Jump to a topic</span>
      </div>
      <div className="feed-highlights__list">
        {HIGHLIGHTS.map(({ label, to, imageIndex, Icon, action }) => {
          const image = typeof imageIndex === 'number' ? posts.filter((post) => post.image)[imageIndex]?.image : null;
          const content = <><span className="feed-highlights__circle" style={image ? { backgroundImage: `url("${image}")` } : undefined}>{!image && Icon && <Icon size={20} />}</span><span className="feed-highlights__label">{label}</span></>;
          return action
            ? <button key={label} className="feed-highlights__item" type="button" onClick={onSayHello}>{content}</button>
            : <Link key={label} className="feed-highlights__item" to={to}>{content}</Link>;
        })}
      </div>
    </section>
  );
}
