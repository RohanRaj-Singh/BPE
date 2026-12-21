export type PacingKey = 'full' | 'condensed';

export type SceneId =
  | 'business-challenge'
  | 'case-transformation'
  | 'case-results-bpe'
  | 'understanding-process'
  | 'discovery-findings'
  | 'as-is-models'
  | 'process-weaknesses'
  | 'analysis-prioritisation'
  | 'to-be-process'
  | 'automation-overview'
  | 'automation-workflow'
  | 'prototype-demo'
  | 'testing-verification'
  | 'what-improved'
  | 'conclusion';

export interface PacingPreset {
  key: PacingKey;
  label: string;
  hint: string;
  /** Total speaking target in seconds. Durations are time budgets, not auto-advance timers. */
  targetSeconds: number;
  sceneSeconds: Record<SceneId, number>;
}

/**
 * Two delivery budgets.
 * - full: 17 minutes (fits the "15–19 minutes if permitted" target).
 * - condensed: 10 minutes + 5 minutes Q&A (the original assignment brief).
 * Scene durations are speaking budgets shown in the presenter notes and pacing timer.
 * Navigation always stays presenter-controlled.
 */
export const PACING_PRESETS: Record<PacingKey, PacingPreset> = {
  full: {
    key: 'full',
    label: 'Full version',
    hint: '≈ 17 min · extended delivery',
    targetSeconds: 1020,
    sceneSeconds: {
      'business-challenge': 55,
      'case-transformation': 52,
      'case-results-bpe': 50,
      'understanding-process': 50,
      'discovery-findings': 58,
      'as-is-models': 120,
      'process-weaknesses': 62,
      'analysis-prioritisation': 62,
      'to-be-process': 105,
      'automation-overview': 55,
      'automation-workflow': 100,
      'prototype-demo': 70,
      'testing-verification': 49,
      'what-improved': 70,
      conclusion: 62,
    },
  },
  condensed: {
    key: 'condensed',
    label: '10-min version',
    hint: '10:00 talk + 5:00 Q&A',
    targetSeconds: 600,
    sceneSeconds: {
      'business-challenge': 34,
      'case-transformation': 32,
      'case-results-bpe': 30,
      'understanding-process': 30,
      'discovery-findings': 34,
      'as-is-models': 70,
      'process-weaknesses': 36,
      'analysis-prioritisation': 36,
      'to-be-process': 64,
      'automation-overview': 32,
      'automation-workflow': 58,
      'prototype-demo': 40,
      'testing-verification': 28,
      'what-improved': 42,
      conclusion: 34,
    },
  },
};

export const PACING_ORDER: PacingKey[] = ['full', 'condensed'];

export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.round(totalSeconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}
