import Reveal from './Reveal.jsx';

export default function SectionHead({ id, title, children }) {
  return (
    <Reveal as="header" className="section-head">
      <h2 id={id}>{title}</h2>
      {children && <p>{children}</p>}
    </Reveal>
  );
}
