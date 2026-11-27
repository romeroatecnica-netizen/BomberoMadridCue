import React from 'react';
import { getRankForXp } from '../data/catalog';
import { ChallengePayload, SessionAnswer } from '../types';

interface BomberoMadridCueSvgProps {
  totalQuestions: number;
  currentIndex: number;
  answers: SessionAnswer[];
  streak: number;
  sessionXp: number;
  totalXp: number;
  elapsedSeconds: number;
  activeChallenge: ChallengePayload | null;
  isFinished: boolean;
}

export const BomberoMadridCueSvg: React.FC<BomberoMadridCueSvgProps> = ({
  totalQuestions,
  currentIndex,
  answers,
  streak,
  sessionXp,
  totalXp,
  elapsedSeconds,
  activeChallenge,
  isFinished,
}) => {
  const safeTotal = Math.max(1, totalQuestions);
  const rank = getRankForXp(totalXp + sessionXp);
  const correctCount = answers.filter((a) => a.isCorrect).length;
  const answeredCount = answers.length;

  const width = 760;
  const height = activeChallenge ? 168 : 126;
  const trackStartX = 56;
  const trackEndX = 704;
  const spanX = safeTotal > 1 ? (trackEndX - trackStartX) / (safeTotal - 1) : 0;

  const myTrackY = activeChallenge ? 62 : 66;
  const challengerTrackY = 124;

  const getNodeX = (idx: number) =>
    safeTotal === 1 ? (trackStartX + trackEndX) / 2 : trackStartX + idx * spanX;

  const progressRatio = isFinished
    ? 1
    : Math.min(1, Math.max(0, currentIndex / Math.max(1, safeTotal - 1)));
  const activeLineEndX =
    safeTotal === 1
      ? trackEndX
      : trackStartX + progressRatio * (trackEndX - trackStartX);

  const challengerRatio = activeChallenge
    ? Math.min(1, activeChallenge.score / Math.max(1, activeChallenge.total))
    : 0;
  const challengerEndX = trackStartX + challengerRatio * (trackEndX - trackStartX);

  return (
    <div className="w-full rounded-xl border border-slate-200 bg-white p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        <div className="flex items-center gap-2 font-medium text-slate-800">
          <span>
            {activeChallenge
              ? `Duelo directo contra ${activeChallenge.challenger}`
              : 'Ruta de entrenamiento y progreso'}
          </span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span className="text-indigo-800 font-semibold">Rango: {rank.title}</span>
        </div>
        <div className="flex items-center gap-3 tabular-nums text-slate-600">
          <span>
            Aciertos: <strong className="text-emerald-700">{correctCount}</strong>/{answeredCount}
          </span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span>
            Racha: <strong className="text-amber-700">×{streak}</strong>
          </span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span>
            Tiempo: <strong className="text-slate-900">{elapsedSeconds} s</strong>
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={
          activeChallenge
            ? `Esquema de duelo: ${correctCount} aciertos en ${elapsedSeconds} segundos frente a ${activeChallenge.score} aciertos en ${activeChallenge.seconds} segundos de ${activeChallenge.challenger}`
            : `Esquema de ruta de entrenamiento: pregunta ${Math.min(currentIndex + 1, safeTotal)} de ${safeTotal}, ${correctCount} aciertos`
        }
        className="w-full h-auto select-none"
      >
        <rect
          x="1"
          y="1"
          width={width - 2}
          height={height - 2}
          rx="10"
          fill="#F8FAFC"
          stroke="#E2E8F0"
          strokeWidth="1"
        />

        {/* Etiqueta superior de pista propia */}
        <text
          x={trackStartX}
          y={activeChallenge ? 32 : 34}
          fill="#1E293B"
          fontSize="12"
          fontWeight="600"
          fontFamily="'Plus Jakarta Sans', 'Inter', sans-serif"
        >
          {activeChallenge
            ? `Tu recorrido · ${correctCount}/${safeTotal} aciertos (${elapsedSeconds} s)`
            : `Estaciones del simulacro · ${Math.round((answeredCount / safeTotal) * 100)}% completado`}
        </text>

        <text
          x={trackEndX}
          y={activeChallenge ? 32 : 34}
          textAnchor="end"
          fill="#059669"
          fontSize="12"
          fontWeight="700"
          fontFamily="'Inter', sans-serif"
        >
          +{sessionXp} XP
        </text>

        {/* Línea base de ruta */}
        <line
          x1={trackStartX}
          y1={myTrackY}
          x2={trackEndX}
          y2={myTrackY}
          stroke="#CBD5E1"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Línea de avance */}
        <line
          x1={trackStartX}
          y1={myTrackY}
          x2={activeLineEndX}
          y2={myTrackY}
          stroke="#1E40AF"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Nodos de pregunta 1..N */}
        {Array.from({ length: safeTotal }).map((_, idx) => {
          const cx = getNodeX(idx);
          const ans = answers[idx];
          const isCurrent = !isFinished && idx === currentIndex;

          let fill = '#FFFFFF';
          let stroke = '#94A3B8';
          let textFill = '#475569';
          let radius = 13;

          if (ans) {
            if (ans.isCorrect) {
              fill = '#059669';
              stroke = '#059669';
              textFill = '#FFFFFF';
            } else {
              fill = '#D97706';
              stroke = '#D97706';
              textFill = '#FFFFFF';
            }
          } else if (isCurrent) {
            fill = '#1E40AF';
            stroke = '#1E40AF';
            textFill = '#FFFFFF';
            radius = 15;
          }

          return (
            <g key={idx}>
              {isCurrent && (
                <circle
                  cx={cx}
                  cy={myTrackY}
                  r={20}
                  fill="none"
                  stroke="#93C5FD"
                  strokeWidth="2"
                />
              )}
              <circle
                cx={cx}
                cy={myTrackY}
                r={radius}
                fill={fill}
                stroke={stroke}
                strokeWidth="2"
              />
              <text
                x={cx}
                y={myTrackY + 4}
                textAnchor="middle"
                fill={textFill}
                fontSize="11"
                fontWeight="700"
                fontFamily="'Inter', sans-serif"
              >
                {idx + 1}
              </text>
            </g>
          );
        })}

        {/* Pista paralela del retador cuando hay duelo #c=... */}
        {activeChallenge && (
          <g>
            <text
              x={trackStartX}
              y={102}
              fill="#92400E"
              fontSize="12"
              fontWeight="600"
              fontFamily="'Plus Jakarta Sans', 'Inter', sans-serif"
            >
              Marca a batir ({activeChallenge.challenger}) · {activeChallenge.score}/
              {activeChallenge.total} aciertos en {activeChallenge.seconds} s
            </text>
            <text
              x={trackEndX}
              y={102}
              textAnchor="end"
              fill="#B45309"
              fontSize="11"
              fontWeight="600"
              fontFamily="'Inter', sans-serif"
            >
              Racha ×{activeChallenge.bestStreak} · {activeChallenge.xp} XP
            </text>

            <line
              x1={trackStartX}
              y1={challengerTrackY}
              x2={trackEndX}
              y2={challengerTrackY}
              stroke="#E2E8F0"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <line
              x1={trackStartX}
              y1={challengerTrackY}
              x2={challengerEndX}
              y2={challengerTrackY}
              stroke="#D97706"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <circle
              cx={challengerEndX}
              cy={challengerTrackY}
              r="7"
              fill="#D97706"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
          </g>
        )}

        {/* Leyenda compacta inferior en modo solo */}
        {!activeChallenge && (
          <g fontSize="11" fill="#475569" fontFamily="'Inter', sans-serif">
            <circle cx={trackStartX + 5} cy={104} r="4" fill="#059669" />
            <text x={trackStartX + 14} y={108}>
              Acierto
            </text>
            <circle cx={trackStartX + 80} cy={104} r="4" fill="#D97706" />
            <text x={trackStartX + 89} y={108}>
              Fallo (a repaso)
            </text>
            <circle cx={trackStartX + 195} cy={104} r="4" fill="#1E40AF" />
            <text x={trackStartX + 204} y={108}>
              En curso
            </text>
            <circle cx={trackStartX + 275} cy={104} r="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
            <text x={trackStartX + 284} y={108}>
              Pendiente
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
