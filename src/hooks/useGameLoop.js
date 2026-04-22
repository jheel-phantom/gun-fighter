import { useEffect } from 'react';
import { updatePhysics } from '../game/physics.js';
import { renderFrame } from '../game/render/index.js';
import { MSG } from '../net/protocol.js';

export function useGameLoop({
  ctxRef, gameRef, cfgRef,
  screenRef, myNumRef, connRef,
  roomCodeRef,
  onHit,
  animIdRef, lastTsRef,
}) {
  useEffect(() => {
    const sendNet = (msg) => {
      if (connRef.current?.open) connRef.current.send(msg);
    };

    const tick = (ts) => {
      const dt = Math.min((ts - (lastTsRef.current || ts)) / 1000, 0.05);
      lastTsRef.current = ts;

      const screen = screenRef.current;
      const game   = gameRef.current;
      const cfg    = cfgRef.current;

      if (screen === 'GAME' && game) {
        updatePhysics(game, cfg, dt, myNumRef.current, sendNet, onHit);

        // State sync at ~20hz
        if (game.time - game.lastSync > 0.05) {
          game.lastSync = game.time;
          const g = myNumRef.current === 1 ? game.p1 : game.p2;
          sendNet({ type: MSG.STATE, x: g.x, y: g.y, vx: g.vx, vy: g.vy, a: g.angle });
        }
      }

      const ctx = ctxRef.current;
      const hitFx = game?.hitFx || [];
      renderFrame(ctx, game, screen, cfg, hitFx, myNumRef.current, roomCodeRef.current || '');

      animIdRef.current = requestAnimationFrame(tick);
    };

    animIdRef.current = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(animIdRef.current);
      lastTsRef.current = 0; // StrictMode: reset so dt doesn't spike on remount
    };
  }, []); // empty deps — all values via refs
}
