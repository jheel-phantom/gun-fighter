import { AR, GHW, GHH, GUN_SPIN_BASE, GUN_FRICTION, C } from '../config/constants.js';
import { PRESETS } from './presets/index.js';
import { playSound } from '../audio/sounds.js';
import { MSG } from '../net/protocol.js';

export function updatePhysics(game, cfg, dt, myNum, sendNet, onHit) {
  game.time += dt;
  const myGun = myNum === 1 ? game.p1 : game.p2;
  updateGun(myGun, game, cfg, dt);

  game.bullets = game.bullets.filter(b => !b.dead);
  for (const b of game.bullets) updateBullet(b, game, dt);

  checkHits(game, cfg, myNum, sendNet, onHit);

  for (const e of game.hitFx) {
    e.x += e.vx * dt;
    e.y += e.vy * dt;
    e.life -= dt;
  }
  game.hitFx = game.hitFx.filter(e => e.life > 0);
}

export function updateGun(g, game, cfg, dt) {
  g.vy += cfg.gravity * dt;

  const fd = Math.pow(GUN_FRICTION, dt * 60);
  g.vx *= fd;
  g.vy *= fd;

  g.x += g.vx * dt;
  g.y += g.vy * dt;
  g.angle += GUN_SPIN_BASE * cfg.spinMult * dt;

  if (g.cd > 0) g.cd -= dt;

  const pr = PRESETS[game.preset];
  const bm = cfg.bounce * (pr.bounceMult || 1);

  // Cap velocity to prevent unbounded accumulation from rapid recoil
  const MAX_SPEED = 900;
  g.vx = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, g.vx));
  g.vy = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, g.vy));

  // Minimum escape speed after a wall hit — prevents near-zero vx trapping
  // the gun at the wall when rapid fire cancels the bounce velocity
  const MIN_ESCAPE = 90;
  if (g.x - GHW < AR.x)        { g.x = AR.x + GHW;          g.vx =  Math.max(Math.abs(g.vx) * bm, MIN_ESCAPE); playSound('bounce'); }
  if (g.x + GHW > AR.x + AR.w) { g.x = AR.x + AR.w - GHW;   g.vx = -Math.max(Math.abs(g.vx) * bm, MIN_ESCAPE); playSound('bounce'); }
  if (g.y - GHH < AR.y)        { g.y = AR.y + GHH;           g.vy =  Math.max(Math.abs(g.vy) * bm, MIN_ESCAPE); playSound('bounce'); }
  if (g.y + GHH > AR.y + AR.h) { g.y = AR.y + AR.h - GHH;   g.vy = -Math.max(Math.abs(g.vy) * bm, MIN_ESCAPE); playSound('bounce'); }

  // Platform collisions
  for (const pl of game.platforms) {
    if (
      g.x > pl.x - GHW && g.x < pl.x + pl.w + GHW &&
      g.y + GHH > pl.y && g.y + GHH < pl.y + pl.h + 10 &&
      g.vy > 0
    ) {
      g.y = pl.y - GHH;
      g.vy = -Math.abs(g.vy) * bm;
      playSound('bounce');
    }
  }
}

export function updateBullet(b, game, dt) {
  b.x += b.vx * dt;
  b.y += b.vy * dt;
  b.life -= dt;
  if (b.life <= 0) { b.dead = true; return; }
  if (b.x < AR.x || b.x > AR.x + AR.w || b.y < AR.y || b.y > AR.y + AR.h) {
    b.dead = true; return;
  }
  for (const pl of game.platforms) {
    if (b.x > pl.x && b.x < pl.x + pl.w && b.y > pl.y && b.y < pl.y + pl.h) {
      b.dead = true; return;
    }
  }
}

export function checkHits(game, cfg, myNum, sendNet, onHit) {
  const myGun  = myNum === 1 ? game.p1 : game.p2;
  const oppGun = myNum === 1 ? game.p2 : game.p1;

  for (const b of game.bullets) {
    if (b.dead || b.owner !== myNum) continue;
    if (Math.abs(b.x - oppGun.x) < GHW + 4 && Math.abs(b.y - oppGun.y) < GHH + 4) {
      b.dead = true;
      oppGun.hp = Math.max(0, oppGun.hp - 1);
      spawnHitFx(game.hitFx, oppGun.x, oppGun.y, oppGun.num);
      playSound('hit');
      sendNet({ type: MSG.HIT, hp: oppGun.hp });

      if (oppGun.hp <= 0) {
        game.winner = myNum;
        playSound('win');
        sendNet({ type: MSG.OVER, winner: myNum });
        onHit(myNum);
      }
    }
  }
}

export function spawnHitFx(hitFx, x, y, pnum) {
  const col = pnum === 1 ? C.p1 : C.p2;
  for (let i = 0; i < 10; i++) {
    hitFx.push({
      x, y,
      vx: (Math.random() - 0.5) * 220,
      vy: (Math.random() - 0.5) * 220,
      life: 0.55,
      maxLife: 0.55,
      color: col,
    });
  }
}
