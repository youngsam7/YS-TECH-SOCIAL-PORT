import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, Menu } from 'lucide-react';
import MobileSidebar from './MobileSidebar.jsx';
import ThemeSwitcher from './theme/ThemeSwitcher.jsx';
import ProfileImage from '../assets/profile_image.jpg';

export function openMessage() {
	window.dispatchEvent(new Event('ystech:open-message'));
}

// GENERAL HEADER
export function Header() {
	const [menuOpen, setMenuOpen] = useState(false);
	return (
		<>
			<header className='topbar'>
				<button className='mobile-menu-trigger' type='button' aria-label='Open navigation' aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}><Menu size={21}/></button>
				<Link to='/' className='brand'>
					<span className='brand-mark'>YS</span>
					<span><strong>YS Tech</strong><small>Your Tech Partner for Growth</small></span>
				</Link>
				<nav className='topnav'>
					<NavLink to='/'>Feed</NavLink><NavLink to='/blogs'>Blogs</NavLink><NavLink to='/projects'>Projects</NavLink><NavLink to='/about'>About</NavLink>
				</nav>
				<button className='button button-primary top-contact' type='button' onClick={openMessage}>Contact <ArrowUpRight size={15}/></button>
			</header>
			<MobileSidebar open={menuOpen} onClose={() => setMenuOpen(false)} onContact={() => { setMenuOpen(false); openMessage(); }} />
		</>
	);
}
// FEEDS/HOME HEADER
export function FeedHeader() {
	const [menuOpen, setMenuOpen] = useState(false);
	return (
		<>
			<header className='topbar feed'>
				<button className='mobile-menu-trigger' type='button' aria-label='Open navigation' aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}><Menu size={21}/></button>
				<Link to='/' className='mobile-top-brand'><span className='brand-mark'>YS</span><span><strong>YS Tech<span className='brand-dot'>•</span></strong><small>Web development studio</small></span></Link>
				<nav className='topnav'>
					<NavLink to='/'>Feeds</NavLink><NavLink to='/blogs'>Blogs</NavLink><NavLink to='/projects'>Projects</NavLink><NavLink to='/about'>About</NavLink>
				</nav>
				<div className='buttons'>
					<button className='button button-outline top-contact' type='button' onClick={openMessage}>Start a project <ArrowUpRight size={15}/></button>
					<ThemeSwitcher />
				</div>
			</header>
			<MobileSidebar open={menuOpen} onClose={() => setMenuOpen(false)} onContact={() => { setMenuOpen(false); openMessage(); }} />
		</>
	);
}
// BLOGS HEADER
export function BlogsHeader() {
	const [menuOpen, setMenuOpen] = useState(false);
	return (
		<>
			<header className='topbar feed'>
				<button className='mobile-menu-trigger' type='button' aria-label='Open navigation' aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}><Menu size={21}/></button>
				<Link to='/' className='mobile-top-brand brand'>
					<span className='brand-mark'>YS</span>
					<span><strong>YS Tech<span className='brand-dot'>•</span></strong><small>Your Tech Partner for Growth</small></span>
				</Link>
				<nav className='topnav'><NavLink to='/'>Feed</NavLink><NavLink to='/blogs'>Blogs</NavLink><NavLink to='/projects'>Projects</NavLink><NavLink to='/about'>About</NavLink></nav>
				<div className='buttons'>
					<NavLink to='/' className='button button-primary'>Return to Feeds <ArrowUpRight size={15}/></NavLink>
					<ThemeSwitcher/>
				</div>
			</header>
			<MobileSidebar open={menuOpen} onClose={() => setMenuOpen(false)} onContact={() => { setMenuOpen(false); openMessage(); }}/>
		</>
	);
}

export function ProfileCard() {
	return (
		<>
			<aside className='profile-card panel'>
				<header className='topbar feed'>
					<Link to='/' className='brand'>
						<span className='brand-mark'>YS</span>
						<span>
							<h3>YS Tech</h3>
							<small>Your Tech Partner for Growth</small>
						</span>
					</Link>
				</header>
				{/* <div className='profile-cover'></div> */}

				<div className='profile-body'>
					<div className='meta'>
						<img
							className='avatar'
							src={ProfileImage}
							alt='Young Sam'
							srcset=''
						/>
						<div>
							<h3>Young Sam</h3>
							<p className='muted'>Founder/Developer</p>
						</div>
					</div>

					<p className='profile-copy'>
						YS Tech is a web development and digital solutions studio. I design
						and build websites, applications and digital experiences for
						businesses, organisations, startups, professionals, creators and
						institutions.
					</p>
					<span className='availability'>I am open to new projects</span>
					<div className='profile-rule' />
					<h4>What I do</h4>
					<ul className='service-list'>
						<li>Website design</li>
						<li>Front-end development</li>
						<li>Ecommerce setup</li>
						<li>Performance &amp; SEO</li>
						<li>Ongoing site care</li>
						<li>Website hosting</li>
					</ul>
					<button
						type='button'
						onClick={openMessage}
						className='text-link text-button'>
						Get in touch <ArrowUpRight size={14} />
					</button>
				</div>
			</aside>
		</>
	);
}

export function RightRail() {
	return (
		<aside className='right-rail'>
			<section className='panel rail-card'>
				<div className='rail-heading'>
					<h3>Featured work</h3>
					<span className='muted tiny'>3 of 5</span>
				</div>
				<div className='mini-project'>
					<div
						className='mini-project-image'
						style={{
							backgroundImage:
								'url(' +
								'https://readdy.ai/api/search-image?query=Laptop%20on%20a%20dark%20navy%20desk%20showing%20a%20barbershop%20booking%20website%20with%20a%20charcoal%20interface%2C%20warm%20amber%20accents%20and%20a%20service%20price%20list&width=600&height=360&seq=ys-mini-fade&orientation=landscape' +
								')',
						}}
					/>
					<div>
						<strong>Fade &amp; Flannel</strong>
						<p className='muted tiny'>Barbershop booking site</p>
						<span className='tag'>Demo build</span>
					</div>
				</div>
				<div className='mini-project'>
					<div
						className='mini-project-image'
						style={{
							backgroundImage:
								'url(https://readdy.ai/api/search-image?query=Bright%20clean%20service%20website%20mockup%20on%20a%20laptop%20screen%20with%20a%20teal%20accented%20checklist%20and%20quote%20card&width=600&height=360&seq=ys-mini-bright&orientation=landscape)',
						}}
					/>
					<div>
						<strong>Bright &amp; Tidy</strong>
						<p className='muted tiny'>Cleaning services site</p>
						<span className='tag'>Demo build</span>
					</div>
				</div>
				<div className='mini-project'>
					<div
						className='mini-project-image'
						style={{
							backgroundImage:
								'url(https://readdy.ai/api/search-image?query=Ecommerce%20marketplace%20website%20mockup%20on%20a%20desktop%20monitor%20with%20dark%20navy%20panels%20and%20teal%20buttons&width=600&height=360&seq=ys-mini-kedai&orientation=landscape)',
						}}
					/>
					<div>
						<strong>Kedai</strong>
						<p className='muted tiny'>Neighbourhood marketplace</p>
						<span className='tag'>Concept project</span>
					</div>
				</div>
				<Link to='/projects' className='text-link'>
					View all projects <ArrowUpRight size={14} />
				</Link>
			</section>
			<section className='panel rail-card'>
				<h3>Studio note</h3>
				<p className='rail-note'>
					Thoughtful design is more than appearance. It is how clearly a person
					can understand what to do next.
				</p>
				<Link to='/about' className='text-link'>
					How I work <ArrowUpRight size={14} />
				</Link>
			</section>
			<section className='rail-cta'>
				<span className='eyebrow'>HAVE A PROJECT IN MIND?</span>
				<h3>Let's make the next step clearer.</h3>
				<button
					type='button'
					onClick={openMessage}
					className='button button-light'>
					Start a project <ArrowUpRight size={15} />
				</button>
			</section>
		</aside>
	);
}

export function Footer() {
	return (
		<footer className='footer'>
			<Link to='/' className='footer-brand'>
				YS Tech
			</Link>
			<span>Your Tech Partner for Growth</span>
			<span>© {new Date().getFullYear()} YS Tech</span>
		</footer>
	);
}
