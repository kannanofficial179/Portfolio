import Reveal from './Reveal.jsx';
import Icon from './Icon.jsx';
import { spotlight } from './spotlight.js';
import { asset, site } from '../data/site.js';

const methods = [['email', 'Email', 'mail'], ['github', 'GitHub', 'github'], ['linkedin', 'LinkedIn', 'in']];
const short = (value) => value.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export default function Contact({ notify }) {
  /* Link attributes for a method, or a helpful message if it has not been filled in. */
  const linkProps = (key, name) => {
    const value = site[key].trim();
    if (!value) {
      return { href: '#contact', onClick: (event) => { event.preventDefault(); notify(`${name} hasn’t been added yet. Set it in src/data/site.js.`); } };
    }
    if (key === 'email') return { href: `mailto:${value}` };
    return { href: value, target: '_blank', rel: 'noopener noreferrer' };
  };
  // The main button falls back to the next available contact method.
  const primary = ['email', 'linkedin', 'github'].map((key) => methods.find(([k]) => k === key)).find(([key]) => site[key]) || methods[0];

  const copy = () => navigator.clipboard.writeText(site.email).then(
    () => notify('Email address copied'),
    () => notify(`Could not copy. The address is ${site.email}`)
  );

  return (
    <section className="section" id="contact" aria-labelledby="contactTitle">
      <Reveal className="contact-panel glass">
        <h2 id="contactTitle">Let’s build something useful.</h2>
        <p>Have a role, a project or a problem that software could solve? I’d like to hear about it.</p>
        <div className="actions">
          <a className="btn btn-primary" {...linkProps(primary[0], primary[1])}>Contact Me</a>
          {site.resume && <a className="btn btn-ghost" href={asset(site.resume)} download><Icon name="download" />Download Resume</a>}
        </div>
        <ul className="contact-list">
          {methods.map(([key, name, icon]) => (
            <li key={key}>
              <a data-link={key} data-spotlight onPointerMove={spotlight} {...linkProps(key, name)}>
                <Icon name={icon} />
                <span><strong>{name}</strong><small>{site[key] ? short(site[key]) : 'Not added yet'}</small></span>
              </a>
            </li>
          ))}
        </ul>
        {site.email && <button className="copy-email" type="button" onClick={copy}>Copy email address</button>}
      </Reveal>
    </section>
  );
}
