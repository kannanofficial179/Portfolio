import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig, motion, useScroll } from 'framer-motion';
import Loader from './components/Loader.jsx';
import Cursor from './components/Cursor.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Work from './components/Work.jsx';
import Universe from './components/Universe.jsx';
import Journey from './components/Journey.jsx';
import Certificates from './components/Certificates.jsx';
import Capabilities from './components/Capabilities.jsx';
import Thinking from './components/Thinking.jsx';
import Contact from './components/Contact.jsx';
import { IconSprite } from './components/Icon.jsx';
import { useReducedMotion } from './hooks/useMediaQuery.js';

export default function App() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState({ message: '', visible: false });
  const timer = useRef(0);

  useEffect(() => {
    const id = setTimeout(() => setReady(true), reduced ? 0 : 600);
    return () => clearTimeout(id);
  }, [reduced]);

  const notify = useCallback((message) => {
    setToast({ message, visible: true });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), 3600);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <IconSprite />
      <Loader done={ready} />
      <Cursor />
      <a className="skip-link" href="#main">Skip to content</a>
      <motion.div className="progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />
      <Header open={menuOpen} setOpen={setMenuOpen} />
      <main id="main" tabIndex={-1} inert={menuOpen}>
        <Hero ready={ready} />
        <Work />
        <Universe />
        <Journey />
        <Certificates />
        <Capabilities />
        <Thinking />
        <Contact notify={notify} />
      </main>
      <footer className="footer" inert={menuOpen}>
        <p>© {new Date().getFullYear()} Kannan C</p>
        <a href="#home">Back to top</a>
      </footer>
      <div className={`toast${toast.visible ? ' show' : ''}`} role="status" aria-live="polite">{toast.message}</div>
    </MotionConfig>
  );
}
