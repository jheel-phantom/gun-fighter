let audioCtx = null;

export function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
}

export function playSound(type) {
  try {
    initAudio();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.connect(g);
    g.connect(audioCtx.destination);
    const t = audioCtx.currentTime;

    if (type === 'fire') {
      o.type = 'square';
      o.frequency.setValueAtTime(380, t);
      o.frequency.exponentialRampToValueAtTime(80, t + 0.09);
      g.gain.setValueAtTime(0.25, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
      o.start(t); o.stop(t + 0.09);
    } else if (type === 'hit') {
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(220, t);
      o.frequency.exponentialRampToValueAtTime(40, t + 0.18);
      g.gain.setValueAtTime(0.4, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      o.start(t); o.stop(t + 0.18);
    } else if (type === 'bounce') {
      o.type = 'sine';
      o.frequency.setValueAtTime(260, t);
      o.frequency.exponentialRampToValueAtTime(130, t + 0.04);
      g.gain.setValueAtTime(0.12, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
      o.start(t); o.stop(t + 0.04);
    } else if (type === 'win') {
      [523, 659, 784, 1047].forEach((f, i) => {
        const oo = audioCtx.createOscillator();
        const gg = audioCtx.createGain();
        oo.connect(gg);
        gg.connect(audioCtx.destination);
        oo.frequency.value = f;
        gg.gain.setValueAtTime(0.25, t + i * 0.1);
        gg.gain.exponentialRampToValueAtTime(0.001, t + i * 0.1 + 0.18);
        oo.start(t + i * 0.1);
        oo.stop(t + i * 0.1 + 0.18);
      });
    }
  } catch (e) {
    // silently ignore audio errors
  }
}
