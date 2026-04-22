import { LW, LH, C } from '../../config/constants.js';
import { drawScanlines } from './primitives.js';
import { drawArena, drawPlatforms } from './game.js';
import { drawBullet } from './bullet.js';
import { drawHitFx } from './effects.js';
import { drawGun } from './gun.js';
import { drawHUD } from './hud.js';

export function renderFrame(ctx, game, screen, cfg, hitFx, myNum, roomCode) {
  if (!ctx) return;

  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, LW, LH);
  drawScanlines(ctx);

  if ((screen === 'GAME' || screen === 'OVER') && game) {
    drawArena(ctx, game);
    drawPlatforms(ctx, game);

    for (const b of game.bullets) {
      if (!b.dead) drawBullet(ctx, b);
    }
    drawHitFx(ctx, hitFx || game.hitFx || []);

    if (game.p1.hp > 0) drawGun(ctx, game.p1, cfg);
    if (game.p2.hp > 0) drawGun(ctx, game.p2, cfg);

    drawHUD(ctx, game, cfg, myNum, roomCode);

    // "TAP TO FIRE" hint for first 3s
    if (game.time < 3) {
      ctx.save();
      ctx.globalAlpha = ((3 - game.time) / 3) * 0.6;
      ctx.fillStyle = C.dim;
      ctx.font = `${9}px 'Press Start 2P'`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('TAP TO FIRE', LW / 2, LH - 28);
      ctx.restore();
    }
  }
}
