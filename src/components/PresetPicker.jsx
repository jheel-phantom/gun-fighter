import { PRESETS } from '../game/presets/index.js';

export function PresetPicker({ selected, onChange }) {
  return (
    <div className="preset-picker">
      {PRESETS.map((pr, i) => (
        <button
          key={pr.id}
          className={`preset-btn${selected === i ? ' selected' : ''}`}
          onClick={() => onChange(i)}
        >
          <span className="preset-name">{pr.name}</span>
          <span className="preset-desc">{pr.desc}</span>
        </button>
      ))}
    </div>
  );
}
