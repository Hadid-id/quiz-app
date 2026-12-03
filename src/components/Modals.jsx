import { useState } from 'react';
import { CLASS_LIST, TEAM_NAMES } from '../data/mockData';

const TEMPLATE_OPTIONS = [
  { id: 'speed-clash', name: 'Speed Clash', code: 'SC', badgeBg: '#F5B776', badgeText: '#1A1F2E', description: 'Adu cepat menjawab benar. Cocok untuk pemanasan.' },
  { id: 'rebut-sawah', name: 'Rebut Sawah', code: 'RS', badgeBg: '#CBE8AE', badgeText: '#2A5917', description: 'Tim merebut petak sawah lewat jawaban akurat.' },
  { id: 'territory-grid', name: 'Territory Grid', code: 'TG', badgeBg: '#A7B9F8', badgeText: '#1A1F2E', description: 'Tim merebut petak. Petak sulit bernilai lebih tinggi.' },
];

export function GameSessionModal({
  isOpen,
  initialMode,
  initialChapter,
  initialSession,
  onClose,
  onStart,
}) {
  const defaultTemplate =
    initialSession?.template || initialMode?.name || TEMPLATE_OPTIONS[0].name;
  const [title, setTitle] = useState(
    initialSession?.title || (initialChapter ? `Sesi ${initialChapter.split('·')[0].trim()}` : '')
  );
  const [selectedTemplate, setSelectedTemplate] = useState(defaultTemplate);
  const [playMode, setPlayMode] = useState(initialSession?.playMode || 'Latihan');
  const [selectedClass, setSelectedClass] = useState(
    initialSession?.className || CLASS_LIST[2].name
  );
  const [chapter, setChapter] = useState(
    initialSession?.chapter || initialChapter || 'Bab 3 · Barisan dan deret'
  );
  const [schedule, setSchedule] = useState(initialSession?.schedule || 'Hari ini, 08.00');
  const [status, setStatus] = useState(
    initialSession?.status && initialSession.status !== 'Draf'
      ? initialSession.status
      : 'Terjadwal'
  );

  if (!isOpen) return null;

  const isEditing = Boolean(initialSession);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanTitle = title.trim() || `${selectedTemplate} · ${chapter.split('·')[0].trim()}`;
    onStart({
      id: initialSession?.id || `ses-${Date.now()}`,
      title: cleanTitle,
      chapter: chapter.trim() || 'Bab 3 · Barisan dan deret',
      playMode,
      template: selectedTemplate,
      className: selectedClass,
      schedule: schedule.trim() || 'Belum dijadwalkan',
      status: isEditing ? status : 'Berlangsung',
      roomCode: initialSession?.roomCode || String(Math.floor(100000 + Math.random() * 900000)),
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 className="modal-title">{isEditing ? 'Edit sesi game' : 'Buat sesi game'}</h3>
            <p className="modal-subtitle">
              Sesi = kuis + template game + kelas + jadwal.
            </p>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Tutup">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-field">
            <label htmlFor="session-title">Nama sesi</label>
            <input
              id="session-title"
              type="text"
              placeholder="Contoh: Pemanasan Bab 3"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-field">
            <label>Template game</label>
            <div className="mode-picker-grid">
              {TEMPLATE_OPTIONS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`mode-picker-item ${selectedTemplate === m.name ? 'is-selected' : ''}`}
                  onClick={() => setSelectedTemplate(m.name)}
                >
                  <span
                    className="mode-picker-badge"
                    style={{ backgroundColor: m.badgeBg, color: m.badgeText }}
                  >
                    {m.code}
                  </span>
                  <span>
                    <strong>{m.name}</strong>
                    <small>{m.description}</small>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="form-row-3">
            <div className="form-field">
              <label htmlFor="session-class">Kelas</label>
              <select
                id="session-class"
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
              >
                {CLASS_LIST.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="session-playmode">Mode</label>
              <select
                id="session-playmode"
                value={playMode}
                onChange={(e) => setPlayMode(e.target.value)}
              >
                <option value="Latihan">Latihan</option>
                <option value="Arena">Arena</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="session-schedule">Jadwal</label>
              <input
                id="session-schedule"
                type="text"
                value={schedule}
                onChange={(e) => setSchedule(e.target.value)}
              />
            </div>
          </div>

          <div className={isEditing ? 'form-row-2' : 'form-field'}>
            <div className="form-field">
              <label htmlFor="session-chapter">Kuis / Bab materi</label>
              <input
                id="session-chapter"
                type="text"
                value={chapter}
                onChange={(e) => setChapter(e.target.value)}
              />
            </div>

            {isEditing && (
              <div className="form-field">
                <label htmlFor="session-status">Status</label>
                <select
                  id="session-status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="Berlangsung">Berlangsung</option>
                  <option value="Terjadwal">Terjadwal</option>
                  <option value="Selesai">Selesai</option>
                  <option value="Draf">Draf</option>
                </select>
              </div>
            )}
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Batal
            </button>
            <button type="submit" className="btn-primary">
              {isEditing ? 'Simpan sesi' : 'Buka arena kelas'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function SmartboardModal({ session, onClose }) {
  if (!session) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="live-pill">Smartboard Terhubung · Ruang {session.className}</div>
            <h3 className="modal-title">{session.title}</h3>
            <p className="modal-subtitle">
              {session.chapter} · {session.template} · mode {session.playMode}
            </p>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Tutup">
            ×
          </button>
        </div>

        <div className="smartboard-pin-panel">
          <span>Kode PIN Gabung Siswa</span>
          <strong>{session.roomCode}</strong>
          <small>Tampilkan layar ini di smartboard kelas agar siswa dapat bergabung.</small>
        </div>

        <div className="modal-actions" style={{ marginTop: '18px' }}>
          <button type="button" className="btn-primary" onClick={onClose}>
            Tutup pratinjau
          </button>
        </div>
      </div>
    </div>
  );
}

export function QuestionModal({ isOpen, initialQuestion, targetQuiz, onClose, onSave }) {
  const [text, setText] = useState(initialQuestion?.text || '');
  const [level, setLevel] = useState(initialQuestion?.level || 'C2');
  const [type, setType] = useState(initialQuestion?.type || 'Pilihan ganda');
  const [duration, setDuration] = useState(initialQuestion?.duration || 30);

  if (!isOpen) return null;

  const isEditing = Boolean(initialQuestion);
  const quizTitle = initialQuestion?.chapter || targetQuiz?.title || 'Bab 3 · Barisan dan deret';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSave({
      id: initialQuestion?.id || `q-${Date.now()}`,
      quizId: initialQuestion?.quizId || targetQuiz?.id || 'quiz-b3',
      text: text.trim(),
      level,
      type,
      duration: Number(duration) || 30,
      reviewed: true,
      chapter: quizTitle,
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 className="modal-title">{isEditing ? 'Edit soal' : 'Tambah soal baru'}</h3>
            <p className="modal-subtitle">{quizTitle}</p>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Tutup">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-field">
            <label htmlFor="q-text">Pertanyaan</label>
            <textarea
              id="q-text"
              rows={3}
              placeholder="Tulis pertanyaan di sini..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              required
            />
          </div>

          <div className="form-row-3">
            <div className="form-field">
              <label htmlFor="q-level">Level Bloom</label>
              <select id="q-level" value={level} onChange={(e) => setLevel(e.target.value)}>
                <option value="C1">C1 · Mengingat</option>
                <option value="C2">C2 · Memahami</option>
                <option value="C3">C3 · Menerapkan</option>
                <option value="C4">C4 · Menganalisis</option>
                <option value="C5">C5 · Mengevaluasi</option>
                <option value="C6">C6 · Mencipta</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="q-type">Tipe soal</label>
              <select id="q-type" value={type} onChange={(e) => setType(e.target.value)}>
                <option value="Pilihan ganda">Pilihan ganda</option>
                <option value="Benar/salah">Benar/salah</option>
                <option value="Isian singkat">Isian singkat</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="q-duration">Durasi (dtk)</label>
              <input
                id="q-duration"
                type="number"
                min={10}
                max={180}
                step={5}
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              />
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Batal
            </button>
            <button type="submit" className="btn-primary">
              {isEditing ? 'Simpan perubahan' : 'Tambahkan soal'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const BADGE_PRESETS = [
  { bg: '#FCF0DE', color: '#B46924' },
  { bg: '#EAEFFB', color: '#2557F5' },
  { bg: '#DCF7EF', color: '#0F9D7A' },
  { bg: '#FCE7F3', color: '#BE185D' },
  { bg: '#FEF3C7', color: '#B45309' },
];

export function QuizModal({ isOpen, initialQuiz, onClose, onSave }) {
  const [title, setTitle] = useState(initialQuiz?.title || '');
  const [code, setCode] = useState(initialQuiz?.code || 'B4');
  const [subject, setSubject] = useState(initialQuiz?.subject || 'Matematika');
  const [grade, setGrade] = useState(initialQuiz?.grade || 'Kelas XI');
  const [status, setStatus] = useState(initialQuiz?.status || 'Draf');

  if (!isOpen) return null;

  const isEditing = Boolean(initialQuiz);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const preset = BADGE_PRESETS[title.length % BADGE_PRESETS.length];
    onSave({
      id: initialQuiz?.id || `quiz-${Date.now()}`,
      code: (code.trim() || 'B4').toUpperCase().slice(0, 3),
      badgeBg: initialQuiz?.badgeBg || preset.bg,
      badgeColor: initialQuiz?.badgeColor || preset.color,
      title: title.trim(),
      subject,
      grade: grade.trim() || 'Kelas XI',
      totalQuestions: initialQuiz?.totalQuestions ?? 0,
      status,
      bloomDist: initialQuiz?.bloomDist || { c12: 50, c3: 30, c46: 20 },
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 className="modal-title">{isEditing ? 'Edit kuis' : 'Buat kuis baru'}</h3>
            <p className="modal-subtitle">Kelompokkan soal per bab agar mudah dipakai di banyak sesi game.</p>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Tutup">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-row-2">
            <div className="form-field">
              <label htmlFor="quiz-title">Judul bab / kuis</label>
              <input
                id="quiz-title"
                type="text"
                placeholder="Contoh: Bab 4 · Matriks"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="quiz-code">Kode badge</label>
              <input
                id="quiz-code"
                type="text"
                maxLength={3}
                placeholder="B4"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
              />
            </div>
          </div>

          <div className="form-row-3">
            <div className="form-field">
              <label htmlFor="quiz-subject">Mata pelajaran</label>
              <select
                id="quiz-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              >
                <option value="Matematika">Matematika</option>
                <option value="Biologi">Biologi</option>
                <option value="Sejarah">Sejarah</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="quiz-grade">Kelas</label>
              <input
                id="quiz-grade"
                type="text"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="quiz-status">Status</label>
              <select
                id="quiz-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="Siap">Siap</option>
                <option value="Draf">Draf</option>
              </select>
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Batal
            </button>
            <button type="submit" className="btn-primary">
              {isEditing ? 'Simpan perubahan' : 'Simpan kuis'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function generateJoinCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 3; i += 1) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `KLS-${suffix}`;
}

export function ClassModal({ isOpen, initialClass, onClose, onSave }) {
  const [name, setName] = useState(initialClass?.name || '');
  const [subject, setSubject] = useState(initialClass?.subject || 'Matematika');
  const [joinCode, setJoinCode] = useState(initialClass?.joinCode || generateJoinCode());
  const [studentCount, setStudentCount] = useState(initialClass?.studentCount ?? 30);

  if (!isOpen) return null;

  const isEditing = Boolean(initialClass);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({
      id: initialClass?.id || `cls-${Date.now()}`,
      name: name.trim(),
      subject: subject.trim() || 'Matematika',
      joinCode: joinCode.trim().toUpperCase() || generateJoinCode(),
      studentCount: Number(studentCount) || 0,
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 className="modal-title">{isEditing ? 'Edit kelas' : 'Tambah kelas baru'}</h3>
            <p className="modal-subtitle">Bagikan kode bergabung agar siswa dapat masuk ke kelas.</p>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Tutup">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-row-2">
            <div className="form-field">
              <label htmlFor="class-name">Nama kelas</label>
              <input
                id="class-name"
                type="text"
                placeholder="Contoh: XI IPA 3"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="class-subject">Mata pelajaran</label>
              <input
                id="class-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-field">
              <label htmlFor="class-code">Kode bergabung</label>
              <input
                id="class-code"
                type="text"
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
              />
            </div>

            <div className="form-field">
              <label htmlFor="class-count">Jumlah siswa</label>
              <input
                id="class-count"
                type="number"
                min={0}
                max={60}
                value={studentCount}
                onChange={(e) => setStudentCount(e.target.value)}
              />
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Batal
            </button>
            <button type="submit" className="btn-primary">
              {isEditing ? 'Simpan perubahan' : 'Buat kelas'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function StudentModal({ isOpen, initialStudent, targetClass, onClose, onSave }) {
  const [name, setName] = useState(initialStudent?.name || '');
  const [nis, setNis] = useState(initialStudent?.nis || '');
  const [team, setTeam] = useState(initialStudent?.team || TEAM_NAMES[0]);
  const [accountStatus, setAccountStatus] = useState(
    initialStudent?.accountStatus || 'Aktif'
  );

  if (!isOpen) return null;

  const isEditing = Boolean(initialStudent);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({
      id: initialStudent?.id || `stu-${Date.now()}`,
      classId: initialStudent?.classId || targetClass?.id || 'cls-xi-ipa-2',
      name: name.trim(),
      nis: nis.trim() || String(Math.floor(20261000 + Math.random() * 900)),
      team,
      accountStatus,
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 className="modal-title">{isEditing ? 'Edit data siswa' : 'Tambah siswa'}</h3>
            <p className="modal-subtitle">{targetClass?.name || 'Kelas aktif'}</p>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Tutup">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-row-2">
            <div className="form-field">
              <label htmlFor="student-name">Nama lengkap</label>
              <input
                id="student-name"
                type="text"
                placeholder="Contoh: Rara Anggraini"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="student-nis">NIS</label>
              <input
                id="student-nis"
                type="text"
                placeholder="20261048"
                value={nis}
                onChange={(e) => setNis(e.target.value)}
              />
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-field">
              <label htmlFor="student-team">Tim default (Rebut Sawah)</label>
              <select
                id="student-team"
                value={team}
                onChange={(e) => setTeam(e.target.value)}
              >
                {TEAM_NAMES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="student-account">Status akun</label>
              <select
                id="student-account"
                value={accountStatus}
                onChange={(e) => setAccountStatus(e.target.value)}
              >
                <option value="Aktif">Aktif</option>
                <option value="Belum login">Belum login</option>
              </select>
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Batal
            </button>
            <button type="submit" className="btn-primary">
              {isEditing ? 'Simpan perubahan' : 'Tambahkan siswa'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
