import NameField from './NameField.jsx';

export default function Signature() {
  return (
    <section className="signature" id="home" aria-labelledby="heroName">
      <p className="sig-title">
        <span>Full-Stack Developer</span>
        <span>AI &amp; RAG Enthusiast</span>
      </p>
      <p className="sig-tagline">Building practical software. Exploring intelligent systems. Solving real-world problems.</p>

      <div className="sig-name">
        <h1 id="heroName">KANNAN C</h1>
        <NameField />
      </div>

      <div className="sig-foot">
        <p>Software Developer at SKM Egg Products Export (India) Ltd.</p>
        <p className="sig-hint">Move your pointer through the name.</p>
        <div className="actions">
          <a className="btn btn-solid" href="#work">See my work</a>
          <a className="btn btn-line" href="#contact">Let’s connect</a>
        </div>
      </div>
    </section>
  );
}
