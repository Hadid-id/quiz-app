import { useMemo, useState } from 'react';
import './App.css';
import {
  GAME_MODES,
  INITIAL_CLASSES,
  INITIAL_IMPORT,
  INITIAL_INVITES,
  INITIAL_NOTIFICATIONS,
  INITIAL_QUESTIONS,
  INITIAL_QUIZZES,
  INITIAL_SESSIONS,
  INITIAL_SETTINGS,
  INITIAL_SMARTBOARDS,
  INITIAL_STATS,
  INITIAL_STUDENTS,
  INITIAL_TEACHER,
  INITIAL_TIPS,
  TEAM_NAMES,
} from './data/mockData';
import Sidebar from './components/Sidebar';
import HeroBanner from './components/HeroBanner';
import StatsRow from './components/StatsRow';
import GameModes from './components/GameModes';
import RecentQuestions from './components/RecentQuestions';
import RecentImport from './components/RecentImport';
import RightPanel from './components/RightPanel';
import BankSoalView from './components/BankSoalView';
import SesiGameView from './components/SesiGameView';
import KelasSiswaView from './components/KelasSiswaView';
import LaporanView from './components/LaporanView';
import PengaturanView from './components/PengaturanView';
import {
  ClassModal,
  GameSessionModal,
  QuestionModal,
  QuizModal,
  SmartboardModal,
  StudentModal,
} from './components/Modals';

export default function App() {
  const [activeTab, setActiveTab] = useState('beranda');
  const [teacher, setTeacher] = useState(INITIAL_TEACHER);
  const [quizzes, setQuizzes] = useState(INITIAL_QUIZZES);
  const [selectedQuizId, setSelectedQuizId] = useState(INITIAL_QUIZZES[0].id);
  const [questions, setQuestions] = useState(INITIAL_QUESTIONS);
  const [sessions, setSessions] = useState(INITIAL_SESSIONS);
  const [classes, setClasses] = useState(INITIAL_CLASSES);
  const [selectedClassId, setSelectedClassId] = useState(INITIAL_CLASSES[0].id);
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [smartboards, setSmartboards] = useState(INITIAL_SMARTBOARDS);
  const [settings, setSettings] = useState(INITIAL_SETTINGS);
  const [importTask, setImportTask] = useState(INITIAL_IMPORT);
  const [invites, setInvites] = useState(INITIAL_INVITES);
  const [tipIndex, setTipIndex] = useState(0);
  const [smartboardSession, setSmartboardSession] = useState(null);
  const [toast, setToast] = useState('');

  // Modal state
  const [sessionModalState, setSessionModalState] = useState({
    isOpen: false,
    mode: null,
    chapter: null,
    session: null,
  });
  const [questionModalState, setQuestionModalState] = useState({
    isOpen: false,
    question: null,
    targetQuiz: null,
  });
  const [quizModalState, setQuizModalState] = useState({
    isOpen: false,
    quiz: null,
  });
  const [classModalState, setClassModalState] = useState({
    isOpen: false,
    cls: null,
  });
  const [studentModalState, setStudentModalState] = useState({
    isOpen: false,
    student: null,
    targetClass: null,
  });

  const showToast = (msg) => {
    setToast(msg);
    window.clearTimeout(window.__dolanToastTimer);
    window.__dolanToastTimer = window.setTimeout(() => setToast(''), 3200);
  };

  // Questions shown on Beranda (Bab 3 latest 3)
  const berandaQuestions = useMemo(
    () =>
      questions
        .filter((q) => q.quizId === 'quiz-b3' || q.chapter === 'Bab 3 · Barisan dan deret')
        .slice(0, 3),
    [questions]
  );

  // Keep headline stats synced if user adds/edits questions in Bab 3
  const stats = useMemo(() => {
    const initialBab3Count = INITIAL_QUESTIONS.filter((q) => q.quizId === 'quiz-b3').length;
    const currentBab3 = questions.filter((q) => q.quizId === 'quiz-b3');
    const addedCount = currentBab3.length - initialBab3Count;
    const totalQuestions = Math.max(0, INITIAL_STATS.totalQuestions + addedCount);
    const reviewedQuestions = Math.max(0, INITIAL_STATS.reviewedQuestions + addedCount);
    const hotsAdded = currentBab3
      .filter((q) => !INITIAL_QUESTIONS.some((iq) => iq.id === q.id))
      .filter((q) => ['C4', 'C5', 'C6'].includes(q.level)).length;
    const baseHotsCount = Math.round(
      (INITIAL_STATS.hotsPercentage / 100) * INITIAL_STATS.totalQuestions
    );
    const hotsPercentage =
      totalQuestions > 0
        ? Math.round(((baseHotsCount + hotsAdded) / totalQuestions) * 100)
        : INITIAL_STATS.hotsPercentage;

    return {
      chapterTitle: INITIAL_STATS.chapterTitle,
      totalQuestions,
      reviewedQuestions,
      hotsPercentage,
    };
  }, [questions]);

  const handleOpenSessionModal = (mode = null, chapter = null, session = null) => {
    setSessionModalState({ isOpen: true, mode, chapter, session });
  };

  const handleSaveSession = (sessionData) => {
    const isExisting = sessions.some((s) => s.id === sessionData.id);
    setSessions((prev) => {
      if (isExisting) {
        return prev.map((s) => (s.id === sessionData.id ? sessionData : s));
      }
      return [sessionData, ...prev];
    });
    setSessionModalState({ isOpen: false, mode: null, chapter: null, session: null });
    setActiveTab('sesi-game');
    showToast(
      isExisting
        ? `Sesi "${sessionData.title}" diperbarui.`
        : `Arena ${sessionData.template} siap · PIN ${sessionData.roomCode}`
    );
  };

  const handleStartSessionNow = (sessionId) => {
    let startedSession = null;
    setSessions((prev) =>
      prev.map((s) => {
        if (s.id === sessionId) {
          startedSession = { ...s, status: 'Berlangsung' };
          return startedSession;
        }
        return s;
      })
    );
    if (startedSession) {
      setSmartboardSession(startedSession);
      showToast(`Sesi "${startedSession.title}" dimulai.`);
    }
  };

  const handleDuplicateSession = (session) => {
    const copy = {
      ...session,
      id: `ses-${Date.now()}`,
      title: `${session.title} (Salinan)`,
      status: 'Draf',
      schedule: 'Belum dijadwalkan',
      roomCode: String(Math.floor(100000 + Math.random() * 900000)),
    };
    setSessions((prev) => [...prev, copy]);
    showToast(`Sesi "${session.title}" diduplikasi sebagai draf.`);
  };

  const handleDeleteSession = (sessionId) => {
    const target = sessions.find((s) => s.id === sessionId);
    setSessions((prev) => prev.filter((s) => s.id !== sessionId));
    if (target) {
      showToast(`Sesi "${target.title}" dihapus.`);
    }
  };

  const handleSaveQuestion = (savedQuestion) => {
    const isExisting = questions.some((q) => q.id === savedQuestion.id);
    setQuestions((prev) => {
      if (isExisting) {
        return prev.map((q) => (q.id === savedQuestion.id ? savedQuestion : q));
      }
      return [savedQuestion, ...prev];
    });
    if (!isExisting) {
      setQuizzes((prev) =>
        prev.map((qz) =>
          qz.id === savedQuestion.quizId
            ? { ...qz, totalQuestions: qz.totalQuestions + 1 }
            : qz
        )
      );
    }
    setQuestionModalState({ isOpen: false, question: null, targetQuiz: null });
    showToast('Soal berhasil disimpan.');
  };

  const handleDeleteQuestion = (questionId) => {
    const target = questions.find((q) => q.id === questionId);
    setQuestions((prev) => prev.filter((q) => q.id !== questionId));
    if (target) {
      setQuizzes((prev) =>
        prev.map((qz) =>
          qz.id === target.quizId
            ? { ...qz, totalQuestions: Math.max(0, qz.totalQuestions - 1) }
            : qz
        )
      );
    }
    showToast('Soal dihapus dari kuis.');
  };

  const handleSaveQuiz = (savedQuiz) => {
    const isExisting = quizzes.some((qz) => qz.id === savedQuiz.id);
    setQuizzes((prev) => {
      if (isExisting) {
        return prev.map((qz) => (qz.id === savedQuiz.id ? savedQuiz : qz));
      }
      return [...prev, savedQuiz];
    });
    setSelectedQuizId(savedQuiz.id);
    setQuizModalState({ isOpen: false, quiz: null });
    showToast(isExisting ? 'Kuis diperbarui.' : 'Kuis baru ditambahkan.');
  };

  const handleDeleteQuiz = (quizId) => {
    const target = quizzes.find((qz) => qz.id === quizId);
    setQuizzes((prev) => {
      const next = prev.filter((qz) => qz.id !== quizId);
      if (selectedQuizId === quizId) {
        setSelectedQuizId(next[0]?.id || null);
      }
      return next;
    });
    if (target) {
      showToast(`Kuis "${target.title}" dihapus.`);
    }
  };

  const handleSaveClass = (savedClass) => {
    const isExisting = classes.some((c) => c.id === savedClass.id);
    setClasses((prev) => {
      if (isExisting) {
        return prev.map((c) => (c.id === savedClass.id ? savedClass : c));
      }
      return [...prev, savedClass];
    });
    setSelectedClassId(savedClass.id);
    setClassModalState({ isOpen: false, cls: null });
    showToast(isExisting ? `Kelas ${savedClass.name} diperbarui.` : `Kelas ${savedClass.name} dibuat.`);
  };

  const handleSaveStudent = (savedStudent) => {
    const isExisting = students.some((s) => s.id === savedStudent.id);
    setStudents((prev) => {
      if (isExisting) {
        return prev.map((s) => (s.id === savedStudent.id ? savedStudent : s));
      }
      return [...prev, savedStudent];
    });
    if (!isExisting) {
      setClasses((prev) =>
        prev.map((c) =>
          c.id === savedStudent.classId ? { ...c, studentCount: c.studentCount + 1 } : c
        )
      );
    }
    setStudentModalState({ isOpen: false, student: null, targetClass: null });
    showToast(isExisting ? 'Data siswa diperbarui.' : `${savedStudent.name} ditambahkan ke kelas.`);
  };

  const handleDeleteStudent = (studentId) => {
    const target = students.find((s) => s.id === studentId);
    setStudents((prev) => prev.filter((s) => s.id !== studentId));
    if (target) {
      setClasses((prev) =>
        prev.map((c) =>
          c.id === target.classId ? { ...c, studentCount: Math.max(0, c.studentCount - 1) } : c
        )
      );
      showToast(`${target.name} dihapus dari kelas.`);
    }
  };

  const handleShuffleTeams = (classId) => {
    const shuffledTeams = [...TEAM_NAMES].sort(() => Math.random() - 0.5);
    let idx = 0;
    setStudents((prev) =>
      prev.map((s) => {
        if (s.classId !== classId) return s;
        const assigned = shuffledTeams[idx % shuffledTeams.length];
        idx += 1;
        return { ...s, team: assigned };
      })
    );
    showToast('Tim default siswa dibagi ulang secara acak.');
  };

  const handleImportStudentsCsv = (classId, csvText, fileName) => {
    const lines = csvText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    const dataLines = lines.filter((l, i) => !(i === 0 && /nama/i.test(l)));
    if (dataLines.length === 0) {
      showToast(`File ${fileName} tidak berisi baris siswa.`);
      return;
    }
    const imported = dataLines.map((line, i) => {
      const [rawName, rawNis, rawTeam] = line.split(',').map((p) => p.trim());
      const validTeam = TEAM_NAMES.includes(rawTeam)
        ? rawTeam
        : TEAM_NAMES[i % TEAM_NAMES.length];
      return {
        id: `stu-csv-${Date.now()}-${i}`,
        classId,
        name: rawName || `Siswa ${i + 1}`,
        nis: rawNis || String(20264000 + i),
        team: validTeam,
        accountStatus: 'Belum login',
      };
    });
    setStudents((prev) => [...prev, ...imported]);
    setClasses((prev) =>
      prev.map((c) =>
        c.id === classId ? { ...c, studentCount: c.studentCount + imported.length } : c
      )
    );
    showToast(`${imported.length} siswa diimpor dari ${fileName}.`);
  };

  const handleAcceptInvite = (inviteId) => {
    const target = invites.find((i) => i.id === inviteId);
    setInvites((prev) =>
      prev.map((inv) => (inv.id === inviteId ? { ...inv, accepted: true } : inv))
    );
    if (target) {
      showToast(`Ajakan dari ${target.sender} diterima.`);
    }
  };

  const handleCancelImport = () => {
    setImportTask((prev) => ({ ...prev, status: 'cancelled' }));
    showToast('Impor CSV dibatalkan.');
  };

  const handleRetryImport = () => {
    setImportTask((prev) => ({ ...prev, status: 'importing' }));
    showToast('Melanjutkan impor CSV.');
  };

  const handleSaveTeacherProfile = (updatedTeacher) => {
    setTeacher(updatedTeacher);
    showToast('Profil guru disimpan.');
  };

  const handleConnectSmartboard = () => {
    const nextRoom = `Smartboard ruang X IPA ${smartboards.length + 1}`;
    const newBoard = {
      id: `sb-${Date.now()}`,
      name: nextRoom,
      statusText: 'Aktif sekarang · baru terhubung',
      isActive: true,
    };
    setSmartboards((prev) => [newBoard, ...prev]);
    showToast(`${nextRoom} berhasil dihubungkan.`);
  };

  const handleDisconnectSmartboard = (boardId) => {
    const target = smartboards.find((b) => b.id === boardId);
    setSmartboards((prev) => prev.filter((b) => b.id !== boardId));
    if (target) {
      showToast(`Koneksi ${target.name} diputuskan.`);
    }
  };

  const handleExportClassData = () => {
    const payload = JSON.stringify({ classes, students }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'dolan_data_kelas.json';
    link.click();
    URL.revokeObjectURL(url);
    showToast('Data kelas berhasil diekspor.');
  };

  const handleExportExcel = (className, period, reportData) => {
    const csvRows = [
      ['Level Bloom', 'Akurasi (%)'],
      ...reportData.bloomAccuracy.map((b) => [b.level, String(b.value)]),
      [],
      ['Soal Paling Sulit', 'Bloom', 'Benar (%)', 'Pengecoh Terbanyak'],
      ...reportData.hardestQuestions.map((hq) => [
        `"${hq.text.replace(/"/g, '""')}"`,
        hq.bloom,
        String(hq.correctPercent),
        `"${hq.distractor.replace(/"/g, '""')}"`,
      ]),
    ];
    const blob = new Blob([csvRows.map((r) => r.join(',')).join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `laporan_${className.replace(/\s+/g, '_')}_${period.replace(/\s+/g, '_')}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    showToast(`Laporan Excel (${className} · ${period}) berhasil diunduh.`);
  };

  const handleExportPdf = (className, period) => {
    showToast(`Menyiapkan pratinjau cetak PDF untuk ${className} (${period})...`);
    window.setTimeout(() => {
      window.print();
    }, 250);
  };

  const handleReviewHardQuestion = (hardItem) => {
    const existing = questions.find(
      (q) => q.id === hardItem.questionId || q.text === hardItem.text
    );
    if (existing) {
      setQuestionModalState({ isOpen: true, question: existing, targetQuiz: null });
      return;
    }
    setQuestionModalState({
      isOpen: true,
      question: {
        id: hardItem.questionId || `q-${Date.now()}`,
        quizId: 'quiz-b3',
        text: hardItem.text,
        level: hardItem.bloom,
        type: 'Pilihan ganda',
        duration: 45,
        reviewed: true,
        chapter: 'Bab 3 · Barisan dan deret',
      },
      targetQuiz: null,
    });
  };

  const selectedQuizObj = quizzes.find((qz) => qz.id === selectedQuizId) || quizzes[0] || null;
  const selectedClassObj = classes.find((c) => c.id === selectedClassId) || classes[0] || null;

  return (
    <div className="app-viewport">
      <div className="dashboard-shell">
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          teacher={teacher}
        />

        <main className="main-workspace">
          {activeTab === 'beranda' ? (
            <div className="beranda-layout">
              <div className="center-column">
                <HeroBanner onCreateSession={() => handleOpenSessionModal(null, null, null)} />
                <StatsRow stats={stats} />
                <GameModes
                  modes={GAME_MODES}
                  onSelectMode={(mode) => handleOpenSessionModal(mode, null, null)}
                />
                <RecentQuestions
                  questions={berandaQuestions}
                  onAddQuestion={() =>
                    setQuestionModalState({
                      isOpen: true,
                      question: null,
                      targetQuiz: quizzes.find((qz) => qz.id === 'quiz-b3') || selectedQuizObj,
                    })
                  }
                  onEditQuestion={(q) =>
                    setQuestionModalState({ isOpen: true, question: q, targetQuiz: null })
                  }
                />
                <RecentImport
                  importTask={importTask}
                  onCancelImport={handleCancelImport}
                  onRetryImport={handleRetryImport}
                />
              </div>

              <RightPanel
                notifications={INITIAL_NOTIFICATIONS}
                tip={INITIAL_TIPS[tipIndex % INITIAL_TIPS.length]}
                invites={invites}
                onNextTip={() => setTipIndex((i) => i + 1)}
                onAcceptInvite={handleAcceptInvite}
                onNavigate={setActiveTab}
              />
            </div>
          ) : activeTab === 'bank-soal' ? (
            <BankSoalView
              quizzes={quizzes}
              selectedQuizId={selectedQuizId}
              questions={questions}
              onSelectQuiz={setSelectedQuizId}
              onAddQuiz={() => setQuizModalState({ isOpen: true, quiz: null })}
              onEditQuiz={(qz) => setQuizModalState({ isOpen: true, quiz: qz })}
              onDeleteQuiz={handleDeleteQuiz}
              onAddQuestion={(targetQuiz) =>
                setQuestionModalState({
                  isOpen: true,
                  question: null,
                  targetQuiz: targetQuiz || selectedQuizObj,
                })
              }
              onEditQuestion={(q) =>
                setQuestionModalState({ isOpen: true, question: q, targetQuiz: null })
              }
              onDeleteQuestion={handleDeleteQuestion}
              onUseInSession={(qz) => handleOpenSessionModal(null, qz.title, null)}
            />
          ) : activeTab === 'sesi-game' ? (
            <SesiGameView
              sessions={sessions}
              onCreateSession={() => handleOpenSessionModal(null, null, null)}
              onOpenSmartboard={(session) => setSmartboardSession(session)}
              onStartNow={handleStartSessionNow}
              onViewReport={() => setActiveTab('laporan')}
              onEditSession={(session) => handleOpenSessionModal(null, null, session)}
              onDuplicateSession={handleDuplicateSession}
              onDeleteSession={handleDeleteSession}
            />
          ) : activeTab === 'kelas-siswa' ? (
            <KelasSiswaView
              classes={classes}
              selectedClassId={selectedClassId}
              students={students}
              onSelectClass={setSelectedClassId}
              onAddClass={() => setClassModalState({ isOpen: true, cls: null })}
              onEditClass={(cls) => setClassModalState({ isOpen: true, cls })}
              onAddStudent={(cls) =>
                setStudentModalState({ isOpen: true, student: null, targetClass: cls })
              }
              onEditStudent={(stu) =>
                setStudentModalState({
                  isOpen: true,
                  student: stu,
                  targetClass: classes.find((c) => c.id === stu.classId) || selectedClassObj,
                })
              }
              onDeleteStudent={handleDeleteStudent}
              onShuffleTeams={handleShuffleTeams}
              onImportCsv={handleImportStudentsCsv}
            />
          ) : activeTab === 'laporan' ? (
            <LaporanView
              classes={classes}
              quizzes={quizzes}
              onExportExcel={handleExportExcel}
              onExportPdf={handleExportPdf}
              onReviewQuestion={handleReviewHardQuestion}
            />
          ) : (
            <PengaturanView
              teacher={teacher}
              smartboards={smartboards}
              settings={settings}
              onSaveTeacher={handleSaveTeacherProfile}
              onConnectSmartboard={handleConnectSmartboard}
              onDisconnectSmartboard={handleDisconnectSmartboard}
              onUpdateSettings={setSettings}
              onExportClassData={handleExportClassData}
              onShowToast={showToast}
            />
          )}
        </main>
      </div>

      {toast && (
        <div className="toast-banner" role="status">
          {toast}
        </div>
      )}

      <GameSessionModal
        key={`session-${sessionModalState.session?.id || 'new'}-${sessionModalState.mode?.id || 'default'}-${sessionModalState.chapter || 'default'}-${sessionModalState.isOpen}`}
        isOpen={sessionModalState.isOpen}
        initialMode={sessionModalState.mode}
        initialChapter={sessionModalState.chapter}
        initialSession={sessionModalState.session}
        onClose={() =>
          setSessionModalState({ isOpen: false, mode: null, chapter: null, session: null })
        }
        onStart={handleSaveSession}
      />

      <SmartboardModal
        session={smartboardSession}
        onClose={() => setSmartboardSession(null)}
      />

      <QuestionModal
        key={`question-${questionModalState.question?.id || 'new'}-${questionModalState.targetQuiz?.id || 'default'}-${questionModalState.isOpen}`}
        isOpen={questionModalState.isOpen}
        initialQuestion={questionModalState.question}
        targetQuiz={questionModalState.targetQuiz}
        onClose={() =>
          setQuestionModalState({ isOpen: false, question: null, targetQuiz: null })
        }
        onSave={handleSaveQuestion}
      />

      <QuizModal
        key={`quiz-${quizModalState.quiz?.id || 'new'}-${quizModalState.isOpen}`}
        isOpen={quizModalState.isOpen}
        initialQuiz={quizModalState.quiz}
        onClose={() => setQuizModalState({ isOpen: false, quiz: null })}
        onSave={handleSaveQuiz}
      />

      <ClassModal
        key={`class-${classModalState.cls?.id || 'new'}-${classModalState.isOpen}`}
        isOpen={classModalState.isOpen}
        initialClass={classModalState.cls}
        onClose={() => setClassModalState({ isOpen: false, cls: null })}
        onSave={handleSaveClass}
      />

      <StudentModal
        key={`student-${studentModalState.student?.id || 'new'}-${studentModalState.targetClass?.id || 'default'}-${studentModalState.isOpen}`}
        isOpen={studentModalState.isOpen}
        initialStudent={studentModalState.student}
        targetClass={studentModalState.targetClass}
        onClose={() =>
          setStudentModalState({ isOpen: false, student: null, targetClass: null })
        }
        onSave={handleSaveStudent}
      />
    </div>
  );
}
