import { PresetPicker } from '../PresetPicker.jsx';

export function CreateScreen({ roomCode, selPreset, onSelPreset, onBack }) {
  return (
    <div className="screen">
      <h2 style={{ color: 'var(--p1)' }}>ROOM CREATED!</h2>
      <p className="label">SHARE THIS CODE:</p>
      <div className="room-code-box">
        <div className="room-code">{roomCode}</div>
      </div>
      <p className="waiting-text">
        WAITING FOR PLAYER 2<span className="dots">...</span>
      </p>
      <p className="label">PICK ARENA:</p>
      <PresetPicker selected={selPreset} onChange={onSelPreset} />
      <button className="btn btn-dim" onClick={onBack}>{'< BACK'}</button>
    </div>
  );
}
