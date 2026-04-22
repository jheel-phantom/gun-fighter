export function OverScreen({ winner, myNum, connOpen, onPlayAgain, onMenu }) {
  const isWin   = winner === myNum;
  const winCol  = winner === 1 ? 'var(--p1)' : 'var(--p2)';

  return (
    <div className="over-overlay" style={{ '--win-color': winCol }}>
      <h2 className="over-title">{isWin ? 'YOU WIN!' : 'YOU LOSE'}</h2>
      <p className="over-subtitle">PLAYER {winner} WINS</p>
      {connOpen && (
        <button className="btn btn-win" onClick={onPlayAgain}>PLAY AGAIN</button>
      )}
      <button className="btn btn-dim" onClick={onMenu}>MAIN MENU</button>
    </div>
  );
}
