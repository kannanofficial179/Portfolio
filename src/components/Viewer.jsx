import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

/* Full-screen viewer for certificates and mockups. A native dialog handles focus and Escape;
   arrow keys and the buttons move between items. */
export default function Viewer({ items, index, setIndex, label }) {
  const ref = useRef(null);
  const open = index !== null;
  const item = open ? items[index] : null;
  const step = (by) => setIndex((index + by + items.length) % items.length);

  useEffect(() => {
    if (!open) return undefined;
    ref.current.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => { document.documentElement.style.overflow = ''; };
  }, [open]);

  if (!open) return null;
  return (
    <dialog
      ref={ref} className="viewer" aria-label={label}
      onClose={() => setIndex(null)}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}
    >
      <div className="viewer-box">
        <div className="viewer-head">
          <div>
            <h3>{item.title}</h3>
            <p>{item.sub}</p>
          </div>
          <button type="button" className="viewer-close" onClick={() => ref.current.close()}>Close</button>
        </div>
        <motion.div key={index} className="viewer-stage" initial="on" animate="on">
          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35 }}>{item.node}</motion.div>
        </motion.div>
        {items.length > 1 && (
          <div className="viewer-nav">
            <button type="button" onClick={() => step(-1)}>Previous</button>
            <p>{index + 1} of {items.length}</p>
            <button type="button" onClick={() => step(1)}>Next</button>
          </div>
        )}
      </div>
    </dialog>
  );
}
