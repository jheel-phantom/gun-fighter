import { C } from '../../config/constants.js';

export const PRESETS = [
  {
    id: 'open',
    name: 'OPEN',
    desc: 'Empty arena',
    platforms: [],
    wallMat: 'normal',
    wc: C.wall,
  },
  {
    id: 'castle',
    name: 'CASTLE',
    desc: 'Central platforms',
    platforms: [
      { x: 100, y: 320, w: 280, h: 14 },
      { x:  20, y: 510, w: 150, h: 14 },
      { x: 310, y: 510, w: 150, h: 14 },
    ],
    wallMat: 'normal',
    wc: '#1e2e46',
  },
  {
    id: 'bouncy',
    name: 'BOUNCY',
    desc: 'Rubber walls!',
    platforms: [],
    wallMat: 'bouncy',
    wc: '#143028',
    bounceMult: 1.9,
  },
  {
    id: 'maze',
    name: 'MAZE',
    desc: 'Navigate obstacles',
    platforms: [
      { x:  20, y: 235, w: 130, h: 14 },
      { x: 330, y: 235, w: 130, h: 14 },
      { x: 100, y: 390, w: 130, h: 14 },
      { x: 175, y: 540, w: 130, h: 14 },
    ],
    wallMat: 'normal',
    wc: '#1e1630',
  },
];
