export default function GameModes({ modes, onSelectMode }) {
  return (
    <section className="game-modes-stack" aria-label="Mode permainan">
      {modes.map((mode) => (
        <div key={mode.id} className="mode-card">
          <div
            className="mode-badge"
            style={{ backgroundColor: mode.badgeBg, color: mode.badgeText }}
          >
            {mode.code}
          </div>
          <div className="mode-content">
            <h2 className="mode-title">{mode.name}</h2>
            <p className="mode-desc">{mode.description}</p>
            <button
              type="button"
              className="mode-use-btn"
              onClick={() => onSelectMode(mode)}
            >
              Pakai
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}
