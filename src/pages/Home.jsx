import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Bookmark,
  Heart,
  MessageCircle,
  MoreHorizontal,
} from 'lucide-react';

import {
  Header,
  ProfileCard,
  RightRail,
  Footer,
  openMessage,
  FeedHeader,
} from '../components/SiteShell.jsx';
import { posts } from '../data/content.js';

const categories = [
  'All posts',
  'Websites',
  'Ecommerce',
  'Branding',
  'Concepts',
  'Notes',
];

// Home - Feed
export default function Home() {
  const [category, setCategory] = useState('All posts');
  const visible = useMemo(
    () =>
      posts.filter(
        (p) =>
          category === 'All posts' ||
          (category === 'Websites' && p.category === 'Website') ||
          (category === 'Ecommerce' && p.category === 'Ecommerce') ||
          (category === 'Notes' && p.category === 'Notes') ||
          (category === 'Concepts' && p.status === 'Concept project'),
      ),
    [category],
  );
  return (
    <>
      {/* <Header /> */}

      <main className='site-grid pt-0'>
        <ProfileCard />

        {/* Feed Column */}
        <section className='feed-column'>
          {/* Header for feed */}
          <FeedHeader />

          <div className='feed-heading'>
            <div>
              <span className='eyebrow'>YS TECH / HOME FEED</span>
              <h1>Notes and work from the studio</h1>
              <p className='muted'>
                Projects, ideas and the thinking behind the build.
              </p>
            </div>
            
          </div>

          <section className='hero-panel'>
            <div className='hero-cover' />
            <div className='hero-content'>
              {/* <span className='eyebrow'>YOUR TECH PARTNER FOR GROWTH</span> */}

              <div className='meta'>
                <img className='avatar' src={''} alt='Young Sam' srcset='' />
                <div>
                  <h2>Young Sam</h2>
                  <p className='hero-tagline'>Your Tech Partner for Growth</p>
                </div>
                <div className='hero-actions'>
                  <button
                    type='button'
                    onClick={openMessage}
                    className='button button-primary'
                  >
                    Start a project <ArrowUpRight size={15} />
                  </button>
                  <Link to='/projects' className='button button-outline'>
                    View work
                  </Link>
                </div>
              </div>

              {/* <div>
                <div>
                  <h2>YS Tech</h2>
                  <p className='hero-tagline'>Your Tech Partner for Growth</p>
                </div>
                <div className='hero-actions'>
                  <button
                    type='button'
                    onClick={openMessage}
                    className='button button-primary'
                  >
                    Start a project <ArrowUpRight size={15} />
                  </button>
                  <Link to='/projects' className='button button-outline'>
                    View work
                  </Link>
                </div>
              </div> */}

              <p>
                Websites, storefronts and the maintenance that keeps them
                useful. Built by Young Sam, handed over with everything
                documented.
              </p>
              {/* <div className='hero-meta'>
                <span>
                  Independent studio · Remote, working with clients elsewhere
                </span>
                <span className='availability'>
                  <i /> Open to new projects
                </span>
              </div> */}
            </div>
          </section>
          <section className='highlights panel'>
            <div className='section-head'>
              <div>
                <span className='eyebrow'>QUICK LOOK</span>
                <h2>Highlights</h2>
              </div>
              <span className='muted tiny'>Jump to a topic · Swipe</span>
            </div>
            <div className='highlight-list'>
              <Link to='/projects' className='highlight-tile highlight-work'>
                <span>01 / WORK</span>
                <strong>Selected builds</strong>
              </Link>
              <Link to='/projects' className='highlight-tile highlight-store'>
                <span>02 / STOREFRONTS</span>
                <strong>Commerce experiences</strong>
              </Link>
              <Link to='/about' className='highlight-tile highlight-studio'>
                <span>03 / STUDIO</span>
                <strong>How I work</strong>
              </Link>
            </div>
          </section>
          <section className='message-prompt panel'>
            <div>
              <span className='eyebrow'>PRIVATE MESSAGE</span>
              <h2>Have a question or an idea?</h2>
              <p className='muted'>
                Send YS Tech a message. No account needed, and nothing is posted
                publicly.
              </p>
            </div>
            <button
              type='button'
              className='message-launch'
              onClick={openMessage}
            >
              <span>Send YS Tech a message…</span>
              <span aria-hidden='true'>↗</span>
            </button>
          </section>
          <section className='latest-section'>
            <div className='section-head'>
              <div>
                <span className='eyebrow'>FROM THE STUDIO</span>
                <h2>Latest from the studio</h2>
                <p className='muted'>
                  Notes, work in progress and completed builds.
                </p>
              </div>
              <Link to='/blogs' className='text-link'>
                Read the blog <ArrowUpRight size={14} />
              </Link>
            </div>
            <div className='filter-row'>
              {categories.map((c) => {
                const count =
                  c === 'All posts'
                    ? posts.length
                    : c === 'Websites'
                      ? posts.filter((p) => p.category === 'Website').length
                      : c === 'Ecommerce'
                        ? posts.filter((p) => p.category === 'Ecommerce').length
                        : c === 'Branding'
                          ? 0
                          : c === 'Concepts'
                            ? posts.filter(
                                (p) => p.status === 'Concept project',
                              ).length
                            : posts.filter((p) => p.category === 'Notes')
                                .length;
                return (
                  <button
                    key={c}
                    className={
                      'filter-chip ' + (category === c ? 'active' : '')
                    }
                    onClick={() => setCategory(c)}
                  >
                    {c} <span>{count}</span>
                  </button>
                );
              })}
            </div>
            <div className='post-list'>
              {visible.map((post) => (
                <article className='post-card panel' key={post.id}>
                  <div className='post-top'>
                    <div className='post-avatar'>YS</div>
                    <div className='post-author'>
                      <strong>YS Tech</strong>
                      <span>
                        {post.category} · @ystech · {post.age}
                      </span>
                    </div>
                    <button
                      className='icon-button'
                      aria-label='More post options'
                    >
                      <MoreHorizontal size={19} />
                    </button>
                  </div>
                  {post.status && (
                    <span className='status-label'>{post.status}</span>
                  )}
                  <h3>{post.title}</h3>
                  <p className='post-copy'>{post.body}</p>
                  {post.details && (
                    <ol className='post-details'>
                      {post.details.map((detail, index) => (
                        <li key={index}>{detail}</li>
                      ))}
                    </ol>
                  )}
                  {post.image && (
                    <img
                      className='post-image'
                      src={post.image}
                      alt='Project interface preview'
                      loading='lazy'
                    />
                  )}
                  <div className='tag-row'>
                    {post.tags.map((t) => (
                      <span className='tag' key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className='post-actions'>
                    <span>
                      <Heart size={16} /> {post.likes}
                    </span>
                    <span>
                      <MessageCircle size={16} /> Discuss this build
                    </span>
                    <button>
                      <Bookmark size={16} /> Save
                    </button>
                  </div>
                </article>
              ))}
            </div>
            <div className='view-all'>
              <Link to='/projects' className='button button-outline'>
                Explore all work <ArrowUpRight size={15} />
              </Link>
            </div>
          </section>
          <section className='home-bottom'>
            <section className='availability-panel panel'>
              <span className='eyebrow'>AVAILABILITY</span>
              <h2>Open to new projects</h2>
              <p>
                Send a short brief and I will reply with a scope and any
                questions.
              </p>
              <div className='tag-row'>
                <span className='tag'>New website builds</span>
                <span className='tag'>Redesigns of existing sites</span>
                <span className='tag'>Ongoing site care</span>
              </div>
              <button
                type='button'
                onClick={openMessage}
                className='text-link text-button'
              >
                Get in touch <ArrowUpRight size={14} />
              </button>
            </section>
            <section className='home-about panel'>
              <span className='eyebrow'>ABOUT YS TECH</span>
              <h2>Digital work that stays useful after launch.</h2>
              <p>
                Most clients already have a site and know it is not doing them
                justice: slow on a phone, prices out of date, or it simply does
                not say what the business does. The work is the same either way
                — make the site accurate, quick to read and easy for the owner
                to keep accurate.
              </p>
              <Link to='/about' className='text-link'>
                More about the studio <ArrowUpRight size={14} />
              </Link>
            </section>
          </section>
        </section>
        <RightRail />
      </main>
      <Footer />
    </>
  );
}
