import {
  AlertTriangle,
  ArrowLeftRight,
  BrainCircuit,
  Clock,
  Copy,
  Layers,
  Search,
  type LucideIcon,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/* Scene 06 — Process Analysis content (report §10, §11)               */
/* All findings are hypotheses / qualitative judgements, not measured  */
/* Casio findings. No baseline KPI values exist.                        */
/* ------------------------------------------------------------------ */

export interface WasteItem {
  id: string;
  name: string;
  process: 'BP-01' | 'BP-02' | 'BP-01 / BP-02';
  manifestation: string;
  countermeasure: string;
  icon: LucideIcon;
}

export const SEVEN_WASTES: WasteItem[] = [
  {
    id: 'waiting',
    name: 'Waiting',
    process: 'BP-01 / BP-02',
    manifestation: 'A lead may wait between submission, ownership assignment and first response.',
    countermeasure: 'Capture submission and first-contact timestamps; trigger an owner notification and due date.',
    icon: Clock,
  },
  {
    id: 'defects',
    name: 'Defects & rework',
    process: 'BP-01',
    manifestation: 'Missing, invalid or inconsistent contact details may require clarification or correction.',
    countermeasure: 'Validate required fields and formats at capture; route uncertain records to human review.',
    icon: AlertTriangle,
  },
  {
    id: 'overprocessing',
    name: 'Overprocessing',
    process: 'BP-01 / BP-02',
    manifestation: 'The same lead details may be re-entered or checked repeatedly across channels.',
    countermeasure: 'Use one standardised lead register and update the existing row after duplicate review.',
    icon: Copy,
  },
  {
    id: 'motion',
    name: 'Motion & searching',
    process: 'BP-01 / BP-02',
    manifestation: 'Staff may search across inboxes, forms or files to find lead context.',
    countermeasure: 'Keep source, interest, consent, owner and next action together in the lead register.',
    icon: Search,
  },
  {
    id: 'handoffs',
    name: 'Transportation & handoffs',
    process: 'BP-02',
    manifestation: 'Lead details may pass between marketing and sales without clear ownership.',
    countermeasure: 'Assign an owner and make the handoff state explicit; notify the receiving person.',
    icon: ArrowLeftRight,
  },
  {
    id: 'inventory',
    name: 'Inventory',
    process: 'BP-02',
    manifestation: 'Unworked or stale leads can accumulate without a visible next action.',
    countermeasure: 'Use status, due date and overdue flags; review an ageing-lead queue.',
    icon: Layers,
  },
  {
    id: 'talent',
    name: 'Unused talent',
    process: 'BP-01 / BP-02',
    manifestation: 'Staff may spend time on repetitive entry and chasing rather than customer conversations.',
    countermeasure: 'Automate validation, duplicate screening and reminders while retaining human judgement.',
    icon: BrainCircuit,
  },
];

export interface WhyStep {
  level: number;
  question: string;
  cause: string;
}

export const FIVE_WHYS: WhyStep[] = [
  {
    level: 1,
    question: 'Why might a valid lead not receive timely follow-up?',
    cause: 'The lead may not be assigned a visible next action or owner.',
  },
  {
    level: 2,
    question: 'Why might there be no visible next action?',
    cause: 'The handoff may rely on a manual message, inbox check or individual reminder.',
  },
  {
    level: 3,
    question: 'Why might the handoff rely on manual action?',
    cause: 'Capture and follow-up may not share a consistent record and task trigger.',
  },
  {
    level: 4,
    question: 'Why might there be no consistent trigger?',
    cause: 'Required fields, ownership rules and follow-up status may not be standardised across channels.',
  },
  {
    level: 5,
    question: 'Why might standards not be consistently applied?',
    cause: 'Process governance, exception ownership and monitoring rules may be undefined or not embedded in the workflow.',
  },
];

export const ROOT_CAUSE = {
  problem: 'A valid lead does not receive a timely, traceable follow-up.',
  caveat: 'Hypothetical failure scenario used to structure discovery — not a documented Casio incident.',
  conclusion:
    'The underlying issue is more likely a process-control gap than an individual failure: standardised capture, explicit ownership, a recorded next action and exception monitoring.',
};

export interface MatrixItem {
  id: string;
  label: string;
  impactLabel: string;
  effortLabel: string;
  impact: number;
  effort: number;
  priority: string;
  reason: string;
  tone: 'cyan' | 'violet' | 'amber';
}

/** Coordinates: effort 0 (low) → 100 (high), impact 0 (low) → 100 (high). Qualitative only. */
export const MATRIX_ITEMS: MatrixItem[] = [
  {
    id: 'validation',
    label: 'Required-field validation',
    impactLabel: 'High',
    effortLabel: 'Low',
    impact: 88,
    effort: 14,
    priority: '1 · Quick win',
    reason: 'Prevents avoidable incomplete records at source.',
    tone: 'cyan',
  },
  {
    id: 'owner',
    label: 'Owner assignment + immediate notification',
    impactLabel: 'High',
    effortLabel: 'Low',
    impact: 74,
    effort: 18,
    priority: '1 · Quick win',
    reason: 'Makes responsibility and next action visible.',
    tone: 'cyan',
  },
  {
    id: 'reminders',
    label: 'Overdue follow-up reminders',
    impactLabel: 'High',
    effortLabel: 'Low–Medium',
    impact: 88,
    effort: 42,
    priority: '1 · Quick win',
    reason: 'Reduces dependence on memory and manual chasing.',
    tone: 'cyan',
  },
  {
    id: 'consent',
    label: 'Consent / opt-out gate + suppression',
    impactLabel: 'High',
    effortLabel: 'Medium',
    impact: 80,
    effort: 64,
    priority: '2 · Build next',
    reason: 'Protects customer preference and prevents inappropriate outreach.',
    tone: 'violet',
  },
  {
    id: 'duplicate',
    label: 'Duplicate detection + human review',
    impactLabel: 'Medium–High',
    effortLabel: 'Medium',
    impact: 60,
    effort: 56,
    priority: '2 · Build next',
    reason: 'Reduces duplicate records without unsafe automatic merging.',
    tone: 'violet',
  },
  {
    id: 'recovery',
    label: 'Error logging, bounded retry + manual fallback',
    impactLabel: 'High',
    effortLabel: 'Medium',
    impact: 70,
    effort: 78,
    priority: '2 · Build next',
    reason: 'Improves recoverability when Sheets / API actions fail.',
    tone: 'violet',
  },
  {
    id: 'advanced',
    label: 'Advanced scoring + multi-channel orchestration',
    impactLabel: 'Medium',
    effortLabel: 'High',
    impact: 34,
    effort: 86,
    priority: '3 · Defer',
    reason: 'Requires validated business rules, reliable data and channel permissions.',
    tone: 'amber',
  },
];

export interface KpiItem {
  id: string;
  process: 'BP-01' | 'BP-02';
  name: string;
  definition: string;
  source: string;
}

export const PROPOSED_KPIS: KpiItem[] = [
  {
    id: 'capture-completion',
    process: 'BP-01',
    name: 'Lead capture completion rate',
    definition: 'Valid lead records created ÷ total form submissions × 100.',
    source: 'Form and lead records in Google Sheets.',
  },
  {
    id: 'duplicate-rate',
    process: 'BP-01',
    name: 'Duplicate lead rate',
    definition: 'Submissions identified as duplicates ÷ total submissions × 100.',
    source: 'Google Sheets duplicate review log.',
  },
  {
    id: 'creation-time',
    process: 'BP-01',
    name: 'Lead creation time',
    definition: 'Elapsed time from form submission to lead record availability; report median and 90th percentile.',
    source: 'Submission timestamp and lead register created timestamp.',
  },
  {
    id: 'first-response',
    process: 'BP-02',
    name: 'First-response time',
    definition: 'Elapsed time from lead availability to first meaningful outbound contact; report median and 90th percentile.',
    source: 'Lead register activity timestamps.',
  },
  {
    id: 'followup-completion',
    process: 'BP-02',
    name: 'Follow-up completion rate',
    definition: 'Follow-up tasks completed by due date ÷ follow-up tasks due × 100.',
    source: 'Follow-up task records.',
  },
  {
    id: 'progression',
    process: 'BP-02',
    name: 'Lead progression rate',
    definition: 'Leads moved to agreed sales-ready / opportunity status ÷ leads entering nurture × 100.',
    source: 'Lead register status history.',
  },
];

export type AnalysisTabId = 'wastes' | 'whys' | 'matrix' | 'kpis';

export const ANALYSIS_TABS: {
  id: AnalysisTabId;
  label: string;
  kicker: string;
  takeaway: string;
  caveat: string;
}[] = [
  {
    id: 'wastes',
    label: 'Seven wastes',
    kicker: 'Lean lens · 7 waste points to investigate',
    takeaway: 'Waiting, rework and handoffs are the most direct targets for the redesign.',
    caveat: 'Plausible waste points in the reconstructed workflow — not verified observations of Casio operations.',
  },
  {
    id: 'whys',
    label: '5 Whys',
    kicker: 'Root-cause hypothesis chain',
    takeaway: 'The likely root cause is a process-control gap, not an individual failure.',
    caveat: 'Built on a hypothetical failure scenario to structure discovery. Validate with a real walkthrough and staff feedback.',
  },
  {
    id: 'matrix',
    label: 'Impact × Effort',
    kicker: 'Qualitative prioritisation of improvements',
    takeaway: 'Start with validation, ownership and overdue reminders — high impact, low effort.',
    caveat: 'Impact and effort are qualitative planning ratings (High / Medium / Low), not measured financial values.',
  },
  {
    id: 'kpis',
    label: 'Proposed KPIs',
    kicker: 'Measures to baseline with a business or prototype tests',
    takeaway: 'Every measure needs a baseline before any improvement claim can be made.',
    caveat: 'No Casio baseline values are available. Measure only in a controlled prototype test or with an authorised business.',
  },
];
