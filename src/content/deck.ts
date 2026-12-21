import type { SceneId } from '../config/timing';

export interface SceneMeta {
  id: SceneId;
  /** Zero-based scene index. */
  index: number;
  /** Display number, e.g. "01". */
  num: string;
  /** Short section label used in chrome and navigation. */
  section: string;
  /** Full scene title used in the navigation, notes, and aria announcements. */
  title: string;
  /** Compact label used in the scene rail. */
  short: string;
}

export const SCENES: SceneMeta[] = [
  { id: 'business-challenge', index: 0, num: '01', section: 'Presenter 1 · Case study', title: 'The business challenge', short: 'Challenge' },
  { id: 'case-transformation', index: 1, num: '02', section: 'Presenter 1 · Case study', title: 'The transformation', short: 'Transformation' },
  { id: 'case-results-bpe', index: 2, num: '03', section: 'Presenter 1 · Case study', title: 'The results and the BPE connection', short: 'Results → BPE' },

  { id: 'understanding-process', index: 3, num: '04', section: 'Presenter 2 · Discovery', title: 'Understanding the business process', short: 'Process scope' },
  { id: 'discovery-findings', index: 4, num: '05', section: 'Presenter 2 · Discovery', title: 'Process discovery and findings', short: 'Discovery' },
  { id: 'as-is-models', index: 5, num: '06', section: 'Presenter 2 · Discovery', title: 'AS-IS BPMN models', short: 'AS-IS BPMN' },

  { id: 'process-weaknesses', index: 6, num: '07', section: 'Presenter 3 · Analysis & redesign', title: 'What is wrong with the existing process?', short: 'Weaknesses' },
  { id: 'analysis-prioritisation', index: 7, num: '08', section: 'Presenter 3 · Analysis & redesign', title: 'Process analysis and prioritisation', short: 'Prioritisation' },
  { id: 'to-be-process', index: 8, num: '09', section: 'Presenter 3 · Analysis & redesign', title: 'The TO-BE process', short: 'TO-BE BPMN' },

  { id: 'automation-overview', index: 9, num: '10', section: 'Presenter 4 · Automation', title: 'From process design to automation', short: 'Automation map' },
  { id: 'automation-workflow', index: 10, num: '11', section: 'Presenter 4 · Automation', title: 'Inside the automation workflow', short: 'Inside n8n' },
  { id: 'prototype-demo', index: 11, num: '12', section: 'Presenter 4 · Automation', title: 'Working prototype demonstration', short: 'Prototype demo' },

  { id: 'testing-verification', index: 12, num: '13', section: 'Presenter 5 · Testing & close', title: 'Testing and verification', short: 'Testing' },
  { id: 'what-improved', index: 13, num: '14', section: 'Presenter 5 · Testing & close', title: 'What improved and what remains', short: 'Improved / remains' },
  { id: 'conclusion', index: 14, num: '15', section: 'Presenter 5 · Testing & close', title: 'Conclusion', short: 'Conclusion' },
];

export function getScene(id: SceneId): SceneMeta {
  const found = SCENES.find((s) => s.id === id);
  if (!found) throw new Error(`Unknown scene id: ${id}`);
  return found;
}

export function sceneIndexFromHash(): number {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return 0;
  const byId = SCENES.findIndex((s) => s.id === raw);
  if (byId >= 0) return byId;
  const n = Number(raw);
  if (Number.isFinite(n) && n >= 1 && n <= SCENES.length) return n - 1;
  return 0;
}
