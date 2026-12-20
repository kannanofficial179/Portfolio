import { useEffect, useRef, useState } from 'react';
import { useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { useMediaQuery } from './useMediaQuery.js';

/* A row of panels that moves sideways as the page scrolls. On small screens the same row is an
   ordinary swipeable strip. It stays on with reduced motion: the panels only move as far as the
   visitor scrolls, and the owner wants this behaviour on machines with animations turned off. */
export function useSideScroll() {
  const section = useRef(null);
  const rail = useRef(null);
  const [distance, setDistance] = useState(0);
  const [index, setIndex] = useState(0);
  const pinned = useMediaQuery('(min-width: 960px) and (min-height: 600px)');
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  const start = (panel) => panel.offsetLeft - rail.current.children[0].offsetLeft;
  const track = (offset) => {
    const panels = [...rail.current.children];
    let best = 0;
    panels.forEach((p, i) => { if (Math.abs(start(p) - offset) < Math.abs(start(panels[best]) - offset)) best = i; });
    const end = rail.current.scrollWidth - rail.current.clientWidth;
    setIndex(!pinned && end > 0 && offset >= end - 4 ? panels.length - 1 : best);
  };
  useMotionValueEvent(x, 'change', (v) => { if (pinned) track(-v); });

  useEffect(() => {
    if (!pinned) return undefined;
    const measure = () => setDistance(Math.max(0, rail.current.scrollWidth - document.documentElement.clientWidth));
    measure();
    const sizes = new ResizeObserver(measure);
    sizes.observe(rail.current);
    window.addEventListener('resize', measure);
    return () => { sizes.disconnect(); window.removeEventListener('resize', measure); };
  }, [pinned]);

  const goTo = (i) => {
    const offset = start(rail.current.children[i]);
    if (!pinned) return rail.current.scrollTo({ left: offset });
    const el = section.current;
    const top = el.getBoundingClientRect().top + window.scrollY;
    return window.scrollTo({ top: top + Math.min(1, offset / (distance || 1)) * (el.offsetHeight - window.innerHeight) });
  };

  return {
    section, rail, pinned, index, goTo, x: pinned ? x : 0,
    height: pinned ? `calc(100vh + ${distance}px)` : undefined,
    onScroll: (e) => { if (!pinned) track(e.currentTarget.scrollLeft); }
  };
}
