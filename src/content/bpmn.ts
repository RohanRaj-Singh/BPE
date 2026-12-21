/* Scene 05 — AS-IS BPMN narratives. Element ids map to the groups rendered in AsIsScene.
 * The models are provisional reconstructions with corrected terminology (lead register / n8n,
 * not CRM). Flows and swimlanes follow report §9. */

export type BpmnProcessKey = 'BP-01' | 'BP-02';

export interface BpmnStep {
  title: string;
  text: string;
  duration: number;
  /** Element ids that stay fully lit at this step. An empty list = overview (all lit). */
  focus: string[];
}

export interface BpmnModel {
  key: BpmnProcessKey;
  label: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  meta: { label: string; value: string }[];
  steps: BpmnStep[];
  takeaway: string;
}

export const BP01_MODEL: BpmnModel = {
  key: 'BP-01',
  label: 'BP-01 · Lead Generation & Registration',
  tabLabel: 'BP-01 Lead Generation',
  title: 'BP-01 — Lead Generation and Registration',
  subtitle: 'Reconstructed AS-IS · BPMN collaboration view with pools, lanes, message flows, gateways, data and an error boundary event',
  meta: [
    { label: 'Owner', value: 'Marketing / digital team · working assumption' },
    { label: 'Trigger', value: 'Visitor responds to a digital touchpoint or submits an inquiry' },
    { label: 'Outcome', value: 'Lead record available for BP-02 — or exception / no lead' },
  ],
  takeaway: 'AS-IS is reconstructed, not observed. Lane names use the corrected lead-register terminology; no CRM is assumed.',
  steps: [
    {
      title: 'Reconstructed overview',
      text: 'A visitor inquiry becomes a lead record only if it passes validation and duplicate handling. BP-01 ends either with a registered lead available for BP-02, or with a correction / manual recovery path.',
      duration: 2800,
      focus: [],
    },
    {
      title: 'Customer touchpoint → inquiry',
      text: 'In the prospective-customer pool, the visitor views product content, chooses an inquiry route and submits a form. The submission crosses into the business pool as a message flow — sequence flows never cross a pool boundary.',
      duration: 3200,
      focus: ['c-start', 'sf-cust-1', 'c-view', 'sf-cust-2', 'c-choose', 'sf-cust-3', 'c-form', 'sf-cust-4', 'c-end-enquiry', 'mf-submit', 'receive'],
    },
    {
      title: 'Validate the submission',
      text: 'The business receives the inquiry and reaches the “Valid & complete?” gateway. This is a hard decision point with two alternatives — a submission does not drift onward by default.',
      duration: 3200,
      focus: ['receive', 'sf-receive-valid', 'gw-valid'],
    },
    {
      title: 'No → request correction, no lead yet',
      text: 'No: a correction request is sent back to the customer by message flow and the path ends without a lead record. In the reconstruction, the customer would need to resubmit for a new validation pass.',
      duration: 3200,
      focus: ['gw-valid', 'mf-correction', 'c-request', 'sf-cust-5', 'c-end-nolead'],
    },
    {
      title: 'Yes → check for a likely duplicate',
      text: 'Yes: the valid submission flows down to “Check possible duplicate”. Before creating anything, the lead-register user or workflow looks for an existing match in the lead register.',
      duration: 3200,
      focus: ['gw-valid', 'sf-valid-yes', 'check-dup', 'assoc-1', 'assoc-2'],
    },
    {
      title: 'Likely duplicate? Yes → human review',
      text: 'A likely duplicate is neither auto-merged nor blindly duplicated. It goes to a human duplicate review, which records an outcome used when deciding how to update or create the lead record.',
      duration: 3400,
      focus: ['check-dup', 'sf-check-dup', 'gw-dup', 'sf-dup-yes', 'review-dup', 'data-review', 'assoc-3'],
    },
    {
      title: 'Reviewed → create or route the lead',
      text: 'After human review — or when the duplicate check is clear — “Create / route lead record” produces the lead and the lead is registered. This end event is the handover output into BP-02.',
      duration: 3400,
      focus: ['review-dup', 'sf-reviewed', 'create-lead', 'sf-create-end', 'end-registered'],
    },
    {
      title: 'Likely duplicate? No → create directly',
      text: 'No: when no likely duplicate is found, the flow bypasses human review and goes straight to creating or routing the lead record.',
      duration: 3000,
      focus: ['gw-dup', 'sf-dup-no', 'create-lead'],
    },
    {
      title: 'Exception: transfer / save failure',
      text: 'If creating or transferring the record fails, an error boundary event interrupts the task. The flow logs the error and recovers manually, ending in “Not registered” rather than silently losing the lead.',
      duration: 3600,
      focus: ['create-lead', 'boundary-error', 'sf-error', 'log-error', 'sf-error-end', 'end-notreg'],
    },
    {
      title: 'Data objects & the lead register',
      text: 'BPMN separates what flows from what is stored. Inquiry form data and the duplicate-review outcome are data objects; the lead register is a data store. Dotted associations show which information a task reads or produces — they are not sequence flows.',
      duration: 3800,
      focus: ['data-store', 'data-inquiry', 'data-review', 'assoc-1', 'assoc-2', 'assoc-3'],
    },
  ],
};

export const BP02_MODEL: BpmnModel = {
  key: 'BP-02',
  label: 'BP-02 · Lead Nurturing & Conversion',
  tabLabel: 'BP-02 Lead Nurturing',
  title: 'BP-02 — Lead Nurturing and Conversion',
  subtitle: 'Reconstructed AS-IS · BPMN collaboration view with message flows, decision gateways, attempt limit and an overdue timer boundary event',
  meta: [
    { label: 'Owner', value: 'Marketing and sales teams · working assumption' },
    { label: 'Trigger', value: 'Lead available for engagement, or a follow-up condition is met' },
    { label: 'Outcome', value: 'Progressed to downstream sales, retained for nurture, or suppressed / closed' },
  ],
  takeaway: 'AS-IS is reconstructed, not observed. The sales and customer pools show how handovers cross organisational boundaries.',
  steps: [
    {
      title: 'Reconstructed overview',
      text: 'BP-02 takes a registered lead through review, consent and priority checks, communication, response assessment and progression. Customer, business and sales responsibilities are kept in separate pools.',
      duration: 2800,
      focus: [],
    },
    {
      title: 'Start: review a newly available lead',
      text: 'BP-02 starts when a lead is available from BP-01. The business reviews the lead details, then checks that the contact channel is usable and that consent permits communication.',
      duration: 3200,
      focus: ['b-start', 'b-review', 'b-check-consent', 'sf-b1', 'sf-b2', 'sf-b3'],
    },
    {
      title: 'Contactable & permitted? No → retain / suppress',
      text: 'No: if the contact details are unusable or consent does not permit outreach, the lead is retained or suppressed. The process records that outcome and no nurturing communication is sent.',
      duration: 3200,
      focus: ['b-check-consent', 'gw-permitted', 'sf-b5', 'end-suppressed'],
    },
    {
      title: 'Yes → apply the priority rule, assign an owner',
      text: 'Yes: the business applies the priority rule, selects a nurture path and assigns an accountable owner before any communication is prepared.',
      duration: 3200,
      focus: ['gw-permitted', 'sf-b4', 'b-apply-priority', 'sf-b6', 'b-assign-owner', 'sf-b7'],
    },
    {
      title: 'Outbound communication crosses the pool',
      text: '“Send permitted communication” is a task in the business pool. Its message flow crosses into the customer pool, where the customer reads the communication and decides how to respond.',
      duration: 3500,
      focus: ['b-send', 'mf-outbound', 'sf-b8', 'b-wait', 'c-start', 'sf-c1', 'c-read', 'sf-c2'],
    },
    {
      title: 'Customer response: reply or no response',
      text: 'The customer gateway has two modelled outcomes. A reply is sent back as a message flow; no response is an explicit outcome that the business process must handle.',
      duration: 3400,
      focus: ['c-gw-responds', 'sf-c3', 'c-reply', 'sf-c4', 'c-end-response', 'sf-c5', 'c-end-noresponse'],
    },
    {
      title: 'Response received → assess interest',
      text: 'When a response is received, the reply crosses back into the business pool. The business assesses the prospect’s interest and requirements.',
      duration: 3400,
      focus: ['mf-response', 'gw-response', 'sf-b10', 'b-assess', 'sf-b11', 'gw-human'],
    },
    {
      title: 'Human assistance or sales review?',
      text: 'Yes: a sales task is created and assigned to a sales representative. No: nurture may continue where permitted, ending in a retained-in-nurture outcome. Human escalation is an explicit branch, not an informal favour.',
      duration: 3600,
      focus: ['gw-human', 'sf-b12', 'b-continue-nurture', 'sf-b13', 'end-nurture', 'sf-b14', 's-create-task'],
    },
    {
      title: 'No response → limited follow-up or dormant',
      text: 'No response is recorded and the next permitted follow-up is scheduled. Follow-up is bounded: at the configured attempt limit the lead rests as dormant rather than being chased indefinitely.',
      duration: 3600,
      focus: ['gw-response', 'sf-b15', 'b-record-noresponse', 'sf-b16', 'b-schedule-next', 'sf-b17', 'end-dormant'],
    },
    {
      title: 'Boundary timer: overdue follow-up',
      text: 'A timer boundary event is attached to the follow-up task. If the due date passes while the task is still open, it interrupts the task: the owner is notified and the item escalates to a manager or manual queue.',
      duration: 3800,
      focus: ['b-schedule-next', 'boundary-timer', 'sf-b18', 'b-notify-overdue', 'sf-b19', 'end-escalated'],
    },
    {
      title: 'Sales-ready? → progress or retain',
      text: 'The sales representative reviews the lead. If it is sales-ready it progresses to downstream opportunity handling; if not, it is retained in nurture with a next action. The final qualification decision belongs to the representative.',
      duration: 3800,
      focus: [
        's-create-task',
        'sf-b20',
        'gw-sales-ready',
        'sf-b21',
        's-review',
        'sf-b22',
        'end-progressed',
        'sf-b23',
        'end-retain-sales',
      ],
    },
    {
      title: 'Data objects & records',
      text: 'The process depends on explicit records: the shared lead register, consent and contact preference, interaction history and the task / follow-up record. Outcomes such as retained, dormant or suppressed are stored with a reason.',
      duration: 3800,
      focus: ['data-store', 'data-consent', 'data-history', 'data-task'],
    },
  ],
};

export const BPMN_MODELS: Record<BpmnProcessKey, BpmnModel> = {
  'BP-01': BP01_MODEL,
  'BP-02': BP02_MODEL,
};

/** Timed transitions for useSequence: durations for steps 1..N. */
export function stepDurations(model: BpmnModel): number[] {
  return model.steps.slice(1).map((s) => s.duration);
}

/** Element counts derived from the rendered AS-IS BPMN diagrams in AsIsScene.tsx. */
export const BPMN_MODEL_METRICS: Record<
  BpmnProcessKey,
  {
    tasks: number;
    gateways: number;
    startEvents: number;
    endEvents: number;
    boundaryEvents: number;
    messageFlows: number;
    dataObjects: number;
    dataStores: number;
    pools: number;
    lanes: number;
  }
> = {
  'BP-01': {
    tasks: 9,
    gateways: 2,
    startEvents: 1,
    endEvents: 4,
    boundaryEvents: 1,
    messageFlows: 2,
    dataObjects: 2,
    dataStores: 1,
    pools: 2,
    lanes: 2,
  },
  'BP-02': {
    tasks: 15,
    gateways: 5,
    startEvents: 2,
    endEvents: 8,
    boundaryEvents: 1,
    messageFlows: 2,
    dataObjects: 3,
    dataStores: 1,
    pools: 2,
    lanes: 2,
  },
};
