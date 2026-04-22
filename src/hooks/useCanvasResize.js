import { useEffect } from 'react';
import { LW, LH } from '../config/constants.js';

export function useCanvasResize({ canvasRef, scaleRef }) {
  useEffect(() => {
    const resize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const scale = Math.min(window.innerWidth / LW, window.innerHeight / LH) * 0.98;
      scaleRef.current = scale;
      canvas.width = LW;
      canvas.height = LH;
      canvas.style.width  = LW * scale + 'px';
      canvas.style.height = LH * scale + 'px';
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []); // stable — all values via refs
}
