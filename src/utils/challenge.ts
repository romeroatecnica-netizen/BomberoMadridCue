import { CANONICAL_URL } from '../config/seo';
import { BLOCK_LABELS, SCOPE_LABELS } from '../data/catalog';
import { QUESTIONS, QUESTIONS_BY_ID } from '../data/questions';
import { BlockFilter, ChallengePayload, Question, ScopeFilter, SessionLength } from '../types';

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function deterministicShuffle<T>(items: T[], seedInput: string): T[] {
  const copy = [...items];
  const rand = mulberry32(hashString(seedInput));
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function filterQuestions(
  scope: ScopeFilter,
  block: BlockFilter,
  failedIds: string[],
): Question[] {
  if (block === 'fallos') {
    const failedSet = new Set(failedIds);
    const failedPool = QUESTIONS.filter((q) => failedSet.has(q.id));
    if (scope === 'todos') {
      return failedPool;
    }
    const scoped = failedPool.filter((q) => q.scope === scope || q.scope === 'ambos');
    return scoped.length > 0 ? scoped : failedPool;
  }

  return QUESTIONS.filter((q) => {
    const matchesScope = scope === 'todos' || q.scope === scope || q.scope === 'ambos';
    const matchesBlock = block === 'todos' || q.block === block;
    return matchesScope && matchesBlock;
  });
}

export function selectSessionQuestions(
  scope: ScopeFilter,
  block: BlockFilter,
  length: SessionLength,
  failedIds: string[],
  seedSalt: string,
): Question[] {
  let pool = filterQuestions(scope, block, failedIds);
  if (pool.length === 0) {
    pool = filterQuestions('todos', 'todos', failedIds);
  }
  const shuffled = deterministicShuffle(pool, `${scope}:${block}:${seedSalt}`);
  return shuffled.slice(0, Math.min(length, shuffled.length));
}

export function resolveQuestionsByIds(ids: string[]): Question[] {
  return ids.map((id) => QUESTIONS_BY_ID[id]).filter((q): q is Question => Boolean(q));
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(b64url: string): string {
  const base64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
  const pad = base64.length % 4 === 0 ? '' : '='.repeat(4 - (base64.length % 4));
  const binary = atob(base64 + pad);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeChallengeToken(payload: ChallengePayload): string {
  return toBase64Url(JSON.stringify(payload));
}

export function decodeChallengeFromHash(hashOrUrl: string): ChallengePayload | null {
  try {
    const clean = hashOrUrl.trim();
    const match = clean.match(/#?c=([A-Za-z0-9\-_]+)/);
    const token = match ? match[1] : clean.startsWith('eyJ') ? clean : null;
    if (!token) return null;

    const parsed = JSON.parse(fromBase64Url(token)) as Partial<ChallengePayload>;
    if (
      parsed.v !== 1 ||
      typeof parsed.id !== 'string' ||
      typeof parsed.challenger !== 'string' ||
      !Array.isArray(parsed.questionIds) ||
      parsed.questionIds.length === 0 ||
      typeof parsed.score !== 'number' ||
      typeof parsed.total !== 'number' ||
      typeof parsed.seconds !== 'number'
    ) {
      return null;
    }

    const validQuestions = resolveQuestionsByIds(parsed.questionIds);
    if (validQuestions.length === 0) return null;

    return {
      v: 1,
      id: parsed.id.slice(0, 24),
      challenger: parsed.challenger.trim().slice(0, 32) || 'Compañero/a',
      scope: parsed.scope === 'ayuntamiento' || parsed.scope === 'comunidad' ? parsed.scope : 'todos',
      block:
        parsed.block === 'organizacion' ||
        parsed.block === 'fuego_hidraulica' ||
        parsed.block === 'rescate_mpp' ||
        parsed.block === 'prevencion_normativa' ||
        parsed.block === 'fallos'
          ? parsed.block
          : 'todos',
      length: parsed.length === 6 || parsed.length === 8 || parsed.length === 10 ? parsed.length : 8,
      heartsEnabled: Boolean(parsed.heartsEnabled),
      questionIds: validQuestions.map((q) => q.id),
      score: Math.max(0, Math.min(validQuestions.length, Math.round(parsed.score))),
      total: validQuestions.length,
      xp: typeof parsed.xp === 'number' ? Math.max(0, Math.round(parsed.xp)) : 0,
      bestStreak: typeof parsed.bestStreak === 'number' ? Math.max(0, Math.round(parsed.bestStreak)) : 0,
      seconds: Math.max(1, Math.round(parsed.seconds)),
      createdAt: typeof parsed.createdAt === 'number' ? parsed.createdAt : Date.now(),
    };
  } catch {
    return null;
  }
}

export function buildChallengeShareUrl(payload: ChallengePayload): string {
  const token = encodeChallengeToken(payload);
  return `${CANONICAL_URL}#c=${token}`;
}

export function buildWhatsAppChallengeUrl(
  payload: ChallengePayload,
  isRematch: boolean,
  previousChallenger?: string,
): string {
  const shareUrl = buildChallengeShareUrl(payload);
  const scopeText = SCOPE_LABELS[payload.scope];
  const blockText = BLOCK_LABELS[payload.block];

  const text = isRematch
    ? `🔥 ¡REVANCHA en BomberoMadridCue! ${previousChallenger ? `(${previousChallenger}) ` : ''}He sacado ${payload.score}/${payload.total} aciertos en ${payload.seconds} s (${payload.xp} XP, racha ×${payload.bestStreak}) en ${scopeText} · ${blockText}. ¿Superas mi marca en el mismo test? ${shareUrl}`
    : `🚒 Te reto en BomberoMadridCue (${scopeText} · ${blockText}): hice ${payload.score}/${payload.total} aciertos en ${payload.seconds} s (${payload.xp} XP, racha ×${payload.bestStreak}). Juega exactamente el mismo test y compárame tus aciertos y segundos: ${shareUrl}`;

  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function formatDurationSeconds(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
