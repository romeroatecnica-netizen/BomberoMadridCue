import React, { useRef, useState } from 'react';
import {
  Download,
  Upload,
  Printer,
  Trash2,
  RotateCcw,
  CheckCircle2,
  Link2,
  FileText,
} from 'lucide-react';
import { BLOCK_LABELS, SCOPE_LABELS } from '../data/catalog';
import { QUESTIONS_BY_ID } from '../data/questions';
import { UserProgressState } from '../types';
import { exportProgressToJson, parseImportedProgressJson } from '../utils/storage';

interface ReviewAndDataPanelProps {
  progress: UserProgressState;
  onUpdateNote: (questionId: string, note: string) => void;
  onUpdateGeneralNote: (note: string) => void;
  onRemoveFailedId: (questionId: string) => void;
  onStartFailedReview: () => void;
  onImportProgress: (imported: UserProgressState) => void;
  onResetProgress: () => void;
  onLoadChallengeInput: (raw: string) => boolean;
}

export const ReviewAndDataPanel: React.FC<ReviewAndDataPanelProps> = ({
  progress,
  onUpdateNote,
  onUpdateGeneralNote,
  onRemoveFailedId,
  onStartFailedReview,
  onImportProgress,
  onResetProgress,
  onLoadChallengeInput,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [challengeInput, setChallengeInput] = useState('');

  const failedQuestions = progress.failedQuestionIds
    .map((id) => QUESTIONS_BY_ID[id])
    .filter(Boolean);

  const handleExport = () => {
    const json = exportProgressToJson(progress);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const dateStr = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `bomberomadridcue-progreso-${dateStr}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setStatusMsg({ type: 'ok', text: 'Copia de seguridad JSON descargada.' });
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      const parsed = parseImportedProgressJson(content);
      if (!parsed) {
        setStatusMsg({
          type: 'err',
          text: 'El archivo JSON no tiene un formato válido de BomberoMadridCue.',
        });
      } else {
        onImportProgress(parsed);
        setStatusMsg({
          type: 'ok',
          text: `Progreso restaurado (${parsed.totalXp} XP, ${parsed.failedQuestionIds.length} fallos en cola).`,
        });
      }
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    };
    reader.readAsText(file);
  };

  const handleChallengeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!challengeInput.trim()) return;
    const ok = onLoadChallengeInput(challengeInput);
    if (ok) {
      setChallengeInput('');
      setStatusMsg({ type: 'ok', text: 'Reto cargado correctamente en la parte superior.' });
    } else {
      setStatusMsg({
        type: 'err',
        text: 'No se encontró un código de reto #c=... válido en el texto pegado.',
      });
    }
  };

  return (
    <section
      id="repaso-y-notas"
      aria-labelledby="repaso-notas-heading"
      className="print:hidden space-y-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
    >
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id="repaso-notas-heading" className="text-xl font-bold tracking-tight text-slate-900">
            Repaso de fallos, notas y copia local JSON
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Gestiona tu cola de errores, apunta reglas mnemotécnicas e imprime tus fichas en papel.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Imprimir repaso</span>
          </button>

          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-800 hover:bg-indigo-100 whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Exportar JSON</span>
          </button>

          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap">
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Importar JSON</span>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportFile}
              className="sr-only"
            />
          </label>
        </div>
      </div>

      {statusMsg && (
        <div
          role="status"
          className={`rounded-lg border px-4 py-2.5 text-xs font-medium ${
            statusMsg.type === 'ok'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-red-200 bg-red-50 text-red-900'
          }`}
        >
          {statusMsg.text}
        </div>
      )}

      {/* Pegar enlace o mensaje de reto recibido por WhatsApp */}
      <form
        onSubmit={handleChallengeSubmit}
        className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-slate-50/70 p-4 sm:flex-row sm:items-center"
      >
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 shrink-0">
          <Link2 className="h-4 w-4 text-amber-700" aria-hidden="true" />
          <span>¿Tienes un enlace de reto?</span>
        </div>
        <input
          type="text"
          value={challengeInput}
          onChange={(e) => setChallengeInput(e.target.value)}
          placeholder="Pega aquí la URL o mensaje de WhatsApp con #c=..."
          aria-label="Pegar enlace o código de reto"
          className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-700 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-lg bg-amber-600 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-700 whitespace-nowrap shrink-0"
        >
          Abrir reto
        </button>
      </form>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Cola de fallos para repaso */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 tabular-nums">
              Preguntas falladas para repaso ({failedQuestions.length})
            </h3>
            {failedQuestions.length > 0 && (
              <button
                type="button"
                onClick={onStartFailedReview}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-amber-700 whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Repasar fallos ahora</span>
              </button>
            )}
          </div>

          {failedQuestions.length === 0 ? (
            <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-6 text-center">
              <CheckCircle2 className="mx-auto h-7 w-7 text-emerald-600" aria-hidden="true" />
              <p className="mt-2 text-sm font-semibold text-slate-800">
                No tienes preguntas pendientes de repaso
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Cuando falles una pregunta durante un test aparecerá aquí con su explicación y un
                campo para tus notas.
              </p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
              {failedQuestions.map((q) => (
                <article
                  key={q.id}
                  className="rounded-lg border border-slate-200 bg-slate-50/50 p-4 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <span>
                      {BLOCK_LABELS[q.block]} · {SCOPE_LABELS[q.scope === 'ambos' ? 'todos' : q.scope]} ·{' '}
                      {q.refTag}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemoveFailedId(q.id)}
                      className="text-xs font-medium text-emerald-700 hover:underline whitespace-nowrap"
                    >
                      Marcar como dominada
                    </button>
                  </div>
                  <p className="text-sm font-semibold text-slate-900">{q.prompt}</p>
                  <p className="text-xs font-semibold text-emerald-800">
                    Respuesta correcta: {q.options[q.correctIndex]}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-600">{q.explanation}</p>
                  <div className="pt-1">
                    <label className="sr-only" htmlFor={`note-${q.id}`}>
                      Nota personal para {q.id}
                    </label>
                    <input
                      id={`note-${q.id}`}
                      type="text"
                      value={progress.notes[q.id] ?? ''}
                      onChange={(e) => onUpdateNote(q.id, e.target.value)}
                      placeholder="Añadir nota rápida o regla mnemotécnica..."
                      className="w-full rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-indigo-700 focus:outline-none"
                    />
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Bloc de notas general + historial reciente */}
        <div className="lg:col-span-5 space-y-5">
          <div>
            <label
              htmlFor="general-study-note"
              className="flex items-center gap-1.5 text-base font-bold text-slate-900"
            >
              <FileText className="h-4 w-4 text-indigo-800" aria-hidden="true" />
              <span>Cuaderno rápido del opositor</span>
            </label>
            <textarea
              id="general-study-note"
              rows={4}
              value={progress.generalNote}
              onChange={(e) => onUpdateGeneralNote(e.target.value)}
              placeholder="Anota fórmulas de pérdida de carga, artículos de la Ley 22/2006, alturas de columna seca o marcas de físicas..."
              className="mt-2 w-full rounded-lg border border-slate-300 bg-slate-50/50 p-3 text-xs leading-relaxed text-slate-800 placeholder:text-slate-400 focus:border-indigo-700 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900">Últimas sesiones y duelos</h3>
            {progress.history.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">
                Aún no has completado ninguna sesión en este navegador.
              </p>
            ) : (
              <div className="mt-2 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-slate-50/40">
                {progress.history.slice(0, 5).map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-slate-800">
                        {BLOCK_LABELS[item.block]}
                        {item.challengerName ? ` · Duelo vs ${item.challengerName}` : ''}
                      </p>
                      <p className="text-slate-500">
                        {new Date(item.dateIso).toLocaleDateString('es-ES')} ·{' '}
                        {SCOPE_LABELS[item.scope]}
                      </p>
                    </div>
                    <div className="text-right tabular-nums shrink-0">
                      <p className="font-bold text-slate-900">
                        {item.score}/{item.total} ({item.seconds} s)
                      </p>
                      <p className="text-emerald-700 font-medium">+{item.xpEarned} XP</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-red-700"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reiniciar progreso local</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-red-700">¿Borrar todo?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                    setStatusMsg({ type: 'ok', text: 'Progreso local restablecido a cero.' });
                  }}
                  className="rounded bg-red-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-red-700"
                >
                  Confirmar
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancelar
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
