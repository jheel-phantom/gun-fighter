import { C, P } from '../../config/constants.js';
import { GUN_TYPES, DEFAULT_GUN_TYPE } from '../guns/index.js';

export function drawGun(ctx, g, cfg) {
  const GunType = GUN_TYPES[g.type || DEFAULT_GUN_TYPE];
  GunType.draw(ctx, g);
  drawGunHp(ctx, g, cfg);
}

export function drawGunHp(ctx, g, cfg) {
  const col = g.num === 1 ? C.p1 : C.p2;
  const pip = 8, gap = 3;
  const total = (pip + gap) * cfg.maxHp - gap;
  const ox = g.x - total / 2;
  const oy = g.y - P * 8;

  ctx.save();
  ctx.globalAlpha = 0.85;
  for (let i = 0; i < cfg.maxHp; i++) {
    ctx.fillStyle = i < g.hp ? col : 'rgba(255,255,255,0.08)';
    if (i < g.hp) { ctx.shadowColor = col; ctx.shadowBlur = 4; }
    else ctx.shadowBlur = 0;
    ctx.fillRect(ox + i * (pip + gap), oy, pip, 5);
  }
  ctx.restore();
}
