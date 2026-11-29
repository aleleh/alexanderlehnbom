import React from 'react';

// Tiny hand-drawn pixel sprites for the menu. One character per pixel,
// '.' is transparent. Drawn as crisp SVG rects so they scale cleanly.
const PALETTE = {
  k: '#141414',
  o: '#f26a1b',
  O: '#b8460c',
  b: '#2b56d6',
  g: '#3fa34a',
  s: '#b9bcc2',
  S: '#7d8188',
  r: '#d8292f',
  R: '#8f1418',
  n: '#7a4a24',
  y: '#f2c51b',
  Y: '#b88f0b',
  w: '#f4f4ef',
  l: '#9aa0a8',
};

const SPRITES = {
  person: [
    '...oooo...',
    '..ooooOO..',
    '..ooooOO..',
    '...ooOO...',
    '....oO....',
    '.oooooooO.',
    'o.oooooO.O',
    'o.oooooO.O',
    '..oO..oO..',
    '..oO..oO..',
  ],
  robot: [
    '....rr....',
    '....kk....',
    '.ssssssssS',
    '.skkssskkS',
    '.skkssskkS',
    '.ssssssssS',
    '.sskkkkssS',
    '.SSSSSSSSS',
    '..s....s..',
    '.sS....sS.',
  ],
  joystick: [
    '....rr....',
    '...rrrR...',
    '...rrrR...',
    '....RR....',
    '....kk....',
    '....kk....',
    '.bbbbbbbb.',
    'bbrbbbbbbb',
    'bbbbbbbbbb',
    '.kkkkkkkk.',
  ],
  briefcase: [
    '..........',
    '...nnnn...',
    '...n..n...',
    'nnnnnnnnnn',
    'nnnnnnnnnn',
    'kkkkyykkkk',
    'nnnnyynnnn',
    'nnnnnnnnnn',
    'nnnnnnnnnn',
    '..........',
  ],
  star: [
    '....yy....',
    '....yY....',
    '...yyyY...',
    'yyyyyyyyyY',
    '.yykyykyY.',
    '..yyyyyY..',
    '..yyyyyY..',
    '.yyY..yyY.',
    '.yY....yY.',
    '..........',
  ],
  cartridge: [
    '.ssssssS..',
    '.ssssssS..',
    'sssssssssS',
    'skgggggkkS',
    'skgwwwgkkS',
    'skgggggkkS',
    'sssssssssS',
    'SSSSSSSSSS',
    '.k.k.k.k..',
    '..........',
  ],
  document: [
    '.wwwwww...',
    '.wwwwwwl..',
    '.wkkkkwwl.',
    '.wwwwwwww.',
    '.wkkkkkkw.',
    '.wwwwwwww.',
    '.wrrrrkkw.',
    '.wwwwwwww.',
    '.wkkkkwww.',
    '.wwwwwwww.',
  ],
  envelope: [
    '..........',
    'kkkkkkkkkk',
    'kwkwwwwkwk',
    'kwwkwwkwwk',
    'kwwwkkwwwk',
    'kwwwwwwwwk',
    'kwwwwwwwwk',
    'kkkkkkkkkk',
    '..........',
    '..........',
  ],
  trophy: [
    'yyyyyyyyyY',
    'y.yyyyyY.Y',
    'y.yyyyyY.Y',
    '.yyyyyyYY.',
    '...yyyY...',
    '....yY....',
    '....yY....',
    '...yyyY...',
    '..nnnnnn..',
    '..nnnnnn..',
  ],
};

const PixelIcon = ({ name, className = 'pixel-icon' }) => {
  const rows = SPRITES[name];
  if (!rows) return null;
  const rects = [];
  rows.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (PALETTE[ch]) rects.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={PALETTE[ch]} />);
    });
  });
  return (
    <svg className={className} viewBox="0 0 10 10" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
      {rects}
    </svg>
  );
};

export default PixelIcon;
