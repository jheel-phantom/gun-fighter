import { AR, LW, LH, C } from '../../config/constants.js';
import { PRESETS } from '../presets/index.js';

export function drawArena(ctx, game) {
  const pr = PRESETS[game.preset];

  // Wall border
  ctx.fillStyle = pr.wc;
  ctx.fillRect(AR.x - 10, AR.y - 10, AR.w + 20, AR.h + 20);

  // Arena floor
  ctx.fillStyle = C.arena;
  ctx.fillRect(AR.x, AR.y, AR.w, AR.h);

  // Subtle grid
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.025)';
  ctx.lineWidth = 1;
  for (let x = AR.x; x <= AR.x + AR.w; x += 40) {
    ctx.beginPath(); ctx.moveTo(x, AR.y); ctx.lineTo(x, AR.y + AR.h); ctx.stroke();
  }
  for (let y = AR.y; y <= AR.y + AR.h; y += 40) {
    ctx.beginPath(); ctx.moveTo(AR.x, y); ctx.lineTo(AR.x + AR.w, y); ctx.stroke();
  }
  ctx.restore();
}

export function drawPlatforms(ctx, game) {
  for (const pl of game.platforms) {
    ctx.fillStyle = C.plat;
    ctx.fillRect(pl.x, pl.y, pl.w, pl.h);
    ctx.fillStyle = C.platT;
    ctx.fillRect(pl.x, pl.y, pl.w, 2);
  }
}
