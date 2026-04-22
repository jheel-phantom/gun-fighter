import { useState } from 'react';
import { PresetPicker } from '../PresetPicker.jsx';

export function CreateScreen({ roomCode, selPreset, onSelPreset, onBack }) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(roomCode).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }

  return (
    <div className="screen">
      <h2 style={{ color: 'var(--p1)' }}>ROOM CREATED!</h2>
      <p className="label">SHARE THIS CODE:</p>
      <div
        className="room-code-box"
        onClick={handleCopy}
        style={{ cursor: 'pointer', userSelect: 'none' }}
        title="Click to copy"
      >
        <div className="room-code">{roomCode}</div>
      </div>
      <p className="label" style={{ color: copied ? 'var(--p1)' : 'transparent', transition: 'color 0.2s' }}>
        COPIED!
      </p>
      <p className="waiting-text">
        WAITING FOR PLAYER 2<span className="dots">...</span>
      </p>
      <p className="label">PICK ARENA:</p>
      <PresetPicker selected={selPreset} onChange={onSelPreset} />
      <button className="btn btn-dim" onClick={onBack}>{'< BACK'}</button>
    </div>
  );
}
