import { useState } from 'react';
import { TWEAK_META } from '../config/tweaks.js';

export function TweaksPanel({ cfgRef, onClose }) {
  const [displayValues, setDisplayValues] = useState(() =>
    Object.fromEntries(TWEAK_META.map(m => [m.key, cfgRef.current[m.key]]))
  );

  const handleChange = (key, rawValue) => {
    const v = +rawValue;
    cfgRef.current[key] = v;
    setDisplayValues(prev => ({ ...prev, [key]: rawValue }));
  };

  return (
    <div className="tweaks-panel">
      <button className="tweaks-close" onClick={onClose}>✕</button>
      <h3>TWEAKS</h3>
      {TWEAK_META.map(({ key, label, min, max, step, fmt }) => (
        <div key={key} className="tweak-row">
          <div className="tweak-label">
            <span>{label}</span>
            <span>{fmt(displayValues[key])}</span>
          </div>
          <input
            type="range"
            min={min} max={max} step={step}
            value={displayValues[key]}
            onChange={(e) => handleChange(key, e.target.value)}
          />
        </div>
      ))}
    </div>
  );
}
