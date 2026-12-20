import NeuralCanvas from './NeuralCanvas.jsx';
import Reveal from './Reveal.jsx';
import Icon from './Icon.jsx';
import { asset, site } from '../data/site.js';

const methods = [['email', 'Email', 'mail'], ['github', 'GitHub', 'github'], ['linkedin', 'LinkedIn', 'in']];
const short = (value) => value.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export default function Contact({ notify }) {
  const copy = () => navigator.clipboard.writeText(site.email).then(
    () => notify('Email address copied'),
    () => notify(`Could not copy. The address is ${site.email}`)
  );

  return (
    <div className="closing">
      <NeuralCanvas />
      <section className="section" id="contact" aria-labelledby="contactTitle">
        <Reveal as="h2" id="contactTitle" className="shout">Have an idea? <em>Let’s build something meaningful.</em></Reveal>
        <ul className="channels">
          {methods.filter(([key]) => site[key]).map(([key, name, icon]) => (
            <Reveal as="li" key={key}>
              <a data-link={key} href={key === 'email' ? `mailto:${site.email}` : site[key]} {...(key === 'email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>
                <Icon name={icon} />
                <strong>{name}</strong>
                <span>{short(site[key])}</span>
                <b aria-hidden="true">↗</b>
              </a>
            </Reveal>
          ))}
        </ul>
        <div className="actions">
          {site.email && <button className="btn btn-line" type="button" onClick={copy}>Copy email address</button>}
          {site.resume && <a className="btn btn-solid" href={asset(site.resume)} download><Icon name="download" />Download Resume</a>}
        </div>
      </section>
    </div>
  );
}
