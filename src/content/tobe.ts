/* Scene 07 — TO-BE process design (report §12, §13.3–13.4; brief Scene 07). */

export type TobeTone = 'input' | 'automated' | 'decision' | 'human' | 'data' | 'schedule';

export interface TobeStage {
  id: string;
  label: string;
  type: TobeTone;
  typeLabel: string;
  capability: string;
  /** Reconstructed AS-IS weakness / manual practice this stage replaces. */
  from: string;
  /** TO-BE behaviour. */
  to: string;
  detail: string;
  bullets: string[];
  implemented: string;
}

export const TOBE_LEGEND: { tone: TobeTone; label: string }[] = [
  { tone: 'input', label: 'Input / capture' },
  { tone: 'automated', label: 'Automated task' },
  { tone: 'decision', label: 'Decision point' },
  { tone: 'human', label: 'Human task' },
  { tone: 'data', label: 'Data store' },
  { tone: 'schedule', label: 'Scheduled trigger' },
];

/** The reconstructed "before" chain that the redesign sweep replaces. */
export const AS_IS_CHAIN: { label: string; mapsTo: string }[] = [
  { label: 'Scattered inquiries across touchpoints', mapsTo: 'capture' },
  { label: 'Manual completeness checks', mapsTo: 'validate' },
  { label: 'No systematic duplicate check', mapsTo: 'duplicate' },
  { label: 'Permission unclear before outreach', mapsTo: 'consent' },
  { label: 'Records re-entered across inboxes', mapsTo: 'register' },
  { label: 'Handoffs depend on inbox checks', mapsTo: 'notify' },
  { label: 'Follow-up relies on memory', mapsTo: 'monitor' },
];

export const TOBE_STAGES: TobeStage[] = [
  {
    id: 'capture',
    label: 'Structured capture',
    type: 'input',
    typeLabel: 'Customer input',
    capability: 'Improved information capture',
    from: 'Scattered inquiries across touchpoints',
    to: 'One structured inquiry form',
    detail:
      'The prospect submits a web inquiry carrying structured context: identity, contact channels, product interest, requirement, preferred contact method and an explicit consent state.',
    bullets: [
      'Required name plus at least one usable contact channel',
      'Consent captured explicitly: yes / no / unknown — missing is unknown',
      'Source, product interest and requirement captured once, with a submission timestamp',
    ],
    implemented: 'Website form → n8n Webhook ("Lead intake")',
  },
  {
    id: 'validate',
    label: 'Validate & normalise',
    type: 'automated',
    typeLabel: 'Automated · n8n',
    capability: 'Automated validation',
    from: 'Manual completeness checks',
    to: 'Rule-based validation at source',
    detail:
      'n8n trims strings, normalises email and phone and checks required fields before anything is registered. Original submitted values are preserved for audit.',
    bullets: [
      'Required fields and contact format checked in the workflow',
      'email_original / email_normalized and phone_original / phone_normalized stored separately',
      'Invalid submission → logged or returned for correction; no incomplete lead row',
    ],
    implemented: 'Edit Fields — Normalize · IF — Required Fields · Code — Score',
  },
  {
    id: 'duplicate',
    label: 'Duplicate check',
    type: 'decision',
    typeLabel: 'Automated lookup + human decision',
    capability: 'Duplicate detection',
    from: 'No systematic duplicate check',
    to: 'Exact normalised lookup, human review on a match',
    detail:
      'The workflow reads existing Leads rows and searches for an exact normalised email or phone match. A likely duplicate never creates a blind second lead and is never auto-merged.',
    bullets: [
      'Exact normalised lookup only — no fuzzy matching or automatic merge',
      'Match → Follow_Up_Queue row with task_type = duplicate_review',
      'Uncertain matches stay with a human reviewer',
    ],
    implemented: 'Google Sheets — Lookup Lead · IF — Duplicate Candidate',
  },
  {
    id: 'consent',
    label: 'Consent & opt-out gate',
    type: 'decision',
    typeLabel: 'Hard decision gate',
    capability: 'Consent handling',
    from: 'Permission unclear before outreach',
    to: 'Hard consent gate before any outreach',
    detail:
      'opt_out = TRUE or a consent_status other than yes blocks outreach. Priority scoring can never override this gate, and missing or unknown consent is not treated as permission.',
    bullets: [
      'Unknown consent → outreach suppressed until resolved',
      'Opt-out overrides the score and any notification to the prospect',
      'priority_band = suppressed is driven by eligibility, not by a low score',
    ],
    implemented: 'IF — Permission Gate',
  },
  {
    id: 'register',
    label: 'Register & score',
    type: 'data',
    typeLabel: 'Automated write → Google Sheets',
    capability: 'Centralised registration · Lead prioritisation',
    from: 'Records re-entered across inboxes',
    to: 'One lead register with an explainable score',
    detail:
      'An accepted lead is appended once to the Google Sheets lead register. The transparent score is stored with its reason: +2 quote or sales-contact request, +1 product or requirement, +1 valid preferred contact method.',
    bullets: [
      'Score ≥ 2 → high_review · score 0–1 → standard',
      'Leads worksheet holds status, consent, priority_score, priority_band, owner and next action',
      'Google Sheets is a lightweight lead register — not a full CRM',
    ],
    implemented: 'Google Sheets — Append Lead · Code / Edit Fields — Score',
  },
  {
    id: 'notify',
    label: 'Queue & notify reviewer',
    type: 'automated',
    typeLabel: 'Automated · internal only',
    capability: 'Human reviewer notification',
    from: 'Handoffs depend on inbox checks',
    to: 'Owned queue task + internal Gmail alert',
    detail:
      'A Follow_Up_Queue item is created — human_approval for a high-priority lead, follow_up for standard — and a Gmail notification goes to the assigned human reviewer only.',
    bullets: [
      'Gmail notifies the internal reviewer — it is not a prospect marketing message',
      'Queue task records task_type, owner, due_at and queue_status',
      'n8n sends no automated customer email on either path',
    ],
    implemented: 'Google Sheets — Append Queue Item · Gmail — reviewer notification',
  },
  {
    id: 'review',
    label: 'Human review & decision',
    type: 'human',
    typeLabel: 'Human-in-the-loop',
    capability: 'Human judgement',
    from: 'Reactive, inconsistent handling',
    to: 'Accountable human decision',
    detail:
      'A person reviews the lead, confirms the next action and approves any permitted communication. Qualification, conversion, complaints and sensitive requests remain human decisions.',
    bullets: [
      'Humans handle uncertain duplicate matches, complaints and sensitive requests',
      'Any customer communication happens only after approval and where consent and channel rules allow',
      'Final sales qualification and conversion decisions are not automated',
    ],
    implemented: 'Follow_Up_Queue review → decision / reviewed_by / reviewed_at recorded',
  },
  {
    id: 'monitor',
    label: 'Daily follow-up monitor',
    type: 'schedule',
    typeLabel: 'Scheduled · separate workflow',
    capability: 'Follow-up monitoring',
    from: 'Follow-up relies on memory',
    to: 'Scheduled overdue watch & escalation',
    detail:
      'A separate n8n workflow runs daily: it reads open Follow_Up_Queue items, flags those past their due date and notifies the owner. Follow-up stops at the configured attempt limit.',
    bullets: [
      'Daily schedule trigger on the BP-02 monitoring workflow',
      'Overdue open items → owner notification and updated queue status',
      'Bounded attempt limit; final outcome recorded by the human owner',
    ],
    implemented: 'n8n Schedule Trigger → Read queue → IF overdue → Gmail owner alert → update row',
  },
];

export const TOBE_DURATIONS: number[] = [2300, 1900, 3300, 3300, 3600, 3600, 3400, 3400, 3400, 2600];
