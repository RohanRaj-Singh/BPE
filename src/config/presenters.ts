import type { SceneId } from './timing';

export type PresenterKey = 'p1' | 'p2' | 'p3' | 'p4' | 'p5';
export type PresenterCount = 4 | 5;

export interface Speaker {
  id: PresenterKey;
  /** Label used in the UI, e.g. "Presenter 1". */
  label: string;
  /** Roll number from the report cover table. No member names were provided in the report. */
  roll: string;
  /** Descriptive role label as it appears in the report cover table. */
  memberLabel: string;
}

export const SPEAKERS: Speaker[] = [
  { id: 'p1', label: 'Presenter 1', roll: 'BSEF23M039', memberLabel: 'Group Leader' },
  { id: 'p2', label: 'Presenter 2', roll: 'BSEF23M009', memberLabel: 'Member 2' },
  { id: 'p3', label: 'Presenter 3', roll: 'BSEF23M014', memberLabel: 'Member 3' },
  { id: 'p4', label: 'Presenter 4', roll: 'BSEF23M036', memberLabel: 'Member 4' },
  { id: 'p5', label: 'Presenter 5', roll: 'BSEF23M029', memberLabel: 'Member 5' },
];

export const GROUP_ROLES: { role: string; roll: string }[] = [
  { role: 'Group Leader', roll: 'BSEF23M039' },
  { role: 'Member 2', roll: 'BSEF23M009' },
  { role: 'Member 3', roll: 'BSEF23M014' },
  { role: 'Member 4', roll: 'BSEF23M036' },
  { role: 'Member 5', roll: 'BSEF23M029' },
];

/**
 * Speaking allocation for the final 15-scene deck.
 * Five presenters: exactly three consecutive scenes each.
 * Four presenters: later scenes are redistributed to Presenter 4; Presenter 5's roll number
 * remains listed on the closing scene as a group member.
 */
export const SCENE_SPEAKERS: Record<PresenterCount, Record<SceneId, PresenterKey>> = {
  5: {
    'business-challenge': 'p1',
    'case-transformation': 'p1',
    'case-results-bpe': 'p1',
    'understanding-process': 'p2',
    'discovery-findings': 'p2',
    'as-is-models': 'p2',
    'process-weaknesses': 'p3',
    'analysis-prioritisation': 'p3',
    'to-be-process': 'p3',
    'automation-overview': 'p4',
    'automation-workflow': 'p4',
    'prototype-demo': 'p4',
    'testing-verification': 'p5',
    'what-improved': 'p5',
    conclusion: 'p5',
  },
  4: {
    'business-challenge': 'p1',
    'case-transformation': 'p1',
    'case-results-bpe': 'p1',
    'understanding-process': 'p2',
    'discovery-findings': 'p2',
    'as-is-models': 'p2',
    'process-weaknesses': 'p3',
    'analysis-prioritisation': 'p3',
    'to-be-process': 'p3',
    'automation-overview': 'p3',
    'automation-workflow': 'p4',
    'prototype-demo': 'p4',
    'testing-verification': 'p4',
    'what-improved': 'p4',
    conclusion: 'p4',
  },
};

export function getSpeaker(presenterKey: PresenterKey): Speaker {
  return SPEAKERS.find((s) => s.id === presenterKey) ?? SPEAKERS[0];
}
