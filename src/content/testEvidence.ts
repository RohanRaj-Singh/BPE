/* Scene 11 — Testing & results (report §14). Expected outcomes come from the report's
 * test plan. Actual results are intentionally empty: no execution logs, screenshots or
 * timing evidence were supplied with the reference report. A test is only shown as
 * passed once the team records real execution evidence here. */

export type TestOutcome = 'pending' | 'pass' | 'fail' | 'partial';
export type VerificationStatus = 'pending' | 'verified' | 'not_run';

export interface TestCase {
  id: string;
  scenario: string;
  group: string;
  verificationClass: 'Synthetic workflow execution' | 'Actual HTTP webhook test' | 'Scheduled trigger verification';
  condition: string;
  expected: string;
  acceptance: string;
  evidenceToCapture: string;
  /** Fill after execution. null = no actual result has been recorded. */
  actual: string | null;
  outcome: TestOutcome;
  /** Optional path or reference to a screenshot / execution log. */
  evidenceRef: string | null;
}

export const TEST_EVIDENCE_META = {
  evidenceAttached: false,
  title: 'Execution evidence not yet attached',
  note:
    'The supplied reference report defines the test plan and expected outcomes only. No n8n execution logs, screenshots, timings or recovery records were provided, so no test is marked passed. Record actual outcomes in src/content/testEvidence.ts after running the workflow.',
};

export const TEST_CASES: TestCase[] = [
  {
    id: 'T-01',
    scenario: 'Valid new lead',
    group: 'Normal path · BP-01',
    verificationClass: 'Synthetic workflow execution',
    condition: 'Complete fields, valid contact, consent true, no lead register match.',
    expected: 'One lead created; priority calculated; follow-up task created; acknowledgement only if configured.',
    acceptance: 'Captured end-to-end and visible in Google Sheets with an explainable score and a human-owned task.',
    evidenceToCapture: 'Webhook payload (redacted), n8n success execution, lead register lead and task.',
    actual: null,
    outcome: 'pending',
    evidenceRef: null,
  },
  {
    id: 'T-02',
    scenario: 'Missing required field',
    group: 'Validation · BP-01',
    verificationClass: 'Synthetic workflow execution',
    condition: 'Name or required contact field absent.',
    expected: 'Validation rejects or parks submission; no incomplete lead is created; clear error is logged.',
    acceptance: 'Invalid submission does not create a lead row and leaves a traceable validation result.',
    evidenceToCapture: 'Validation branch and no-create evidence.',
    actual: null,
    outcome: 'pending',
    evidenceRef: null,
  },
  {
    id: 'T-03',
    scenario: 'Likely duplicate',
    group: 'Exception · BP-01',
    verificationClass: 'Synthetic workflow execution',
    condition: 'Submit an email / phone already present in the lead register.',
    expected: 'No blind duplicate creation; manual review task / flag generated.',
    acceptance: 'Duplicate candidate is detected and routed for human review without a second accepted lead.',
    evidenceToCapture: 'Lead register lookup result and review task.',
    actual: null,
    outcome: 'pending',
    evidenceRef: null,
  },
  {
    id: 'T-04',
    scenario: 'Opted out',
    group: 'Consent · BP-01 / BP-02',
    verificationClass: 'Synthetic workflow execution',
    condition: 'Valid lead with contactConsent false / suppression flag.',
    expected: 'No automated marketing message; record may be stored with suppression status according to agreed policy.',
    acceptance: 'An opted-out lead is never routed to an automated customer message.',
    evidenceToCapture: 'Consent branch and absence of send action.',
    actual: null,
    outcome: 'pending',
    evidenceRef: null,
  },
  {
    id: 'T-05',
    scenario: 'High-priority request',
    group: 'Routing · BP-01 → BP-02',
    verificationClass: 'Synthetic workflow execution',
    condition: 'Prospect requests quote / contact and meets the score threshold.',
    expected: 'High-priority human task created and assigned; human makes qualification decision.',
    acceptance: 'Score and reason are stored; a high-priority task is assigned; automation does not qualify the lead.',
    evidenceToCapture: 'Score / reason, task assignment and human status update.',
    actual: null,
    outcome: 'pending',
    evidenceRef: null,
  },
  {
    id: 'T-06',
    scenario: 'Google Sheets / API failure',
    group: 'Failure path · BP-01',
    verificationClass: 'Synthetic workflow execution',
    condition: 'Use a controlled invalid endpoint or test failure condition.',
    expected: 'Workflow records error, applies bounded retry or alert, and leaves a manual recovery path.',
    acceptance: 'Integration failure is visible and recoverable without silently losing the submission.',
    evidenceToCapture: 'Failed execution log, alert / retry evidence and recovery record.',
    actual: null,
    outcome: 'pending',
    evidenceRef: null,
  },
  {
    id: 'T-07',
    scenario: 'No response / overdue task',
    group: 'Timer · BP-02',
    verificationClass: 'Scheduled trigger verification',
    condition: 'Lead remains unresponsive and follow-up due time passes.',
    expected: 'Limited follow-up or overdue notification occurs; workflow stops at configured attempt limit.',
    acceptance: 'Overdue task triggers the owner notification and no follow-up continues past the limit.',
    evidenceToCapture: 'Task due date, timer / cron execution and final status.',
    actual: null,
    outcome: 'pending',
    evidenceRef: null,
  },
];

export const VERIFICATION_CLASSES: {
  id: string;
  label: string;
  detail: string;
  status: VerificationStatus;
}[] = [
  {
    id: 'synthetic',
    label: 'Synthetic test execution',
    detail: 'Synthetic payload runs · T-01 to T-06',
    status: 'pending',
  },
  {
    id: 'http',
    label: 'Actual HTTP webhook testing',
    detail: 'Live POST requests to the webhook',
    status: 'pending',
  },
  {
    id: 'schedule',
    label: 'Scheduled trigger verification',
    detail: 'Daily BP-02 monitor on schedule',
    status: 'pending',
  },
];

export const OUTCOME_LABEL: Record<TestOutcome, string> = {
  pending: 'Awaiting evidence',
  pass: 'Passed',
  fail: 'Failed',
  partial: 'Partially verified',
};
