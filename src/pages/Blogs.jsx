import { BlogsHeader, Footer, openMessage } from '../components/SiteShell.jsx';
import { ArrowUpRight } from 'lucide-react';
export default function Blogs() {
	return (
		<>
			<BlogsHeader />
			<main className='subpage blogs-page'>
				<div className='subpage-intro'>
					<span className='eyebrow'>JOURNAL / BLOGS</span>
					<h1>Long-form writing from the studio</h1>
					<p>
						Articles live here, separate from the YS Tech feed. Short build
						notes and work updates stay on the homepage; this section is
						reserved for longer pieces that deserve their own page.
					</p>
				</div>
				<section className='empty-articles panel'>
					<span className='empty-icon'>✳</span>
					<span className='eyebrow'>ARTICLES / 0 PUBLISHED</span>
					<h2>No articles published yet</h2>
					<p>
						This page is ready for the first long-form piece. Nothing is
						imported into the homepage timeline — writing published here stays
						here.
					</p>
					<button
						type='button'
						onClick={openMessage}
						className='button button-primary'>
						Suggest a topic <ArrowUpRight size={15} />
					</button>
				</section>
				<div className='blog-support-grid'>
					<section className='panel support-card'>
						<h3>Where the short updates live</h3>
						<p>
							Build notes, project drops and quick observations are posted to
							the homepage feed and its category filters. Blogs is only for
							standalone articles.
						</p>
						<a href='/' className='text-link'>
							Open the feed <ArrowUpRight size={14} />
						</a>
					</section>
					<section className='panel support-card'>
						<h3>What lands here</h3>
						<ul>
							<li>
								<strong>Build notes in depth</strong>
								<span>
									Decisions behind a build: structure, copy and trade-offs.
								</span>
							</li>
							<li>
								<strong>Practical site care</strong>
								<span>What keeps a site accurate a year after launch.</span>
							</li>
							<li>
								<strong>Plain-language performance</strong>
								<span>
									Speed, search and accessibility without the acronym soup.
								</span>
							</li>
						</ul>
					</section>
				</div>
				<section className='blog-contact panel'>
					<div>
						<span className='eyebrow'>SOMETHING TO ASK?</span>
						<h2>Have a question or a topic in mind?</h2>
						<p>
							Send a question or a suggested topic straight to the private
							inbox. No account needed, and it is never posted publicly.
						</p>
					</div>
					<button
						type='button'
						className='button button-primary'
						onClick={openMessage}>
						Send a private message <ArrowUpRight size={15} />
					</button>
				</section>
			</main>
			<Footer />
		</>
	);
}
