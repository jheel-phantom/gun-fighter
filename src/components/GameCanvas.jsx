import { useEffect, useRef, useCallback } from 'react';
import { useCanvasResize } from '../hooks/useCanvasResize.js';
import { useGameLoop } from '../hooks/useGameLoop.js';
import { fireGun } from '../game/fire.js';
import { initAudio } from '../audio/sounds.js';

export function GameCanvas({ gameRef, cfgRef, screenRef, myNumRef, connRef, roomCodeRef, onHit }) {
  const canvasRef  = useRef(null);
  const ctxRef     = useRef(null);
  const animIdRef  = useRef(null);
  const lastTsRef  = useRef(0);
  const scaleRef   = useRef(1);

  useEffect(() => {
    ctxRef.current = canvasRef.current.getContext('2d');
  }, []);

  useCanvasResize({ canvasRef, scaleRef });
  useGameLoop({ ctxRef, gameRef, cfgRef, screenRef, myNumRef, connRef, roomCodeRef, onHit, animIdRef, lastTsRef });

  const doFire = useCallback(() => {
    const send = (msg) => { if (connRef.current?.open) connRef.current.send(msg); };
    fireGun(gameRef.current, cfgRef.current, myNumRef.current, send);
  }, []);

  const handleClick = useCallback((e) => {
    initAudio();
    if (screenRef.current === 'GAME') doFire();
  }, [doFire]);

  const handleTouch = useCallback((e) => {
    e.preventDefault();
    initAudio();
    if (screenRef.current === 'GAME') doFire();
  }, [doFire]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.code === 'Space' && screenRef.current === 'GAME') {
        e.preventDefault();
        doFire();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [doFire]);

  return (
    <canvas
      ref={canvasRef}
      onClick={handleClick}
      onTouchEnd={handleTouch}
    />
  );
}
