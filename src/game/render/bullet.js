import { C } from '../../config/constants.js';

export function drawBullet(ctx, b) {
  const col = b.owner === 1 ? C.b1 : C.b2;
  ctx.save();
  ctx.fillStyle = col;
  ctx.shadowColor = col;
  ctx.shadowBlur = 10;
  ctx.fillRect(b.x - 4, b.y - 4, 8, 8);
  ctx.globalAlpha = 0.3;
  ctx.fillRect(b.x - b.vx * 0.012 - 3, b.y - b.vy * 0.012 - 3, 6, 6);
  ctx.restore();
}
