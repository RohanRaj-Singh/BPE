import { SceneFrame } from '../components/ui';
import {
  Assoc,
  BpmnDefs,
  BoundaryEvent,
  DataObject,
  DataStore,
  EndEvent,
  Flow,
  Gate,
  Lane,
  PoolFrame,
  StartEvent,
  Task,
} from '../components/bpmn';
import { BPMN_MODEL_METRICS } from '../content/bpmn';

/* -------------------------------------------------------------------------- */
/* BPMN primer                                                                */
/* -------------------------------------------------------------------------- */

const PRIMER = [
  {
    title: 'Pool & lanes',
    body: 'A pool is a participant; lanes split roles. Sequence flow never crosses a pool boundary.',
    symbol: (
      <svg viewBox="0 0 120 64" className="h-14 w-[120px]" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="112" height="56" stroke="#1c1f1b" strokeWidth="1.4" />
        <line x1="4" y1="32" x2="116" y2="32" stroke="#1c1f1b" strokeWidth="1" />
        <rect x="4" y="4" width="20" height="56" fill="rgba(28,31,27,0.06)" stroke="#1c1f1b" strokeWidth="1" />
      </svg>
    ),
  },
  {
    title: 'Start & end events',
    body: 'Start events trigger the process; end events are outcomes. A timer start launches scheduled monitoring.',
    symbol: (
      <svg viewBox="0 0 120 64" className="h-14 w-[120px]" fill="none" aria-hidden="true">
        <circle cx="34" cy="32" r="15" stroke="#456787" strokeWidth="1.6" />
        <circle cx="86" cy="32" r="15" stroke="#3b6b51" strokeWidth="2.4" />
        <circle cx="86" cy="32" r="10" stroke="#3b6b51" strokeWidth="1" />
      </svg>
    ),
  },
  {
    title: 'Task',
    body: 'A task is an activity performed by a role or system. Human and automated tasks share the same notation.',
    symbol: (
      <svg viewBox="0 0 120 64" className="h-14 w-[120px]" fill="none" aria-hidden="true">
        <rect x="14" y="16" width="92" height="32" rx="4" fill="#f7f3eb" stroke="#456787" strokeWidth="1.5" />
        <line x1="34" y1="28" x2="86" y2="28" stroke="#565c53" strokeWidth="1" />
        <line x1="42" y1="37" x2="78" y2="37" stroke="#565c53" strokeWidth="1" />
      </svg>
    ),
  },
  {
    title: 'Gateway',
    body: 'A gateway splits or merges flow. Every branch is labelled and exclusive, or explicitly parallel.',
    symbol: (
      <svg viewBox="0 0 120 64" className="h-14 w-[120px]" fill="none" aria-hidden="true">
        <path d="M60 8 L93 32 L60 56 L27 32 Z" fill="#f7f3eb" stroke="#8b611d" strokeWidth="1.6" />
        <path d="M53 25 L67 39 M67 25 L53 39" stroke="#8b611d" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Sequence flow',
    body: 'A solid arrow orders activities inside one pool. It cannot connect work in two separate pools.',
    symbol: (
      <svg viewBox="0 0 120 64" className="h-14 w-[120px]" fill="none" aria-hidden="true">
        <line x1="12" y1="32" x2="94" y2="32" stroke="#565c53" strokeWidth="1.6" />
        <path d="M94 32 l-14 -7 v14 Z" fill="#565c53" />
      </svg>
    ),
  },
  {
    title: 'Message flow',
    body: 'A dashed line crosses pool boundaries: inquiry submission, correction request, customer response.',
    symbol: (
      <svg viewBox="0 0 120 64" className="h-14 w-[120px]" fill="none" aria-hidden="true">
        <circle cx="14" cy="32" r="4" stroke="#456787" strokeWidth="1.4" />
        <line x1="18" y1="32" x2="96" y2="32" stroke="#456787" strokeWidth="1.6" strokeDasharray="6 6" />
        <path d="M98 32 L86 26 M98 32 L86 38" stroke="#456787" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Data object & store',
    body: 'Data objects travel with a task; data stores persist records: Lead_Register and Follow_Up_Queue.',
    symbol: (
      <svg viewBox="0 0 120 64" className="h-14 w-[120px]" fill="none" aria-hidden="true">
        <path d="M12 16 H42 L48 22 V50 H12 Z" fill="#f7f3eb" stroke="#456787" strokeWidth="1.4" />
        <path d="M42 16 V22 H48" stroke="#456787" strokeWidth="1.2" />
        <path d="M74 20 V28 A18 6 0 0 0 110 28 V20" fill="#f7f3eb" stroke="#3b6b51" strokeWidth="1.4" />
        <ellipse cx="92" cy="20" rx="18" ry="6" fill="#efeae0" stroke="#3b6b51" strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    title: 'Boundary event',
    body: 'Attached to a task: an error interrupts save/transfer; a timer flags an overdue follow-up.',
    symbol: (
      <svg viewBox="0 0 120 64" className="h-14 w-[120px]" fill="none" aria-hidden="true">
        <rect x="16" y="18" width="62" height="28" rx="4" fill="#f7f3eb" stroke="#456787" strokeWidth="1.4" />
        <circle cx="88" cy="46" r="12" fill="#f7f3eb" stroke="#b23a24" strokeWidth="1.6" />
        <circle cx="88" cy="46" r="8.5" stroke="#b23a24" strokeWidth="1" />
        <path d="M88 40 V46 L93 49" stroke="#b23a24" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function BpmnPrimerScene() {
  return (
    <SceneFrame
      section="AS-IS BPMN"
      title="Reading BPMN through the lead process"
      subtitle="Core notation used in the BP-01 and BP-02 models — each symbol has a precise process meaning."
    >
      <div className="flex h-full flex-col">
        <div className="grid min-h-0 flex-1 grid-cols-4 gap-x-7 gap-y-4">
          {PRIMER.map((item) => (
            <article key={item.title} className="flex min-h-0 flex-col border-t border-ink/25 pt-2">
              <div className="flex items-center gap-4">
                {item.symbol}
                <h2 className="font-display text-[28px] font-semibold uppercase leading-[0.9] text-ink">{item.title}</h2>
              </div>
              <p className="mt-1.5 text-[14.5px] leading-[1.36] text-ink-2">{item.body}</p>
            </article>
          ))}
        </div>
        <p className="mt-3 shrink-0 border-t border-ink/20 pt-2 text-[13px] leading-[1.38] text-ink-3">
          <span className="font-semibold text-ink-2">Rule of the model:</span> sequence flows stay inside one pool; message flows
          cross pools; boundary events show exceptions; dotted associations link data to the tasks that read or write it.
        </p>
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* AS-IS walkthrough synthesis                                                */
/* -------------------------------------------------------------------------- */

export function BpmnAsIsWalkthroughScene() {
  const bp01 = BPMN_MODEL_METRICS['BP-01'];
  const bp02 = BPMN_MODEL_METRICS['BP-02'];
  return (
    <SceneFrame
      section="AS-IS BPMN"
      title="Handoffs, exceptions and data across the AS-IS models"
      subtitle="What the BP-01 and BP-02 walkthroughs reveal — read from the reconstructed models, not assumed from the case."
    >
      <div className="flex h-full flex-col">
        <div className="grid min-h-0 flex-1 grid-cols-12 gap-8">
          <section className="col-span-4 flex flex-col border-r border-ink/20 pr-6">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-blue">
              Handoffs across pools
            </div>
            <ul className="mt-3 space-y-3 text-[15px] leading-[1.36] text-ink-2">
              <li><span className="font-semibold text-ink">BP-01:</span> inquiry submission crosses from the customer pool into the business; correction requests cross back when validation fails.</li>
              <li><span className="font-semibold text-ink">BP-02:</span> permitted outbound communication crosses to the customer; the reply returns across the pool boundary.</li>
              <li><span className="font-semibold text-ink">Sales escalation:</span> a sales task is created explicitly — a human handoff, not an informal favour.</li>
            </ul>
            <div className="mt-auto border-t border-ink/20 pt-2 font-mono text-[10px] leading-[1.45] text-ink-4">
              BP-01: {bp01.tasks} tasks · {bp01.gateways} gateways · {bp01.messageFlows} message flows · {bp01.boundaryEvents} boundary event<br />
              BP-02: {bp02.tasks} tasks · {bp02.gateways} gateways · {bp02.messageFlows} message flows · {bp02.boundaryEvents} boundary event
            </div>
          </section>

          <section className="col-span-4 flex flex-col border-r border-ink/20 pr-6">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-amber">
              Exception paths modelled
            </div>
            <ul className="mt-3 space-y-3 text-[15px] leading-[1.36] text-ink-2">
              <li><span className="font-semibold text-ink">BP-01 validation:</span> invalid inquiry ends without a lead row; the customer must correct and resubmit.</li>
              <li><span className="font-semibold text-ink">BP-01 error boundary:</span> save/transfer failure logs the error and recovers manually — “Not registered”, not silently lost.</li>
              <li><span className="font-semibold text-ink">BP-02 permission & response:</span> non-contactable or unpermitted leads are retained or suppressed; no response is explicit and follow-up is bounded to an attempt limit.</li>
              <li><span className="font-semibold text-ink">BP-02 overdue timer:</span> an open follow-up past its due date interrupts the task, notifies the owner and escalates.</li>
            </ul>
          </section>

          <section className="col-span-4 flex flex-col">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-violet">
              Data & control dependencies
            </div>
            <ul className="mt-3 space-y-3 text-[15px] leading-[1.36] text-ink-2">
              <li><span className="font-semibold text-ink">Data records:</span> inquiry form data, duplicate review outcome, consent and contact preference, interaction history, follow-up task/outcome.</li>
              <li><span className="font-semibold text-ink">Data stores:</span> the shared lead register persists records and outcomes with a reason.</li>
              <li><span className="font-semibold text-ink">Control signal:</span> human review appears at duplicate checks, permission outcomes, response assessment and final sales qualification.</li>
            </ul>
            <p className="mt-auto border-l-2 border-amber pl-3 text-[13.5px] leading-[1.36] text-ink-3">
              Reconstructed baseline: role ownership, volumes and actual failure frequencies remain unvalidated and need business-owner sign-off.
            </p>
          </section>
        </div>
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* TO-BE BPMN model                                                           */
/* -------------------------------------------------------------------------- */

export function ToBeBpmnScene() {
  return (
    <SceneFrame
      section="TO-BE design"
      title="The TO-BE process — redesigned BP-01 and BP-02"
      subtitle="Automated intake, hard guardrails, human-owned decisions and a separate daily monitor — analytical TO-BE model, not observed practice."
      right={<span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-blue">TO-BE reconstructed · BPMN 2.0</span>}
    >
      <div className="flex h-full flex-col">
        <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden border border-ink/25 bg-paper-3">
          <div className="flex shrink-0 items-center justify-between border-b border-ink/15 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-3">
            <span>Analytical TO-BE collaboration view · BP-01 intake + BP-02 monitor</span>
            <span>2 pools · 3 business lanes</span>
          </div>
          <div className="draft-dots relative min-h-0 flex-1 p-2">
            <svg viewBox="0 0 1400 570" className="h-full w-full" preserveAspectRatio="xMidYMid meet" role="img" aria-label="TO-BE BPMN collaboration model with pools, lanes, tasks, gateways, message flow, boundary event and data stores">
              <BpmnDefs />

              {/* Pools & lanes */}
              <PoolFrame x={2} y={2} w={1396} h={86} label="Prospective customer" labelW={30} />
              <PoolFrame x={2} y={98} w={1396} h={462} label="Online retail business · TO-BE reconstructed" labelW={30} />
              <Lane x={32} y={98} w={1366} h={214} label="BP-01 · n8n intake workflow" labelW={28} first />
              <Lane x={32} y={312} w={1366} h={146} label="BP-01 / BP-02 · Human review & sales" labelW={28} />
              <Lane x={32} y={458} w={1366} h={102} label="BP-02 · daily monitor" labelW={28} />

              {/* Customer pool */}
              <StartEvent id="c-start" cx={58} cy={44} state="normal" />
              <Flow id="sf-c1" pts={[[72, 44], [96, 44]]} state="normal" />
              <Task id="c-form" x={96} y={18} w={210} h={52} lines={['Complete & submit', 'inquiry form']} state="normal" />
              <Flow id="sf-c2" pts={[[306, 44], [325, 44]]} state="normal" />
              <EndEvent id="c-end" cx={338} cy={44} r={13} state="normal" label="Inquiry submitted" labelAnchor="start" />
              <Flow id="mf-submit" kind="msg" tone="msg" pts={[[201, 70], [201, 98], [235, 98], [235, 126]]} state="normal" label="form submission" labelAt={[243, 110]} labelAnchor="start" />

              {/* Lane A — n8n intake workflow */}
              <Task id="receive" x={130} y={126} w={210} h={52} lines={['Receive webhook', '& normalise']} state="normal" />
              <Flow id="sf-r-g" pts={[[340, 152], [364, 152]]} state="normal" />
              <Gate id="gw-valid" cx={390} cy={152} half={26} state="normal" label="Valid & complete?" labelPos="above" />
              <Flow id="sf-valid-no" pts={[[390, 178], [390, 196], [350, 196], [350, 210]]} state="normal" label="No" labelAt={[382, 191]} labelAnchor="end" />
              <Task id="invalid" x={250} y={210} w={200} h={48} lines={['Return for correction /', 'log invalid submission']} state="normal" tone="#8b611d" />
              <Flow id="sf-invalid-end" pts={[[450, 234], [502, 234]]} state="normal" />
              <EndEvent id="end-invalid" cx={515} cy={234} r={13} state="normal" label="No lead created" labelAnchor="start" tone="#b23a24" />

              <Flow id="sf-valid-yes" pts={[[416, 152], [440, 152]]} state="normal" label="Yes" labelAt={[424, 144]} labelAnchor="start" />
              <Task id="dup-check" x={440} y={126} w={210} h={52} lines={['Check normalised', 'duplicate']} state="normal" />
              <Flow id="sf-dup-check" pts={[[650, 152], [654, 152]]} state="normal" />
              <Gate id="gw-dup" cx={680} cy={152} half={26} state="normal" label="Duplicate match?" labelPos="above" />
              <Flow id="sf-dup-no" pts={[[706, 152], [799, 152]]} state="normal" label="No" labelAt={[748, 144]} />
              <Gate id="gw-consent" cx={825} cy={152} half={26} state="normal" label="Consent permits outreach?" labelPos="above" />
              <Flow id="sf-dup-yes" pts={[[680, 178], [680, 330], [600, 330], [600, 350]]} state="normal" label="Yes" labelAt={[688, 190]} labelAnchor="start" />

              {/* Consent no → suppress */}
              <Flow id="sf-consent-no" pts={[[825, 178], [825, 245]]} state="normal" label="No" labelAt={[817, 193]} labelAnchor="end" />
              <EndEvent id="end-suppressed" cx={825} cy={258} r={13} state="normal" label="Suppressed / retained" />

              {/* Consent yes → score & register */}
              <Flow id="sf-consent-yes" pts={[[851, 152], [880, 152]]} state="normal" label="Yes" labelAt={[855, 144]} labelAnchor="start" />
              <Task id="score" x={880} y={126} w={190} h={52} lines={['Score &', 'register lead']} state="normal" tone="#3b6b51" />
              <BoundaryEvent id="boundary-error" cx={1040} cy={178} kind="error" tone="#b23a24" state="normal" />
              <Flow id="sf-error" kind="dashed" tone="danger" pts={[[1040, 189], [1040, 286], [995, 286], [995, 350]]} state="normal" label="save / transfer fails" labelAt={[1032, 236]} labelAnchor="end" />

              <Flow id="sf-score-queue" pts={[[1070, 152], [1100, 152]]} state="normal" />
              <Task id="queue-notice" x={1100} y={126} w={200} h={52} lines={['Queue internal', 'reviewer notice']} state="normal" />
              <Flow id="sf-queue-review" pts={[[1200, 178], [1200, 350]]} state="normal" label="internal notice" labelAt={[1210, 244]} labelAnchor="start" />

              <DataStore id="data-lead-register" x={500} y={252} w={140} h={48} label="Lead_Register" state="normal" />
              <Assoc id="assoc-register" pts={[[575, 178], [575, 252]]} state="normal" />
              <DataObject id="data-inquiry" x={100} y={190} label="Inquiry data" state="normal" lines={1} />
              <Assoc id="assoc-inquiry" pts={[[190, 178], [190, 184], [123, 184], [123, 190]]} state="normal" />

              {/* Lane B — human reviewer / sales */}
              <Task id="human-dup" x={510} y={350} w={180} h={46} lines={['Human duplicate', 'review']} state="normal" tone="#8b611d" />
              <Flow id="sf-human-dup-end" pts={[[690, 373], [711, 373]]} state="normal" />
              <EndEvent id="end-human-dup" cx={724} cy={373} r={12} state="normal" label="Review queued" labelAnchor="start" tone="#8b611d" />

              <Task id="human-review" x={1105} y={350} w={190} h={46} lines={['Review lead &', 'decide next step']} state="normal" tone="#675a7a" />
              <Flow id="sf-human-review-end" pts={[[1295, 373], [1320, 373]]} state="normal" />
              <EndEvent id="end-human-next" cx={1332} cy={373} r={12} state="normal" label="Human next step" labelDy={29} tone="#675a7a" />

              <Task id="error-recovery" x={900} y={350} w={190} h={46} lines={['Log error &', 'manual recovery']} state="normal" tone="#8b611d" />
              <Flow id="sf-error-end" pts={[[900, 373], [887, 373]]} state="normal" tone="danger" />
              <EndEvent id="end-error" cx={875} cy={373} r={12} state="normal" label="Not registered" labelDy={29} tone="#b23a24" />

              {/* Lane C — daily monitor */}
              <StartEvent id="timer-start" cx={80} cy={492} state="normal" tone="#8b611d" label="Timer · daily" />
              <Flow id="sf-timer-read" pts={[[94, 492], [120, 492]]} state="normal" />
              <Task id="read-queue" x={120} y={468} w={200} h={48} lines={['Read', 'Follow_Up_Queue']} state="normal" />
              <Flow id="sf-read-gate" pts={[[320, 492], [338, 492], [338, 500], [354, 500]]} state="normal" />
              <Gate id="gw-overdue" cx={380} cy={500} half={26} state="normal" label="Overdue?" labelPos="above" />
              <Flow id="sf-overdue-yes" pts={[[406, 500], [428, 500], [428, 493], [450, 493]]} state="normal" label="Yes" labelAt={[420, 490]} />
              <Task id="alert-owner" x={450} y={470} w={180} h={46} lines={['Alert', 'owner']} state="normal" tone="#b23a24" />
              <Flow id="sf-alert-end" pts={[[630, 493], [653, 493]]} state="normal" />
              <EndEvent id="end-alerted" cx={665} cy={493} r={12} state="normal" label="Owner alerted" labelAnchor="start" />
              <Flow id="sf-overdue-no" pts={[[380, 526], [380, 536]]} state="normal" label="No" labelAt={[388, 535]} labelAnchor="start" />
              <EndEvent id="end-no-alert" cx={380} cy={547} r={11} state="normal" label="No alert" labelAnchor="start" />

              <DataStore id="data-followup" x={860} y={468} w={190} h={52} label="Follow_Up_Queue" state="normal" />
              <Assoc id="assoc-followup" pts={[[220, 516], [220, 534], [955, 534], [955, 520]]} state="normal" />
            </svg>
          </div>
        </div>
        <p className="mt-2 shrink-0 border-t border-ink/20 pt-2 text-[12.5px] leading-[1.38] text-ink-3">
          <span className="font-semibold text-ink-2">How it addresses the AS-IS gaps:</span> validation, exact duplicate lookup,
          consent gate and score/register are automated in n8n; duplicate review, qualification, communication and conversion
          stay human; invalid, suppressed, error and overdue paths are explicit. No automated customer message is sent. This is
          our design reconstruction, not observed Casio practice.
        </p>
      </div>
    </SceneFrame>
  );
}
