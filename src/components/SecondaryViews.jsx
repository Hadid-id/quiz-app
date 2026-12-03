export default function SecondaryViews({
  teacher,
  onUpdateTeacher,
  onBackHome,
}) {
  return (
    <div className="secondary-view">
      <div className="secondary-header">
        <div>
          <h1>Pengaturan</h1>
          <p>Ubah profil guru yang ditampilkan pada sidebar dashboard.</p>
        </div>
        <button type="button" className="btn-secondary" onClick={onBackHome}>
          Kembali ke Beranda
        </button>
      </div>

      <div className="questions-card">
        <div className="modal-form">
          <div className="form-row-2">
            <div className="form-field">
              <label htmlFor="teacher-name">Nama Guru</label>
              <input
                id="teacher-name"
                type="text"
                value={teacher.name}
                onChange={(e) => onUpdateTeacher({ ...teacher, name: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label htmlFor="teacher-initials">Inisial</label>
              <input
                id="teacher-initials"
                type="text"
                maxLength={3}
                value={teacher.initials}
                onChange={(e) =>
                  onUpdateTeacher({ ...teacher, initials: e.target.value.toUpperCase() })
                }
              />
            </div>
          </div>
          <div className="form-row-2">
            <div className="form-field">
              <label htmlFor="teacher-subject">Mata Pelajaran</label>
              <input
                id="teacher-subject"
                type="text"
                value={teacher.subject}
                onChange={(e) => onUpdateTeacher({ ...teacher, subject: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label htmlFor="teacher-school">Sekolah</label>
              <input
                id="teacher-school"
                type="text"
                value={teacher.school}
                onChange={(e) => onUpdateTeacher({ ...teacher, school: e.target.value })}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
