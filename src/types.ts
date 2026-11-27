export type QuestionScope = 'ambos' | 'ayuntamiento' | 'comunidad';
export type ScopeFilter = 'todos' | 'ayuntamiento' | 'comunidad';

export type BlockId =
  | 'organizacion'
  | 'fuego_hidraulica'
  | 'rescate_mpp'
  | 'prevencion_normativa';

export type BlockFilter = 'todos' | BlockId | 'fallos';

export type SessionLength = 6 | 8 | 10;

export interface Question {
  id: string;
  scope: QuestionScope;
  block: BlockId;
  difficulty: 1 | 2 | 3;
  refTag: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface SessionAnswer {
  questionId: string;
  selectedIndex: number;
  isCorrect: boolean;
  timeSpentSeconds: number;
}

export interface ChallengePayload {
  v: 1;
  id: string;
  challenger: string;
  scope: ScopeFilter;
  block: BlockFilter;
  length: SessionLength;
  heartsEnabled: boolean;
  questionIds: string[];
  score: number;
  total: number;
  xp: number;
  bestStreak: number;
  seconds: number;
  createdAt: number;
}

export interface SessionRecord {
  id: string;
  dateIso: string;
  scope: ScopeFilter;
  block: BlockFilter;
  score: number;
  total: number;
  xpEarned: number;
  bestStreak: number;
  seconds: number;
  heartsEnabled: boolean;
  challengerName?: string;
  challengerScore?: number;
  challengerSeconds?: number;
  questionIds: string[];
  missedIds: string[];
}

export interface UserProgressState {
  version: 1;
  playerName: string;
  totalXp: number;
  dailyStreak: number;
  lastActiveDate: string | null;
  bestAnswerStreak: number;
  totalAnswered: number;
  totalCorrect: number;
  failedQuestionIds: string[];
  notes: Record<string, string>;
  generalNote: string;
  history: SessionRecord[];
}
