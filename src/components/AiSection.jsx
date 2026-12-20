import NeuralCanvas from './NeuralCanvas.jsx';
import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';
import ConceptMap from './ConceptMap.jsx';
import RagPipeline from './RagPipeline.jsx';
import { learningList } from '../data/content.js';

export default function AiSection() {
  return (
    <div className="ai-band">
      <NeuralCanvas />
      <section className="section" id="ai" aria-labelledby="aiTitle">
        <SectionHead id="aiTitle" title="AI and intelligent systems">I’m exploring AI engineering and how it can fit into real business solutions. These are areas I’m learning, not claims of production experience.</SectionHead>
        <ConceptMap />
        <RagPipeline />
        <Reveal className="learning">
          <h3>Also on my learning list</h3>
          <ul>{learningList.map((item) => <li key={item}>{item}</li>)}</ul>
        </Reveal>
      </section>
    </div>
  );
}
