import { ArrowUpRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProfileImage from '../../../assets/profile_image.jpg';
import { openMessage } from '../../../components/SiteShell.jsx';

/** Feed identity card. Copy and destinations stay in one small component. */
export default function FeedHero() {
  return (
    <section className="feed-hero panel" aria-labelledby="feed-hero-title">
      <div className="feed-hero__cover" aria-hidden="true" />
      <span className="feed-hero__profile-label"><i /> Studio profile</span>
      <div className="feed-hero__body">
        <img className="feed-hero__avatar" src={ProfileImage} alt="Young Sam" />
        <div className="feed-hero__actions">
          <button className="button button-primary" type="button" onClick={openMessage}>
            <ArrowUpRight size={16} /> Start a project
          </button>
          <Link className="button button-outline" to="/projects">View work</Link>
        </div>
        <div className="feed-hero__identity">
          <h2 id="feed-hero-title">YS Tech</h2>
          <p className="feed-hero__tagline">Your Tech Partner for Growth</p>
          <p className="feed-hero__description">Websites, storefronts and the maintenance that keeps them useful. Built by Young Sam, handed over with everything documented.</p>
          <div className="feed-hero__meta">
            <span><MapPin size={14} /> Independent studio - Remote, working with clients elsewhere</span>
            <span className="feed-hero__availability"><i /> Open to new projects</span>
          </div>
        </div>
      </div>
    </section>
  );
}
