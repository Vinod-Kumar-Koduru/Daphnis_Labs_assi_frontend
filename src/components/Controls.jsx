import React from "react";
import "../App.css";
export default function Controls({
  dropColumn,
  setDropColumn,
  bet,
  setBet,
  onCommit,
  onStart,
  onReveal,
}) {
  return (
    <div className="controls">
      <h3>Controls</h3>
      <label>Drop Column</label>
      <div className="drop-buttons">
        <button onClick={() => setDropColumn(Math.max(0, dropColumn - 1))}>
          ◀
        </button>
        <span>{dropColumn}</span>
        <button onClick={() => setDropColumn(Math.min(12, dropColumn + 1))}>
          ▶
        </button>
      </div>

      <label>Bet Amount</label>
      <input
        type="number"
        value={bet}
        onChange={(e) => setBet(Number(e.target.value))}
      />

      <button onClick={onCommit}>Commit</button>
      <button onClick={onStart}>Start</button>
      <button onClick={onReveal}>Reveal</button>
    </div>
  );
}
