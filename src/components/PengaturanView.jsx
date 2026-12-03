import { useRef, useState } from 'react';
import { MonitorIcon } from './Icons';

function ToggleSwitch({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={`dolan-switch ${checked ? 'is-on' : ''}`}
      onClick={() => onChange(!checked)}
    >
      <span className="dolan-switch-knob" />
    </button>
  );
}

export default function PengaturanView({
  teacher,
  smartboards,
  settings,
  onSaveTeacher,
  onConnectSmartboard,
  onDisconnectSmartboard,
  onUpdateSettings,
  onExportClassData,
  onShowToast,
}) {
  const [formTeacher, setFormTeacher] = useState(teacher);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [passwordForm, setPasswordForm] = useState({ oldPwd: '', newPwd: '' });
  const photoInputRef = useRef(null);

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const updated = { ...formTeacher, avatarUrl: String(reader.result || '') };
      setFormTeacher(updated);
      onSaveTeacher(updated);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    const parts = formTeacher.name.replace(/[[\]]/g, '').trim().split(/\s+/);
    const derivedInitials =
      parts.length >= 2
        ? `${parts[0][0]}${parts[1][0]}`.toUpperCase()
        : formTeacher.initials || 'RZ';
    const nextTeacher = {
      ...formTeacher,
      initials: formTeacher.name.includes('[') ? teacher.initials : derivedInitials,
    };
    setFormTeacher(nextTeacher);
    onSaveTeacher(nextTeacher);
  };

  const handleSettingChange = (key, value, message) => {
    onUpdateSettings({ ...settings, [key]: value });
    if (message) onShowToast(message);
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setPasswordModalOpen(false);
    setPasswordForm({ oldPwd: '', newPwd: '' });
    onShowToast('Kata sandi berhasil diperbarui.');
  };

  return (
    <div className="pengaturan-page">
      <div className="pengaturan-header">
        <h1 className="pengaturan-title">Pengaturan</h1>
      </div>

      <div className="pengaturan-stack">
        {/* Card 1: Profil guru */}
        <section className="pengaturan-card" aria-label="Profil guru">
          <h2 className="pengaturan-card-title">Profil guru</h2>

          <div className="profil-avatar-row">
            {formTeacher.avatarUrl ? (
              <img
                src={formTeacher.avatarUrl}
                alt={formTeacher.name}
                className="profil-avatar-preview-img"
              />
            ) : (
              <div className="profil-avatar-preview">{formTeacher.initials}</div>
            )}

            <button
              type="button"
              className="pengaturan-outline-btn"
              onClick={() => photoInputRef.current?.click()}
            >
              Ganti foto
            </button>
            <input
              ref={photoInputRef}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handlePhotoChange}
            />
          </div>

          <form onSubmit={handleProfileSubmit} className="profil-form">
            <div className="profil-form-grid">
              <div className="form-field">
                <label htmlFor="prof-name">Nama lengkap</label>
                <input
                  id="prof-name"
                  type="text"
                  value={formTeacher.name}
                  onChange={(e) => setFormTeacher({ ...formTeacher, name: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label htmlFor="prof-email">Email</label>
                <input
                  id="prof-email"
                  type="email"
                  value={formTeacher.email || ''}
                  onChange={(e) => setFormTeacher({ ...formTeacher, email: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label htmlFor="prof-subject">Mapel utama</label>
                <select
                  id="prof-subject"
                  value={formTeacher.subject}
                  onChange={(e) => setFormTeacher({ ...formTeacher, subject: e.target.value })}
                >
                  <option value="Matematika">Matematika</option>
                  <option value="Biologi">Biologi</option>
                  <option value="Fisika">Fisika</option>
                  <option value="Sejarah">Sejarah</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="prof-school">Sekolah</label>
                <input
                  id="prof-school"
                  type="text"
                  value={formTeacher.school}
                  onChange={(e) => setFormTeacher({ ...formTeacher, school: e.target.value })}
                />
              </div>
            </div>

            <div className="profil-submit-row">
              <button type="submit" className="pengaturan-primary-btn">
                Simpan profil
              </button>
            </div>
          </form>
        </section>

        {/* Card 2: Smartboard terhubung */}
        <section className="pengaturan-card" aria-label="Smartboard terhubung">
          <div className="pengaturan-card-header-row">
            <h2 className="pengaturan-card-title">Smartboard terhubung</h2>
            <button
              type="button"
              className="pengaturan-teal-btn"
              onClick={onConnectSmartboard}
            >
              Hubungkan smartboard
            </button>
          </div>

          <div className="smartboard-list">
            {smartboards.map((sb) => (
              <div key={sb.id} className="smartboard-row">
                <div className="smartboard-icon-box">
                  <MonitorIcon size={18} color="#2557F5" />
                </div>
                <div className="smartboard-info">
                  <div className="smartboard-name">{sb.name}</div>
                  <div className={`smartboard-status ${sb.isActive ? 'is-active' : ''}`}>
                    {sb.statusText}
                  </div>
                </div>
                <button
                  type="button"
                  className="smartboard-disconnect-btn"
                  onClick={() => onDisconnectSmartboard(sb.id)}
                >
                  Putuskan
                </button>
              </div>
            ))}

            {smartboards.length === 0 && (
              <div className="smartboard-empty">
                Belum ada smartboard terhubung. Klik &ldquo;Hubungkan smartboard&rdquo; untuk
                menambahkan ruang kelas.
              </div>
            )}
          </div>
        </section>

        {/* Card 3: Preferensi game */}
        <section className="pengaturan-card" aria-label="Preferensi game">
          <h2 className="pengaturan-card-title">Preferensi game</h2>

          <div className="preferensi-select-grid">
            <div className="form-field">
              <label htmlFor="pref-duration">Durasi default per soal</label>
              <select
                id="pref-duration"
                value={settings.defaultDuration}
                onChange={(e) =>
                  handleSettingChange(
                    'defaultDuration',
                    e.target.value,
                    `Durasi default diubah ke ${e.target.value}.`
                  )
                }
              >
                <option value="15 detik">15 detik</option>
                <option value="20 detik">20 detik</option>
                <option value="30 detik">30 detik</option>
                <option value="45 detik">45 detik</option>
                <option value="60 detik">60 detik</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="pref-mode">Mode default</label>
              <select
                id="pref-mode"
                value={settings.defaultMode}
                onChange={(e) =>
                  handleSettingChange(
                    'defaultMode',
                    e.target.value,
                    'Mode default diperbarui.'
                  )
                }
              >
                <option value="Latihan (semua main sampai akhir)">
                  Latihan (semua main sampai akhir)
                </option>
                <option value="Arena (sistem gugur / tim)">
                  Arena (sistem gugur / tim)
                </option>
              </select>
            </div>
          </div>

          <div className="toggle-list">
            <div className="toggle-row">
              <div>
                <div className="toggle-title">Tampilkan pembahasan</div>
                <div className="toggle-sub">
                  Pembahasan muncul di HP siswa setelah jawaban dibuka
                </div>
              </div>
              <ToggleSwitch
                checked={settings.showExplanation}
                onChange={(val) =>
                  handleSettingChange('showExplanation', val)
                }
                label="Tampilkan pembahasan"
              />
            </div>

            <div className="toggle-row">
              <div>
                <div className="toggle-title">Efek suara di smartboard</div>
                <div className="toggle-sub">
                  Bunyi saat timer habis dan saat petak direbut
                </div>
              </div>
              <ToggleSwitch
                checked={settings.smartboardSound}
                onChange={(val) =>
                  handleSettingChange('smartboardSound', val)
                }
                label="Efek suara di smartboard"
              />
            </div>
          </div>
        </section>

        {/* Card 4: Keamanan dan notifikasi */}
        <section className="pengaturan-card" aria-label="Keamanan dan notifikasi">
          <h2 className="pengaturan-card-title">Keamanan dan notifikasi</h2>

          <div className="security-top-row">
            <div className="form-field security-select-field">
              <label htmlFor="sec-autologout">Keluar otomatis di smartboard</label>
              <select
                id="sec-autologout"
                value={settings.autoLogout}
                onChange={(e) =>
                  handleSettingChange(
                    'autoLogout',
                    e.target.value,
                    `Keluar otomatis diatur: ${e.target.value}.`
                  )
                }
              >
                <option value="15 menit tidak aktif">15 menit tidak aktif</option>
                <option value="30 menit tidak aktif">30 menit tidak aktif</option>
                <option value="1 jam tidak aktif">1 jam tidak aktif</option>
                <option value="Tidak otomatis">Tidak otomatis</option>
              </select>
            </div>

            <button
              type="button"
              className="pengaturan-outline-btn security-pwd-btn"
              onClick={() => setPasswordModalOpen(true)}
            >
              Ganti kata sandi
            </button>
          </div>

          <div className="toggle-list">
            <div className="toggle-row">
              <div>
                <div className="toggle-title">Pengingat sebelum sesi terjadwal</div>
                <div className="toggle-sub">Notifikasi 10 menit sebelum sesi dimulai</div>
              </div>
              <ToggleSwitch
                checked={settings.scheduleReminder}
                onChange={(val) =>
                  handleSettingChange('scheduleReminder', val)
                }
                label="Pengingat sebelum sesi terjadwal"
              />
            </div>

            <div className="toggle-row">
              <div>
                <div className="toggle-title">Ringkasan mingguan lewat email</div>
                <div className="toggle-sub">Rekap capaian kelas setiap Senin pagi</div>
              </div>
              <ToggleSwitch
                checked={settings.weeklyDigest}
                onChange={(val) =>
                  handleSettingChange('weeklyDigest', val)
                }
                label="Ringkasan mingguan lewat email"
              />
            </div>
          </div>
        </section>

        {/* Card 5: Data dan privasi */}
        <section className="pengaturan-card is-privacy-card" aria-label="Data dan privasi">
          <h2 className="pengaturan-card-title">Data dan privasi</h2>
          <p className="privacy-desc">
            Data siswa adalah data anak di bawah umur. Simpan seperlunya, sesuai UU Pelindungan
            Data Pribadi.
          </p>

          <div className="toggle-row privacy-toggle-row">
            <div>
              <div className="toggle-title">Hapus data siswa di akhir tahun ajaran</div>
              <div className="toggle-sub">
                Nama dan jawaban siswa dihapus; rekap kelas anonim tetap disimpan
              </div>
            </div>
            <ToggleSwitch
              checked={settings.autoDeleteEndYear}
              onChange={(val) =>
                handleSettingChange('autoDeleteEndYear', val)
              }
              label="Hapus data siswa di akhir tahun ajaran"
            />
          </div>

          <div className="privacy-actions-row">
            <button
              type="button"
              className="pengaturan-outline-btn"
              onClick={onExportClassData}
            >
              Ekspor data kelas
            </button>
            <button
              type="button"
              className="pengaturan-danger-btn"
              onClick={() => setDeleteModalOpen(true)}
            >
              Hapus akun
            </button>
          </div>
        </section>
      </div>

      {/* Change Password Modal */}
      {passwordModalOpen && (
        <div className="modal-backdrop" onClick={() => setPasswordModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3 className="modal-title">Ganti kata sandi</h3>
                <p className="modal-subtitle">Gunakan minimal 8 karakter untuk keamanan akun guru.</p>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setPasswordModalOpen(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={handlePasswordSubmit} className="modal-form">
              <div className="form-field">
                <label htmlFor="old-pwd">Kata sandi saat ini</label>
                <input
                  id="old-pwd"
                  type="password"
                  value={passwordForm.oldPwd}
                  onChange={(e) => setPasswordForm({ ...passwordForm, oldPwd: e.target.value })}
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="new-pwd">Kata sandi baru</label>
                <input
                  id="new-pwd"
                  type="password"
                  minLength={8}
                  value={passwordForm.newPwd}
                  onChange={(e) => setPasswordForm({ ...passwordForm, newPwd: e.target.value })}
                  required
                />
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setPasswordModalOpen(false)}
                >
                  Batal
                </button>
                <button type="submit" className="btn-primary">
                  Simpan kata sandi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Account Confirmation Modal */}
      {deleteModalOpen && (
        <div className="modal-backdrop" onClick={() => setDeleteModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3 className="modal-title">Konfirmasi hapus akun</h3>
                <p className="modal-subtitle">
                  Tindakan ini akan menghapus seluruh data kuis, sesi, dan kelas secara permanen.
                </p>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setDeleteModalOpen(false)}
              >
                ×
              </button>
            </div>
            <div className="modal-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setDeleteModalOpen(false)}
              >
                Batal
              </button>
              <button
                type="button"
                className="pengaturan-danger-btn"
                onClick={() => {
                  setDeleteModalOpen(false);
                  onShowToast('Permintaan penghapusan akun dibatalkan (mode demo).');
                }}
              >
                Ya, hapus akun
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
