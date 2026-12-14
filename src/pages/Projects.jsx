import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Header, Footer, openMessage } from '../components/SiteShell.jsx';
import Button from '../components/ui/Button.jsx';
import ScrollableRow from '../components/ui/ScrollableRow.jsx';
import { projects } from '../data/content.js';

const filters = ['All work', 'Websites', 'Web applications', 'E-commerce', 'UI/UX concepts', 'Experiments'];
const matchesFilter = (project, filter) => {
  if (filter === 'All work') return true;
  if (filter === 'Websites') return project.type === 'Website';
  if (filter === 'Web applications') return project.type === 'Web application';
  if (filter === 'E-commerce') return project.type === 'E-commerce';
  if (filter === 'UI/UX concepts') return project.type === 'UI/UX concept';
  return project.type === 'Experiment';
};

export default function Projects() {
  const [filter, setFilter] = useState('All work');
  const visible = useMemo(() => projects.filter(project => matchesFilter(project, filter)), [filter]);
  const counts = filters.map(name => ({ name, count: projects.filter(project => matchesFilter(project, name)).length }));

  return <><Header/><main className="subpage projects-page">
    <div className="subpage-intro">
      <span className="eyebrow">SELECTED WORK / {projects.length} PROJECTS · 5 DISCIPLINES</span>
      <h1>Projects</h1>
      <p>A selection of web experiences, builds and experiments from YS Tech — sites, applications, storefronts and interface studies gathered in one place.</p>
      <p className="muted">Work spans websites, web applications, storefronts and interface studies, each labelled as a demo build, concept project or personal experiment. Open any project to read the thinking behind the build.</p>
    </div>
    <section className="project-label-guide"><span className="eyebrow">HOW EACH PROJECT IS LABELLED</span><div><p><strong>Demo build</strong><span>A functioning build that shows an approach end to end.</span></p><p><strong>Concept project</strong><span>A study of layout, flow or product thinking, explored from the ground up.</span></p><p><strong>Personal experiment</strong><span>A small personal test of an idea — type, motion, density or interaction.</span></p></div></section>
    <ScrollableRow className="filter-row project-filters" label="Filter projects">{counts.map(({name,count})=><button key={name} onClick={()=>setFilter(name)} className={'filter-chip '+(filter===name?'active':'')}>{name} <span>{count}</span></button>)}</ScrollableRow>
    <div className="project-results"><span className="eyebrow">BROWSE</span><span className="muted">Showing {visible.length} of {projects.length}</span></div>
    <div className="project-grid">{visible.map((project,index)=><article className={`project-card panel ${project.id === 'lumen' ? 'featured-project-card' : ''}`} key={project.id}>
      <div className="project-image-wrap"><img src={project.image} alt={`${project.name} interface preview`} loading="lazy"/><span className="status-label">{project.status}</span>{project.id === 'lumen' && <span className="featured-label">FEATURED BUILD</span>}</div>
      <div className="project-info"><span className="eyebrow">{String(projects.indexOf(project)+1).padStart(2,'0')} / {project.type} · {project.year}</span><h2>{project.name}</h2><h3>{project.subtitle}</h3><p>{project.description}</p>
        <div className="project-meta"><span>Role</span><strong>{project.role}</strong></div>
        {project.timeline && <div className="project-meta"><span>Timeline</span><strong>{project.timeline}</strong></div>}
        <div className="tag-row">{project.stack.map(tag=><span className="tag" key={tag}>{tag}</span>)}</div>
        <Button variant="primary" onClick={openMessage}>Discuss this build <ArrowUpRight size={14}/></Button>
      </div>
    </article>)}</div>
    <section className="projects-cta"><span className="eyebrow">NEXT STEP</span><h2>Have a project in mind?</h2><p>Tell me what you are building — a site, an application, a storefront or an interface still on paper. A short description is enough, and I will reply with an honest scope.</p><Button onClick={openMessage}>Send a private enquiry <ArrowUpRight size={15}/></Button></section>
  </main><Footer/></>;
}
