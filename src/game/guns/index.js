import { P, C, BULLET_LIFE } from '../../config/constants.js';
import { shade } from '../render/primitives.js';

export const GUN_TYPES = {
  standard: {
    id: 'standard',
    draw(ctx, g) {
      const col = g.num === 1 ? C.p1 : C.p2;
      ctx.save();
      ctx.translate(g.x, g.y);
      ctx.rotate(g.angle);
      ctx.shadowColor = col;
      ctx.shadowBlur = 14;

      // Body
      ctx.fillStyle = col;
      ctx.fillRect(-P * 5, -P * 2, P * 9, P * 4);
      // Barrel
      ctx.fillRect(P * 4, -P * 1, P * 5, P * 2);
      // Handle
      ctx.fillStyle = shade(col, -40);
      ctx.fillRect(-P * 4, P * 2, P * 3, P * 3);
      // Highlight row
      ctx.fillStyle = shade(col, 60);
      ctx.fillRect(-P * 5, -P * 2, P * 9, P * 1);
      // Barrel tip dot
      ctx.fillStyle = '#fff';
      ctx.globalAlpha = 0.85;
      ctx.fillRect(P * 8, -P / 2 + 1, P, P);

      ctx.restore();
    },
    fire(game, g, cfg) {
      const tipX = g.x + Math.cos(g.angle) * P * 9;
      const tipY = g.y + Math.sin(g.angle) * P * 9;
      return [{
        x: tipX, y: tipY,
        vx: Math.cos(g.angle) * cfg.bulletSpeed,
        vy: Math.sin(g.angle) * cfg.bulletSpeed,
        owner: g.num,
        life: BULLET_LIFE,
        dead: false,
        id: Math.random(),
      }];
    },
  },
};

export const DEFAULT_GUN_TYPE = 'standard';
