import React, { useCallback, useEffect, useRef, useState } from 'react';

const KEY = 'tv-booted';

// Session storage can throw (private mode, blocked site data); the
// title screen just shows again in that case.
export const alreadyBooted = () => {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
    return window.sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
};

const remember = () => {
  try {
    window.sessionStorage.setItem(KEY, '1');
  } catch {
    /* ignore */
  }
};

// The title screen. It never blocks anything: any key, click or tap
// starts it, scrolling past it works, and it starts by itself after a
// few seconds.
const Boot = ({ onDone }) => {
  const [leaving, setLeaving] = useState(false);
  const ref = useRef(null);

  const start = useCallback(() => {
    if (leaving) return;
    setLeaving(true);
    remember();
    setTimeout(onDone, 650);
  }, [leaving, onDone]);

  useEffect(() => {
    const t = setTimeout(start, 6000);
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.key === 'Tab') return;
      start();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [start]);

  useEffect(() => {
    if (ref.current) ref.current.focus({ preventScroll: true });
  }, []);

  return (
    <div
      ref={ref}
      className={`boot${leaving ? ' leaving' : ''}`}
      role="button"
      tabIndex={0}
      aria-label="Press start to enter the site"
      onClick={start}
    >
      <div className="boot-inner">
        <p className="boot-kicker">ALEXANDER</p>
        <p className="boot-logo" data-text="LEHNBOM">
          LEHNBOM
        </p>
        <p className="boot-start">
          <span className="boot-caret">▶</span> PRESS START
        </p>
        <p className="boot-copy">© {new Date().getFullYear()} ALEXANDER LEHNBOM</p>
      </div>
    </div>
  );
};

export default Boot;
