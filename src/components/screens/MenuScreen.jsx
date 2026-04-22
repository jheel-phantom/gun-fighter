import { useEffect, useRef } from 'react';
import { LW, LH, AR, C, GUN_SPIN_BASE, P } from '../../config/constants.js';

export function MenuScreen({ onCreateRoom, onJoinRoom }) {
  const canvasRef = useRef(null);
  const animRef   = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let running = true;

    const draw = () => {
      if (!running) return;
      const t = Date.now() / 1000;
      const w = canvas.width, h = canvas.height;
      ctx.fillStyle = C.wall;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = C.arena;
      ctx.fillRect(4, 4, w - 8, h - 8);

      // Mini spinning guns
      const drawMiniGun = (cx, cy, angle, col) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.fillStyle = col;
        ctx.shadowColor = col;
        ctx.shadowBlur = 6;
        ctx.fillRect(-8, -4, 18, 8);
        ctx.fillRect(8, -3, 10, 6);
        ctx.restore();
      };

      const spin = t * GUN_SPIN_BASE;
      drawMiniGun(w * 0.22, h / 2, spin, C.p1);
      drawMiniGun(w * 0.78, h / 2, Math.PI + spin, C.p2);

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);
    return () => { running = false; cancelAnimationFrame(animRef.current); };
  }, []);

  return (
    <div className="screen">
      <h1 className="title-gun">GUN</h1>
      <h1 className="title-fighter">FIGHTER</h1>
      <p className="subtitle">RECOIL ARENA SHOOTER</p>
      <canvas
        ref={canvasRef}
        width={180} height={108}
        className="mini-arena-canvas"
      />
      <button className="btn btn-p1" onClick={onCreateRoom}>CREATE ROOM</button>
      <button className="btn btn-p2" onClick={onJoinRoom}>JOIN ROOM</button>
      <span className="version">v2.0</span>
    </div>
  );
}
