import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { navLinks } from '../data/content.js';
import { useActiveSection } from '../hooks/useActiveSection.js';
import { useMediaQuery } from '../hooks/useMediaQuery.js';

const ids = navLinks.map(([id]) => id);

export default function Header({ open, setOpen }) {
  const active = useActiveSection(ids);
  const mobile = useMediaQuery('(max-width: 1080px)');
  const [scrolled, setScrolled] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 20));

  useEffect(() => { if (!mobile) setOpen(false); }, [mobile, setOpen]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') { setOpen(false); toggle.current.focus(); }
    };
    document.documentElement.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [open, setOpen]);

  const close = () => setOpen(false);

  return (
    <header ref={header} className={`site-header${scrolled ? ' scrolled' : ''}${open ? ' open' : ''}`}>
      <a className="brand" href="#home" onClick={close} aria-label="Kannan C, back to top">KANNAN<span>.EXE</span></a>
      <nav aria-label="Primary">
        <button ref={toggle} className="menu-toggle" type="button" aria-expanded={open} aria-controls="navList" onClick={() => setOpen(!open)}>
          <span className="sr-only">Menu</span><i /><i />
        </button>
        <ul className="nav-list" id="navList">
          {navLinks.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={close}>{label}</a>
              {active === id && <motion.span className="nav-indicator" layoutId="nav-indicator" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
