import { useMemo, useState } from 'react';

const STATUS_TABS = ['Semua', 'Berlangsung', 'Terjadwal', 'Selesai', 'Draf'];

const TEMPLATE_STYLES = {
  'Speed Clash': { bg: '#FCF0DE', color: '#B46924' },
  'Rebut Sawah': { bg: '#E6F4D7', color: '#3B7A22' },
  'Territory Grid': { bg: '#EAEFFB', color: '#2557F5' },
};

const STATUS_STYLES = {
  Berlangsung: { bg: '#DCF7EF', color: '#0F9D7A' },
  Terjadwal: { bg: '#EAEFFB', color: '#2557F5' },
  Selesai: { bg: '#F1F4F9', color: '#647084' },
  Draf: { bg: '#FCF0DE', color: '#B46924' },
};

export default function SesiGameView({
  sessions,
  onCreateSession,
  onOpenSmartboard,
  onStartNow,
  onViewReport,
  onEditSession,
  onDuplicateSession,
  onDeleteSession,
}) {
  const [statusFilter, setStatusFilter] = useState('Semua');

  const counts = useMemo(() => {
    const map = {
      Semua: sessions.length,
      Berlangsung: 0,
      Terjadwal: 0,
      Selesai: 0,
      Draf: 0,
    };
    sessions.forEach((s) => {
      if (map[s.status] !== undefined) {
        map[s.status] += 1;
      }
    });
    return map;
  }, [sessions]);

  const filteredSessions = useMemo(() => {
    if (statusFilter === 'Semua') return sessions;
    return sessions.filter((s) => s.status === statusFilter);
  }, [sessions, statusFilter]);

  return (
    <div className="sesi-game-page">
      {/* Page Header */}
      <div className="sesi-header">
        <div>
          <h1 className="sesi-title">Sesi game</h1>
          <p className="sesi-subtitle">
            Sesi = kuis + template game + kelas + jadwal. Buka sesi di smartboard saat pelajaran
            dimulai.
          </p>
        </div>

        <button type="button" className="bank-btn-primary" onClick={onCreateSession}>
          + Buat sesi
        </button>
      </div>

      {/* 3 Summary Cards */}
      <div className="sesi-summary-grid">
        <div className="sesi-summary-card">
          <div className="sesi-summary-badge" style={{ backgroundColor: '#DCF7EF', color: '#0F9D7A' }}>
            {counts.Berlangsung}
          </div>
          <div>
            <div className="sesi-summary-title">Berlangsung</div>
            <div className="sesi-summary-sub">Sedang dimainkan</div>
          </div>
        </div>

        <div className="sesi-summary-card">
          <div className="sesi-summary-badge" style={{ backgroundColor: '#EAEFFB', color: '#2557F5' }}>
            {counts.Terjadwal}
          </div>
          <div>
            <div className="sesi-summary-title">Terjadwal</div>
            <div className="sesi-summary-sub">Minggu ini</div>
          </div>
        </div>

        <div className="sesi-summary-card">
          <div className="sesi-summary-badge" style={{ backgroundColor: '#FCF0DE', color: '#B46924' }}>
            {counts.Draf}
          </div>
          <div>
            <div className="sesi-summary-title">Draf</div>
            <div className="sesi-summary-sub">Belum lengkap</div>
          </div>
        </div>
      </div>

      {/* Status Filter Pills */}
      <div className="bank-filter-pills" role="tablist" aria-label="Filter status sesi">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={statusFilter === tab}
            className={`bank-filter-pill ${statusFilter === tab ? 'is-active' : ''}`}
            onClick={() => setStatusFilter(tab)}
          >
            {tab} ({counts[tab]})
          </button>
        ))}
      </div>

      {/* Sessions Table Card */}
      <section className="sesi-table-card" aria-label="Daftar sesi game">
        <div className="quiz-table-wrap">
          <table className="sesi-table">
            <thead>
              <tr>
                <th>Sesi</th>
                <th>Template</th>
                <th>Kelas</th>
                <th>Jadwal</th>
                <th>Status</th>
                <th aria-label="Aksi" />
              </tr>
            </thead>
            <tbody>
              {filteredSessions.map((session) => {
                const tplStyle = TEMPLATE_STYLES[session.template] || TEMPLATE_STYLES['Speed Clash'];
                const stStyle = STATUS_STYLES[session.status] || STATUS_STYLES.Draf;

                return (
                  <tr key={session.id}>
                    <td className="sesi-cell-main">
                      <div className="sesi-row-title">{session.title}</div>
                      <div className="sesi-row-sub">
                        {session.chapter} · mode {session.playMode}
                      </div>
                    </td>
                    <td>
                      <span
                        className="sesi-pill"
                        style={{ backgroundColor: tplStyle.bg, color: tplStyle.color }}
                      >
                        {session.template}
                      </span>
                    </td>
                    <td className="sesi-cell-class">{session.className}</td>
                    <td className="sesi-cell-schedule">{session.schedule}</td>
                    <td>
                      <span
                        className="sesi-pill"
                        style={{ backgroundColor: stStyle.bg, color: stStyle.color }}
                      >
                        {session.status}
                      </span>
                    </td>
                    <td className="sesi-cell-actions">
                      <div className="sesi-actions-wrap">
                        {session.status === 'Berlangsung' && (
                          <button
                            type="button"
                            className="sesi-primary-teal-btn"
                            onClick={() => onOpenSmartboard(session)}
                          >
                            Buka di smartboard
                          </button>
                        )}
                        {session.status === 'Terjadwal' && (
                          <button
                            type="button"
                            className="sesi-primary-soft-btn"
                            onClick={() => onStartNow(session.id)}
                          >
                            Mulai sekarang
                          </button>
                        )}
                        {session.status === 'Selesai' && (
                          <button
                            type="button"
                            className="sesi-primary-soft-btn"
                            onClick={() => onViewReport(session)}
                          >
                            Lihat laporan
                          </button>
                        )}
                        {session.status === 'Draf' && (
                          <button
                            type="button"
                            className="sesi-primary-soft-btn"
                            onClick={() => onEditSession(session)}
                          >
                            Lanjutkan
                          </button>
                        )}

                        <button
                          type="button"
                          className="sesi-outline-btn"
                          onClick={() => onEditSession(session)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="sesi-outline-btn"
                          onClick={() => onDuplicateSession(session)}
                        >
                          Duplikat
                        </button>
                        <button
                          type="button"
                          className="sesi-delete-btn"
                          onClick={() => onDeleteSession(session.id)}
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredSessions.length === 0 && (
                <tr>
                  <td colSpan={6} className="td-empty">
                    Belum ada sesi dengan status &ldquo;{statusFilter}&rdquo;.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
