import type { SceneId } from '../config/timing';

export interface PresenterNote {
  /** Two-to-three sentences framing the presenter can paraphrase. */
  explanation: string;
  /** Important points the presenter must land. */
  points: string[];
  /** Synchronisation cues tied to the scene animation. */
  cues: { at: string; action: string }[];
  /** Suggested hand-off sentence to the next presenter. */
  transition: string;
  /** Academic-integrity reminder for this scene. */
  guardrail?: string;
}

export const PRESENTER_NOTES: Record<SceneId, PresenterNote> = {
  'business-challenge': {
    explanation:
      'Open the presentation with Casio UK & Ireland as a strong business that already had an inbound strategy. The problem was the customer-management system behind it: a custom-built CRM with no clear first-touch-to-closed-deal view and Marketo being difficult and inefficient to use. This establishes why Casio needed both system and process transformation.',
    points: [
      'Casio UK & Ireland: global consumer-electronics business; watches including G-Shock, calculators, musical instruments and other electronics; strong inbound strategy; 2015 ambition to multiply eCommerce growth.',
      'Previous arrangement: custom-built CRM and Marketo, with marketing and sales needing to coordinate across the prospect journey.',
      'Documented limits: no clear end-to-end prospect visibility; Marketo difficult and inefficient; need for more relevant, timely communication, efficient automation and smoother sales handover.',
      'Why it mattered: limited visibility, automation friction and handover/relevance gaps are process limitations, not just software irritations.',
      'Keep documented limits separate from derived process implications; no old CRM modules, schemas, incidents or baselines are invented.',
    ],
    cues: [
      { at: 'Open', action: 'Casio UK & Ireland reference-business headline and context appear.' },
      { at: 'Middle', action: 'Previous arrangement: prospects → custom CRM + Marketo → marketing-sales coordination.' },
      { at: 'Bottom', action: 'Visibility-gap line spans first touch to closed deal.' },
      { at: 'Right', action: 'Three reasons why system and process change mattered appear.' },
    ],
    transition: 'So what did Casio actually change — and how did the transformation work in practice?',
    guardrail: 'Casio is a vendor-published, undated public case study. The old-system relationships are conceptual; no internal architecture, integration or incident data are invented.',
  },

  'case-transformation': {
    explanation:
      'Show the transformation as more than a platform purchase: Casio selected HubSpot on capability, usability and support, then replaced the old arrangement with a connected CRM, Marketing Hub and Sales Hub stack. Data cleanup, migration and process configuration were part of changing how work ran.',
    points: [
      'Why HubSpot: capability fit, ease of use, speed to get up and running, and support.',
      'Old-to-new mapping: custom CRM → HubSpot CRM; Marketo → Marketing Hub; separate sales → connected Sales Hub; limited visibility → more integrated contact/deal visibility; difficult automation → HubSpot workflows.',
      'Migration sequence: old CRM → data cleanup → data migration → new CRM → process configuration.',
      'Cleaned and ported thousands of contacts, custom fields and deals; case reports implementation in a matter of weeks with HubSpot Advanced Onboarding.',
      'Operational process change: automatic contact registration, triggered workflows, connected marketing-sales handover and reporting feedback.',
      'Boundary: the connected stack does not mean every old function was absent or every new function is fully automated.',
    ],
    cues: [{ at: 'Open', action: 'Old-versus-new mapping, migration sequence and operational process-change strip appear.' }],
    transition: 'The case reports outcomes after that combined system and process change. Let’s read them carefully before connecting them to BPE.',
    guardrail: 'Do not imply platform-only transformation or invent exact record counts, schemas or week-by-week durations.',
  },

  'case-results-bpe': {
    explanation:
      'Present only the most relevant reported outcomes and keep reporting periods separate: first-year leads +496% and website traffic +12%; more recent financial year web visits +54%, contacts +71%, customers +27%; programme revenue ≈£900k nurture, ≈£800k abandoned-cart, >£1m email reported separately. End by explaining why visibility, integration and automation matter as a combined process redesign — then hand over to Presenter 2.',
    points: [
      'First year after implementation (2016): leads +496%, website traffic +12%; lead quality described as improved.',
      'More recent reported financial year: web visits +54%, new contacts +71%, customers +27% — a separate period.',
      'Programme revenue: lead nurture ≈£900k; abandoned cart ≈£800k; email net revenue >£1m separately reported. Do not sum them; periods and attribution may overlap.',
      'Vendor-published, single-company, undated; not independently verified; platform, migration, workflow redesign, data cleanup and team adoption changed together; no platform-only causation claimed.',
      'BPE connection: technology is the tool; process visibility, integration and redesigned workflows are the change. Casio’s outcomes are supporting evidence, not our prototype results.',
    ],
    cues: [
      { at: 'Open', action: 'First-year and more-recent result columns plus separate programme-revenue figures appear.' },
      { at: 'Bottom', action: 'BPE connection and causal caution land.' },
      { at: 'Handoff', action: 'Move to Presenter 2.' },
    ],
    transition: 'Thank you. Presenter 2 will now introduce our own two lead-management processes and how we investigated them.',
    guardrail: 'Do not combine periods or revenue figures, attribute outcomes to the platform alone, or present Casio’s results as our evidence.',
  },

  'understanding-process': {
    explanation:
      'Presenter 2 introduces our project scope: two connected processes — BP-01 Lead Generation and Registration, and BP-02 Lead Nurturing and Conversion. Establish the process boundary, inputs and outputs, activities, and working stakeholder assumptions. Order fulfilment and downstream operations sit outside the scope.',
    points: [
      'BP-01: capture → validate → duplicate check → consent gate → register. Objective: capture a valid inquiry once and make the prospect available as a lead.',
      'BP-02: review and assign an owner → permissioned engagement → follow up → progress or retain. Objective: nurture with consent and progress only when sales-ready.',
      'Handoff: BP-01’s output — validated lead record plus source and interest context — is the input to BP-02.',
      'Inputs: visitor form data — name, contact channels, product interest, requirement, preferred contact method and explicit consent state. Outputs: lead record plus owned follow-up task.',
      'Out of scope: order fulfilment, inventory, courier and payment processing.',
      'Stakeholders are working assumptions: marketing/digital team, marketing and sales teams, human reviewer and workflow maintainer; no interviews or business-owner sign-off claimed.',
    ],
    cues: [{ at: 'Open', action: 'Scope chain and inputs/outputs, activities/boundary, stakeholders/evidence columns appear.' }],
    transition: 'Now let’s look at how we investigated processes we could not directly observe — and what the discovery found.',
    guardrail: 'Role ownership is a working assumption; no interviews, shadowing, workshops, internal review or business-owner sign-off are claimed.',
  },

  'discovery-findings': {
    explanation:
      'Explain the hybrid discovery method: document analysis, platform observation and structured walkthroughs. Present the process frame, provisional findings and evidence boundary separately, and state clearly that validation is still open.',
    points: [
      'Method: Evidence → Analysis → Process identification → Process narrative → Validation (pending).',
      'Sources: public case and platform documentation, Google Sheets/n8n observation, structured walkthroughs; no interviews, workshops, shadowing or internal sign-off.',
      'Process frame: inputs, outputs, boundary and working stakeholders are carried from the previous scene.',
      'Provisional analytical findings: fragmented capture/validation; inbox-dependent handoffs and unclear ownership; duplicate and consent checks not standardised; no scheduled overdue monitor or transparent priority; volumes, cycle times and failure rates unknown.',
      'Evidence boundary: high-level context, product areas/channels, public technology context and platform capability are supported; AS-IS sequences, roles, volumes and performance are reconstructed/open questions.',
      'No validation is claimed; the assignment report states an instructor-approved validation route is still needed.',
    ],
    cues: [
      { at: 'Top', action: 'Five discovery stages appear, with Validation dashed and pending.' },
      { at: 'Left', action: 'Process frame and working stakeholder assumptions appear.' },
      { at: 'Middle', action: 'Provisional findings appear as numbered hypotheses.' },
      { at: 'Right', action: 'Supported vs reconstructed evidence boundary and pending-validation note appear.' },
    ],
    transition: 'With the discovery boundary clear, the next scene opens the reconstructed AS-IS BPMN models.',
    guardrail: 'Findings are analytical hypotheses, not measured facts. Never claim interviews, shadowing, internal review or business-owner validation.',
  },

  'as-is-models': {
    explanation:
      'These are the reconstructed AS-IS BPMN collaboration models for BP-01 and BP-02. Use the tabs to switch models and the sequence controls to walk each process: pools separate participants, lanes split responsibilities, solid sequence flows stay in a pool, dashed message flows cross pools, gateways show decisions, data symbols show records, and boundary events show exceptions.',
    points: [
      'BP-01: visitor inquiry → validation gateway → duplicate check → human duplicate review or direct lead creation → lead registered or correction/error path. One error boundary event routes save/transfer failure to manual recovery.',
      'BP-02: lead review → contactable/permitted check → priority and owner assignment → permitted communication → customer response or no response → human/sales review → progressed, retained, dormant, suppressed or overdue escalation.',
      'BPMN elements: pools (customer/business), lanes (marketing/lead register/sales), start/end events, tasks, XOR gateways, sequence vs message flows, data objects, data store (lead register), error and timer boundary events.',
      'Data: inquiry form data, duplicate-review outcome, consent/contact preference, interaction history, follow-up task/outcome are read or written by tasks.',
      'Exceptions and handoffs are explicit: correction loop, duplicate review, save/transfer recovery, suppression, bounded no-response follow-up, overdue timer escalation and sales task creation.',
      'Reconstructed baseline only — not observed Casio practice; roles, volumes and failure rates remain unvalidated.',
    ],
    cues: [
      { at: 'Start', action: 'BP-01 model opens at overview; tabs show BP-01 and BP-02.' },
      { at: 'Stepper', action: 'Step through BP-01 validation, duplicate gateway, correction, error boundary and data objects.' },
      { at: 'Tab switch', action: 'Switch to BP-02 and step through permission, communication, response, sales review and overdue timer.' },
    ],
    transition: 'That gives Presenter 3 the reconstructed baseline to analyse. Presenter 3 will now identify weaknesses and prioritise improvements.',
    guardrail: 'Both models are reconstructed analytical baselines. Do not describe them as observed Casio practice or claim volumes beyond the model.',
  },

  'process-weaknesses': {
    explanation:
      'Presenter 3 uses the Seven Wastes lens as an interactive checklist of weaknesses in the reconstructed flow. Click each waste to show its mechanism, possible manifestation and countermeasure direction. Each finding connects to the AS-IS handoffs, controls or exceptional paths — but remains a hypothesis to validate, not a measured finding.',
    points: [
      'Waiting: a lead may wait between submission, ownership assignment and first response → timestamp capture, owner notification and due date.',
      'Defects & rework: missing or inconsistent contact details may require clarification → validation at capture; uncertain records to human review.',
      'Overprocessing: same details may be re-entered or re-checked across channels → one standardised register; update after duplicate review.',
      'Motion & searching: staff may search inboxes/forms/files for context → keep source, interest, consent, owner and next action together.',
      'Transportation & handoffs: marketing-sales handoff may lack clear ownership → explicit owner, handoff state and notification.',
      'Inventory: unworked or stale leads accumulate without a visible next action → status, due date, overdue flags and ageing-lead review.',
      'Unused talent: staff spend time on repetitive entry/chasing → automate validation, duplicate screening and reminders; keep judgement human.',
    ],
    cues: [{ at: 'Open', action: 'Seven waste list appears; click rows to inspect mechanism, manifestation and countermeasure.' }],
    transition: 'Those weaknesses need a root cause and a delivery order. The next scene turns them into prioritised improvement opportunities with measured baselines still to establish.',
    guardrail: 'Never present waste points as measured operational findings; they are plausible hypotheses linked to the reconstructed flow.',
  },

  'analysis-prioritisation': {
    explanation:
      'Combine the analysis techniques into one decision: 5 Whys points to a process-control gap, Impact × Effort orders what to do first, and the six proposed metrics remind us that no baseline exists yet. The three improvement zones are qualitative planning judgements, not financial estimates.',
    points: [
      '5 Whys: valid lead lacks visible next action → inbox/manual handoff → no shared record and task trigger → standards for fields/ownership/status not consistent → governance and monitoring not embedded. Root-cause hypothesis: a process-control gap.',
      'Quick wins (high impact, low effort): required-field validation; owner assignment + immediate notification; overdue follow-up reminders.',
      'Build next (high impact, medium effort): consent/opt-out gate + suppression; duplicate detection + human review; error logging, bounded retry + manual fallback.',
      'Defer (medium impact, high effort): advanced scoring and multi-channel orchestration — needs validated rules, reliable data and channel permissions.',
      'Metrics to baseline: lead capture completion rate; duplicate lead rate; lead creation time; first-response time; follow-up completion rate; lead progression rate. All are “not measured” — no Casio baseline values exist.',
      'Limitations: the 5 Whys chain uses a hypothetical failure scenario; impact/effort are qualitative; synthetic prototype runs are not business performance.',
    ],
    cues: [
      { at: 'Left', action: '5 Whys chain and process-control root-cause hypothesis appear.' },
      { at: 'Right', action: 'Quick wins, build-next and defer zones appear with impact/effort labels.' },
      { at: 'Bottom', action: 'Six metrics and “not measured” limitation strip appear.' },
    ],
    transition: 'The analysis produces a target process design. The next scene shows the redesigned TO-BE BPMN and separates automated tasks from human responsibilities.',
    guardrail: 'Do not quote baseline values or financial estimates. The failure scenario and prioritisation ratings are hypotheses/qualitative judgements.',
  },

  'to-be-process': {
    explanation:
      'Show the redesigned TO-BE BPMN collaboration view covering BP-01 automated intake and BP-02 human follow-up plus daily monitor. Walk the pools and lanes: n8n handles validation, exact duplicate lookup, consent gating, scoring/registration and internal notification; people handle duplicate review, qualification, communication and conversion. Invalid, suppressed, error and overdue paths are explicit.',
    points: [
      'Automated in n8n: validation and normalisation; exact duplicate lookup; consent gate; explainable score and register; internal reviewer queue notice; daily BP-02 monitor reads queue and alerts owner.',
      'Human responsibilities: human duplicate review; lead review and qualification; approved customer communication; handling complaints/sensitive requests; conversion decision. No automated customer message.',
      'Exception paths: invalid inquiry → correction/no lead; duplicate match → human review; consent denied → suppressed/retained; save/transfer error boundary → manual recovery/not registered; overdue monitor → owner alert or no alert.',
      'Data stores: Lead_Register and Follow_Up_Queue; customer inquiry message flow crosses into the business pool; internal reviewer notice stays within the business process.',
      'How it addresses weaknesses: required-field validation; human-checked duplicates; hard consent gate; transparent scoring; owned queue; scheduled overdue watch; clear human handover.',
      'Analytical TO-BE reconstruction — not observed practice. Exact internal rules and triggers remain prototype assumptions.',
    ],
    cues: [
      { at: 'Top', action: 'Customer pool and business lanes appear: BP-01 n8n intake, human review & sales, BP-02 daily monitor.' },
      { at: 'Stepper', action: 'Walk validation → duplicate gate → consent gate → score/register → reviewer notice.' },
      { at: 'Bottom', action: 'Point out human tasks, error recovery and daily overdue monitor lane.' },
    ],
    transition: 'Presenter 4 will now show how this TO-BE process translates into the n8n automation architecture.',
    guardrail: 'Label as our design reconstruction, not Casio’s internal BPMN. Do not claim live execution or automated customer communication.',
  },

  'automation-overview': {
    explanation:
      'Presenter 4 introduces n8n through the high-level architecture. Workflow A handles BP-01 lead intake from website form through validation, duplicate and consent gates, scoring, Google Sheets registration and internal reviewer notification. Workflow B is a separate daily BP-02 monitor that reads the follow-up queue, checks overdue items, alerts the owner and updates the row.',
    points: [
      'Workflow A (BP-01 intake): website form → n8n webhook → validate/normalise → duplicate check → consent gate → score & register → Google Sheets (Leads, Follow_Up_Queue, Error_Log) → internal Gmail notice → human review.',
      'Branches: duplicate match → duplicate_review task for a human; consent not granted → suppressed, no message node; API failure → Error_Log + bounded retry → error_recovery item.',
      'Workflow B (BP-02 monitor): separate daily schedule → read open Follow_Up_Queue → check overdue → internal Gmail owner alert → update queue row; bounded attempt limit.',
      'Every n8n node maps to a TO-BE BPMN activity: capture, validate, duplicate decision, consent decision, register, notify, monitor and record.',
      'Gmail is internal-only; no automated customer message exists in either workflow.',
      'This is the prototype design architecture from the report; live n8n execution evidence is not attached.',
    ],
    cues: [{ at: 'Open', action: 'Workflow A intake chain, branch notes and Workflow B daily-monitor chain appear with BPMN activity tags.' }],
    transition: 'With the overall architecture clear, the next scene lets us inspect the individual workflow nodes and their controls in detail.',
    guardrail: 'Describe this as the design/specification of the n8n prototype; do not imply live executions, deliveries or measured outcomes without evidence.',
  },

  'automation-workflow': {
    explanation:
      'Use the tabs to switch between Workflow A (BP-01 intake) and Workflow B (BP-02 daily monitor), and select nodes to inspect their does/receives/decides/outputs/implementation details. Connect each technical node back to the corresponding BPMN activity, especially validation, duplicate routing, consent gating, scoring, Sheets storage, internal notification, error logging and overdue monitoring.',
    points: [
      'BP-01 intake nodes: webhook trigger; validate & normalise (+2/+1/+1 score); exact duplicate lookup → duplicate_review; consent/opt-out gate → suppress; Google Sheets append to Leads and Follow_Up_Queue; Gmail reviewer notice; Error_Log/recovery branch.',
      'BP-02 monitor nodes: daily schedule; read open Follow_Up_Queue; overdue decision; internal Gmail alert to owner; update queue row; configured attempt limit stops indefinite chasing.',
      'Mapping to BPMN: validation = BP-01 validate; duplicate = BP-01 decision; consent = BP-01 hard gate; score/register = BP-01 register; Gmail = BP-01 notify; monitor nodes = BP-02 scheduled boundary/exception path.',
      'Controls: no blind duplicate row or auto-merge; no outreach when consent is not yes; no automated customer email; human reviewer owns qualification and communication.',
      'Google Sheets is a lightweight lead register, not a full CRM; simultaneous duplicate race remains a limitation.',
      'Node details are prototype specification; no execution logs or screenshots are attached, and synthetic tests do not replace live execution evidence.',
    ],
    cues: [
      { at: 'Tab A', action: 'Workflow A intake drawing activates; select nodes for validation, duplicate, consent, Sheets and human review.' },
      { at: 'Tab B', action: 'Switch to Workflow B monitor drawing; select schedule, queue read, overdue decision, alert and update nodes.' },
    ],
    transition: 'Now let’s see the implemented rule logic respond to representative synthetic scenarios.',
    guardrail: 'Inspect node specifications without claiming live n8n execution; no customer messages, success rates or real data are shown.',
  },

  'prototype-demo': {
    explanation:
      'This is the working prototype demonstration: the implemented deterministic rule engine processes representative synthetic scenarios in the browser. Use presets A, B and C or edit the .test payload to show validation, duplicate routing, consent suppression, priority scoring, queue task selection and internal reviewer notification logic. State clearly that nothing leaves the screen, synthetic payloads are not real customer data, and this browser simulation is not n8n execution evidence.',
    points: [
      'Preset A valid new lead: passes validation, no duplicate match, consent yes, earns score, creates lead + follow-up queue task, internal reviewer notice; no customer message.',
      'Preset B likely duplicate: exact normalised email/phone match routes to human duplicate review; no blind second lead row or auto-merge.',
      'Preset C opt-out/unknown consent: score can be high but consent gate suppresses outreach; no reviewer notification/outreach path for that purpose.',
      'Editable fields show validation gate behaviour: invalid payload stops before lookup/registration and requests correction.',
      'What this demonstrates: implemented rule logic and explainable decisions for representative scenarios. What it does not demonstrate: live n8n execution, Google Sheets writes, Gmail delivery, scheduled trigger runs, error recovery or real operational outcomes.',
      'Do not present simulated rule outputs as test passes or business performance.',
    ],
    cues: [
      { at: 'Preset A', action: 'Valid lead passes through gates and queues as high/standard review.' },
      { at: 'Preset B', action: 'Duplicate candidate routes to human duplicate review.' },
      { at: 'Preset C', action: 'High score is suppressed by consent gate.' },
      { at: 'Edit', action: 'Edit a synthetic payload to show validation failure/correction path.' },
    ],
    transition: 'This shows rule behaviour, not verified live execution. Presenter 5 will now present the test plan, current evidence status and what remains unverified.',
    guardrail: 'Say “synthetic browser simulation — not n8n execution evidence”. Never claim live runs, real customer data or measured success.',
  },

  'testing-verification': {
    explanation:
      'Presenter 5 presents the seven test scenarios T-01 to T-07 with expected results, acceptance criteria and evidence requirements. Current status: 0 passed, 7 awaiting evidence; no n8n logs, screenshots, timings or recovery records are attached. Click rows to show what must be captured, and distinguish synthetic rule-engine testing from live n8n verification and real operational testing.',
    points: [
      'T-01 valid new lead; T-02 missing required field; T-03 likely duplicate; T-04 opted out; T-05 high-priority request; T-06 Google Sheets/API failure; T-07 no response/overdue task.',
      'Status: 0 passed, 7 awaiting evidence; actual results not recorded; no execution evidence attached.',
      'Verification classes stay separate: deterministic lead-engine checks vs workflow architecture specification vs live n8n execution.',
      'Synthetic Lead Lab runs show rule logic only; they are not n8n execution evidence or real operational tests.',
      'Acceptance rule: a case is marked passed only when execution evidence confirms the expected result.',
      'Evidence still needed: redacted webhook payload, successful/failed n8n execution, Sheets row/queue/error log, Gmail delivery record, scheduled monitor run; plus business-owner validation for process reality.',
    ],
    cues: [
      { at: 'Open', action: 'All seven test rows and “awaiting evidence” status appear.' },
      { at: 'Click', action: 'Select rows to show expected result, actual result not recorded, acceptance criteria and evidence to capture.' },
      { at: 'Right', action: 'Highlight verification class and “not attached” evidence reference.' },
    ],
    transition: 'With the evidence status clear, the next scene compares what the design actually changes against what remains unmeasured and uncertain.',
    guardrail: 'Do not claim any test passed or invent outcomes. Synthetic testing must not be presented as real operational or n8n execution evidence.',
  },

  'what-improved': {
    explanation:
      'Present the results honestly in two layers: what changed structurally in the models and what remains expected or unmeasured. The structural comparison is computed from the rendered AS-IS BPMN counts and the TO-BE stage types: 24 modelled AS-IS tasks become 8 designed stages; explicit system/rule-supported stages rise from 0 to 6; scheduled monitoring rises from 0 to 1. Benefits remain projected, and every KPI still has no baseline.',
    points: [
      'Structural change: 24 AS-IS BPMN tasks → 8 TO-BE stages; 0 → 6 system/rule-supported stages; 0 → 1 scheduled daily monitor.',
      'Controls: 4 cross-pool message flows → 2 internal-only alerts and 0 automated customer messages; 2 boundary events → error recovery + overdue monitor; 7 AS-IS gateways → validation, duplicate, consent and scoring controls.',
      'Expected operational benefits (projected): structured capture & validation; duplicate detection + human review; consent gate; transparent priority score; owned queue + daily monitor; human-controlled communication.',
      'Limits/risks: Sheets is a lightweight register (simultaneous duplicate race remains); humans still necessary; n8n/Sheets/Gmail can fail; consent accuracy; reconstructed baseline not business-validated; no n8n execution evidence attached.',
      'KPIs requiring future measurement — all “not measured — baseline required”: record completeness; duplicate detection rate; lead processing time; time to first follow-up; overdue follow-up rate; consent compliance; manual intervention rate; automation success rate.',
      'No measured cycle time, cost, conversion uplift or business impact is claimed. Structural comparison is derived from models, not measured performance.',
    ],
    cues: [
      { at: 'Left', action: 'AS-IS vs TO-BE structural bars and control-gap bullets appear.' },
      { at: 'Middle', action: 'Six expected operational benefits appear, each marked projected.' },
      { at: 'Right', action: 'Limits/risks and unmeasured KPI list appear.' },
    ],
    transition: 'So let’s close with the complete journey and the business value of process engineering.',
    guardrail: 'Never present projected benefits or structural comparisons as measured business results; baselines, validation and execution evidence remain open.',
  },

  conclusion: {
    explanation:
      'Close the full journey from business problem through discovery, AS-IS modelling, analysis, TO-BE redesign, automation and verification. Deliver the central message: technology is the tool; process transformation is the change. Business value comes from redesigning work around clear ownership, shared data, hard guardrails and human judgement — then verifying what actually changes. Thank the audience, show group roll numbers and invite questions.',
    points: [
      'Journey: Business problem → Discovery → AS-IS BPMN → Analysis → TO-BE redesign → Automation → Verification.',
      'Casio’s public case shows systems and processes evolving together; its published outcomes are vendor-reported context, not our prototype results.',
      'Our contribution: a complete BPE method and working prototype slice for BP-01/BP-02 with synthetic demonstration, seven planned tests and honest evidence limits.',
      'Core design principles: capture once and validate; hard consent gate; human-controlled communication; explicit ownership and follow-up; monitoring and baseline measurement.',
      'Closing message: technology is the tool; process transformation is the change. No measured business results are claimed.',
      'End with group roll numbers and invitation for questions; keep Casio and our prototype evidence separate.',
    ],
    cues: [
      { at: 'Blocks 1–4', action: 'Journey blocks appear: business problem → discovery & AS-IS → analysis & TO-BE → automation & verification.' },
      { at: 'Verbs', action: 'Discover, Model, Analyse, Redesign, Automate, Verify land in sequence.' },
      { at: 'Lock-up', action: 'Closing statement, business value sentence, group roll numbers and integrity footer settle.' },
    ],
    transition: 'Thank you — we welcome your questions.',
    guardrail: 'Repeat that Casio is a public, vendor-published case study and our prototype evidence remains separate; no measured business results are claimed.',
  },
};
