import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Heart,
  Flame,
  Trophy,
  Clock,
  Share2,
  Copy,
  Check,
  RotateCcw,
  Play,
  Printer,
  Swords,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { MediaNetAdSlot } from './components/AdSlots';
import { BomberoMadridCueSvg } from './components/BomberoMadridCueSvg';
import { EditorialSeoSection } from './components/EditorialSeoSection';
import { PrintSummaryView } from './components/PrintSummaryView';
import { ReviewAndDataPanel } from './components/ReviewAndDataPanel';
import { CANONICAL_URL } from './config/seo';
import {
  BLOCKS,
  BLOCK_LABELS,
  DIFFICULTY_LABELS,
  RANK_TIERS,
  SCOPE_LABELS,
  getRankForXp,
} from './data/catalog';
import { QUESTIONS } from './data/questions';
import {
  BlockFilter,
  ChallengePayload,
  Question,
  ScopeFilter,
  SessionAnswer,
  SessionLength,
  SessionRecord,
  UserProgressState,
} from './types';
import {
  buildChallengeShareUrl,
  buildWhatsAppChallengeUrl,
  decodeChallengeFromHash,
  filterQuestions,
  formatDurationSeconds,
  resolveQuestionsByIds,
  selectSessionQuestions,
} from './utils/challenge';
import {
  applyCompletedSession,
  createDefaultProgress,
  loadProgress,
  saveProgress,
} from './utils/storage';

type TrainerPhase = 'setup' | 'playing' | 'out_of_hearts' | 'summary';

const MAX_HEARTS = 3;
const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function App() {
  const [progress, setProgress] = useState<UserProgressState>(() => loadProgress());
  const [scope, setScope] = useState<ScopeFilter>('todos');
  const [block, setBlock] = useState<BlockFilter>('todos');
  const [sessionLength, setSessionLength] = useState<SessionLength>(8);
  const [heartsEnabled, setHeartsEnabled] = useState<boolean>(true);

  const [phase, setPhase] = useState<TrainerPhase>('setup');
  const [sessionQuestions, setSessionQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<SessionAnswer[]>([]);
  const [heartsLeft, setHeartsLeft] = useState<number>(MAX_HEARTS);
  const [currentStreak, setCurrentStreak] = useState<number>(0);
  const [bestSessionStreak, setBestSessionStreak] = useState<number>(0);
  const [sessionXp, setSessionXp] = useState<number>(0);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);

  const [incomingChallenge, setIncomingChallenge] = useState<ChallengePayload | null>(null);
  const [activeChallenge, setActiveChallenge] = useState<ChallengePayload | null>(null);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [copiedRematch, setCopiedRematch] = useState<boolean>(false);

  const questionStartRef = useRef<number>(Date.now());
  const trainerRef = useRef<HTMLElement | null>(null);

  // Garantizar etiqueta canonical y og:url apuntando siempre a CANONICAL_URL sin window.location.origin
  useEffect(() => {
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', CANONICAL_URL);
    }
    const ogUrlEl = document.querySelector('meta[property="og:url"]');
    if (ogUrlEl) {
      ogUrlEl.setAttribute('content', CANONICAL_URL);
    }
  }, []);

  // Persistir cambios en localStorage
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Leer reto #c=... al cargar y cuando cambie el hash
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash && window.location.hash.includes('c=')) {
        const decoded = decodeChallengeFromHash(window.location.hash);
        if (decoded) {
          setIncomingChallenge(decoded);
        }
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  // Cronómetro activo únicamente durante la partida
  useEffect(() => {
    if (phase !== 'playing') return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  const availablePoolCount = useMemo(
    () => filterQuestions(scope, block, progress.failedQuestionIds).length,
    [scope, block, progress.failedQuestionIds],
  );

  const currentRank = useMemo(() => getRankForXp(progress.totalXp), [progress.totalXp]);
  const nextRank = useMemo(() => {
    const idx = RANK_TIERS.findIndex((t) => t.title === currentRank.title);
    return idx >= 0 && idx < RANK_TIERS.length - 1 ? RANK_TIERS[idx + 1] : null;
  }, [currentRank]);

  const globalAccuracy = useMemo(() => {
    if (progress.totalAnswered === 0) return 0;
    return Math.round((progress.totalCorrect / progress.totalAnswered) * 100);
  }, [progress.totalAnswered, progress.totalCorrect]);

  const startSession = useCallback(
    (
      overrideScope?: ScopeFilter,
      overrideBlock?: BlockFilter,
      overrideLength?: SessionLength,
      challengeToPlay?: ChallengePayload | null,
    ) => {
      const targetScope = challengeToPlay ? challengeToPlay.scope : (overrideScope ?? scope);
      const targetBlock = challengeToPlay ? challengeToPlay.block : (overrideBlock ?? block);
      const targetLength = challengeToPlay ? challengeToPlay.length : (overrideLength ?? sessionLength);
      const targetHearts = challengeToPlay ? challengeToPlay.heartsEnabled : heartsEnabled;

      let chosenQuestions: Question[];
      if (challengeToPlay) {
        chosenQuestions = resolveQuestionsByIds(challengeToPlay.questionIds);
      } else {
        const seedSalt = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        chosenQuestions = selectSessionQuestions(
          targetScope,
          targetBlock,
          targetLength,
          progress.failedQuestionIds,
          seedSalt,
        );
      }

      if (chosenQuestions.length === 0) return;

      setScope(targetScope);
      setBlock(targetBlock);
      setSessionLength(targetLength);
      setHeartsEnabled(targetHearts);
      setActiveChallenge(challengeToPlay ?? null);
      setSessionQuestions(chosenQuestions);
      setCurrentIndex(0);
      setSelectedOption(null);
      setAnswers([]);
      setHeartsLeft(MAX_HEARTS);
      setCurrentStreak(0);
      setBestSessionStreak(0);
      setSessionXp(0);
      setElapsedSeconds(0);
      setCopiedLink(false);
      setCopiedRematch(false);
      questionStartRef.current = Date.now();
      setPhase('playing');
      trainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [scope, block, sessionLength, heartsEnabled, progress.failedQuestionIds],
  );

  const finalizeSession = useCallback(
    (finalAnswers: SessionAnswer[], finalXp: number, finalBestStreak: number, finalSeconds: number) => {
      const score = finalAnswers.filter((a) => a.isCorrect).length;
      const total = sessionQuestions.length;
      const missedIds = finalAnswers.filter((a) => !a.isCorrect).map((a) => a.questionId);
      const correctIds = finalAnswers.filter((a) => a.isCorrect).map((a) => a.questionId);
      const safeSeconds = Math.max(1, finalSeconds);

      const record: SessionRecord = {
        id: `ses-${Date.now()}`,
        dateIso: new Date().toISOString(),
        scope,
        block,
        score,
        total,
        xpEarned: finalXp,
        bestStreak: finalBestStreak,
        seconds: safeSeconds,
        heartsEnabled,
        challengerName: activeChallenge?.challenger,
        challengerScore: activeChallenge?.score,
        challengerSeconds: activeChallenge?.seconds,
        questionIds: sessionQuestions.map((q) => q.id),
        missedIds,
      };

      setProgress((prev) => applyCompletedSession(prev, record, correctIds));
      setPhase('summary');
    },
    [sessionQuestions, scope, block, heartsEnabled, activeChallenge],
  );

  const handleSelectOption = useCallback(
    (optionIdx: number) => {
      if (phase !== 'playing' || selectedOption !== null) return;
      const currentQuestion = sessionQuestions[currentIndex];
      if (!currentQuestion) return;

      const timeSpent = Math.max(1, Math.round((Date.now() - questionStartRef.current) / 1000));
      const isCorrect = optionIdx === currentQuestion.correctIndex;

      setSelectedOption(optionIdx);

      const nextStreak = isCorrect ? currentStreak + 1 : 0;
      const nextBestStreak = Math.max(bestSessionStreak, nextStreak);
      const xpGain = isCorrect ? 10 + Math.min(10, nextStreak * 2) : 2;
      const nextXp = sessionXp + xpGain;

      const updatedAnswers = [
        ...answers,
        {
          questionId: currentQuestion.id,
          selectedIndex: optionIdx,
          isCorrect,
          timeSpentSeconds: timeSpent,
        },
      ];

      setAnswers(updatedAnswers);
      setCurrentStreak(nextStreak);
      setBestSessionStreak(nextBestStreak);
      setSessionXp(nextXp);

      if (!isCorrect && heartsEnabled) {
        const nextHearts = Math.max(0, heartsLeft - 1);
        setHeartsLeft(nextHearts);
      }
    },
    [
      phase,
      selectedOption,
      sessionQuestions,
      currentIndex,
      currentStreak,
      bestSessionStreak,
      sessionXp,
      answers,
      heartsEnabled,
      heartsLeft,
    ],
  );

  const handleNextQuestion = useCallback(() => {
    if (phase !== 'playing' || selectedOption === null) return;

    if (heartsEnabled && heartsLeft <= 0 && currentIndex + 1 < sessionQuestions.length) {
      setPhase('out_of_hearts');
      return;
    }

    if (currentIndex + 1 >= sessionQuestions.length) {
      finalizeSession(answers, sessionXp, bestSessionStreak, elapsedSeconds);
      return;
    }

    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
    questionStartRef.current = Date.now();
  }, [
    phase,
    selectedOption,
    heartsEnabled,
    heartsLeft,
    currentIndex,
    sessionQuestions.length,
    finalizeSession,
    answers,
    sessionXp,
    bestSessionStreak,
    elapsedSeconds,
  ]);

  // Atajos de teclado (1-4 / A-D para responder y Enter para avanzar)
  useEffect(() => {
    if (phase !== 'playing') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (selectedOption === null) {
        if (['1', '2', '3', '4'].includes(e.key)) {
          e.preventDefault();
          handleSelectOption(Number(e.key) - 1);
        } else if (['a', 'b', 'c', 'd', 'A', 'B', 'C', 'D'].includes(e.key)) {
          e.preventDefault();
          handleSelectOption(e.key.toUpperCase().charCodeAt(0) - 65);
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleNextQuestion();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, selectedOption, handleSelectOption, handleNextQuestion]);

  const handleContinueFreePractice = () => {
    setHeartsEnabled(false);
    if (currentIndex + 1 >= sessionQuestions.length) {
      finalizeSession(answers, sessionXp, bestSessionStreak, elapsedSeconds);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
    questionStartRef.current = Date.now();
    setPhase('playing');
  };

  const sessionCorrectCount = useMemo(
    () => answers.filter((a) => a.isCorrect).length,
    [answers],
  );

  const currentChallengePayload: ChallengePayload | null = useMemo(() => {
    if (phase !== 'summary' || sessionQuestions.length === 0) return null;
    return {
      v: 1,
      id: `ch-${Date.now().toString(36)}`,
      challenger: progress.playerName.trim() || 'Opositor Madrid',
      scope,
      block,
      length: sessionLength,
      heartsEnabled,
      questionIds: sessionQuestions.map((q) => q.id),
      score: sessionCorrectCount,
      total: sessionQuestions.length,
      xp: sessionXp,
      bestStreak: bestSessionStreak,
      seconds: Math.max(1, elapsedSeconds),
      createdAt: Date.now(),
    };
  }, [
    phase,
    sessionQuestions,
    progress.playerName,
    scope,
    block,
    sessionLength,
    heartsEnabled,
    sessionCorrectCount,
    sessionXp,
    bestSessionStreak,
    elapsedSeconds,
  ]);

  const handleCopyChallenge = async (isRematch: boolean) => {
    if (!currentChallengePayload) return;
    const url = buildChallengeShareUrl(currentChallengePayload);
    try {
      await navigator.clipboard.writeText(url);
      if (isRematch) {
        setCopiedRematch(true);
        window.setTimeout(() => setCopiedRematch(false), 2500);
      } else {
        setCopiedLink(true);
        window.setTimeout(() => setCopiedLink(false), 2500);
      }
    } catch {
      // Fallback en navegadores sin permiso de portapapeles
      window.location.hash = `c=${url.split('#c=')[1] ?? ''}`;
    }
  };

  const duelVerdict = useMemo(() => {
    if (!activeChallenge || phase !== 'summary') return null;
    const myScore = sessionCorrectCount;
    const mySec = Math.max(1, elapsedSeconds);
    const oppScore = activeChallenge.score;
    const oppSec = activeChallenge.seconds;

    if (myScore > oppScore) {
      return {
        won: true,
        tie: false,
        headline: `¡Victoria frente a ${activeChallenge.challenger}!`,
        detail: `Has logrado ${myScore - oppScore} acierto(s) más en ${mySec} s.`,
      };
    }
    if (myScore < oppScore) {
      return {
        won: false,
        tie: false,
        headline: `${activeChallenge.challenger} mantiene la marca`,
        detail: `Te faltaron ${oppScore - myScore} acierto(s) para igualar su puntuación.`,
      };
    }
    if (mySec < oppSec) {
      return {
        won: true,
        tie: false,
        headline: `¡Victoria por velocidad frente a ${activeChallenge.challenger}!`,
        detail: `Mismos ${myScore} aciertos, pero ${oppSec - mySec} s más rápido.`,
      };
    }
    if (mySec > oppSec) {
      return {
        won: false,
        tie: false,
        headline: `${activeChallenge.challenger} gana por tiempo`,
        detail: `Empate a ${myScore} aciertos, pero fue ${mySec - oppSec} s más rápido.`,
      };
    }
    return {
      won: true,
      tie: true,
      headline: `Empate exacto con ${activeChallenge.challenger}`,
      detail: `Idéntica marca: ${myScore}/${sessionQuestions.length} en ${mySec} s.`,
    };
  }, [activeChallenge, phase, sessionCorrectCount, elapsedSeconds, sessionQuestions.length]);

  const currentQuestion = sessionQuestions[currentIndex];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Barra de navegación superior (3 zonas, 1 fila) */}
      <header className="print:hidden sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          <a
            href="#entrenador"
            className="font-display text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            BomberoMadridCue
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#entrenador"
              className="hover:text-indigo-800 transition-colors whitespace-nowrap shrink-0"
            >
              Entrenador
            </a>
            <a
              href="#repaso-y-notas"
              className="hover:text-indigo-800 transition-colors whitespace-nowrap shrink-0"
            >
              Repaso y Notas
            </a>
            <a
              href="#guia-oposicion"
              className="hover:text-indigo-800 transition-colors whitespace-nowrap shrink-0"
            >
              Guía Oposición
            </a>
            <a
              href="#preguntas-frecuentes"
              className="hover:text-indigo-800 transition-colors whitespace-nowrap shrink-0"
            >
              Preguntas
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => startSession()}
              className="rounded-lg bg-indigo-800 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-900 whitespace-nowrap shrink-0"
            >
              Iniciar test
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
        {/* Hero compacto con propuesta SEO + KPIs */}
        <section className="print:hidden space-y-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl space-y-2.5">
              <p className="text-xs font-semibold text-indigo-800">
                Ayuntamiento de Madrid · Comunidad de Madrid · {QUESTIONS.length} preguntas técnicas
              </p>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl text-balance">
                Entrenador de Test Bombero Ayuntamiento y Comunidad de Madrid con Retos
              </h1>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                Sesiones cortas estilo Duolingo con XP, racha, vidas opcionales y repaso automático
                de fallos. Envía el mismo test por WhatsApp para comparar aciertos y segundos y
                devolver revancha sin registro.
              </p>
            </div>
          </div>

          {/* Tira de progreso local del opositor */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-medium text-slate-500">XP acumulado · {currentRank.title}</p>
              <p className="mt-1 text-2xl font-extrabold text-emerald-700 tabular-nums">
                {progress.totalXp} XP
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500 tabular-nums">
                {nextRank
                  ? `Faltan ${nextRank.minXp - progress.totalXp} XP para ${nextRank.title}`
                  : 'Rango máximo alcanzado'}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-medium text-slate-500">Racha diaria</p>
              <p className="mt-1 text-2xl font-extrabold text-indigo-800 tabular-nums">
                {progress.dailyStreak} {progress.dailyStreak === 1 ? 'día' : 'días'}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500 tabular-nums">
                Mejor racha seguida: ×{progress.bestAnswerStreak}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-medium text-slate-500">Precisión histórica</p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900 tabular-nums">
                {globalAccuracy}%
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500 tabular-nums">
                {progress.totalCorrect}/{progress.totalAnswered} aciertos totales
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-medium text-slate-500">Cola de repaso</p>
              <p className="mt-1 text-2xl font-extrabold text-amber-700 tabular-nums">
                {progress.failedQuestionIds.length}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                {progress.failedQuestionIds.length > 0
                  ? 'Preguntas pendientes de dominar'
                  : 'Sin fallos acumulados'}
              </p>
            </div>
          </div>
        </section>

        {/* Banner de reto entrante (#c=...) */}
        {incomingChallenge && (
          <section
            aria-label="Reto recibido por enlace"
            className="print:hidden rounded-xl border border-amber-300 bg-amber-50 p-5 sm:p-6"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                  <Swords className="h-4 w-4 text-amber-700" aria-hidden="true" />
                  <span>Reto recibido por enlace directo</span>
                </div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  {incomingChallenge.challenger} te reta en {SCOPE_LABELS[incomingChallenge.scope]}{' '}
                  · {BLOCK_LABELS[incomingChallenge.block]}
                </h2>
                <p className="text-sm text-slate-700 tabular-nums">
                  Marca a batir: <strong>{incomingChallenge.score}/{incomingChallenge.total} aciertos</strong>{' '}
                  en <strong>{incomingChallenge.seconds} s</strong> · {incomingChallenge.xp} XP ·
                  Racha ×{incomingChallenge.bestStreak} ·{' '}
                  {incomingChallenge.heartsEnabled ? 'Con 3 vidas' : 'Práctica libre'}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => startSession(undefined, undefined, undefined, incomingChallenge)}
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-amber-700 whitespace-nowrap"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>Aceptar reto y jugar el mismo test</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIncomingChallenge(null);
                    if (window.location.hash.includes('c=')) {
                      window.history.replaceState(null, '', window.location.pathname);
                    }
                  }}
                  className="rounded-lg border border-amber-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-amber-900 hover:bg-amber-100 whitespace-nowrap"
                >
                  Descartar
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Área principal del Entrenador */}
        <section
          id="entrenador"
          ref={trainerRef}
          aria-labelledby="entrenador-heading"
          className="print:hidden rounded-xl border border-slate-200 bg-white p-5 sm:p-7 space-y-6"
        >
          {phase === 'setup' && (
            <div className="space-y-6">
              <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 id="entrenador-heading" className="text-xl font-bold text-slate-900">
                    Configura tu sesión de test
                  </h2>
                  <p className="text-sm text-slate-600">
                    Elige oposición, bloque temático y formato de ronda.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <label htmlFor="player-alias" className="text-xs font-semibold text-slate-700">
                    Tu alias para retos:
                  </label>
                  <input
                    id="player-alias"
                    type="text"
                    maxLength={32}
                    value={progress.playerName}
                    onChange={(e) =>
                      setProgress((prev) => ({
                        ...prev,
                        playerName: e.target.value,
                      }))
                    }
                    placeholder="Opositor Madrid"
                    className="w-44 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-900 focus:border-indigo-700 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Selectores de ámbito, bloque, longitud y vidas */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <p className="mb-2 text-xs font-semibold text-slate-700">
                      1. Ámbito de oposición
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {(['todos', 'ayuntamiento', 'comunidad'] as ScopeFilter[]).map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setScope(item)}
                          className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                            scope === item
                              ? 'border-indigo-800 bg-indigo-800 text-white'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white'
                          }`}
                        >
                          {SCOPE_LABELS[item]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 text-xs font-semibold text-slate-700">
                      2. Bloque temático o repaso
                    </p>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => setBlock('todos')}
                        className={`rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors ${
                          block === 'todos'
                            ? 'border-indigo-800 bg-indigo-50/80 text-indigo-950 font-semibold'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'
                        }`}
                      >
                        <span className="block font-semibold">Todos los bloques</span>
                        <span className="text-[11px] text-slate-500">
                          Mezcla equilibrada de los 4 bloques
                        </span>
                      </button>

                      <button
                        type="button"
                        disabled={progress.failedQuestionIds.length === 0}
                        onClick={() => setBlock('fallos')}
                        className={`rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors ${
                          block === 'fallos'
                            ? 'border-amber-600 bg-amber-50 text-amber-950 font-semibold'
                            : progress.failedQuestionIds.length === 0
                              ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400'
                              : 'border-amber-200 bg-amber-50/40 text-amber-900 hover:bg-amber-50'
                        }`}
                      >
                        <span className="block font-semibold tabular-nums">
                          Repasar fallos ({progress.failedQuestionIds.length})
                        </span>
                        <span className="text-[11px] text-slate-500">
                          {progress.failedQuestionIds.length > 0
                            ? 'Ataca únicamente preguntas falladas'
                            : 'Aún no tienes preguntas falladas'}
                        </span>
                      </button>

                      {BLOCKS.map((b) => (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => setBlock(b.id)}
                          className={`rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors ${
                            block === b.id
                              ? 'border-indigo-800 bg-indigo-50/80 text-indigo-950'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'
                          }`}
                        >
                          <span className="block font-semibold">{b.label}</span>
                          <span className="mt-0.5 line-clamp-1 text-[11px] text-slate-500">
                            {b.description}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between space-y-5 rounded-xl border border-slate-200 bg-slate-50/70 p-5">
                  <div className="space-y-4">
                    <div>
                      <p className="mb-2 text-xs font-semibold text-slate-700">
                        3. Longitud de sesión
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {([6, 8, 10] as SessionLength[]).map((len) => (
                          <button
                            key={len}
                            type="button"
                            onClick={() => setSessionLength(len)}
                            className={`rounded-lg border py-2 text-xs font-bold tabular-nums transition-colors ${
                              sessionLength === len
                                ? 'border-indigo-800 bg-indigo-800 text-white'
                                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            {len} preguntas
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="mb-2 text-xs font-semibold text-slate-700">
                        4. Modo de vidas (Estilo Duolingo)
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setHeartsEnabled(true)}
                          className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                            heartsEnabled
                              ? 'border-indigo-800 bg-indigo-800 text-white'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          3 vidas activas
                        </button>
                        <button
                          type="button"
                          onClick={() => setHeartsEnabled(false)}
                          className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                            !heartsEnabled
                              ? 'border-emerald-700 bg-emerald-700 text-white'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          Práctica libre
                        </button>
                      </div>
                      <p className="mt-1.5 text-[11px] text-slate-500">
                        {heartsEnabled
                          ? 'Si pierdes 3 vidas se pausa la ronda (puedes pasar a Práctica libre).'
                          : 'Responde toda la ronda sin límite de errores.'}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 border-t border-slate-200 pt-4">
                    <div className="flex items-center justify-between text-xs text-slate-600 tabular-nums">
                      <span>Preguntas disponibles en esta selección:</span>
                      <strong className="text-slate-900">{availablePoolCount}</strong>
                    </div>
                    <button
                      type="button"
                      onClick={() => startSession()}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-800 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-indigo-900"
                    >
                      <Play className="h-4 w-4" aria-hidden="true" />
                      <span>Empezar sesión ({Math.min(sessionLength, availablePoolCount)} preguntas)</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Esquema SVG en estado de preparación */}
              <BomberoMadridCueSvg
                totalQuestions={Math.min(sessionLength, Math.max(1, availablePoolCount))}
                currentIndex={0}
                answers={[]}
                streak={0}
                sessionXp={0}
                totalXp={progress.totalXp}
                elapsedSeconds={0}
                activeChallenge={incomingChallenge}
                isFinished={false}
              />
            </div>
          )}

          {phase === 'playing' && currentQuestion && (
            <div className="space-y-5">
              {/* Cabecera en vivo de la sesión */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-700 tabular-nums">
                  <span className="text-sm font-bold text-slate-900">
                    Pregunta {currentIndex + 1} de {sessionQuestions.length}
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-700">
                    <Clock className="h-3.5 w-3.5 text-indigo-800" aria-hidden="true" />
                    {formatDurationSeconds(elapsedSeconds)}
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1 text-amber-700">
                    <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                    Racha ×{currentStreak}
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1 text-emerald-700">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    +{sessionXp} XP
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  {heartsEnabled ? (
                    <div
                      className="flex items-center gap-1 text-xs font-semibold text-slate-700 tabular-nums"
                      aria-label={`Vidas restantes: ${heartsLeft} de ${MAX_HEARTS}`}
                    >
                      {Array.from({ length: MAX_HEARTS }).map((_, idx) => (
                        <Heart
                          key={idx}
                          className={`h-4 w-4 ${
                            idx < heartsLeft
                              ? 'fill-red-600 text-red-600'
                              : 'fill-slate-200 text-slate-300'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                      <span className="ml-1">{heartsLeft}/{MAX_HEARTS}</span>
                    </div>
                  ) : (
                    <span className="text-xs font-semibold text-emerald-700">
                      Práctica libre
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => setPhase('setup')}
                    className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                  >
                    Salir
                  </button>
                </div>
              </div>

              {/* Esquema SVG estático de ruta y duelo */}
              <BomberoMadridCueSvg
                totalQuestions={sessionQuestions.length}
                currentIndex={currentIndex}
                answers={answers}
                streak={currentStreak}
                sessionXp={sessionXp}
                totalXp={progress.totalXp}
                elapsedSeconds={elapsedSeconds}
                activeChallenge={activeChallenge}
                isFinished={false}
              />

              {/* Tarjeta de pregunta (metadata sin píldoras) */}
              <div className="space-y-4 pt-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-indigo-800">
                    {BLOCK_LABELS[currentQuestion.block]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {SCOPE_LABELS[currentQuestion.scope === 'ambos' ? 'todos' : currentQuestion.scope]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Dificultad {DIFFICULTY_LABELS[currentQuestion.difficulty]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentQuestion.refTag}</span>
                </div>

                <h2 className="text-lg font-bold leading-snug text-slate-900 sm:text-xl">
                  {currentQuestion.prompt}
                </h2>

                <div className="grid grid-cols-1 gap-2.5">
                  {currentQuestion.options.map((opt, idx) => {
                    const isAnswered = selectedOption !== null;
                    const isSelected = selectedOption === idx;
                    const isCorrectOption = idx === currentQuestion.correctIndex;

                    let cardStyle =
                      'border-slate-200 bg-white text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/40';
                    let letterStyle = 'border-slate-300 bg-slate-50 text-slate-700';

                    if (isAnswered) {
                      if (isCorrectOption) {
                        cardStyle = 'border-emerald-600 bg-emerald-50 text-emerald-950';
                        letterStyle = 'border-emerald-700 bg-emerald-700 text-white';
                      } else if (isSelected) {
                        cardStyle = 'border-red-500 bg-red-50 text-red-950';
                        letterStyle = 'border-red-600 bg-red-600 text-white';
                      } else {
                        cardStyle = 'border-slate-200 bg-slate-50/60 text-slate-500';
                        letterStyle = 'border-slate-200 bg-slate-100 text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleSelectOption(idx)}
                        className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 ${cardStyle}`}
                      >
                        <span
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-xs font-bold tabular-nums ${letterStyle}`}
                        >
                          {OPTION_LETTERS[idx]}
                        </span>
                        <span className="flex-1 leading-relaxed font-medium">{opt}</span>
                        {isAnswered && isCorrectOption && (
                          <CheckCircle2
                            className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                            aria-label="Respuesta correcta"
                          />
                        )}
                        {isAnswered && isSelected && !isCorrectOption && (
                          <XCircle
                            className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
                            aria-label="Respuesta incorrecta"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Explicación inmediata tras responder */}
                {selectedOption !== null && (
                  <div
                    role="status"
                    className={`rounded-xl border p-4 sm:p-5 space-y-3 ${
                      selectedOption === currentQuestion.correctIndex
                        ? 'border-emerald-200 bg-emerald-50/80'
                        : 'border-amber-200 bg-amber-50/80'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-sm font-bold">
                        {selectedOption === currentQuestion.correctIndex ? (
                          <>
                            <CheckCircle2 className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                            <span className="text-emerald-900">
                              ¡Correcto! Sumas XP y mantienes racha ×{currentStreak}
                            </span>
                          </>
                        ) : (
                          <>
                            <XCircle className="h-5 w-5 text-red-600" aria-hidden="true" />
                            <span className="text-red-900">
                              Incorrecto · Añadida a tu cola de repaso de fallos
                            </span>
                          </>
                        )}
                      </div>
                      <span className="text-xs font-medium text-slate-600">
                        Ref: {currentQuestion.refTag}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-slate-800">
                      {currentQuestion.explanation}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <p className="text-[11px] text-slate-500">
                        Atajo: pulsa <kbd className="rounded border border-slate-300 bg-white px-1.5 py-0.5 font-sans">Enter</kbd> para continuar
                      </p>
                      <button
                        type="button"
                        onClick={handleNextQuestion}
                        className="inline-flex items-center gap-2 rounded-lg bg-indigo-800 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-900 whitespace-nowrap"
                      >
                        <span>
                          {currentIndex + 1 >= sessionQuestions.length
                            ? 'Ver resumen y reto'
                            : heartsEnabled && heartsLeft <= 0
                              ? 'Revisar vidas'
                              : 'Siguiente pregunta'}
                        </span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {phase === 'out_of_hearts' && (
            <div className="mx-auto max-w-xl space-y-5 py-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-600">
                <Heart className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-extrabold text-slate-900">
                  Te quedaste sin vidas en esta ronda
                </h2>
                <p className="text-sm text-slate-600 tabular-nums">
                  Llevas {sessionCorrectCount} aciertos de {answers.length} respondidas en{' '}
                  {elapsedSeconds} s. Tus fallos ya están guardados para repaso.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleContinueFreePractice}
                  className="rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-800 whitespace-nowrap"
                >
                  Continuar en Práctica libre
                </button>
                <button
                  type="button"
                  onClick={() => finalizeSession(answers, sessionXp, bestSessionStreak, elapsedSeconds)}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
                >
                  Cerrar sesión y ver resumen
                </button>
                <button
                  type="button"
                  onClick={() => setPhase('setup')}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 whitespace-nowrap"
                >
                  Volver al menú
                </button>
              </div>
            </div>
          )}

          {phase === 'summary' && (
            <div className="space-y-6">
              <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-semibold text-emerald-700">
                    Sesión completada · {SCOPE_LABELS[scope]} · {BLOCK_LABELS[block]}
                  </p>
                  <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
                    Resumen de resultados y reto
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
                  >
                    <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Imprimir resumen</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPhase('setup')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-800 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-900 whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Nueva sesión</span>
                  </button>
                </div>
              </div>

              {/* Comparativa de duelo si se aceptó un reto #c=... */}
              {activeChallenge && duelVerdict && (
                <div
                  className={`rounded-xl border p-5 space-y-4 ${
                    duelVerdict.won
                      ? 'border-emerald-300 bg-emerald-50/70'
                      : 'border-amber-300 bg-amber-50/70'
                  }`}
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
                        <Trophy
                          className={`h-5 w-5 ${
                            duelVerdict.won ? 'text-emerald-700' : 'text-amber-700'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{duelVerdict.headline}</span>
                      </div>
                      <p className="mt-1 text-sm text-slate-700">{duelVerdict.detail}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 tabular-nums">
                    <div className="rounded-lg border border-slate-200 bg-white p-4">
                      <p className="text-xs font-semibold text-indigo-800">
                        Tu marca ({progress.playerName || 'Tú'})
                      </p>
                      <p className="mt-1 text-xl font-extrabold text-slate-900">
                        {sessionCorrectCount}/{sessionQuestions.length} aciertos ·{' '}
                        {Math.max(1, elapsedSeconds)} s
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600">
                        +{sessionXp} XP · Racha ×{bestSessionStreak}
                      </p>
                    </div>
                    <div className="rounded-lg border border-slate-200 bg-white p-4">
                      <p className="text-xs font-semibold text-amber-700">
                        Marca de {activeChallenge.challenger}
                      </p>
                      <p className="mt-1 text-xl font-extrabold text-slate-900">
                        {activeChallenge.score}/{activeChallenge.total} aciertos ·{' '}
                        {activeChallenge.seconds} s
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600">
                        {activeChallenge.xp} XP · Racha ×{activeChallenge.bestStreak}
                      </p>
                    </div>
                  </div>

                  {currentChallengePayload && (
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={buildWhatsAppChallengeUrl(
                          currentChallengePayload,
                          true,
                          activeChallenge.challenger,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-800 whitespace-nowrap"
                      >
                        <Share2 className="h-4 w-4" aria-hidden="true" />
                        <span>Enviar Revancha por WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyChallenge(true)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
                      >
                        {copiedRematch ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                            <span>Enlace de revancha copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copiar enlace de revancha</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* KPIs de sesión */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 tabular-nums">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs text-slate-500">Aciertos</p>
                  <p className="mt-1 text-2xl font-extrabold text-emerald-700">
                    {sessionCorrectCount}/{sessionQuestions.length}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs text-slate-500">Tiempo total</p>
                  <p className="mt-1 text-2xl font-extrabold text-slate-900">
                    {Math.max(1, elapsedSeconds)} s
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs text-slate-500">XP ganados</p>
                  <p className="mt-1 text-2xl font-extrabold text-indigo-800">+{sessionXp} XP</p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs text-slate-500">Mejor racha</p>
                  <p className="mt-1 text-2xl font-extrabold text-amber-700">
                    ×{bestSessionStreak}
                  </p>
                </div>
              </div>

              <BomberoMadridCueSvg
                totalQuestions={sessionQuestions.length}
                currentIndex={sessionQuestions.length - 1}
                answers={answers}
                streak={bestSessionStreak}
                sessionXp={sessionXp}
                totalXp={progress.totalXp}
                elapsedSeconds={Math.max(1, elapsedSeconds)}
                activeChallenge={activeChallenge}
                isFinished={true}
              />

              {/* Caja destacada para compartir reto por WhatsApp y enlace directo */}
              {currentChallengePayload && (
                <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-slate-900">
                      {activeChallenge
                        ? 'Lanza otro reto con este mismo test'
                        : 'Reta a un compañero a superar tu marca'}
                    </h3>
                    <p className="text-xs text-slate-700 tabular-nums">
                      El enlace #c=... incluye exactamente estas {sessionQuestions.length}{' '}
                      preguntas y tu marca ({sessionCorrectCount}/{sessionQuestions.length} en{' '}
                      {Math.max(1, elapsedSeconds)} s). Sin servidor ni registro.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <a
                      href={buildWhatsAppChallengeUrl(currentChallengePayload, false)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-800 whitespace-nowrap"
                    >
                      <Share2 className="h-4 w-4" aria-hidden="true" />
                      <span>Enviar reto por WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyChallenge(false)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-300 bg-white px-4 py-2.5 text-xs font-semibold text-indigo-900 hover:bg-indigo-100 whitespace-nowrap"
                    >
                      {copiedLink ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                          <span>Enlace copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copiar enlace directo</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Revisión pregunta por pregunta de la sesión */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-900">
                    Desglose técnico de la sesión
                  </h3>
                  {progress.failedQuestionIds.length > 0 && (
                    <button
                      type="button"
                      onClick={() => startSession(scope, 'fallos', 6, null)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-amber-700 whitespace-nowrap"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Repasar fallos ({progress.failedQuestionIds.length})</span>
                    </button>
                  )}
                </div>

                <div className="space-y-2.5">
                  {sessionQuestions.map((q, idx) => {
                    const ans = answers[idx];
                    const isOk = ans?.isCorrect;
                    return (
                      <div
                        key={q.id}
                        className="rounded-lg border border-slate-200 bg-slate-50/50 p-4 space-y-1.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="text-slate-500">
                            Pregunta {idx + 1} · {BLOCK_LABELS[q.block]} · {q.refTag}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 font-bold ${
                              isOk ? 'text-emerald-700' : 'text-red-700'
                            }`}
                          >
                            {isOk ? (
                              <>
                                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                Acierto
                              </>
                            ) : (
                              <>
                                <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                Fallo
                              </>
                            )}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-slate-900">{q.prompt}</p>
                        <p className="text-xs font-semibold text-emerald-800">
                          Correcta: {q.options[q.correctIndex]}
                        </p>
                        <p className="text-xs leading-relaxed text-slate-600">{q.explanation}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Contenedor publicitario Media.net 1 (entre entrenador y contenido editorial) */}
        <MediaNetAdSlot slotId="editorial-break" />

        {/* Panel de repaso de fallos, notas, JSON e impresión */}
        <ReviewAndDataPanel
          progress={progress}
          onUpdateNote={(questionId, note) =>
            setProgress((prev) => ({
              ...prev,
              notes: { ...prev.notes, [questionId]: note },
            }))
          }
          onUpdateGeneralNote={(generalNote) =>
            setProgress((prev) => ({ ...prev, generalNote }))
          }
          onRemoveFailedId={(questionId) =>
            setProgress((prev) => ({
              ...prev,
              failedQuestionIds: prev.failedQuestionIds.filter((id) => id !== questionId),
            }))
          }
          onStartFailedReview={() => startSession('todos', 'fallos', 8, null)}
          onImportProgress={(imported) => setProgress(imported)}
          onResetProgress={() => setProgress(createDefaultProgress())}
          onLoadChallengeInput={(raw) => {
            const decoded = decodeChallengeFromHash(raw);
            if (!decoded) return false;
            setIncomingChallenge(decoded);
            trainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return true;
          }}
        />

        {/* Sección editorial SEO, afiliación Amazon España y FAQ */}
        <EditorialSeoSection />

        {/* Contenedor publicitario Media.net 2 (final de página) */}
        <MediaNetAdSlot slotId="footer-break" />

        {/* Vista exclusiva para impresión en papel (@media print) */}
        <PrintSummaryView
          progress={progress}
          lastSessionQuestions={sessionQuestions}
          lastSessionAnswers={answers}
          lastSessionSeconds={elapsedSeconds}
          lastSessionXp={sessionXp}
          activeChallenge={activeChallenge}
        />
      </main>

      <footer className="print:hidden border-t border-slate-200 bg-white py-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            BomberoMadridCue · Entrenador gratuito para oposiciones a Bombero Ayuntamiento y
            Comunidad de Madrid ·{' '}
            <a
              href={CANONICAL_URL}
              className="font-medium text-indigo-800 hover:underline"
            >
              bomberomadridcue.bastelar.com
            </a>
          </p>
          <p>Progreso guardado en local · Retos sin servidor vía #c=...</p>
        </div>
      </footer>
    </div>
  );
}
