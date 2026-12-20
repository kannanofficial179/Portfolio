import Reveal from './Reveal.jsx';
import SectionHead from './SectionHead.jsx';
import { site } from '../data/site.js';

export default function Education() {
  return (
    <section className="section" id="education" aria-labelledby="educationTitle">
      <SectionHead id="educationTitle" title="Education" />
      <ol className="route-timeline">
        <Reveal as="li" className="stop">
          <div className="stop-head">
            <h3>Bachelor of Computer Applications (BCA)</h3>
            {site.institution && <p className="stop-org">{site.institution}</p>}
            {site.graduation && <p className="stop-date">{site.graduation}</p>}
          </div>
        </Reveal>
      </ol>
    </section>
  );
}
