import { useEffect, useState } from 'react';

/* Which section is being read (index into ids) and how far through it, 0 to 1.
   Uses the same reading line as the header so the two always agree. */
export function useJourney(ids) {
  const [place, setPlace] = useState({ index: 0, within: 0 });
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const limit = window.innerHeight * 0.5; // the section filling the middle of the screen
      let index = 0, within = 0;
      ids.forEach((id, i) => {
        const box = document.getElementById(id).getBoundingClientRect();
        if (i && box.top > limit) return;
        index = i;
        within = Math.min(1, Math.max(0, (limit - box.top) / box.height));
      });
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) { index = ids.length - 1; within = 1; }
      within = Math.round(within * 100) / 100;
      setPlace((p) => (p.index === index && p.within === within ? p : { index, within }));
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(measure); };
    measure();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    };
  }, [ids]);
  return place;
}
