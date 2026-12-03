export const NAV_ITEMS = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'bank-soal', label: 'Bank soal' },
  { id: 'sesi-game', label: 'Sesi game' },
  { id: 'kelas-siswa', label: 'Kelas & siswa' },
  { id: 'laporan', label: 'Laporan' },
  { id: 'pengaturan', label: 'Pengaturan' },
];

export const INITIAL_TEACHER = {
  initials: 'RZ',
  name: '[Nama Guru]',
  email: 'guru@sekolah.sch.id',
  subject: 'Matematika',
  school: 'SMA [Nama Sekolah]',
  avatarUrl: '',
};

export const INITIAL_SMARTBOARDS = [
  {
    id: 'sb-1',
    name: 'Smartboard ruang XI IPA 2',
    statusText: 'Aktif sekarang · terhubung 07.31',
    isActive: true,
  },
  {
    id: 'sb-2',
    name: 'Smartboard laboratorium',
    statusText: 'Terakhir dipakai Jumat 28 Nov',
    isActive: false,
  },
];

export const INITIAL_SETTINGS = {
  defaultDuration: '30 detik',
  defaultMode: 'Latihan (semua main sampai akhir)',
  showExplanation: true,
  smartboardSound: true,
  autoLogout: '30 menit tidak aktif',
  scheduleReminder: true,
  weeklyDigest: false,
  autoDeleteEndYear: true,
};

export const GAME_MODES = [
  {
    id: 'speed-clash',
    code: 'SC',
    name: 'Speed Clash',
    description: 'Adu cepat menjawab benar. Cocok untuk pemanasan.',
    badgeBg: '#F5B776',
    badgeText: '#1A1F2E',
  },
  {
    id: 'territory-grid',
    code: 'TG',
    name: 'Territory Grid',
    description: 'Tim merebut petak. Petak sulit bernilai lebih tinggi.',
    badgeBg: '#A7B9F8',
    badgeText: '#1A1F2E',
  },
];

export const INITIAL_QUESTIONS = [
  {
    id: 'q-1',
    quizId: 'quiz-b3',
    level: 'C2',
    text: 'Suku ke-5 barisan aritmetika 3, 7, 11, ... adalah?',
    type: 'Pilihan ganda',
    duration: 20,
    reviewed: true,
    chapter: 'Bab 3 · Barisan dan deret',
  },
  {
    id: 'q-2',
    quizId: 'quiz-b3',
    level: 'C3',
    text: 'Jumlah 10 suku pertama deret 2 + 4 + 6 + ... adalah?',
    type: 'Pilihan ganda',
    duration: 30,
    reviewed: true,
    chapter: 'Bab 3 · Barisan dan deret',
  },
  {
    id: 'q-3',
    quizId: 'quiz-b3',
    level: 'C1',
    text: 'Rasio barisan geometri 5, 15, 45, ... adalah 3.',
    type: 'Benar/salah',
    duration: 15,
    reviewed: true,
    chapter: 'Bab 3 · Barisan dan deret',
  },
  {
    id: 'q-4',
    quizId: 'quiz-b3',
    level: 'C4',
    text: 'Tabungan naik Rp5.000 per minggu dari Rp20.000. Kapan mencapai Rp100.000?',
    type: 'Isian singkat',
    duration: 45,
    reviewed: true,
    chapter: 'Bab 3 · Barisan dan deret',
  },
  {
    id: 'q-5',
    quizId: 'quiz-b2',
    level: 'C2',
    text: 'Jika f(x) = 2x + 3, nilai dari f(4) adalah?',
    type: 'Pilihan ganda',
    duration: 20,
    reviewed: true,
    chapter: 'Bab 2 · Fungsi',
  },
  {
    id: 'q-6',
    quizId: 'quiz-b2',
    level: 'C4',
    text: 'Tentukan daerah asal alami dari fungsi f(x) = √(2x - 6).',
    type: 'Isian singkat',
    duration: 40,
    reviewed: true,
    chapter: 'Bab 2 · Fungsi',
  },
  {
    id: 'q-7',
    quizId: 'quiz-b1',
    level: 'C1',
    text: 'Nilai dari 2^5 adalah 32.',
    type: 'Benar/salah',
    duration: 15,
    reviewed: true,
    chapter: 'Bab 1 · Eksponen dan logaritma',
  },
  {
    id: 'q-8',
    quizId: 'quiz-bio',
    level: 'C2',
    text: 'Sendi yang memungkinkan gerakan ke segala arah disebut sendi?',
    type: 'Pilihan ganda',
    duration: 25,
    reviewed: true,
    chapter: 'Sistem gerak manusia',
  },
  {
    id: 'q-9',
    quizId: 'quiz-sej',
    level: 'C2',
    text: 'Organisasi pergerakan nasional pertama yang berdiri tahun 1908 adalah?',
    type: 'Pilihan ganda',
    duration: 20,
    reviewed: true,
    chapter: 'Pergerakan nasional',
  },
];

export const SUBJECT_FILTERS = ['Semua', 'Matematika', 'Biologi', 'Sejarah'];

export const INITIAL_QUIZZES = [
  {
    id: 'quiz-b3',
    code: 'B3',
    badgeBg: '#FCF0DE',
    badgeColor: '#B46924',
    title: 'Bab 3 · Barisan dan deret',
    subject: 'Matematika',
    grade: 'Kelas XI',
    totalQuestions: 24,
    status: 'Siap',
    bloomDist: { c12: 45, c3: 30, c46: 25 },
  },
  {
    id: 'quiz-b2',
    code: 'B2',
    badgeBg: '#EAEFFB',
    badgeColor: '#2557F5',
    title: 'Bab 2 · Fungsi',
    subject: 'Matematika',
    grade: 'Kelas X',
    totalQuestions: 30,
    status: 'Siap',
    bloomDist: { c12: 38, c3: 39, c46: 23 },
  },
  {
    id: 'quiz-b1',
    code: 'B1',
    badgeBg: '#DCF7EF',
    badgeColor: '#0F9D7A',
    title: 'Bab 1 · Eksponen dan logaritma',
    subject: 'Matematika',
    grade: 'Kelas X',
    totalQuestions: 12,
    status: 'Draf',
    bloomDist: { c12: 58, c3: 30, c46: 12 },
  },
  {
    id: 'quiz-bio',
    code: 'BIO',
    badgeBg: '#FCE7F3',
    badgeColor: '#BE185D',
    title: 'Sistem gerak manusia',
    subject: 'Biologi',
    grade: 'Kelas XI',
    totalQuestions: 18,
    status: 'Siap',
    bloomDist: { c12: 48, c3: 32, c46: 20 },
  },
  {
    id: 'quiz-sej',
    code: 'SEJ',
    badgeBg: '#FEF3C7',
    badgeColor: '#B45309',
    title: 'Pergerakan nasional',
    subject: 'Sejarah',
    grade: 'Kelas XI',
    totalQuestions: 9,
    status: 'Draf',
    bloomDist: { c12: 67, c3: 22, c46: 11 },
  },
];

export const INITIAL_STATS = {
  chapterTitle: 'Bab 3 · Barisan dan deret',
  totalQuestions: 24,
  reviewedQuestions: 18,
  hotsPercentage: 25,
};

export const INITIAL_IMPORT = {
  id: 'imp-1',
  fileName: 'bank_soal_bab3_barisan_deret.csv',
  importedCount: 13,
  totalCount: 20,
  percentage: 65,
  status: 'importing', // 'importing' | 'cancelled' | 'done'
};

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'n-1',
    type: 'success',
    title: 'Sesi selesai',
    subtitle: 'Speed Clash · XI IPA 2',
  },
  {
    id: 'n-2',
    type: 'warning',
    title: '6 soal perlu review',
    subtitle: 'Hasil impor CSV Bab 3',
  },
  {
    id: 'n-3',
    type: 'info',
    title: 'Smartboard terhubung',
    subtitle: 'Ruang XI IPA 2',
  },
];

export const INITIAL_TIPS = [
  {
    id: 'tip-1',
    title: 'Campur level Bloom',
    description:
      'Sisipkan 1 soal C4 tiap 3 soal C1–C2 supaya siswa tidak hanya adu cepat.',
  },
  {
    id: 'tip-2',
    title: 'Gunakan Territory Grid untuk diskusi',
    description:
      'Tempatkan soal C4–C5 di petak tengah agar tim berdiskusi sebelum mengklaim poin tinggi.',
  },
];

export const INITIAL_INVITES = [
  {
    id: 'inv-1',
    initials: 'GM',
    avatarBg: '#F4A2CD',
    sender: '[Guru Matematika]',
    message: 'Membagikan 30 soal Bab 2 Fungsi',
    accepted: false,
  },
  {
    id: 'inv-2',
    initials: 'GF',
    avatarBg: '#4BE0C4',
    sender: '[Guru Fisika]',
    message: 'Mengajak menyusun soal lintas mapel',
    accepted: false,
  },
];

export const TEAM_NAMES = ['Komering', 'Ogan', 'Lematang', 'Musi'];

export const INITIAL_CLASSES = [
  {
    id: 'cls-xi-ipa-2',
    name: 'XI IPA 2',
    subject: 'Matematika',
    studentCount: 32,
    joinCode: 'KLS-7Q2',
  },
  {
    id: 'cls-x-ipa-1',
    name: 'X IPA 1',
    subject: 'Matematika',
    studentCount: 30,
    joinCode: 'KLS-4M8',
  },
  {
    id: 'cls-xi-ipa-1',
    name: 'XI IPA 1',
    subject: 'Matematika',
    studentCount: 31,
    joinCode: 'KLS-9T5',
  },
];

export const INITIAL_STUDENTS = [
  { id: 'stu-1', classId: 'cls-xi-ipa-2', name: 'Rara Anggraini', nis: '20261040', team: 'Komering', accountStatus: 'Aktif' },
  { id: 'stu-2', classId: 'cls-xi-ipa-2', name: 'Dimas Saputra', nis: '20261041', team: 'Ogan', accountStatus: 'Aktif' },
  { id: 'stu-3', classId: 'cls-xi-ipa-2', name: 'Salsabila Putri', nis: '20261042', team: 'Lematang', accountStatus: 'Aktif' },
  { id: 'stu-4', classId: 'cls-xi-ipa-2', name: 'Fajar Ramadhan', nis: '20261043', team: 'Musi', accountStatus: 'Belum login' },
  { id: 'stu-5', classId: 'cls-xi-ipa-2', name: 'Nadia Kusuma', nis: '20261044', team: 'Komering', accountStatus: 'Aktif' },
  { id: 'stu-6', classId: 'cls-xi-ipa-2', name: 'Bagas Pratama', nis: '20261045', team: 'Ogan', accountStatus: 'Aktif' },
  { id: 'stu-7', classId: 'cls-xi-ipa-2', name: 'Intan Permata', nis: '20261046', team: 'Lematang', accountStatus: 'Aktif' },
  { id: 'stu-8', classId: 'cls-xi-ipa-2', name: 'Rizky Maulana', nis: '20261047', team: 'Musi', accountStatus: 'Aktif' },

  { id: 'stu-9', classId: 'cls-x-ipa-1', name: 'Aulia Rahman', nis: '20262001', team: 'Komering', accountStatus: 'Aktif' },
  { id: 'stu-10', classId: 'cls-x-ipa-1', name: 'Bima Pratama', nis: '20262002', team: 'Ogan', accountStatus: 'Aktif' },
  { id: 'stu-11', classId: 'cls-x-ipa-1', name: 'Citra Lestari', nis: '20262003', team: 'Lematang', accountStatus: 'Belum login' },
  { id: 'stu-12', classId: 'cls-x-ipa-1', name: 'Daffa Nugroho', nis: '20262004', team: 'Musi', accountStatus: 'Aktif' },

  { id: 'stu-13', classId: 'cls-xi-ipa-1', name: 'Eka Wijaya', nis: '20263011', team: 'Komering', accountStatus: 'Aktif' },
  { id: 'stu-14', classId: 'cls-xi-ipa-1', name: 'Farah Salsabila', nis: '20263012', team: 'Ogan', accountStatus: 'Aktif' },
  { id: 'stu-15', classId: 'cls-xi-ipa-1', name: 'Gilang Ramadhan', nis: '20263013', team: 'Lematang', accountStatus: 'Aktif' },
  { id: 'stu-16', classId: 'cls-xi-ipa-1', name: 'Hana Pertiwi', nis: '20263014', team: 'Musi', accountStatus: 'Aktif' },
];

export const CLASS_LIST = [
  { id: 'c-0', name: 'X IPA 1', students: 33, lastSession: 'Rebut Sawah · Minggu lalu', avgScore: 82 },
  { id: 'c-1', name: 'XI IPA 1', students: 34, lastSession: 'Territory Grid · Kemarin', avgScore: 84 },
  { id: 'c-2', name: 'XI IPA 2', students: 32, lastSession: 'Speed Clash · Baru saja', avgScore: 88 },
  { id: 'c-3', name: 'XI IPA 3', students: 35, lastSession: 'Speed Clash · 3 hari lalu', avgScore: 79 },
];

export const INITIAL_SESSIONS = [
  {
    id: 'ses-1',
    title: 'Pemanasan Bab 3',
    chapter: 'Bab 3 · Barisan dan deret',
    playMode: 'Latihan',
    template: 'Speed Clash',
    className: 'XI IPA 2',
    schedule: 'Hari ini, 07.30',
    status: 'Berlangsung',
    roomCode: '482910',
  },
  {
    id: 'ses-2',
    title: 'Turnamen fungsi',
    chapter: 'Bab 2 · Fungsi',
    playMode: 'Arena',
    template: 'Rebut Sawah',
    className: 'X IPA 1',
    schedule: 'Kamis 3 Des, 09.00',
    status: 'Terjadwal',
    roomCode: '719304',
  },
  {
    id: 'ses-3',
    title: 'Remedial Bab 3',
    chapter: 'Bab 3 · Barisan dan deret',
    playMode: 'Latihan',
    template: 'Speed Clash',
    className: 'XI IPA 2',
    schedule: 'Jumat 4 Des, 10.15',
    status: 'Terjadwal',
    roomCode: '562841',
  },
  {
    id: 'ses-4',
    title: 'Kuis gerak manusia',
    chapter: 'Sistem gerak manusia',
    playMode: 'Latihan',
    template: 'Speed Clash',
    className: 'XI IPA 1',
    schedule: 'Senin 30 Nov, 08.00',
    status: 'Selesai',
    roomCode: '309182',
  },
  {
    id: 'ses-5',
    title: 'Rebut Sawah eksponen',
    chapter: 'Bab 1 · Eksponen dan logaritma',
    playMode: 'Arena',
    template: 'Rebut Sawah',
    className: 'X IPA 1',
    schedule: 'Belum dijadwalkan',
    status: 'Draf',
    roomCode: '914205',
  },
];

export const REPORT_PERIODS = ['November 2026', 'Oktober 2026', 'September 2026'];

export const REPORT_BY_CLASS = {
  'XI IPA 2': {
    sessionsPlayed: 12,
    sessionsSub: '4 sesi per minggu',
    avgScore: 71,
    avgScoreDelta: '+6 dari Oktober',
    participation: 94,
    participationSub: '30 dari 32 siswa aktif',
    hotsAccuracy: 44,
    hotsSub: 'Di bawah target 60%',
    chartHeading: 'Akurasi turun tajam mulai level C4',
    bloomAccuracy: [
      { level: 'C1', value: 88, isLow: false },
      { level: 'C2', value: 79, isLow: false },
      { level: 'C3', value: 64, isLow: false },
      { level: 'C4', value: 48, isLow: true },
      { level: 'C5', value: 35, isLow: true },
    ],
    suggestion:
      'Saran: tambah 2–3 soal C4 per sesi, dan pakai Rebut Sawah supaya soal analisis dikerjakan berdiskusi.',
    attentionStudents: [
      {
        id: 'att-1',
        initials: 'BP',
        name: 'Bagas Pratama',
        reason: 'Akurasi C3 rendah, sering menjawab di 2 detik pertama',
        score: '48',
      },
      {
        id: 'att-2',
        initials: 'IP',
        name: 'Intan Permata',
        reason: 'Tidak ikut 3 sesi terakhir',
        score: '—',
      },
      {
        id: 'att-3',
        initials: 'FR',
        name: 'Fajar Ramadhan',
        reason: 'Skor turun 15 poin dalam 2 minggu',
        score: '55',
      },
      {
        id: 'att-4',
        initials: 'RM',
        name: 'Rizky Maulana',
        reason: 'Benar di C1–C2, hampir selalu salah di C4',
        score: '58',
      },
    ],
    hardestQuestions: [
      {
        id: 'hq-1',
        questionId: 'q-4',
        text: 'Tabungan naik Rp5.000 per minggu dari Rp20.000. Kapan mencapai Rp100.000?',
        bloom: 'C4',
        correctPercent: 31,
        distractor: 'Jawaban 20 minggu (lupa nilai awal)',
      },
      {
        id: 'hq-2',
        questionId: 'q-2',
        text: 'Model mana yang cocok untuk pertumbuhan bakteri: aritmetika atau geometri?',
        bloom: 'C5',
        correctPercent: 35,
        distractor: 'Aritmetika',
      },
      {
        id: 'hq-3',
        questionId: 'q-2',
        text: 'Jumlah 10 suku pertama deret 2 + 4 + 6 + ... adalah?',
        bloom: 'C3',
        correctPercent: 52,
        distractor: '100 (lupa suku pertama)',
      },
    ],
  },
  'X IPA 1': {
    sessionsPlayed: 9,
    sessionsSub: '3 sesi per minggu',
    avgScore: 76,
    avgScoreDelta: '+4 dari Oktober',
    participation: 90,
    participationSub: '27 dari 30 siswa aktif',
    hotsAccuracy: 51,
    hotsSub: 'Di bawah target 60%',
    chartHeading: 'Akurasi C4–C5 masih perlu penguatan',
    bloomAccuracy: [
      { level: 'C1', value: 91, isLow: false },
      { level: 'C2', value: 82, isLow: false },
      { level: 'C3', value: 70, isLow: false },
      { level: 'C4', value: 54, isLow: true },
      { level: 'C5', value: 42, isLow: true },
    ],
    suggestion:
      'Saran: sisipkan soal penalaran fungsi C4 di awal sesi sebelum masuk mode adu cepat.',
    attentionStudents: [
      {
        id: 'att-x1',
        initials: 'CL',
        name: 'Citra Lestari',
        reason: 'Belum menyelesaikan 2 sesi terakhir',
        score: '52',
      },
      {
        id: 'att-x2',
        initials: 'BP',
        name: 'Bima Pratama',
        reason: 'Banyak salah pada soal domain fungsi C4',
        score: '57',
      },
    ],
    hardestQuestions: [
      {
        id: 'hq-x1',
        questionId: 'q-6',
        text: 'Tentukan daerah asal alami dari fungsi f(x) = √(2x - 6).',
        bloom: 'C4',
        correctPercent: 39,
        distractor: 'x > 3 (lupa tanda ≥)',
      },
    ],
  },
  'XI IPA 1': {
    sessionsPlayed: 11,
    sessionsSub: '3–4 sesi per minggu',
    avgScore: 79,
    avgScoreDelta: '+8 dari Oktober',
    participation: 97,
    participationSub: '30 dari 31 siswa aktif',
    hotsAccuracy: 62,
    hotsSub: 'Memenuhi target 60%',
    chartHeading: 'Capaian merata hingga level C4',
    bloomAccuracy: [
      { level: 'C1', value: 93, isLow: false },
      { level: 'C2', value: 85, isLow: false },
      { level: 'C3', value: 76, isLow: false },
      { level: 'C4', value: 64, isLow: false },
      { level: 'C5', value: 49, isLow: true },
    ],
    suggestion:
      'Saran: pertahankan komposisi HOTS dan mulai tantang siswa dengan soal evaluasi C5.',
    attentionStudents: [
      {
        id: 'att-xi1',
        initials: 'GR',
        name: 'Gilang Ramadhan',
        reason: 'Waktu jawab terlalu singkat pada soal C4',
        score: '59',
      },
    ],
    hardestQuestions: [
      {
        id: 'hq-xi1',
        questionId: 'q-4',
        text: 'Tabungan naik Rp5.000 per minggu dari Rp20.000. Kapan mencapai Rp100.000?',
        bloom: 'C4',
        correctPercent: 46,
        distractor: 'Jawaban 20 minggu (lupa nilai awal)',
      },
    ],
  },
};
