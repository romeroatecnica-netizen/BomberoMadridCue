import React from 'react';
import { BLOCK_LABELS, getRankForXp, SCOPE_LABELS } from '../data/catalog';
import { QUESTIONS_BY_ID } from '../data/questions';
import { ChallengePayload, Question, SessionAnswer, UserProgressState } from '../types';

interface PrintSummaryViewProps {
  progress: UserProgressState;
  lastSessionQuestions: Question[];
  lastSessionAnswers: SessionAnswer[];
  lastSessionSeconds: number;
  lastSessionXp: number;
  activeChallenge: ChallengePayload | null;
}

export const PrintSummaryView: React.FC<PrintSummaryViewProps> = ({
  progress,
  lastSessionQuestions,
  lastSessionAnswers,
  lastSessionSeconds,
  lastSessionXp,
  activeChallenge,
}) => {
  const rank = getRankForXp(progress.totalXp);
  const failedQuestions = progress.failedQuestionIds
    .map((id) => QUESTIONS_BY_ID[id])
    .filter(Boolean);

  const sessionCorrect = lastSessionAnswers.filter((a) => a.isCorrect).length;

  return (
    <section className="hidden print:block space-y-6 text-slate-900">
      <div className="border-b border-slate-300 pb-4">
        <div className="flex items-baseline justify-between">
          <h1 className="text-xl font-bold">
            BomberoMadridCue — Ficha de Sesión y Repaso de Fallos
          </h1>
          <span className="text-xs text-slate-600">
            {new Date().toLocaleDateString('es-ES')}
          </span>
        </div>
        <p className="mt-1 text-xs text-slate-600">
          Opositor: <strong>{progress.playerName}</strong> · Rango: <strong>{rank.title}</strong>{' '}
          · XP total: <strong className="tabular-nums">{progress.totalXp}</strong> · Racha diaria:{' '}
          <strong className="tabular-nums">{progress.dailyStreak} días</strong>
        </p>
      </div>

      {lastSessionAnswers.length > 0 && (
        <div className="print-clean-card rounded-lg border border-slate-300 p-4 space-y-2">
          <h2 className="text-base font-bold">Resumen de la última sesión</h2>
          <p className="text-sm tabular-nums">
            Aciertos: <strong>{sessionCorrect}/{lastSessionQuestions.length}</strong> · Tiempo:{' '}
            <strong>{lastSessionSeconds} s</strong> · XP ganados:{' '}
            <strong>+{lastSessionXp} XP</strong>
          </p>
          {activeChallenge && (
            <p className="text-sm tabular-nums">
              Comparativa reto contra {activeChallenge.challenger}: Marca rival{' '}
              {activeChallenge.score}/{activeChallenge.total} en {activeChallenge.seconds} s.
            </p>
          )}
        </div>
      )}

      {lastSessionQuestions.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-base font-bold">Preguntas de la sesión actual</h2>
          {lastSessionQuestions.map((q, idx) => {
            const ans = lastSessionAnswers[idx];
            return (
              <div
                key={q.id}
                className="print-clean-card rounded-lg border border-slate-300 p-3 space-y-1"
              >
                <p className="text-xs text-slate-600">
                  Pregunta {idx + 1} · {BLOCK_LABELS[q.block]} · {q.refTag} ·{' '}
                  {ans ? (ans.isCorrect ? 'ACIERTO' : 'FALLO') : 'SIN RESPONDER'}
                </p>
                <p className="text-sm font-semibold">{q.prompt}</p>
                <p className="text-xs">
                  <strong>Correcta:</strong> {q.options[q.correctIndex]}
                </p>
                <p className="text-xs text-slate-700">{q.explanation}</p>
                {progress.notes[q.id] && (
                  <p className="text-xs italic text-slate-700">
                    Nota personal: {progress.notes[q.id]}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {failedQuestions.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-base font-bold">
            Cola completa de fallos guardados ({failedQuestions.length})
          </h2>
          {failedQuestions.map((q) => (
            <div
              key={`print-fail-${q.id}`}
              className="print-clean-card rounded-lg border border-slate-300 p-3 space-y-1"
            >
              <p className="text-xs text-slate-600">
                {BLOCK_LABELS[q.block]} · {SCOPE_LABELS[q.scope === 'ambos' ? 'todos' : q.scope]} ·{' '}
                {q.refTag}
              </p>
              <p className="text-sm font-semibold">{q.prompt}</p>
              <p className="text-xs">
                <strong>Respuesta correcta:</strong> {q.options[q.correctIndex]}
              </p>
              <p className="text-xs text-slate-700">{q.explanation}</p>
              {progress.notes[q.id] && (
                <p className="text-xs italic text-slate-700">Nota: {progress.notes[q.id]}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {progress.generalNote.trim() && (
        <div className="print-clean-card rounded-lg border border-slate-300 p-4">
          <h2 className="text-base font-bold">Cuaderno personal</h2>
          <p className="mt-1 whitespace-pre-wrap text-xs text-slate-800">
            {progress.generalNote}
          </p>
        </div>
      )}
    </section>
  );
};
