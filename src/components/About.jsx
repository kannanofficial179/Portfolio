import Reveal from './Reveal.jsx';
import { facts, traits } from '../data/content.js';
import { asset, site } from '../data/site.js';

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="aboutTitle">
      <Reveal as="h2" id="aboutTitle">About me</Reveal>
      <Reveal as="p" className="statement">I like software that earns its place in someone’s working day.</Reveal>

      <div className="editorial">
        <Reveal className="portrait">
          <div className="orbits" aria-hidden="true"><i /><i /><i /></div>
          <img src={asset(site.photo || 'assets/avatar.svg')} alt={site.photo ? 'Kannan C' : 'Kannan C monogram'} width="320" height="320" loading="lazy" decoding="async" />
        </Reveal>

        <Reveal className="story">
          <p>I’m a software developer at SKM Egg Products Export (India) Ltd. I started there with a two-month internship and moved into a full-time role in August 2026, working on internal business applications, transport management and API integrations.</p>
          <p>My interest is full-stack development: the screens people use, the logic behind them and the data underneath. I start by understanding how the work actually happens.</p>
          <p>Alongside that, I’m exploring AI engineering, especially large language models and retrieval-augmented generation, and I stay curious about game development.</p>
        </Reveal>

        <Reveal as="dl" className="facts">
          {facts.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}
        </Reveal>
      </div>

      <ul className="traits">
        {traits.map(([title, text]) => <Reveal as="li" key={title}><h3>{title}</h3><p>{text}</p></Reveal>)}
      </ul>
    </section>
  );
}
