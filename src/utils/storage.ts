import { QUESTIONS_BY_ID } from '../data/questions';
import { SessionRecord, UserProgressState } from '../types';

const STORAGE_KEY = 'bomberomadridcue_state_v1';

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayIsoDate(): string {
  const now = new Date();
  now.setDate(now.getDate() - 1);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createDefaultProgress(): UserProgressState {
  return {
    version: 1,
    playerName: 'Opositor Madrid',
    totalXp: 0,
    dailyStreak: 0,
    lastActiveDate: null,
    bestAnswerStreak: 0,
    totalAnswered: 0,
    totalCorrect: 0,
    failedQuestionIds: [],
    notes: {},
    generalNote: '',
    history: [],
  };
}

function sanitizeProgress(raw: unknown): UserProgressState {
  const base = createDefaultProgress();
  if (!raw || typeof raw !== 'object') return base;
  const obj = raw as Partial<UserProgressState>;

  const failedSet = new Set<string>();
  if (Array.isArray(obj.failedQuestionIds)) {
    for (const id of obj.failedQuestionIds) {
      if (typeof id === 'string' && QUESTIONS_BY_ID[id]) {
        failedSet.add(id);
      }
    }
  }

  const notes: Record<string, string> = {};
  if (obj.notes && typeof obj.notes === 'object') {
    for (const [k, v] of Object.entries(obj.notes)) {
      if (typeof k === 'string' && typeof v === 'string' && QUESTIONS_BY_ID[k] && v.trim()) {
        notes[k] = v.slice(0, 1200);
      }
    }
  }

  const history: SessionRecord[] = Array.isArray(obj.history)
    ? obj.history
        .filter(
          (item): item is SessionRecord =>
            Boolean(item) &&
            typeof item === 'object' &&
            typeof item.id === 'string' &&
            typeof item.score === 'number' &&
            typeof item.total === 'number',
        )
        .slice(0, 25)
    : [];

  return {
    version: 1,
    playerName:
      typeof obj.playerName === 'string' && obj.playerName.trim()
        ? obj.playerName.trim().slice(0, 32)
        : base.playerName,
    totalXp: typeof obj.totalXp === 'number' && obj.totalXp >= 0 ? Math.round(obj.totalXp) : 0,
    dailyStreak:
      typeof obj.dailyStreak === 'number' && obj.dailyStreak >= 0 ? Math.round(obj.dailyStreak) : 0,
    lastActiveDate: typeof obj.lastActiveDate === 'string' ? obj.lastActiveDate : null,
    bestAnswerStreak:
      typeof obj.bestAnswerStreak === 'number' && obj.bestAnswerStreak >= 0
        ? Math.round(obj.bestAnswerStreak)
        : 0,
    totalAnswered:
      typeof obj.totalAnswered === 'number' && obj.totalAnswered >= 0
        ? Math.round(obj.totalAnswered)
        : 0,
    totalCorrect:
      typeof obj.totalCorrect === 'number' && obj.totalCorrect >= 0
        ? Math.round(obj.totalCorrect)
        : 0,
    failedQuestionIds: Array.from(failedSet),
    notes,
    generalNote: typeof obj.generalNote === 'string' ? obj.generalNote.slice(0, 4000) : '',
    history,
  };
}

export function loadProgress(): UserProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    return sanitizeProgress(JSON.parse(raw));
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(state: UserProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Silenciar errores de cuota en navegación privada
  }
}

export function applyCompletedSession(
  prev: UserProgressState,
  record: SessionRecord,
  correctIdsInSession: string[],
): UserProgressState {
  const today = getTodayIsoDate();
  const yesterday = getYesterdayIsoDate();

  let nextDailyStreak = prev.dailyStreak;
  if (prev.lastActiveDate === today) {
    nextDailyStreak = Math.max(1, prev.dailyStreak);
  } else if (prev.lastActiveDate === yesterday) {
    nextDailyStreak = prev.dailyStreak + 1;
  } else {
    nextDailyStreak = 1;
  }

  const failedSet = new Set(prev.failedQuestionIds);
  for (const id of correctIdsInSession) {
    failedSet.delete(id);
  }
  for (const id of record.missedIds) {
    failedSet.add(id);
  }

  return {
    ...prev,
    totalXp: prev.totalXp + record.xpEarned,
    dailyStreak: nextDailyStreak,
    lastActiveDate: today,
    bestAnswerStreak: Math.max(prev.bestAnswerStreak, record.bestStreak),
    totalAnswered: prev.totalAnswered + record.total,
    totalCorrect: prev.totalCorrect + record.score,
    failedQuestionIds: Array.from(failedSet),
    history: [record, ...prev.history].slice(0, 25),
  };
}

export function exportProgressToJson(state: UserProgressState): string {
  return JSON.stringify(state, null, 2);
}

export function parseImportedProgressJson(rawText: string): UserProgressState | null {
  try {
    const parsed = JSON.parse(rawText);
    if (!parsed || typeof parsed !== 'object') return null;
    if (typeof parsed.totalXp !== 'number' && !Array.isArray(parsed.failedQuestionIds)) {
      return null;
    }
    return sanitizeProgress(parsed);
  } catch {
    return null;
  }
}
