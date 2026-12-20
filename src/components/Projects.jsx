import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';
import ProjectCard from './ProjectCard.jsx';
import Icon from './Icon.jsx';
import { spotlight } from './spotlight.js';
import { experiments, personal, professional } from '../data/content.js';

export default function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projectsTitle">
      <SectionHead id="projectsTitle" title="Projects">Company work, personal work and AI ideas, kept separate so it’s clear what is what.</SectionHead>

      <Reveal as="h3" className="group-title">Professional projects</Reveal>
      <Reveal as="p" className="group-note">Internal to SKM, so there are no public links. The illustrations are abstract and contain no company data.</Reveal>
      <div className="project-grid">
        {professional.map((project) => <ProjectCard key={project.name} project={project} />)}
      </div>

      <Reveal as="h3" className="group-title">Personal projects</Reveal>
      {personal.map((project) => (
        <Reveal as="article" className="card personal" key={project.name} data-spotlight onPointerMove={spotlight}>
          <div>
            <h4>{project.name}</h4>
            <p>{project.description}</p>
            <ul className="tags" aria-label="Technology stack">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
          </div>
          <div className="actions">
            <a className="btn btn-ghost" href={project.code} target="_blank" rel="noopener noreferrer"><Icon name="github" />GitHub</a>
            <a className="btn btn-ghost" href={project.demo} target="_blank" rel="noopener noreferrer">Live Demo</a>
          </div>
        </Reveal>
      ))}

      <Reveal as="h3" className="group-title">AI experiments</Reveal>
      <Reveal as="p" className="group-note">Ideas I plan to explore. None of these is built yet.</Reveal>
      <ul className="experiments">
        {experiments.map(([title, text]) => (
          <Reveal as="li" key={title}><h4>{title}</h4><p>{text}</p><span>Planned exploration</span></Reveal>
        ))}
      </ul>
    </section>
  );
}
