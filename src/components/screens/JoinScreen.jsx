import { useState } from 'react';

export function JoinScreen({ onJoin, onBack }) {
  const [code, setCode] = useState('');

  const handleChange = (e) => {
    setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6));
  };

  const handleSubmit = () => {
    if (code.length >= 4) onJoin(code);
  };

  return (
    <div className="screen">
      <h2 style={{ color: 'var(--p2)' }}>JOIN ROOM</h2>
      <p className="label">ENTER ROOM CODE:</p>
      <input
        className="room-input"
        maxLength={6}
        placeholder="XXXXXX"
        value={code}
        onChange={handleChange}
        onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
        autoFocus
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
      />
      <button className="btn btn-p2" onClick={handleSubmit} disabled={code.length < 4}>
        JOIN →
      </button>
      <button className="btn btn-dim" onClick={onBack}>{'< BACK'}</button>
    </div>
  );
}
