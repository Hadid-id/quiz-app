import { useMemo, useRef } from 'react';

const TEAM_BADGE_STYLES = {
  Komering: { bg: '#96ACF7', color: '#FFFFFF' },
  Ogan: { bg: '#F5B776', color: '#1A1F2E' },
  Lematang: { bg: '#46DFC1', color: '#1A1F2E' },
  Musi: { bg: '#F5A4CE', color: '#1A1F2E' },
};

export default function KelasSiswaView({
  classes,
  selectedClassId,
  students,
  onSelectClass,
  onAddClass,
  onEditClass,
  onAddStudent,
  onEditStudent,
  onDeleteStudent,
  onShuffleTeams,
  onImportCsv,
}) {
  const fileInputRef = useRef(null);

  const activeClass =
    classes.find((c) => c.id === selectedClassId) || classes[0] || null;

  const classStudents = useMemo(() => {
    if (!activeClass) return [];
    return students.filter((s) => s.classId === activeClass.id);
  }, [students, activeClass]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file || !activeClass) return;
    const reader = new FileReader();
    reader.onload = () => {
      onImportCsv(activeClass.id, String(reader.result || ''), file.name);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="kelas-page">
      {/* Header */}
      <div className="kelas-page-header">
        <h1 className="kelas-page-title">Kelas &amp; siswa</h1>
        <p className="kelas-page-subtitle">
          Siswa bergabung ke kelas dengan kode kelas. Tim default dipakai otomatis di Rebut Sawah.
        </p>
      </div>

      {/* 2-Column Layout */}
      <div className="kelas-layout">
        {/* Left: Kelas saya */}
        <aside className="kelas-list-panel" aria-label="Daftar kelas">
          <div className="kelas-list-header">
            <h2 className="kelas-list-title">Kelas saya</h2>
            <button type="button" className="kelas-add-btn" onClick={onAddClass}>
              + Kelas
            </button>
          </div>

          <div className="kelas-cards-stack">
            {classes.map((cls) => {
              const isSelected = activeClass?.id === cls.id;
              return (
                <button
                  key={cls.id}
                  type="button"
                  className={`kelas-selector-card ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => onSelectClass(cls.id)}
                >
                  <div className="kelas-card-row">
                    <span className="kelas-card-name">{cls.name}</span>
                    <span className="kelas-card-count">{cls.studentCount} siswa</span>
                  </div>
                  <div className="kelas-card-code">
                    Kode bergabung: <strong>{cls.joinCode}</strong>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right: Active Class Detail & Student Table */}
        {activeClass && (
          <section className="kelas-detail-card" aria-label="Detail kelas dan daftar siswa">
            <div className="kelas-detail-header">
              <h2 className="kelas-detail-title">{activeClass.name}</h2>
              <p className="kelas-detail-subtitle">
                {activeClass.subject} · {activeClass.studentCount} siswa · kode bergabung{' '}
                {activeClass.joinCode} (ditampilkan {classStudents.length} siswa)
              </p>

              <div className="kelas-detail-actions">
                <button
                  type="button"
                  className="kelas-outline-btn"
                  onClick={() => onEditClass(activeClass)}
                >
                  Edit kelas
                </button>
                <button
                  type="button"
                  className="kelas-outline-btn"
                  onClick={() => fileInputRef.current?.click()}
                >
                  Impor CSV
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv,text/csv"
                  style={{ display: 'none' }}
                  onChange={handleFileChange}
                />
                <button
                  type="button"
                  className="kelas-outline-btn"
                  onClick={() => onShuffleTeams(activeClass.id)}
                >
                  Bagi tim acak
                </button>
                <button
                  type="button"
                  className="kelas-primary-btn"
                  onClick={() => onAddStudent(activeClass)}
                >
                  + Tambah siswa
                </button>
              </div>
            </div>

            <div className="quiz-table-wrap">
              <table className="siswa-table">
                <thead>
                  <tr>
                    <th style={{ width: '48px' }}>No</th>
                    <th>Nama</th>
                    <th style={{ width: '115px' }}>NIS</th>
                    <th style={{ width: '130px' }}>Tim default</th>
                    <th style={{ width: '120px' }}>Akun</th>
                    <th style={{ width: '135px' }} aria-label="Aksi" />
                  </tr>
                </thead>
                <tbody>
                  {classStudents.map((stu, idx) => {
                    const teamStyle =
                      TEAM_BADGE_STYLES[stu.team] || TEAM_BADGE_STYLES.Komering;
                    const isActiveAcc = stu.accountStatus === 'Aktif';
                    return (
                      <tr key={stu.id}>
                        <td className="td-no">{idx + 1}</td>
                        <td className="siswa-name">{stu.name}</td>
                        <td className="siswa-nis">{stu.nis}</td>
                        <td>
                          <span
                            className="siswa-team-pill"
                            style={{ backgroundColor: teamStyle.bg, color: teamStyle.color }}
                          >
                            {stu.team}
                          </span>
                        </td>
                        <td>
                          <span
                            className={`siswa-account-status ${
                              isActiveAcc ? 'is-active' : 'is-pending'
                            }`}
                          >
                            {stu.accountStatus}
                          </span>
                        </td>
                        <td className="siswa-actions-cell">
                          <div className="siswa-actions-wrap">
                            <button
                              type="button"
                              className="sesi-outline-btn"
                              onClick={() => onEditStudent(stu)}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="sesi-delete-btn"
                              onClick={() => onDeleteStudent(stu.id)}
                            >
                              Hapus
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}

                  {classStudents.length === 0 && (
                    <tr>
                      <td colSpan={6} className="td-empty">
                        Belum ada siswa di kelas ini. Klik &ldquo;+ Tambah siswa&rdquo; atau
                        &ldquo;Impor CSV&rdquo;.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
