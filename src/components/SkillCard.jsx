import Icon from './Icon.jsx';
import { spotlight } from './spotlight.js';

export default function SkillCard({ title, icon, skills }) {
  return (
    <article className="skill-card" data-spotlight onPointerMove={spotlight}>
      <h3><Icon name={icon} />{title}</h3>
      <ul>{skills.map(([name, level]) => <li key={name} data-level={level}>{name}</li>)}</ul>
    </article>
  );
}
