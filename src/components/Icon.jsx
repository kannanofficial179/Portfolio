const paths = {
  front: <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 9h18M7 6.6h.01M10 6.6h.01" /></>,
  back: <><rect x="4" y="4" width="16" height="7" rx="2" /><rect x="4" y="13" width="16" height="7" rx="2" /><path d="M8 7.5h.01M8 16.5h.01" /></>,
  db: <><ellipse cx="12" cy="5.5" rx="8" ry="3" /><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>,
  tool: <path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14" />,
  phone: <><rect x="6" y="2.5" width="12" height="19" rx="3" /><path d="M10.5 18.5h3" /></>,
  flow: <><rect x="3" y="3" width="7" height="6" rx="1.5" /><rect x="14" y="15" width="7" height="6" rx="1.5" /><path d="M10 6h5a3 3 0 0 1 3 3v6" /></>,
  spark: <path d="M12 3c.8 4.6 3.4 7.2 8 8-4.6.8-7.2 3.4-8 8-.8-4.6-3.4-7.2-8-8 4.6-.8 7.2-3.4 8-8zM19 3v4M17 5h4" />,
  search: <><path d="M6 3h8l4 4v4M6 3v18h6" /><circle cx="16.5" cy="16.5" r="3.5" /><path d="m19 19 2.5 2.5M9 9h5M9 13h3" /></>,
  net: <><circle cx="5" cy="6" r="2" /><circle cx="5" cy="18" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="6" r="2" /><circle cx="19" cy="18" r="2" /><path d="m6.5 7.5 4 3M6.5 16.5l4-3M13.5 10.5l4-3M13.5 13.5l4 3" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></>,
  git: <><circle cx="6" cy="5" r="2.5" /><circle cx="6" cy="19" r="2.5" /><circle cx="18" cy="8" r="2.5" /><path d="M6 7.5v9M18 10.5c0 4-6 3-11 6" /></>,
  in: <><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M8 11v6M8 7.5h.01M12 17v-6M12 13.5c0-3.5 5-3.5 5 0V17" /></>
};

export function IconSprite() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="sprite" aria-hidden="true">
      {Object.entries(paths).map(([name, shape]) => <symbol key={name} id={`i-${name}`} viewBox="0 0 24 24">{shape}</symbol>)}
    </svg>
  );
}

export default function Icon({ name }) {
  return <svg className="icon" aria-hidden="true"><use href={`#i-${name}`} /></svg>;
}
