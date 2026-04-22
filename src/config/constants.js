export const LW = 480;
export const LH = 780;

// Arena rect in logical canvas coordinates
export const AR = { x: 20, y: 80, w: 440, h: 620 };

// Pixel unit for gun sprite
export const P = 3;

// Gun collision half-extents
export const GHW = P * 7;
export const GHH = P * 4;

export const GUN_SPIN_BASE = Math.PI * 0.85; // rad/s
export const GUN_FRICTION  = 0.992;
export const BULLET_LIFE   = 4.0;

// Colors
export const C = {
  bg:    '#050810',
  arena: '#080d18',
  wall:  '#1a2940',
  wallB: '#0f1a28',
  p1:    '#00e8ff',
  p2:    '#ff3355',
  p1d:   '#003344',
  p2d:   '#440011',
  b1:    '#00ffcc',
  b2:    '#ff6688',
  text:  '#ffffff',
  dim:   '#3a4a5a',
  dimB:  '#1a2535',
  gold:  '#ffd700',
  plat:  '#253a56',
  platT: 'rgba(255,255,255,0.12)',
};
