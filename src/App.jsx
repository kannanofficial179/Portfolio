import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Loader from './components/Loader.jsx';
import Backdrop from './components/Backdrop.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import AiSection from './components/AiSection.jsx';
import Skills from './components/Skills.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';
import { IconSprite } from './components/Icon.jsx';
import { useReducedMotion } from './hooks/useMediaQuery.js';

export default function App() {
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState({ message: '', visible: false });
  const timer = useRef(0);

  useEffect(() => {
    const id = setTimeout(() => setReady(true), reduced ? 0 : 850);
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
      <a className="skip-link" href="#main">Skip to content</a>
      <Backdrop />
      <Header open={menuOpen} setOpen={setMenuOpen} />
      <main id="main" tabIndex={-1} inert={menuOpen}>
        <Hero ready={ready} />
        <About />
        <Experience />
        <Projects />
        <AiSection />
        <Skills />
        <Education />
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
