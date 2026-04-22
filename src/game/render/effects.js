import { P } from '../../config/constants.js';

export function drawHitFx(ctx, hitFx) {
  for (const e of hitFx) {
    const a = e.life / e.maxLife;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = e.color;
    ctx.shadowColor = e.color;
    ctx.shadowBlur = 5;
    const s = P * 1.5 * a + 1;
    ctx.fillRect(e.x - s, e.y - s, s * 2, s * 2);
    ctx.restore();
  }
}
