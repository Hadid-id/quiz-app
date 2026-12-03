const LEVEL_STYLES = {
  C1: { bg: '#F1F4F9', color: '#4B5565' },
  C2: { bg: '#FCF0DE', color: '#B46924' },
  C3: { bg: '#DCF7EF', color: '#0F9D7A' },
  C4: { bg: '#EAEFFB', color: '#2557F5' },
  C5: { bg: '#EAEFFB', color: '#2557F5' },
  C6: { bg: '#F3E8FF', color: '#7C3AED' },
};

export default function RecentQuestions({ questions, onAddQuestion, onEditQuestion }) {
  return (
    <section className="questions-card" aria-label="Soal terbaru">
      <div className="questions-header">
        <h2 className="questions-title">Soal terbaru · Bab 3</h2>
        <button type="button" className="add-question-link" onClick={onAddQuestion}>
          + Tambah soal
        </button>
      </div>

      <div className="questions-list">
        {questions.map((q) => {
          const badge = LEVEL_STYLES[q.level] || LEVEL_STYLES.C2;
          return (
            <div key={q.id} className="question-row">
              <div
                className="question-level-badge"
                style={{ backgroundColor: badge.bg, color: badge.color }}
              >
                {q.level}
              </div>

              <div className="question-info">
                <div className="question-text" title={q.text}>
                  {q.text}
                </div>
                <div className="question-type">{q.type}</div>
              </div>

              <div className="question-meta-actions">
                <span className="question-duration">{q.duration} dtk</span>
                <button
                  type="button"
                  className="question-edit-btn"
                  onClick={() => onEditQuestion(q)}
                >
                  Edit
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
