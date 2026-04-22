import { AR } from '../config/constants.js';
import { PRESETS } from './presets/index.js';

export function makeGame(presetIdx, cfg) {
  const pr = PRESETS[presetIdx];
  return {
    preset: presetIdx,
    wallMat: pr.wallMat,
    bounceMult: pr.bounceMult || 1,
    platforms: pr.platforms.map(p => ({ ...p })),
    p1: makeGun(1, cfg),
    p2: makeGun(2, cfg),
    bullets: [],
    hitFx: [],
    time: 0,
    winner: null,
    lastSync: 0,
  };
}

export function makeGun(num, cfg) {
  return {
    x: num === 1 ? AR.x + 100 : AR.x + AR.w - 100,
    y: AR.y + 70,
    vx: 0,
    vy: 0,
    angle: num === 1 ? 0 : Math.PI,
    hp: cfg.maxHp,
    cd: 0,
    num,
    type: 'standard',
  };
}
