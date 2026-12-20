import Reveal from './Reveal.jsx';
import Icon from './Icon.jsx';
import { asset, site } from '../data/site.js';

export default function Reach({ notify }) {
  const [user, domain] = site.email.split('@');
  const copy = () => navigator.clipboard.writeText(site.email).then(
    () => notify('Email address copied'),
    () => notify(`Could not copy. The address is ${site.email}`)
  );

  return (
    <section className="reach" id="contact" aria-labelledby="contactTitle">
      <div className="wrap">
        <Reveal as="h2" id="contactTitle" className="reach-title">Have an idea? Let’s build something meaningful.</Reveal>
        {site.email && (
          <Reveal>
            <a className="reach-mail" href={`mailto:${site.email}`}>{user}<wbr />@{domain}</a>
          </Reveal>
        )}
        <div className="reach-links">
          {site.email && <button type="button" onClick={copy}><Icon name="mail" />Copy email</button>}
          {site.github && <a href={site.github} target="_blank" rel="noopener noreferrer"><Icon name="github" />GitHub</a>}
          {site.linkedin && <a href={site.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="in" />LinkedIn</a>}
          {site.resume && <a href={asset(site.resume)} download><Icon name="download" />Download Resume</a>}
        </div>
      </div>
    </section>
  );
}
