import { useMemo, useState } from 'react';
import { SceneFrame, Stepper } from '../components/ui';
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
  makeElState,
  type ElState,
} from '../components/bpmn';
import { BPMN_MODELS, stepDurations, type BpmnProcessKey } from '../content/bpmn';
import { useSequence } from '../lib/useSequence';
import { usePresentation } from '../state/PresentationContext';

export function AsIsBp01Scene() {
  return (
    <AsIsProcessScene
      num="13"
      processKey="BP-01"
      title="AS-IS BP-01 — capture & registration"
      subtitle="Reconstructed baseline, not observed practice. Sequence flows stay inside a pool; message flows cross between pools."
    />
  );
}

export function AsIsBp02Scene() {
  return (
    <AsIsProcessScene
      num="14"
      processKey="BP-02"
      title="AS-IS BP-02 — nurturing & conversion"
      subtitle="Reconstructed baseline, not observed practice. Sequence flows stay inside a pool; message flows cross between pools."
    />
  );
}

export function AsIsModelsScene() {
  const [processKey, setProcessKey] = useState<BpmnProcessKey>('BP-01');
  const { playCue } = usePresentation();
  const switchModel = (key: BpmnProcessKey) => {
    if (key === processKey) return;
    playCue('tick');
    setProcessKey(key);
  };
  const tabs: { key: BpmnProcessKey; label: string }[] = [
    { key: 'BP-01', label: 'BP-01 · capture & registration' },
    { key: 'BP-02', label: 'BP-02 · nurturing & conversion' },
  ];
  return (
    <SceneFrame
      section="AS-IS BPMN"
      title="AS-IS BPMN models — BP-01 and BP-02"
      subtitle="Reconstructed baseline, not observed practice. Switch models and step through the flow: sequence flows stay inside a pool; message flows cross between pools."
      right={
        <div className="flex items-center gap-1.5" role="group" aria-label="Select AS-IS BPMN model">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              aria-pressed={processKey === tab.key}
              onClick={() => switchModel(tab.key)}
              className={
                processKey === tab.key
                  ? 'rounded-[2px] border border-ink bg-ink px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-paper'
                  : 'rounded-[2px] border border-ink/30 px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-ink-2 transition hover:border-ink'
              }
            >
              {tab.label}
            </button>
          ))}
        </div>
      }
    >
      <div className="flex h-full flex-col">
        <BpmnPanel key={processKey} processKey={processKey} />
      </div>
    </SceneFrame>
  );
}

function AsIsProcessScene({
  num,
  processKey,
  title,
  subtitle,
}: {
  num: string;
  processKey: BpmnProcessKey;
  title: string;
  subtitle: string;
}) {
  return (
    <SceneFrame
      num={num}
      section="AS-IS process models"
      title={title}
      subtitle={subtitle}
      right={<span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-red">Reconstructed baseline · BPMN 2.0</span>}
    >
      <div className="flex h-full flex-col">
        <BpmnPanel key={processKey} processKey={processKey} />
      </div>
    </SceneFrame>
  );
}

function BpmnPanel({ processKey }: { processKey: BpmnProcessKey }) {
  const model = BPMN_MODELS[processKey];
  const { reducedMotion } = usePresentation();
  const durations = useMemo(() => stepDurations(model), [model]);
  const seq = useSequence({ durations });
  const activeIndex = reducedMotion ? 0 : Math.min(seq.step, model.steps.length - 1);
  const activeStep = model.steps[activeIndex];
  const focus = useMemo(() => new Set(activeStep.focus), [activeStep]);
  const state = useMemo(() => makeElState(focus), [focus]);

  return (
    <>
      <section className="relative flex min-h-0 flex-1 flex-col overflow-hidden border border-ink/25 bg-paper-3">
        <div className="relative z-10 flex shrink-0 items-center justify-between border-b border-ink/15 px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-3">
          <span>Reconstructed AS-IS · BPMN collaboration view</span>
          <span>
            {activeIndex === 0 ? 'Overview · all elements' : `Focus step ${activeIndex} / ${model.steps.length - 1}`}
          </span>
        </div>
        <div className="draft-dots relative min-h-0 flex-1 p-2">
          {processKey === 'BP-01' ? <Bp01Diagram state={state} /> : <Bp02Diagram state={state} />}
        </div>
      </section>

      {/* Narration + sequence controls */}
      <section className="flex shrink-0 items-start gap-6 border-t border-ink/25 pt-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-3">
            <span className="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-red">
              {activeIndex === 0 ? 'Overview' : `Step ${activeIndex} / ${model.steps.length - 1}`}
            </span>
            <span className="font-display text-[26px] font-semibold uppercase leading-none tracking-[0.005em] text-ink">
              {activeStep.title}
            </span>
          </div>
          <p className="mt-1.5 max-w-[1050px] text-[16px] leading-[1.4] text-ink-2">{activeStep.text}</p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-2">
          <Stepper
            step={seq.step}
            count={seq.count}
            running={seq.running}
            onPrev={seq.prev}
            onNext={seq.next}
            onToggle={seq.toggle}
            onRestart={seq.restart}
          />
        </div>
      </section>
    </>
  );
}

/* ========================================================================== */
/* BP-01 diagram — viewBox 1380 × 500                                          */
/* ========================================================================== */

function Bp01Diagram({ state }: { state: (id: string) => ElState }) {
  return (
    <svg viewBox="0 0 1380 500" className="h-full w-full" preserveAspectRatio="xMidYMid meet" role="img" aria-label="BP-01 reconstructed AS-IS BPMN collaboration diagram">
      <BpmnDefs />

      {/* Pools & lanes */}
      <PoolFrame x={2} y={2} w={1376} h={92} label="Prospective customer" labelW={30} />
      <PoolFrame x={2} y={102} w={1376} h={394} label="Online retail business · reconstructed" labelW={30} />
      <Lane x={32} y={102} w={1346} h={96} label="Marketing / digital" labelW={28} first />
      <Lane x={32} y={198} w={1346} h={298} label="Lead register / n8n" labelW={28} />

      {/* ---------------- Customer pool flow ---------------- */}
      <StartEvent id="c-start" cx={94} cy={46} state={state('c-start')} label="Interest" labelDy={34} />
      <Flow id="sf-cust-1" pts={[[108, 46], [130, 46]]} state={state('sf-cust-1')} />
      <Task id="c-view" x={130} y={20} w={116} h={52} lines={['View product /', 'content']} state={state('c-view')} />
      <Flow id="sf-cust-2" pts={[[246, 46], [268, 46]]} state={state('sf-cust-2')} />
      <Task id="c-choose" x={268} y={20} w={124} h={52} lines={['Choose inquiry /', 'contact']} state={state('c-choose')} />
      <Flow id="sf-cust-3" pts={[[392, 46], [414, 46]]} state={state('sf-cust-3')} />
      <Task id="c-form" x={414} y={20} w={132} h={52} lines={['Complete &', 'submit form']} state={state('c-form')} />
      <Flow id="sf-cust-4" pts={[[546, 46], [564, 46]]} state={state('sf-cust-4')} />
      <EndEvent id="c-end-enquiry" cx={578} cy={46} r={13} state={state('c-end-enquiry')} label="Enquiry submitted" labelAnchor="start" labelDy={4} tone="#67e8f9" />

      <Task id="c-request" x={682} y={20} w={120} h={52} lines={['Request', 'correction']} state={state('c-request')} tone="#fbbf24" />
      <Flow id="sf-cust-5" pts={[[802, 46], [824, 46]]} state={state('sf-cust-5')} />
      <EndEvent id="c-end-nolead" cx={838} cy={46} r={13} state={state('c-end-nolead')} label="Not registered yet" labelAnchor="start" labelDy={4} tone="#fb7185" />

      {/* Submission message flow across the pool boundary */}
      <Flow id="mf-submit" kind="msg" tone="msg" pts={[[480, 72], [480, 90], [613, 90], [613, 124]]} state={state('mf-submit')} label="inquiry submitted" labelAt={[548, 84]} />

      {/* Correction request message flow back to the customer */}
      <Flow id="mf-correction" kind="msg" tone="warn" pts={[[740, 122], [740, 72]]} state={state('mf-correction')} label="No · request correction" labelAt={[730, 100]} labelAnchor="end" />

      {/* ---------------- Marketing / digital lane ---------------- */}
      <Task id="receive" x={548} y={124} w={130} h={52} lines={['Receive', 'submission']} state={state('receive')} />
      <Flow id="sf-receive-valid" pts={[[678, 150], [712, 150]]} state={state('sf-receive-valid')} />
      <Gate id="gw-valid" cx={740} cy={150} half={28} state={state('gw-valid')} label="Valid & complete?" labelPos="above" />

      {/* Valid → lead register lane */}
      <Flow id="sf-valid-yes" pts={[[740, 178], [740, 208], [822, 208], [822, 236]]} state={state('sf-valid-yes')} label="Yes" labelAt={[786, 202]} />

      {/* ---------------- Lead register / n8n lane ---------------- */}
      <Task id="check-dup" x={756} y={236} w={130} h={52} lines={['Check possible', 'duplicate']} state={state('check-dup')} />
      <Flow id="sf-check-dup" pts={[[886, 262], [916, 262]]} state={state('sf-check-dup')} />
      <Gate id="gw-dup" cx={948} cy={262} half={30} state={state('gw-dup')} label="Likely duplicate?" labelPos="above" />

      <Flow id="sf-dup-yes" pts={[[978, 262], [1012, 262]]} state={state('sf-dup-yes')} label="Yes" labelAt={[995, 254]} />
      <Task id="review-dup" x={1012} y={236} w={122} h={52} lines={['Human duplicate', 'review']} state={state('review-dup')} tone="#fbbf24" />
      <Flow id="sf-reviewed" pts={[[1134, 262], [1186, 262]]} state={state('sf-reviewed')} label="Reviewed" labelAt={[1160, 253]} />
      <Task id="create-lead" x={1186} y={236} w={118} h={52} lines={['Create / route', 'lead record']} state={state('create-lead')} tone="#5eead4" />
      <Flow id="sf-create-end" pts={[[1304, 262], [1323, 262]]} state={state('sf-create-end')} />
      <EndEvent id="end-registered" cx={1338} cy={262} r={14} state={state('end-registered')} label="Lead registered" labelDy={31} />

      {/* No duplicate → create directly (routes beneath the review branch) */}
      <Flow id="sf-dup-no" pts={[[948, 292], [948, 340], [1222, 340], [1222, 288]]} state={state('sf-dup-no')} label="No" labelAt={[960, 322]} labelAnchor="start" />

      {/* Error boundary on create / transfer */}
      <BoundaryEvent id="boundary-error" cx={1276} cy={288} kind="error" tone="#fb7185" state={state('boundary-error')} />
      <Flow id="sf-error" kind="dashed" tone="danger" pts={[[1276, 299], [1276, 404], [1156, 404]]} state={state('sf-error')} label="save / transfer fails" labelAt={[1266, 322]} labelAnchor="end" />
      <Task id="log-error" x={1022} y={378} w={134} h={52} lines={['Log error &', 'manual recovery']} state={state('log-error')} tone="#fbbf24" />
      <Flow id="sf-error-end" tone="danger" pts={[[1022, 404], [1004, 404]]} state={state('sf-error-end')} />
      <EndEvent id="end-notreg" cx={990} cy={404} r={14} state={state('end-notreg')} label="Not registered" labelDy={31} tone="#fb7185" />

      {/* Data store, data objects, associations */}
      <Assoc id="assoc-1" pts={[[140, 394], [140, 262], [756, 262]]} state={state('assoc-1')} />
      <Assoc id="assoc-2" pts={[[349, 386], [349, 314], [800, 314], [800, 288]]} state={state('assoc-2')} />
      <Assoc id="assoc-3" pts={[[591, 386], [591, 326], [1079, 326], [1079, 288]]} state={state('assoc-3')} />
      <DataStore id="data-store" x={86} y={394} w={108} h={54} label="Lead register" state={state('data-store')} />
      <DataObject id="data-inquiry" x={326} y={386} label="Inquiry form data" state={state('data-inquiry')} tone="#7ea2ff" />
      <DataObject id="data-review" x={568} y={386} label="Duplicate review outcome" state={state('data-review')} tone="#7ea2ff" />
    </svg>
  );
}

/* ========================================================================== */
/* BP-02 diagram — viewBox 1400 × 500                                          */
/* ========================================================================== */

function Bp02Diagram({ state }: { state: (id: string) => ElState }) {
  return (
    <svg viewBox="0 0 1400 500" className="h-full w-full" preserveAspectRatio="xMidYMid meet" role="img" aria-label="BP-02 reconstructed AS-IS BPMN collaboration diagram">
      <BpmnDefs />

      {/* Pools & lanes */}
      <PoolFrame x={2} y={2} w={1396} h={116} label="Prospective customer" labelW={30} />
      <PoolFrame x={2} y={128} w={1396} h={370} label="Online retail business · reconstructed" labelW={30} />
      <Lane x={32} y={128} w={1366} h={214} label="Marketing automation / lead register" labelW={28} first />
      <Lane x={32} y={342} w={1366} h={156} label="Sales representative" labelW={28} />

      {/* ---------------- Customer pool ---------------- */}
      <StartEvent id="c-start" cx={668} cy={46} state={state('c-start')} tone="#a78bfa" message />
      <Flow id="sf-c1" tone="msg" pts={[[682, 46], [696, 46]]} state={state('sf-c1')} />
      <Task id="c-read" x={696} y={20} w={116} h={52} lines={['Read & decide', 'response']} state={state('c-read')} />
      <Flow id="sf-c2" pts={[[812, 46], [836, 46]]} state={state('sf-c2')} />
      <Gate id="c-gw-responds" cx={862} cy={46} half={26} state={state('c-gw-responds')} label="Responds?" labelPos="below" />

      <Flow id="sf-c3" pts={[[888, 46], [918, 46]]} state={state('sf-c3')} label="Yes" labelAt={[903, 38]} />
      <Task id="c-reply" x={918} y={20} w={114} h={52} lines={['Reply / engage']} state={state('c-reply')} />
      <Flow id="sf-c4" pts={[[1032, 46], [1056, 46]]} state={state('sf-c4')} />
      <EndEvent id="c-end-response" cx={1070} cy={46} r={13} state={state('c-end-response')} label="Response sent" labelAnchor="start" labelDy={4} tone="#67e8f9" />

      <Flow id="sf-c5" pts={[[862, 72], [862, 92], [986, 92]]} state={state('sf-c5')} label="No response" labelAt={[938, 108]} tone="danger" />
      <EndEvent id="c-end-noresponse" cx={1000} cy={92} r={11} state={state('c-end-noresponse')} tone="#fb7185" />

      {/* Cross-pool message flows */}
      <Flow id="mf-outbound" kind="msg" tone="msg" pts={[[753, 158], [753, 72]]} state={state('mf-outbound')} />
      <Flow id="mf-response" kind="msg" tone="msg" pts={[[975, 72], [1094, 158]]} state={state('mf-response')} />

      {/* ---------------- Marketing row 1 (center y 184) ---------------- */}
      <StartEvent id="b-start" cx={100} cy={184} state={state('b-start')} label="Lead available" labelDy={36} />
      <Flow id="sf-b1" pts={[[113, 184], [130, 184]]} state={state('sf-b1')} />
      <Task id="b-review" x={130} y={158} w={104} h={52} lines={['Review lead', 'details']} state={state('b-review')} />
      <Flow id="sf-b2" pts={[[234, 184], [246, 184]]} state={state('sf-b2')} />
      <Task id="b-check-consent" x={246} y={158} w={116} h={52} lines={['Check consent &', 'contactability']} state={state('b-check-consent')} />
      <Flow id="sf-b3" pts={[[362, 184], [372, 184]]} state={state('sf-b3')} />
      <Gate id="gw-permitted" cx={400} cy={184} half={28} state={state('gw-permitted')} label="Contactable & permitted?" labelPos="above" />

      <Flow id="sf-b4" pts={[[428, 184], [454, 184]]} state={state('sf-b4')} label="Yes" labelAt={[441, 176]} />
      <Task id="b-apply-priority" x={454} y={158} w={102} h={52} lines={['Apply priority', 'rule']} state={state('b-apply-priority')} />
      <Flow id="sf-b6" pts={[[556, 184], [568, 184]]} state={state('sf-b6')} />
      <Task id="b-assign-owner" x={568} y={158} w={116} h={52} lines={['Assign owner /', 'nurture path']} state={state('b-assign-owner')} />
      <Flow id="sf-b7" pts={[[684, 184], [696, 184]]} state={state('sf-b7')} />
      <Task id="b-send" x={696} y={158} w={114} h={52} lines={['Send permitted', 'communication']} state={state('b-send')} />
      <Flow id="sf-b8" pts={[[810, 184], [834, 184]]} state={state('sf-b8')} />
      <Task id="b-wait" x={834} y={158} w={108} h={52} lines={['Record & wait', 'for response']} state={state('b-wait')} />
      <Flow id="sf-b9" pts={[[942, 184], [956, 184]]} state={state('sf-b9')} />
      <Gate id="gw-response" cx={984} cy={184} half={28} state={state('gw-response')} label="Response received?" labelPos="above" />

      <Flow id="sf-b10" pts={[[1012, 184], [1036, 184]]} state={state('sf-b10')} label="Yes" labelAt={[1024, 175]} />
      <Task id="b-assess" x={1036} y={158} w={116} h={52} lines={['Assess response', '/ interest']} state={state('b-assess')} />
      <Flow id="sf-b11" pts={[[1152, 184], [1170, 184]]} state={state('sf-b11')} />
      <Gate id="gw-human" cx={1200} cy={184} half={30} state={state('gw-human')} label="Human assistance or sales review?" labelPos="above" />

      {/* Human help / sales review = No → continue permitted nurture */}
      <Flow id="sf-b12" pts={[[1230, 184], [1256, 184]]} state={state('sf-b12')} label="No" labelAt={[1243, 175]} />
      <Task id="b-continue-nurture" x={1256} y={158} w={114} h={52} lines={['Continue permitted', 'nurture']} state={state('b-continue-nurture')} />
      <Flow id="sf-b13" pts={[[1313, 210], [1313, 270]]} state={state('sf-b13')} />
      <EndEvent id="end-nurture" cx={1313} cy={283} r={13} state={state('end-nurture')} label="Retained in nurture" labelDy={30} />

      {/* Human help / sales review = Yes → sales rep task */}
      <Flow id="sf-b14" pts={[[1200, 214], [1200, 360], [1021, 360], [1021, 384]]} state={state('sf-b14')} label="Yes" labelAt={[1212, 234]} labelAnchor="start" />

      {/* ---------------- Marketing row 2 — suppression, no response, limited follow-up ---------------- */}
      <Flow id="sf-b5" pts={[[400, 212], [400, 236], [140, 236], [140, 264]]} state={state('sf-b5')} label="No" labelAt={[390, 230]} labelAnchor="end" />
      <EndEvent id="end-suppressed" cx={140} cy={278} r={14} state={state('end-suppressed')} label="Retained / suppressed" labelDy={31} tone="#fbbf24" />

      <Flow id="sf-b15" pts={[[984, 212], [984, 236], [890, 236], [890, 260]]} state={state('sf-b15')} label="No" labelAt={[994, 230]} labelAnchor="start" tone="danger" />
      <Task id="b-record-noresponse" x={826} y={260} w={128} h={52} lines={['Record no response;', 'schedule review']} state={state('b-record-noresponse')} />
      <Flow id="sf-b16" pts={[[826, 286], [790, 286]]} state={state('sf-b16')} />
      <Task id="b-schedule-next" x={664} y={260} w={126} h={52} lines={['Schedule next', 'permitted follow-up']} state={state('b-schedule-next')} tone="#fbbf24" small />
      <Flow id="sf-b17" pts={[[664, 286], [636, 286]]} state={state('sf-b17')} />
      <EndEvent id="end-dormant" cx={622} cy={286} r={13} state={state('end-dormant')} label="Dormant at limit" labelDy={31} tone="#fbbf24" />

      {/* Data artifacts in the lower-left of the marketing lane */}
      <DataStore id="data-store" x={230} y={266} w={102} h={50} label="Lead register" state={state('data-store')} />
      <DataObject id="data-consent" x={358} y={262} w={44} h={44} label="Consent & preference" state={state('data-consent')} lines={2} />
      <DataObject id="data-history" x={446} y={262} w={44} h={44} label="Interaction history" state={state('data-history')} lines={2} />
      <DataObject id="data-task" x={528} y={262} w={44} h={44} label="Task & follow-up record" state={state('data-task')} lines={2} />

      {/* Timer boundary event on follow-up scheduling → notify owner & escalate */}
      <BoundaryEvent id="boundary-timer" cx={890} cy={312} kind="timer" tone="#fbbf24" state={state('boundary-timer')} />
      <Flow id="sf-b18" kind="dashed" tone="warn" pts={[[890, 323], [890, 410], [652, 410]]} state={state('sf-b18')} label="due date passes" labelAt={[880, 350]} labelAnchor="end" />
      <Task id="b-notify-overdue" x={506} y={384} w={146} h={52} lines={['Notify owner &', 'escalate overdue']} state={state('b-notify-overdue')} tone="#fbbf24" />
      <Flow id="sf-b19" tone="warn" pts={[[506, 410], [478, 410]]} state={state('sf-b19')} />
      <EndEvent id="end-escalated" cx={464} cy={410} r={13} state={state('end-escalated')} label="Escalated · manual queue" labelDy={34} tone="#fb7185" />

      {/* ---------------- Sales representative lane ---------------- */}
      <Task id="s-create-task" x={958} y={384} w={126} h={52} lines={['Create task &', 'assign sales rep']} state={state('s-create-task')} tone="#c4b5fd" />
      <Flow id="sf-b20" pts={[[1084, 410], [1104, 410]]} state={state('sf-b20')} />
      <Gate id="gw-sales-ready" cx={1132} cy={410} half={28} state={state('gw-sales-ready')} label="Sales-ready?" labelPos="above" />

      <Flow id="sf-b21" pts={[[1160, 410], [1190, 410]]} state={state('sf-b21')} label="Yes" labelAt={[1175, 401]} />
      <Task id="s-review" x={1190} y={384} w={116} h={52} lines={['Rep reviews &', 'progresses']} state={state('s-review')} tone="#c4b5fd" />
      <Flow id="sf-b22" pts={[[1306, 410], [1332, 410]]} state={state('sf-b22')} />
      <EndEvent id="end-progressed" cx={1346} cy={410} r={13} state={state('end-progressed')} label="Progressed" labelDy={31} />

      <Flow id="sf-b23" pts={[[1132, 438], [1132, 456]]} state={state('sf-b23')} label="No" labelAt={[1142, 452]} />
      <EndEvent id="end-retain-sales" cx={1132} cy={470} r={12} state={state('end-retain-sales')} label="Retain in nurture with next action" labelAnchor="end" labelDy={4} tone="#fbbf24" />
    </svg>
  );
}
