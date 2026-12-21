/* Scene 08 — Automation architecture (report §13.1–13.4; project brief Scene 08).
 * Two workflows are shown: A = BP-01 lead intake, B = BP-02 daily follow-up monitor.
 * Coordinates live in a 1080 × 640 SVG viewBox. */

export type ArchWorkflow = 'intake' | 'monitor';

export type ArchKind =
  | 'input'
  | 'trigger'
  | 'logic'
  | 'lookup'
  | 'decision'
  | 'store'
  | 'notify'
  | 'branch'
  | 'schedule';

export interface ArchDetails {
  does: string;
  receives: string;
  decides: string;
  outputs: string;
  implementation: string;
  caution?: string;
}

export interface ArchNode {
  id: string;
  workflow: ArchWorkflow;
  kind: ArchKind;
  kindLabel: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  w: number;
  h: number;
  shape?: 'box' | 'diamond';
  tone?: 'cyan' | 'violet' | 'amber' | 'rose' | 'mint' | 'electric';
  details: ArchDetails;
}

export type ArchEdgeTone = 'main' | 'amber' | 'rose' | 'mint';

export interface ArchEdge {
  id: string;
  workflow: ArchWorkflow;
  from: string;
  to: string;
  tone: ArchEdgeTone;
  label?: string;
  points: [number, number][];
}

export const ARCH_NODES: ArchNode[] = [
  /* ------------------------- Workflow A · BP-01 intake ------------------------- */
  {
    id: 'form',
    workflow: 'intake',
    kind: 'input',
    kindLabel: 'Input source',
    label: 'Website form',
    sub: 'Structured inquiry',
    x: 68,
    y: 122,
    w: 126,
    h: 86,
    tone: 'electric',
    details: {
      does: 'Collects the prospect’s inquiry on the website and sends it to the n8n webhook.',
      receives: 'Name, email, phone, product interest, requirement, preferred contact method and consent choice entered by the visitor.',
      decides: 'No routing logic lives here. The workflow treats every submission as untrusted until validated.',
      outputs: 'JSON payload posted to the n8n webhook, carrying an event or submission identifier where available.',
      implementation: 'External lead-capture form (prototype input source). Synthetic or masked data only.',
    },
  },
  {
    id: 'webhook',
    workflow: 'intake',
    kind: 'trigger',
    kindLabel: 'Workflow trigger',
    label: 'Webhook',
    sub: 'POST · n8n trigger',
    x: 218,
    y: 122,
    w: 126,
    h: 86,
    tone: 'cyan',
    details: {
      does: 'Starts the BP-01 intake workflow for each incoming form submission.',
      receives: 'The JSON form payload over HTTP POST.',
      decides: 'Accepts the submission; captures received_at and the execution ID.',
      outputs: 'A workflow execution and a simple accepted / rejected HTTP response to the caller.',
      implementation: 'n8n Webhook trigger — “Lead Intake”. Test URL and expected JSON schema are recorded in the build checklist.',
    },
  },
  {
    id: 'validate',
    workflow: 'intake',
    kind: 'logic',
    kindLabel: 'Validation · scoring',
    label: 'Validate & score',
    sub: 'Normalise · score',
    x: 368,
    y: 122,
    w: 126,
    h: 86,
    tone: 'cyan',
    details: {
      does: 'Normalises the payload, validates required fields and contact format, then calculates the explainable priority score.',
      receives: 'Raw webhook body: name, email, phone, product / requirement, preferred contact method, consent and opt-out.',
      decides: 'Valid? Needs a name plus at least one usable contact channel. Score: +2 quote / sales-contact request, +1 product or requirement, +1 valid preferred contact method.',
      outputs: 'Normalised payload with original values preserved, validation_status, priority_score and the score reason.',
      implementation: 'n8n Edit Fields (Normalize), IF (Required Fields) and a Code or Edit Fields scoring step.',
      caution: 'Invalid input is not inserted as an accepted lead — it is logged / rejected or routed for correction.',
    },
  },
  {
    id: 'duplicate',
    workflow: 'intake',
    kind: 'lookup',
    kindLabel: 'Register lookup',
    label: 'Duplicate check',
    sub: 'Exact normalised lookup',
    x: 518,
    y: 122,
    w: 126,
    h: 86,
    tone: 'amber',
    details: {
      does: 'Reads the Leads worksheet and looks for an exact normalised email or phone match before any append.',
      receives: 'email_normalized and phone_normalized, with the original submitted values kept for audit.',
      decides: 'Match found? A likely duplicate is routed to human review — never fuzzy-matched or auto-merged.',
      outputs: 'No match → continue to the consent gate and registration. Match → duplicate-review item for a human.',
      implementation: 'n8n Google Sheets node — lookup rows in Leads; IF node on the lookup result.',
    },
  },
  {
    id: 'consent',
    workflow: 'intake',
    kind: 'decision',
    kindLabel: 'Consent gate',
    label: 'Consent check',
    sub: 'IF permission gate',
    x: 668,
    y: 122,
    w: 126,
    h: 86,
    tone: 'rose',
    details: {
      does: 'Applies the permission gate before any outreach or reviewer follow-up is queued.',
      receives: 'consent_status (yes / no / unknown) and opt_out (TRUE / FALSE).',
      decides: 'opt_out = TRUE or consent_status is not yes → outreach suppressed. Consent overrides the priority score.',
      outputs: 'Granted → continue routing. Blocked → suppressed path with priority_band = suppressed and no outreach queued.',
      implementation: 'n8n IF / Switch node — “Permission Gate”. Blank or unknown consent is never treated as permission.',
    },
  },
  {
    id: 'sheets',
    workflow: 'intake',
    kind: 'store',
    kindLabel: 'Data store',
    label: 'Google Sheets',
    sub: 'Register + queue',
    x: 818,
    y: 122,
    w: 126,
    h: 86,
    tone: 'mint',
    details: {
      does: 'Registers the accepted lead and creates the human work item in the Google Sheets lead register.',
      receives: 'Validated, eligible, non-duplicate payload with generated lead_id, score and reason.',
      decides: 'Which worksheet receives the row: Leads for the accepted lead; Follow_Up_Queue for the human task.',
      outputs: 'Leads row (lead_id, timestamps, source, consent, priority_score, priority_band, status, owner, next action) and a Follow_Up_Queue row (human_approval or follow_up).',
      implementation: 'n8n Google Sheets append-row nodes. Worksheets: Leads · Follow_Up_Queue · Error_Log.',
      caution: 'A lightweight lead register, not a full CRM. No transactional unique constraint — simultaneous identical submissions can race.',
    },
  },
  {
    id: 'human',
    workflow: 'intake',
    kind: 'notify',
    kindLabel: 'Internal notification',
    label: 'Human review',
    sub: 'Gmail → reviewer',
    x: 968,
    y: 122,
    w: 126,
    h: 86,
    tone: 'violet',
    details: {
      does: 'Notifies the assigned human reviewer so a person can review the lead and decide the next action.',
      receives: 'Queue item metadata: lead_id, priority band, score reason, owner and due date.',
      decides: 'Notification only. Qualification, conversion and any customer communication are human decisions.',
      outputs: 'An internal Gmail notification to the reviewer. No customer marketing message is sent.',
      implementation: 'n8n Gmail node → configured reviewer address. Optional in the report; implemented for internal alerts.',
      caution: 'Gmail is used for internal reviewer notifications only — never for automated prospect marketing.',
    },
  },
  {
    id: 'dup-branch',
    workflow: 'intake',
    kind: 'branch',
    kindLabel: 'Human review branch',
    label: 'Duplicate review',
    sub: 'task_type = duplicate_review',
    x: 470,
    y: 322,
    w: 184,
    h: 64,
    tone: 'amber',
    details: {
      does: 'Creates a human duplicate-review task instead of a second accepted lead row.',
      receives: 'Likely match plus the newly submitted values, preserved for comparison.',
      decides: 'A person confirms whether it is a duplicate. No automatic merge or overwrite.',
      outputs: 'Follow_Up_Queue row with task_type = duplicate_review; duplicate_of_lead_id links the existing lead where confirmed.',
      implementation: 'n8n IF branch → Google Sheets append to Follow_Up_Queue.',
    },
  },
  {
    id: 'suppress-branch',
    workflow: 'intake',
    kind: 'branch',
    kindLabel: 'Suppression branch',
    label: 'Suppress outreach',
    sub: 'priority_band = suppressed',
    x: 668,
    y: 322,
    w: 184,
    h: 64,
    tone: 'rose',
    details: {
      does: 'Stops automated outreach when the prospect opted out or consent is missing / unknown.',
      receives: 'consent_status, opt_out and the calculated priority_score.',
      decides: 'No outreach is queued, regardless of how high the score is.',
      outputs: 'Suppressed path. Record handling follows the agreed suppression policy; no reviewer follow-up or customer contact is triggered.',
      implementation: 'IF / Switch branch on the permission gate. No messaging node exists on this path.',
    },
  },
  {
    id: 'error-branch',
    workflow: 'intake',
    kind: 'branch',
    kindLabel: 'Exception path',
    label: 'Error_Log + recovery',
    sub: 'retry → error_recovery item',
    x: 880,
    y: 322,
    w: 196,
    h: 64,
    tone: 'amber',
    details: {
      does: 'Captures failures so a submission is never silently lost.',
      receives: 'Failed execution context: execution ID, workflow stage, error message and retry count.',
      decides: 'Bounded retry only for safe transient API failures; otherwise create a manual recovery item.',
      outputs: 'Error_Log row (error_id, execution_id, occurred_at, workflow_stage, error_type, error_message, retry_count, recovery_status) and an error_recovery queue item.',
      implementation: 'n8n Error Trigger / error workflow → Google Sheets append to Error_Log (+ Follow_Up_Queue).',
    },
  },

  /* ---------------------- Workflow B · BP-02 daily monitor ---------------------- */
  {
    id: 'm-schedule',
    workflow: 'monitor',
    kind: 'schedule',
    kindLabel: 'Scheduled trigger',
    label: 'Daily schedule',
    sub: 'Separate BP-02 workflow',
    x: 96,
    y: 534,
    w: 166,
    h: 64,
    tone: 'cyan',
    details: {
      does: 'Starts the separate BP-02 follow-up monitoring workflow once a day.',
      receives: 'The schedule tick from n8n.',
      decides: 'Nothing — the cadence is fixed (daily).',
      outputs: 'A trigger for the queue check.',
      implementation: 'n8n Schedule Trigger (daily). Kept separate from the BP-01 intake workflow.',
    },
  },
  {
    id: 'm-read',
    workflow: 'monitor',
    kind: 'store',
    kindLabel: 'Data store read',
    label: 'Read queue',
    sub: 'Follow_Up_Queue · open',
    x: 306,
    y: 534,
    w: 176,
    h: 64,
    tone: 'mint',
    details: {
      does: 'Reads the human work queue and checks each open item’s due date.',
      receives: 'Rows from the Follow_Up_Queue worksheet.',
      decides: 'Selects items that are still open and past their due date.',
      outputs: 'A list of overdue items to escalate.',
      implementation: 'n8n Google Sheets node — read rows from Follow_Up_Queue.',
    },
  },
  {
    id: 'm-overdue',
    workflow: 'monitor',
    kind: 'decision',
    kindLabel: 'Overdue condition',
    label: 'Overdue?',
    sub: 'due_at < now · open',
    x: 526,
    y: 534,
    w: 150,
    h: 84,
    shape: 'diamond',
    tone: 'amber',
    details: {
      does: 'Compares due_at with the current time for each open queue item.',
      receives: 'Open items with due_at and queue_status.',
      decides: 'Overdue and still open? Yes → notify the owner. No → nothing due, stop for that item.',
      outputs: 'Overdue items routed to the owner notification.',
      implementation: 'n8n IF / Filter node.',
    },
  },
  {
    id: 'm-notify',
    workflow: 'monitor',
    kind: 'notify',
    kindLabel: 'Internal notification',
    label: 'Notify owner',
    sub: 'Gmail · overdue alert',
    x: 742,
    y: 534,
    w: 166,
    h: 64,
    tone: 'violet',
    details: {
      does: 'Sends an internal reminder to the owner of an overdue follow-up task.',
      receives: 'The overdue queue item with lead context and due date.',
      decides: 'Notification only — the owner still performs and records the follow-up.',
      outputs: 'Internal Gmail alert to the assigned owner; the overdue flag is set.',
      implementation: 'n8n Gmail node — internal owner notification.',
    },
  },
  {
    id: 'm-update',
    workflow: 'monitor',
    kind: 'store',
    kindLabel: 'Data store update',
    label: 'Update queue row',
    sub: 'Escalate · log action',
    x: 962,
    y: 534,
    w: 176,
    h: 64,
    tone: 'mint',
    details: {
      does: 'Records that the item was escalated so the audit trail stays complete.',
      receives: 'Queue item identifier and the escalation result.',
      decides: 'Follow-up stops at the configured attempt limit; no indefinite automated chasing.',
      outputs: 'Updated queue status / escalation note in Google Sheets.',
      implementation: 'n8n Google Sheets node — update row in Follow_Up_Queue.',
    },
  },
];

/* SVG viewBox: 1180 × 640. Edge points run from source edge → target edge. */
export const ARCH_EDGES: ArchEdge[] = [
  { id: 'e1', workflow: 'intake', from: 'form', to: 'webhook', tone: 'main', points: [[194, 165], [218, 165]] },
  { id: 'e2', workflow: 'intake', from: 'webhook', to: 'validate', tone: 'main', points: [[344, 165], [368, 165]] },
  { id: 'e3', workflow: 'intake', from: 'validate', to: 'duplicate', tone: 'main', points: [[494, 165], [518, 165]] },
  { id: 'e4', workflow: 'intake', from: 'duplicate', to: 'consent', tone: 'main', points: [[644, 165], [668, 165]] },
  { id: 'e5', workflow: 'intake', from: 'consent', to: 'sheets', tone: 'main', points: [[794, 165], [818, 165]] },
  { id: 'e6', workflow: 'intake', from: 'sheets', to: 'human', tone: 'main', points: [[944, 165], [968, 165]] },
  {
    id: 'e7',
    workflow: 'intake',
    from: 'duplicate',
    to: 'dup-branch',
    tone: 'amber',
    label: 'possible match → human review',
    points: [[562, 208], [562, 322]],
  },
  {
    id: 'e8',
    workflow: 'intake',
    from: 'consent',
    to: 'suppress-branch',
    tone: 'rose',
    label: 'not granted → suppress',
    points: [[731, 208], [731, 286], [760, 286], [760, 322]],
  },
  {
    id: 'e9',
    workflow: 'intake',
    from: 'sheets',
    to: 'error-branch',
    tone: 'amber',
    label: 'API failure → log + queue',
    points: [[881, 208], [881, 286], [978, 286], [978, 322]],
  },
  { id: 'e10', workflow: 'monitor', from: 'm-schedule', to: 'm-read', tone: 'main', points: [[262, 566], [306, 566]] },
  { id: 'e11', workflow: 'monitor', from: 'm-read', to: 'm-overdue', tone: 'main', points: [[482, 566], [526, 566]] },
  {
    id: 'e12',
    workflow: 'monitor',
    from: 'm-overdue',
    to: 'm-notify',
    tone: 'main',
    label: 'overdue & open',
    points: [[676, 566], [742, 566]],
  },
  { id: 'e13', workflow: 'monitor', from: 'm-notify', to: 'm-update', tone: 'main', points: [[908, 566], [962, 566]] },
];

export const ARCH_VIEWBOX = { w: 1180, h: 640 };

export const ARCH_NODE_MAP: Record<string, ArchNode> = Object.fromEntries(ARCH_NODES.map((n) => [n.id, n]));

/** Node activation order used by the scene timeline. The final resting state shows the overview. */
export const ARCH_TIMELINE: { nodeId: string; workflow: ArchWorkflow; duration: number }[] = [
  { nodeId: 'form', workflow: 'intake', duration: 950 },
  { nodeId: 'webhook', workflow: 'intake', duration: 1000 },
  { nodeId: 'validate', workflow: 'intake', duration: 1300 },
  { nodeId: 'duplicate', workflow: 'intake', duration: 1200 },
  { nodeId: 'consent', workflow: 'intake', duration: 1200 },
  { nodeId: 'sheets', workflow: 'intake', duration: 1200 },
  { nodeId: 'human', workflow: 'intake', duration: 1200 },
  { nodeId: 'dup-branch', workflow: 'intake', duration: 1000 },
  { nodeId: 'suppress-branch', workflow: 'intake', duration: 1000 },
  { nodeId: 'error-branch', workflow: 'intake', duration: 1100 },
  { nodeId: 'm-schedule', workflow: 'monitor', duration: 1000 },
  { nodeId: 'm-read', workflow: 'monitor', duration: 1000 },
  { nodeId: 'm-overdue', workflow: 'monitor', duration: 1000 },
  { nodeId: 'm-notify', workflow: 'monitor', duration: 1000 },
  { nodeId: 'm-update', workflow: 'monitor', duration: 1000 },
];

export const INTAKE_OVERVIEW = {
  title: 'Workflow A · BP-01 lead intake',
  lines: [
    'Started by a website form POST to the n8n webhook.',
    'Validates, normalises, scores, then checks duplicates and consent before registering the lead.',
    'Google Sheets is the system of record: Leads, Follow_Up_Queue and Error_Log worksheets.',
    'Gmail notifies the assigned human reviewer only — no automated customer marketing.',
  ],
};

export const MONITOR_OVERVIEW = {
  title: 'Workflow B · BP-02 daily follow-up monitor',
  lines: [
    'A separate n8n workflow started by a daily schedule trigger.',
    'Reads open Follow_Up_Queue items and compares due_at with the current time.',
    'Overdue and open → internal Gmail alert to the owner → queue row updated.',
    'Follow-up stops at the configured attempt limit; humans record the outcome.',
  ],
};
