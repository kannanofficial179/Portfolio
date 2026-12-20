import Reveal from './Reveal.jsx';
import { traits } from '../data/content.js';

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="aboutTitle">
      <Reveal className="about-lead">
        <h2 id="aboutTitle">About me</h2>
        <p className="statement">I like software that earns its place in someone’s working day.</p>
        <p>I’m a software developer interested in building practical applications, solving real problems and learning emerging technologies. I start by understanding how the work actually happens, then design the screens, logic and data around it.</p>
        <p>Outside the day job, I’m curious about artificial intelligence and game development.</p>
      </Reveal>
      <ul className="traits">
        {traits.map(([title, text]) => <Reveal as="li" key={title}><h3>{title}</h3><p>{text}</p></Reveal>)}
      </ul>
    </section>
  );
}
