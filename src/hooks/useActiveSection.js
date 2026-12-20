import { useEffect, useState } from 'react';

/* Id of the section currently under the header, or '' while in the hero. */
export function useActiveSection(ids) {
  const [active, setActive] = useState('');
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const limit = window.innerHeight * 0.5; // the section filling the middle of the screen
      let found = '';
      for (const id of ids) {
        if (document.getElementById(id).getBoundingClientRect().top <= limit) found = id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) found = ids[ids.length - 1];
      setActive(found);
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
  return active;
}
