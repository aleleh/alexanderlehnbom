import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { CHANNELS, channelById, pad } from '../channels';
import { trackChannel } from '../analytics';

const TVContext = createContext({ tune: () => {} });
export const useTV = () => useContext(TVContext);

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// The whole site sits inside an old TV: a plastic bezel, a curved
// screen with scanlines, and a channel display. The page scrolls inside
// the screen, so the bezel never moves.
const Tube = ({ children }) => {
  const screenRef = useRef(null);
  const [current, setCurrent] = useState(CHANNELS[0]);
  const [osd, setOsd] = useState(false);
  const [burst, setBurst] = useState(false);
  const osdTimer = useRef(null);
  const firstSeen = useRef(true);

  const flashOsd = useCallback(() => {
    setOsd(true);
    clearTimeout(osdTimer.current);
    osdTimer.current = setTimeout(() => setOsd(false), 1800);
  }, []);

  // Changing channel: a burst of static, then the picture jumps.
  const tune = useCallback(
    (id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const c = channelById(id);
      if (c) setCurrent(c);
      flashOsd();
      if (reducedMotion()) {
        el.scrollIntoView();
        return;
      }
      setBurst(true);
      setTimeout(() => {
        el.scrollIntoView({ behavior: 'auto', block: 'start' });
        window.history.replaceState(null, '', id === 'top' ? window.location.pathname : `#${id}`);
      }, 120);
      setTimeout(() => setBurst(false), 300);
    },
    [flashOsd]
  );

  // Keep the channel display in step with where the page is scrolled.
  useEffect(() => {
    const root = screenRef.current;
    if (!root || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const c = channelById(e.target.id);
          if (!c) return;
          setCurrent((prev) => {
            if (prev.id !== c.id && !firstSeen.current) flashOsd();
            firstSeen.current = false;
            return c;
          });
        });
      },
      { root, rootMargin: '-45% 0px -50% 0px' }
    );
    CHANNELS.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [flashOsd]);

  // Number keys flip channels, like a remote.
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      const c = CHANNELS.find((x) => String(x.ch) === e.key);
      if (c) tune(c.id);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tune]);

  // Count which channels people actually stop on. The short wait skips
  // sections that only flash past while scrolling or jumping channels.
  useEffect(() => {
    const t = setTimeout(() => trackChannel(current), 1000);
    return () => clearTimeout(t);
  }, [current]);

  useEffect(() => () => clearTimeout(osdTimer.current), []);

  return (
    <TVContext.Provider value={{ tune }}>
      <div className="tube">
        <div className="screen" ref={screenRef}>
          {children}
        </div>
        <div className="screen-fx" aria-hidden="true" />
        <div className={`static-burst${burst ? ' on' : ''}`} aria-hidden="true" />
        <div className={`osd${osd ? ' on' : ''}`} aria-hidden="true">
          <span className="osd-ch">CH {pad(current.ch)}</span>
          <span className="osd-label">{current.label}</span>
        </div>
        <div className="bezel" aria-hidden="true">
          <span className="bezel-brand">LEHNBOM</span>
          <span className={`bezel-led${osd ? ' blink' : ''}`} />
        </div>
      </div>
    </TVContext.Provider>
  );
};

export default Tube;
