import SectionHead from './SectionHead.jsx';
import ProjectCard from './ProjectCard.jsx';
import { projects } from '../data/content.js';

export default function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projectsTitle">
      <SectionHead id="projectsTitle" title="Projects">Internal work, so there are no public links. The illustrations are representative and contain no company data.</SectionHead>
      {projects.map((project, i) => <ProjectCard key={project.name} project={project} flip={i % 2 === 1} />)}
    </section>
  );
}
