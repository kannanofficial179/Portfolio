import { useCallback, useRef, useState } from 'react';
import { MotionConfig, motion, useScroll } from 'framer-motion';
import Cursor from './components/Cursor.jsx';
import Header from './components/Header.jsx';
import Signature from './components/Signature.jsx';
import About from './components/About.jsx';
import Build from './components/Build.jsx';
import AiFlow from './components/AiFlow.jsx';
import Path from './components/Path.jsx';
import Matrix from './components/Matrix.jsx';
import Credentials from './components/Credentials.jsx';
import Reach from './components/Reach.jsx';
import FlightGuide from './components/FlightGuide.jsx';
import { IconSprite } from './components/Icon.jsx';

export default function App() {
  const { scrollYProgress } = useScroll();
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState({ message: '', visible: false });
  const timer = useRef(0);

  const notify = useCallback((message) => {
    setToast({ message, visible: true });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), 3600);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <IconSprite />
      <div className="boot" aria-hidden="true"><p>KANNAN.EXE</p><i /></div>
      <Cursor />
      <a className="skip-link" href="#main">Skip to content</a>
      <motion.div className="progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />
      <Header open={menuOpen} setOpen={setMenuOpen} />
      <FlightGuide />
      <main id="main" tabIndex={-1} inert={menuOpen}>
        <Signature />
        <About />
        <Build />
        <AiFlow />
        <Matrix />
        <Credentials />
        <Path />
        <Reach notify={notify} />
      </main>
      <footer className="footer" inert={menuOpen}>
        <p>© {new Date().getFullYear()} Kannan C</p>
        <a href="#home">Back to top</a>
      </footer>
      <div className={`toast${toast.visible ? ' show' : ''}`} role="status" aria-live="polite">{toast.message}</div>
    </MotionConfig>
  );
}
