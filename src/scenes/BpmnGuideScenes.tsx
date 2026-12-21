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

/* -------------------------------------------------------------------------- */
/* Scene 9 — The TO-BE process                                                */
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
              <PoolFrame x={2} y={2} w={1396} h={86} label="Customer" labelW={30} />
              <PoolFrame x={2} y={98} w={1396} h={462} label="Online retail business · TO-BE reconstructed" labelW={30} />
              <Lane x={32} y={98} w={1366} h={214} label="BP-01 · n8n intake workflow" labelW={28} first />
              <Lane x={32} y={312} w={1366} h={146} label="Human review & sales" labelW={28} />
              <Lane x={32} y={458} w={1366} h={102} label="BP-02 daily monitor" labelW={28} />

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
