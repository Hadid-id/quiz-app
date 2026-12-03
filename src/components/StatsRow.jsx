import { CheckIcon, LinesIcon, StarOutlineIcon } from './Icons';

export default function StatsRow({ stats }) {
  const reviewedPercent =
    stats.totalQuestions > 0
      ? Math.round((stats.reviewedQuestions / stats.totalQuestions) * 100)
      : 0;

  return (
    <section className="stats-grid" aria-label="Ringkasan bank soal">
      <div className="stat-card">
        <div className="stat-icon-box" style={{ backgroundColor: '#FCF0DE' }}>
          <LinesIcon size={18} color="#B46924" />
        </div>
        <div className="stat-body">
          <div className="stat-title">Total soal</div>
          <div className="stat-subtitle">{stats.chapterTitle}</div>
          <div className="stat-bar-track" style={{ backgroundColor: '#F3E7D8' }}>
            <div
              className="stat-bar-fill"
              style={{ width: '78%', backgroundColor: '#D97724' }}
            />
          </div>
          <div className="stat-value" style={{ color: '#B45309' }}>
            {stats.totalQuestions} soal
          </div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon-box" style={{ backgroundColor: '#DCF7EF' }}>
          <CheckIcon size={18} color="#0F9D7A" />
        </div>
        <div className="stat-body">
          <div className="stat-title">Sudah direview</div>
          <div className="stat-subtitle">Siap dipakai di game</div>
          <div className="stat-bar-track" style={{ backgroundColor: '#DFF2EC' }}>
            <div
              className="stat-bar-fill"
              style={{ width: `${reviewedPercent}%`, backgroundColor: '#14B898' }}
            />
          </div>
          <div className="stat-value" style={{ color: '#0D9488' }}>
            {stats.reviewedQuestions} dari {stats.totalQuestions}
          </div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon-box" style={{ backgroundColor: '#EAEFFB' }}>
          <StarOutlineIcon size={18} color="#2557F5" />
        </div>
        <div className="stat-body">
          <div className="stat-title">Soal HOTS</div>
          <div className="stat-subtitle">Level C4–C6</div>
          <div className="stat-bar-track" style={{ backgroundColor: '#E1E8F8' }}>
            <div
              className="stat-bar-fill"
              style={{ width: `${stats.hotsPercentage}%`, backgroundColor: '#2557F5' }}
            />
          </div>
          <div className="stat-value" style={{ color: '#2557F5' }}>
            {stats.hotsPercentage}%
          </div>
        </div>
      </div>
    </section>
  );
}
