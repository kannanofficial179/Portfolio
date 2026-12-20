import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';
import SkillCard from './SkillCard.jsx';
import RagPipeline from './RagPipeline.jsx';
import { aiGroups, experiments } from '../data/content.js';

export default function AiSection() {
  return (
    <section className="section ai" id="ai" aria-labelledby="aiTitle">
      <SectionHead id="aiTitle" title="AI and intelligent applications">I’m exploring AI engineering and how it can fit into real business solutions. These are areas I’m learning, not claims of production experience.</SectionHead>
      <RagPipeline />
      <Reveal as="ul" className="legend ai-legend">
        <li><i className="dot dot-learn" />Learning and exploring</li>
        <li><i className="dot dot-kit" />Also in my toolkit</li>
      </Reveal>
      <div className="skill-grid">
        {aiGroups.map((group) => <Reveal key={group.title} className="card-slot"><SkillCard {...group} /></Reveal>)}
      </div>
      <div className="experiments">
        <Reveal as="h3">AI Experiments &amp; Intelligent Systems</Reveal>
        <Reveal as="p">Ideas I plan to explore. None of these is presented as a finished project.</Reveal>
        <ul>
          {experiments.map(([title, text]) => (
            <Reveal as="li" key={title}><h4>{title}</h4><p>{text}</p><span>Planned exploration</span></Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
