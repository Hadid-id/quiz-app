import { useMemo, useState } from 'react';
import { SUBJECT_FILTERS } from '../data/mockData';
import { TrashIcon } from './Icons';

const BLOOM_BADGE_STYLES = {
  C1: { bg: '#FCF0DE', color: '#B46924' },
  C2: { bg: '#FCF0DE', color: '#B46924' },
  C3: { bg: '#DCF7EF', color: '#0F9D7A' },
  C4: { bg: '#EAEFFB', color: '#2557F5' },
  C5: { bg: '#EAEFFB', color: '#2557F5' },
  C6: { bg: '#F3E8FF', color: '#7C3AED' },
};

export default function BankSoalView({
  quizzes,
  selectedQuizId,
  questions,
  onSelectQuiz,
  onAddQuiz,
  onEditQuiz,
  onDeleteQuiz,
  onAddQuestion,
  onEditQuestion,
  onDeleteQuestion,
  onUseInSession,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('Semua');

  const filteredQuizzes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return quizzes.filter((quiz) => {
      const matchSubject = subjectFilter === 'Semua' || quiz.subject === subjectFilter;
      const matchSearch =
        !q ||
        quiz.title.toLowerCase().includes(q) ||
        quiz.subject.toLowerCase().includes(q) ||
        quiz.grade.toLowerCase().includes(q);
      return matchSubject && matchSearch;
    });
  }, [quizzes, searchQuery, subjectFilter]);

  const selectedQuiz =
    quizzes.find((qz) => qz.id === selectedQuizId) || filteredQuizzes[0] || quizzes[0] || null;

  const selectedQuizQuestions = useMemo(() => {
    if (!selectedQuiz) return [];
    return questions.filter(
      (q) => q.quizId === selectedQuiz.id || q.chapter === selectedQuiz.title
    );
  }, [questions, selectedQuiz]);

  return (
    <div className="bank-soal-page">
      {/* Page Header */}
      <div className="bank-header">
        <div>
          <h1 className="bank-title">Bank soal</h1>
          <p className="bank-subtitle">
            Kuis adalah kumpulan soal per bab. Satu kuis bisa dipakai di banyak sesi game.
          </p>
        </div>

        <div className="bank-header-actions">
          <button
            type="button"
            className="bank-btn-outline"
            onClick={() => onAddQuestion(selectedQuiz)}
          >
            + Tambah soal
          </button>
          <button type="button" className="bank-btn-primary" onClick={onAddQuiz}>
            + Kuis baru
          </button>
        </div>
      </div>

      {/* Search & Subject Filter Pills */}
      <div className="bank-toolbar">
        <input
          type="text"
          className="bank-search-input"
          placeholder="Cari kuis atau bab..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <div className="bank-filter-pills" role="tablist" aria-label="Filter mata pelajaran">
          {SUBJECT_FILTERS.map((subject) => (
            <button
              key={subject}
              type="button"
              role="tab"
              aria-selected={subjectFilter === subject}
              className={`bank-filter-pill ${subjectFilter === subject ? 'is-active' : ''}`}
              onClick={() => setSubjectFilter(subject)}
            >
              {subject}
            </button>
          ))}
        </div>
      </div>

      {/* Quiz Cards Grid */}
      <div className="quiz-cards-grid">
        {filteredQuizzes.map((quiz) => {
          const isSelected = selectedQuiz?.id === quiz.id;
          const isReady = quiz.status === 'Siap';

          return (
            <div
              key={quiz.id}
              className={`quiz-card ${isSelected ? 'is-selected' : ''}`}
              onClick={() => onSelectQuiz(quiz.id)}
            >
              <div className="quiz-card-top">
                <div
                  className="quiz-code-badge"
                  style={{ backgroundColor: quiz.badgeBg, color: quiz.badgeColor }}
                >
                  {quiz.code}
                </div>
                <div className="quiz-card-heading">
                  <h2 className="quiz-card-title">{quiz.title}</h2>
                  <div className="quiz-card-meta">
                    {quiz.subject} · {quiz.grade}
                  </div>
                </div>
              </div>

              <div className="quiz-card-stats-row">
                <span className="quiz-count-text">{quiz.totalQuestions} soal</span>
                <span className={`quiz-status-pill ${isReady ? 'is-ready' : 'is-draft'}`}>
                  {quiz.status}
                </span>
              </div>

              <div className="quiz-bloom-bar" aria-hidden="true">
                <span
                  className="bloom-seg bloom-c12"
                  style={{ width: `${quiz.bloomDist.c12}%` }}
                />
                <span
                  className="bloom-seg bloom-c3"
                  style={{ width: `${quiz.bloomDist.c3}%` }}
                />
                <span
                  className="bloom-seg bloom-c46"
                  style={{ width: `${quiz.bloomDist.c46}%` }}
                />
              </div>

              <div className="quiz-card-actions" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  className="quiz-view-btn"
                  onClick={() => onSelectQuiz(quiz.id)}
                >
                  Lihat soal
                </button>
                <button
                  type="button"
                  className="quiz-edit-btn"
                  onClick={() => onEditQuiz(quiz)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="quiz-delete-btn"
                  aria-label={`Hapus ${quiz.title}`}
                  onClick={() => onDeleteQuiz(quiz.id)}
                >
                  <TrashIcon size={15} color="#CD2B2B" />
                </button>
              </div>
            </div>
          );
        })}

        {filteredQuizzes.length === 0 && (
          <div className="quiz-empty-filter">
            Tidak ada kuis yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;.
          </div>
        )}
      </div>

      {/* Bloom Legend */}
      <div className="bloom-legend" aria-label="Keterangan level Bloom">
        <div className="bloom-legend-item">
          <span className="legend-dot" style={{ backgroundColor: '#F5B16D' }} />
          <span>C1–C2</span>
        </div>
        <div className="bloom-legend-item">
          <span className="legend-dot" style={{ backgroundColor: '#55DFC4' }} />
          <span>C3</span>
        </div>
        <div className="bloom-legend-item">
          <span className="legend-dot" style={{ backgroundColor: '#9AAFF8' }} />
          <span>C4–C6 (HOTS)</span>
        </div>
      </div>

      {/* Selected Quiz Question Table */}
      {selectedQuiz && (
        <section className="quiz-table-card" aria-label="Daftar soal dalam kuis">
          <div className="quiz-table-header">
            <div>
              <h2 className="quiz-table-title">Soal dalam kuis: {selectedQuiz.title}</h2>
              <p className="quiz-table-subtitle">
                {selectedQuiz.subject} · {selectedQuiz.grade} · {selectedQuiz.totalQuestions} soal
                (contoh ditampilkan sebagian)
              </p>
            </div>

            <div className="quiz-table-actions">
              <button
                type="button"
                className="quiz-use-session-btn"
                onClick={() => onUseInSession(selectedQuiz)}
              >
                Pakai di sesi
              </button>
              <button
                type="button"
                className="quiz-add-to-quiz-btn"
                onClick={() => onAddQuestion(selectedQuiz)}
              >
                + Tambah soal ke kuis
              </button>
            </div>
          </div>

          <div className="quiz-table-wrap">
            <table className="quiz-table">
              <thead>
                <tr>
                  <th style={{ width: '48px' }}>No</th>
                  <th>Soal</th>
                  <th style={{ width: '90px' }}>Bloom</th>
                  <th style={{ width: '130px' }}>Tipe</th>
                  <th style={{ width: '90px' }}>Durasi</th>
                  <th style={{ width: '110px' }} aria-label="Aksi" />
                </tr>
              </thead>
              <tbody>
                {selectedQuizQuestions.map((q, index) => {
                  const bloomStyle = BLOOM_BADGE_STYLES[q.level] || BLOOM_BADGE_STYLES.C2;
                  return (
                    <tr key={q.id}>
                      <td className="td-no">{index + 1}</td>
                      <td className="td-soal">{q.text}</td>
                      <td>
                        <span
                          className="table-bloom-pill"
                          style={{ backgroundColor: bloomStyle.bg, color: bloomStyle.color }}
                        >
                          {q.level}
                        </span>
                      </td>
                      <td className="td-tipe">{q.type}</td>
                      <td className="td-durasi">{q.duration} dtk</td>
                      <td className="td-actions">
                        <button
                          type="button"
                          className="table-action-edit"
                          onClick={() => onEditQuestion(q)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="table-action-delete"
                          onClick={() => onDeleteQuestion(q.id)}
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  );
                })}

                {selectedQuizQuestions.length === 0 && (
                  <tr>
                    <td colSpan={6} className="td-empty">
                      Belum ada soal di kuis ini. Klik &ldquo;+ Tambah soal ke kuis&rdquo; untuk
                      menambahkan soal pertama.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
