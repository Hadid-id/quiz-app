import { useMemo, useState } from 'react';
import { REPORT_BY_CLASS, REPORT_PERIODS } from '../data/mockData';

export default function LaporanView({
  classes,
  quizzes,
  onExportExcel,
  onExportPdf,
  onReviewQuestion,
}) {
  const [selectedClass, setSelectedClass] = useState('XI IPA 2');
  const [selectedQuiz, setSelectedQuiz] = useState('Semua kuis');
  const [selectedPeriod, setSelectedPeriod] = useState(REPORT_PERIODS[0]);

  const baseReport = useMemo(
    () => REPORT_BY_CLASS[selectedClass] || REPORT_BY_CLASS['XI IPA 2'],
    [selectedClass]
  );

  // Subtle deterministic variation when switching period or quiz so filters feel alive
  const report = useMemo(() => {
    const periodOffset =
      selectedPeriod === 'Oktober 2026' ? -4 : selectedPeriod === 'September 2026' ? -7 : 0;
    const quizOffset = selectedQuiz === 'Semua kuis' ? 0 : 2;
    const delta = periodOffset + quizOffset;

    if (delta === 0) return baseReport;

    return {
      ...baseReport,
      avgScore: Math.max(40, Math.min(100, baseReport.avgScore + delta)),
      hotsAccuracy: Math.max(20, Math.min(95, baseReport.hotsAccuracy + delta)),
      bloomAccuracy: baseReport.bloomAccuracy.map((b) => {
        const nextVal = Math.max(15, Math.min(98, b.value + delta));
        return { ...b, value: nextVal, isLow: nextVal < 60 };
      }),
    };
  }, [baseReport, selectedPeriod, selectedQuiz]);

  const classOptions = useMemo(() => {
    const names = classes.map((c) => c.name);
    return names.length > 0 ? names : ['XI IPA 2', 'X IPA 1', 'XI IPA 1'];
  }, [classes]);

  return (
    <div className="laporan-page">
      {/* Page Header */}
      <div className="laporan-header">
        <div>
          <h1 className="laporan-title">Laporan</h1>
          <p className="laporan-subtitle">
            Capaian kelas per level Bloom, dari semua sesi yang sudah selesai.
          </p>
        </div>

        <div className="laporan-header-actions">
          <button
            type="button"
            className="bank-btn-outline"
            onClick={() => onExportExcel(selectedClass, selectedPeriod, report)}
          >
            Ekspor Excel
          </button>
          <button
            type="button"
            className="bank-btn-primary"
            onClick={() => onExportPdf(selectedClass, selectedPeriod)}
          >
            Ekspor PDF
          </button>
        </div>
      </div>

      {/* Filter Bar Card */}
      <div className="laporan-filter-card">
        <div className="laporan-filter-group">
          <label htmlFor="lap-kelas">Kelas</label>
          <select
            id="lap-kelas"
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
          >
            {classOptions.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>

        <div className="laporan-filter-group laporan-filter-wide">
          <label htmlFor="lap-kuis">Kuis</label>
          <select
            id="lap-kuis"
            value={selectedQuiz}
            onChange={(e) => setSelectedQuiz(e.target.value)}
          >
            <option value="Semua kuis">Semua kuis</option>
            {quizzes.map((qz) => (
              <option key={qz.id} value={qz.title}>
                {qz.title}
              </option>
            ))}
          </select>
        </div>

        <div className="laporan-filter-group">
          <label htmlFor="lap-periode">Periode</label>
          <select
            id="lap-periode"
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
          >
            {REPORT_PERIODS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 4 Summary Metric Cards */}
      <div className="laporan-kpi-grid">
        <div className="laporan-kpi-card">
          <div className="kpi-label">Sesi dimainkan</div>
          <div className="kpi-value">{report.sessionsPlayed}</div>
          <div className="kpi-sub kpi-muted">{report.sessionsSub}</div>
        </div>

        <div className="laporan-kpi-card">
          <div className="kpi-label">Rata-rata skor</div>
          <div className="kpi-value">{report.avgScore}</div>
          <div className="kpi-sub kpi-positive">{report.avgScoreDelta}</div>
        </div>

        <div className="laporan-kpi-card">
          <div className="kpi-label">Partisipasi</div>
          <div className="kpi-value">{report.participation}%</div>
          <div className="kpi-sub kpi-muted">{report.participationSub}</div>
        </div>

        <div className="laporan-kpi-card">
          <div className="kpi-label">Akurasi soal HOTS</div>
          <div className="kpi-value">{report.hotsAccuracy}%</div>
          <div
            className={`kpi-sub ${
              report.hotsAccuracy >= 60 ? 'kpi-positive' : 'kpi-warning'
            }`}
          >
            {report.hotsAccuracy >= 60 ? 'Memenuhi target 60%' : report.hotsSub}
          </div>
        </div>
      </div>

      {/* Middle 2-Column Section */}
      <div className="laporan-mid-grid">
        {/* Left: Bloom Accuracy Bar Chart */}
        <section className="laporan-chart-card" aria-label="Grafik akurasi per level Bloom">
          <h2 className="laporan-card-title">{report.chartHeading}</h2>
          <p className="laporan-card-sub">
            Persentase jawaban benar per level Bloom, {selectedClass}, {selectedPeriod}
          </p>

          <div className="bloom-chart-area">
            <div className="bloom-bars-row">
              {report.bloomAccuracy.map((item) => (
                <div key={item.level} className="bloom-bar-col">
                  <div className="bloom-bar-val">{item.value}%</div>
                  <div className="bloom-bar-track">
                    <div
                      className={`bloom-bar-fill ${item.isLow ? 'is-orange' : 'is-blue'}`}
                      style={{ height: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="bloom-axis-labels">
              {report.bloomAccuracy.map((item) => (
                <span key={item.level} className="bloom-axis-label">
                  {item.level}
                </span>
              ))}
            </div>
          </div>

          <div className="laporan-suggestion-box">{report.suggestion}</div>
        </section>

        {/* Right: Siswa perlu perhatian */}
        <section className="laporan-attention-card" aria-label="Siswa perlu perhatian">
          <h2 className="laporan-card-title">Siswa perlu perhatian</h2>

          <div className="attention-list">
            {report.attentionStudents.map((stu) => (
              <div key={stu.id} className="attention-row">
                <div className="attention-avatar">{stu.initials}</div>
                <div className="attention-info">
                  <div className="attention-name">{stu.name}</div>
                  <div className="attention-reason">{stu.reason}</div>
                </div>
                <div className="attention-score">{stu.score}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Bottom Card: Soal paling sulit */}
      <section className="laporan-hardest-card" aria-label="Soal paling sulit">
        <h2 className="laporan-card-title">Soal paling sulit</h2>

        <div className="quiz-table-wrap">
          <table className="hardest-table">
            <thead>
              <tr>
                <th>Soal</th>
                <th style={{ width: '85px' }}>Bloom</th>
                <th style={{ width: '85px' }}>Benar</th>
                <th>Pengecoh terbanyak</th>
                <th style={{ width: '110px' }} aria-label="Aksi" />
              </tr>
            </thead>
            <tbody>
              {report.hardestQuestions.map((item) => (
                <tr key={item.id}>
                  <td className="hardest-soal">{item.text}</td>
                  <td className="hardest-bloom">{item.bloom}</td>
                  <td className="hardest-percent">{item.correctPercent}%</td>
                  <td className="hardest-distractor">{item.distractor}</td>
                  <td className="hardest-action">
                    <button
                      type="button"
                      className="hardest-review-link"
                      onClick={() => onReviewQuestion(item)}
                    >
                      Tinjau soal
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
