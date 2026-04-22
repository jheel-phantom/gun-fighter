import { AR, LW, C, P } from '../../config/constants.js';
import { px } from './primitives.js';

export function drawHUD(ctx, game, cfg, myNum, roomCode) {
  // P1 label
  ctx.save();
  ctx.shadowColor = C.p1;
  ctx.shadowBlur = 8;
  px(ctx, 'P1', AR.x + 2, 36, P * 2.5, C.p1, 'l');
  ctx.restore();
  drawHpBar(ctx, AR.x, 52, 155, C.p1, game.p1.hp, cfg.maxHp);

  // P2 label
  ctx.save();
  ctx.shadowColor = C.p2;
  ctx.shadowBlur = 8;
  px(ctx, 'P2', AR.x + AR.w - 2, 36, P * 2.5, C.p2, 'r');
  ctx.restore();
  drawHpBar(ctx, AR.x + AR.w - 155, 52, 155, C.p2, game.p2.hp, cfg.maxHp);

  // Room code center
  px(ctx, roomCode, LW / 2, 36, P * 1.6, C.dimB, 'c');

  // "YOU" arrow indicator
  const myGun = myNum === 1 ? game.p1 : game.p2;
  const col = myNum === 1 ? C.p1 : C.p2;
  ctx.save();
  ctx.globalAlpha = 0.5 + 0.3 * Math.sin(Date.now() / 400);
  ctx.fillStyle = col;
  ctx.shadowColor = col;
  ctx.shadowBlur = 6;
  ctx.beginPath();
  ctx.moveTo(myGun.x, myGun.y - P * 13);
  ctx.lineTo(myGun.x - 5, myGun.y - P * 13 - 8);
  ctx.lineTo(myGun.x + 5, myGun.y - P * 13 - 8);
  ctx.fill();
  ctx.restore();
}

export function drawHpBar(ctx, x, y, w, col, hp, maxHp) {
  const pip = Math.floor((w - (maxHp - 1) * 3) / maxHp);
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.fillRect(x, y, w, 10);
  for (let i = 0; i < maxHp; i++) {
    const px2 = x + i * (pip + 3);
    ctx.fillStyle = i < hp ? col : 'rgba(255,255,255,0.07)';
    if (i < hp) { ctx.shadowColor = col; ctx.shadowBlur = 4; }
    else ctx.shadowBlur = 0;
    ctx.fillRect(px2, y + 1, pip, 8);
  }
  ctx.shadowBlur = 0;
}
