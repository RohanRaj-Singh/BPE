/* Scene 10 — Actual prototype demonstration (hand-off scene, not a simulation).
 * The real n8n workflow is shown in its own interface. This content drives the
 * on-screen control room: demo checklist, timer, and fallback walkthrough. */

export interface DemoChecklistItem {
  id: string;
  n: string;
  title: string;
  detail: string;
  lookFor: string;
  time: string;
}

export const DEMO_CHECKLIST: DemoChecklistItem[] = [
  {
    id: 'webhook',
    n: '01',
    title: 'Lead intake webhook',
    detail: 'Open the BP-01 intake workflow and trigger it with a synthetic payload from the test form / webhook.',
    lookFor: 'Execution starts at the Webhook node; execution ID and received_at are visible.',
    time: '0:20',
  },
  {
    id: 'validate',
    n: '02',
    title: 'Validation & scoring',
    detail: 'Open the validation and scoring nodes for the successful run.',
    lookFor: 'Normalised email / phone, validation_status and the score reason (+2 / +1 / +1).',
    time: '0:25',
  },
  {
    id: 'duplicate',
    n: '03',
    title: 'Duplicate resolution',
    detail: 'Re-run with the returning lead payload that matches an existing lead in the register.',
    lookFor: 'Lookup match on normalised email / phone → duplicate_review task, no second accepted lead row.',
    time: '0:25',
  },
  {
    id: 'sheets',
    n: '04',
    title: 'Google Sheets integration',
    detail: 'Switch to the workbook: Leads and Follow_Up_Queue worksheets.',
    lookFor: 'New lead row with lead_id, score, priority_band, status; matching queue row with owner, task_type and due_at.',
    time: '0:30',
  },
  {
    id: 'reviewer',
    n: '05',
    title: 'Human reviewer notification',
    detail: 'Show the Gmail notification received by the assigned reviewer.',
    lookFor: 'An internal notification addressed to the reviewer — not an automated email to the prospect.',
    time: '0:20',
  },
  {
    id: 'errors',
    n: '06',
    title: 'Error handling',
    detail: 'Trigger the controlled failure case (invalid endpoint / API failure) and show recovery.',
    lookFor: 'Error_Log row with stage, message and retry count; recovery_status / error_recovery queue item.',
    time: '0:25',
  },
  {
    id: 'monitor',
    n: '07',
    title: 'Daily follow-up workflow',
    detail: 'Open the separate BP-02 monitoring workflow and execute it (or show its latest execution).',
    lookFor: 'Open overdue queue item → owner alert → queue row updated; bounded attempt limit respected.',
    time: '0:25',
  },
];

export interface FallbackStep {
  n: string;
  title: string;
  whatToSay: string;
  evidenceClass: string;
  status: 'awaiting-evidence';
}

/** Walkthrough blueprint used only when the live n8n environment is unavailable.
 * These are steps to narrate from verified evidence — not simulated execution results. */
export const FALLBACK_BLUEPRINT: FallbackStep[] = [
  {
    n: '01',
    title: 'Trigger',
    whatToSay: 'The intake workflow starts from the Webhook node when the website form posts a synthetic payload. Capture the execution ID.',
    evidenceClass: 'Synthetic workflow execution',
    status: 'awaiting-evidence',
  },
  {
    n: '02',
    title: 'Validate & score',
    whatToSay: 'Validation normalises email and phone, checks required fields, and scores +2 quote / sales contact, +1 product or requirement, +1 valid preferred contact method.',
    evidenceClass: 'Synthetic workflow execution',
    status: 'awaiting-evidence',
  },
  {
    n: '03',
    title: 'Duplicate & consent gates',
    whatToSay: 'A normalised match routes to duplicate_review with no new lead. Opt-out or unknown consent suppresses outreach before the register or notification steps.',
    evidenceClass: 'Synthetic workflow execution',
    status: 'awaiting-evidence',
  },
  {
    n: '04',
    title: 'Register & notify',
    whatToSay: 'An accepted lead is appended to Leads, a queue row is written to Follow_Up_Queue, and Gmail notifies the internal reviewer only.',
    evidenceClass: 'Synthetic workflow execution',
    status: 'awaiting-evidence',
  },
  {
    n: '05',
    title: 'Error recovery',
    whatToSay: 'A controlled API failure writes an Error_Log row, applies bounded retry where safe, and leaves an error_recovery item for a person.',
    evidenceClass: 'Actual HTTP webhook test',
    status: 'awaiting-evidence',
  },
  {
    n: '06',
    title: 'Daily monitor',
    whatToSay: 'The separate BP-02 workflow runs daily, flags open overdue queue items, notifies the owner and updates the queue row.',
    evidenceClass: 'Scheduled trigger verification',
    status: 'awaiting-evidence',
  },
];

export const DEMO_CONFIG = {
  /** Optional ≤ 3-minute backup recording URL (e.g. /demo/bpe-demo.mp4 or a hosted link). */
  backupVideoUrl: '',
  /** Optional verified screenshots: place files in public/evidence/ and list them here. */
  screenshots: [] as { src: string; caption: string }[],
  demoSeconds: 180,
};
