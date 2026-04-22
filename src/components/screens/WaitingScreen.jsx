export function WaitingScreen({ roomCode, onCancel }) {
  return (
    <div className="screen">
      <p className="waiting-text" style={{ color: 'var(--p2)', fontSize: 'clamp(12px,3vw,20px)' }}>
        CONNECTING<span className="dots">...</span>
      </p>
      <p className="label">ROOM: {roomCode}</p>
      <button className="btn btn-dim" onClick={onCancel}>CANCEL</button>
    </div>
  );
}
