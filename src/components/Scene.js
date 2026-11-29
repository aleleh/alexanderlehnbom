import React, { useCallback, useEffect, useRef, useState } from 'react';

// A little side-scroller: a pixel trail runner on an endless mountain
// trail. Click, tap or press ↑ / W to jump.

const RUNNER_PALETTE = {
  h: '#3b2616',
  f: '#f1c08a',
  k: '#141414',
  o: '#fc4c02',
  O: '#b83800',
  b: '#20242c',
  s: '#f4f4ef',
};

const RUNNER_FRAMES = [
  [
    '....hhhh....',
    '...hhhhhh...',
    '..hhhffff...',
    '..hhffkff...',
    '....fffff...',
    '.....ff.....',
    '...ooooooo..',
    '..oooooooO..',
    '.ff.ooooO.f.',
    '....oooO..f.',
    '....bbbb....',
    '...bb..bb...',
    '..bb....bb..',
    '..f......f..',
    '.ss.......ss',
  ],
  [
    '....hhhh....',
    '...hhhhhh...',
    '..hhhffff...',
    '..hhffkff...',
    '....fffff...',
    '.....ff.....',
    '....oooooo..',
    '...ooooooO..',
    '...fooooOf..',
    '....oooO....',
    '....bbbb....',
    '....bbbb....',
    '....fbb.....',
    '....f.f.....',
    '...ss.ss....',
  ],
];

const Sprite = ({ rows, palette, className }) => (
  <svg
    className={className}
    viewBox={`0 0 ${rows[0].length} ${rows.length}`}
    shapeRendering="crispEdges"
    aria-hidden="true"
    focusable="false"
  >
    {rows.flatMap((row, y) =>
      [...row].map((ch, x) =>
        palette[ch] ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={palette[ch]} /> : null
      )
    )}
  </svg>
);

// A stepped, seamlessly repeating ridge line. Heights come from sines
// whose periods divide the tile width, so the two ends line up.
const ridgeLine = (width, step, base, amps, seed) => {
  let d = '';
  for (let x = 0; x < width; x += step) {
    const t = (x / width) * Math.PI * 2;
    const y = base - amps.reduce((sum, a, i) => sum + a * Math.sin(t * (i * 2 + 1) + seed * (i + 1)), 0);
    const yy = Math.round(y / step) * step;
    d += `${d ? ' L' : 'M'}${x} ${yy} L${x + step} ${yy}`;
  }
  return d;
};

const W = 480;
const LAYERS = [
  { cls: 'far', h: 160, step: 8, base: 76, amps: [26, 22, 12], seed: 1, fill: '#2a3466', snow: true },
  { cls: 'mid', h: 160, step: 8, base: 100, amps: [18, 16, 10], seed: 2.3, fill: '#1b2a3f' },
  { cls: 'near', h: 160, step: 8, base: 128, amps: [12, 8, 4], seed: 4.1, fill: '#173326' },
];

const Layer = ({ cls, h, step, base, amps, seed, fill, snow }) => {
  const line = ridgeLine(W, step, base, amps, seed);
  const path = `${line} L${W} ${h} L0 ${h} Z`;
  return (
    <div className={`scene-layer scene-${cls}`} aria-hidden="true">
      <svg viewBox={`0 0 ${W * 2} ${h}`} preserveAspectRatio="none" shapeRendering="crispEdges">
        <path d={path} fill={fill} />
        <path d={path} fill={fill} transform={`translate(${W} 0)`} />
        {snow && (
          <>
            <path d={line} fill="none" stroke="#c9d3ff" strokeWidth="3" opacity="0.45" />
            <path d={line} fill="none" stroke="#c9d3ff" strokeWidth="3" opacity="0.45" transform={`translate(${W} 0)`} />
          </>
        )}
      </svg>
    </div>
  );
};

const Scene = () => {
  const [jumping, setJumping] = useState(false);
  const [jumps, setJumps] = useState(0);
  const ref = useRef(null);
  const timer = useRef(null);

  const jump = useCallback(() => {
    if (timer.current) return;
    setJumping(true);
    setJumps((n) => n + 1);
    timer.current = setTimeout(() => {
      setJumping(false);
      timer.current = null;
    }, 560);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key !== 'ArrowUp' && e.key !== 'w' && e.key !== 'W') return;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      e.preventDefault();
      jump();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      clearTimeout(timer.current);
    };
  }, [jump]);

  return (
    <div className="scene" ref={ref} onPointerDown={jump}>
      <div className="scene-sky" aria-hidden="true">
        <span className="scene-moon" />
        <span className="scene-stars" />
      </div>
      {LAYERS.map((l) => (
        <Layer key={l.cls} {...l} />
      ))}
      <div className="scene-ground" aria-hidden="true" />
      <div className={`runner${jumping ? ' jumping' : ''}`} aria-hidden="true">
        <Sprite rows={RUNNER_FRAMES[0]} palette={RUNNER_PALETTE} className="runner-frame runner-a" />
        <Sprite rows={RUNNER_FRAMES[1]} palette={RUNNER_PALETTE} className="runner-frame runner-b" />
      </div>
      <p className="scene-hud" aria-hidden="true">
        <span>JUMPS {String(jumps).padStart(3, '0')}</span>
        <span className="scene-hint">
          <span className="hint-fine">CLICK OR PRESS ↑ TO JUMP</span>
          <span className="hint-coarse">TAP TO JUMP</span>
        </span>
      </p>
    </div>
  );
};

export default Scene;
