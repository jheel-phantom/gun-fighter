import { GUN_TYPES, DEFAULT_GUN_TYPE } from './guns/index.js';
import { playSound } from '../audio/sounds.js';
import { MSG } from '../net/protocol.js';

export function fireGun(game, cfg, playerNum, sendNet) {
  if (!game) return;
  const g = playerNum === 1 ? game.p1 : game.p2;
  if (g.cd > 0 || g.hp <= 0) return;

  g.cd = cfg.fireCooldown;

  const GunType = GUN_TYPES[g.type || DEFAULT_GUN_TYPE];
  const bullets = GunType.fire(game, g, cfg);

  for (const b of bullets) {
    game.bullets.push(b);
  }

  // Recoil: opposite to barrel direction (use first bullet's direction)
  const b0 = bullets[0];
  const angle = Math.atan2(b0.vy, b0.vx);
  g.vx -= Math.cos(angle) * cfg.recoil;
  g.vy -= Math.sin(angle) * cfg.recoil;

  playSound('fire');

  sendNet({
    type: MSG.FIRE,
    bx: b0.x, by: b0.y, bvx: b0.vx, bvy: b0.vy, bid: b0.id,
    gx: g.x, gy: g.y, gvx: g.vx, gvy: g.vy, ga: g.angle,
  });
}
