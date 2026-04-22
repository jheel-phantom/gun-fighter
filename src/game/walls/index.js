export const WALL_MATERIALS = {
  normal: {
    onHit(gun, axis, cfg) {
      const bm = cfg.bounce;
      if (axis === 'x') return { vx: gun.vx > 0 ? -Math.abs(gun.vx) * bm : Math.abs(gun.vx) * bm };
      return { vy: gun.vy > 0 ? -Math.abs(gun.vy) * bm : Math.abs(gun.vy) * bm };
    },
  },
  bouncy: {
    onHit(gun, axis, cfg, preset) {
      const bm = cfg.bounce * (preset.bounceMult || 1);
      if (axis === 'x') return { vx: gun.vx > 0 ? -Math.abs(gun.vx) * bm : Math.abs(gun.vx) * bm };
      return { vy: gun.vy > 0 ? -Math.abs(gun.vy) * bm : Math.abs(gun.vy) * bm };
    },
  },
};
