/**
 * 健康實作手冊 — content model for #skills.
 *
 * One skill = one thing a reader can do with their hands today. Every skill has the same
 * parts, so a reader who has learned one page can use all of them: anatomy figure, steps,
 * a look-up table, common mistakes, when to get help, and one check question.
 */
import type { SkillSourceId } from './sources';

export type SkillGroupId = 'emergency' | 'body' | 'home' | 'fitness';

export type SkillId =
  | 'cpr' | 'choking' | 'bleeding' | 'burn' | 'heat' | 'anaphylaxis' | 'seizure'
  | 'teeth' | 'eye' | 'ear' | 'skin' | 'foot' | 'pelvic' | 'hands'
  | 'medicine' | 'inhaler' | 'glucose' | 'fever'
  | 'fitness';

export interface SkillPart {
  /** Marker number drawn on the figure; matches the array order (1-based). */
  name: string;
  role: string;
}

export interface SkillStep {
  title: string;
  detail: string;
}

export interface SkillMistake {
  wrong: string;
  right: string;
}

export interface SkillQuiz {
  question: string;
  options: string[];
  answer: number;
  why: string;
}

export interface TimerPhase {
  label: string;
  seconds: number;
}

export interface SkillTimer {
  title: string;
  hint: string;
  phases: TimerPhase[];
}

export type SkillTool = 'metronome' | 'amsler' | 'medcard' | 'fitness' | 'noise' | 'glucose' | 'fever';

export interface Skill {
  id: SkillId;
  group: SkillGroupId;
  title: string;
  /** Short name for cards and navigation chips. */
  short: string;
  /** The one sentence to remember. */
  answer: string;
  why: string;
  /** Life-threatening skills put 119 at the very top of the page. */
  emergency?: string;
  figureTitle: string;
  parts: SkillPart[];
  steps: SkillStep[];
  table: { caption: string; head: string[]; rows: string[][] };
  mistakes: SkillMistake[];
  /** Stop self-care and get help. */
  flags: string[];
  quiz: SkillQuiz;
  /** A drill the reader can finish today. */
  drill: string;
  /** Days until the page suggests practising again. */
  refreshDays: number;
  timer?: SkillTimer;
  tool?: SkillTool;
  /** What the evidence does not settle, or how sources differ. */
  caveat: string;
  sources: SkillSourceId[];
  related: { label: string; hash: string }[];
  keywords: string;
}
