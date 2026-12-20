import Icon from './Icon.jsx';
import { spotlight } from './spotlight.js';
import { asset } from '../data/site.js';

/* Logos from Devicon (MIT), stored in public/assets/tech. */
const logos = {
  JavaScript: 'javascript', HTML: 'html', CSS: 'css', React: 'react', 'Node.js': 'node', Python: 'python', MongoDB: 'mongodb',
  Kotlin: 'kotlin', 'Jetpack Compose': 'compose', Git: 'git', Postman: 'postman', 'VS Code': 'vscode', 'Android Studio': 'androidstudio'
};

export default function SkillCard({ title, icon, skills }) {
  return (
    <article className="card skill-card" data-spotlight onPointerMove={spotlight}>
      <h3><Icon name={icon} />{title}</h3>
      <ul>
        {skills.map(([name, level]) => (
          <li key={name} data-level={level}>
            {logos[name] && <img src={asset(`assets/tech/${logos[name]}.svg`)} alt="" width="17" height="17" loading="lazy" decoding="async" />}
            {name}
          </li>
        ))}
      </ul>
    </article>
  );
}
