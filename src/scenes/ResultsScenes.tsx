import { SceneFrame } from '../components/ui';
import { BPMN_MODEL_METRICS } from '../content/bpmn';
import { TOBE_STAGES } from '../content/tobe';
import { ARCH_EDGES, ARCH_NODES } from '../content/architecture';
import { TEST_CASES, TEST_EVIDENCE_META } from '../content/testEvidence';
import { DEMO_PRESETS, SYNTHETIC_REGISTER } from '../content/leadDemo';
import { OUTCOME_META, runLead } from '../lib/leadEngine';
import { EVIDENCE_SOURCES } from '../content/research';

/* -------------------------------------------------------------------------- */
/* Before → after transformation table                                        */
/* -------------------------------------------------------------------------- */

const TRANSFORMATION = [
  {
    challenge: 'Incomplete information',
    improvement: 'Input validation & normalisation',
    evidence: 'n8n validation workflow design + Lead Lab validation gate',
    benefit: 'Better data quality',
  },
  {
    challenge: 'Duplicate enquiries',
    improvement: 'Duplicate detection',
    evidence: 'Exact normalised email/phone lookup + duplicate_review task',
    benefit: 'More consistent records',
  },
  {
    challenge: 'Unclear prioritisation',
    improvement: 'Priority scoring',
    evidence: 'Transparent +2 / +1 / +1 score + human review task',
    benefit: 'Better reviewer visibility',
  },
  {
    challenge: 'Consent uncertainty',
    improvement: 'Consent checks',
    evidence: 'Hard permission gate; opt-out or unknown suppresses outreach',
    benefit: 'More responsible communication',
  },
  {
    challenge: 'Overdue follow-ups',
    improvement: 'Scheduled monitoring',
    evidence: 'Daily BP-02 monitor + owner alert + configured attempt limit',
    benefit: 'Better follow-up visibility',
  },
];

export function BeforeAfterTableScene() {
  return (
    <SceneFrame
      section="TO-BE design"
      title="From challenge to control"
      subtitle="Each identified weakness maps to a prototype control and an expected benefit."
    >
      <div className="flex h-full flex-col">
        <div className="grid grid-cols-[1.1fr_1fr_1.5fr_0.9fr] gap-5 border-b-2 border-ink pb-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-ink-3">
          <span>Business challenge</span>
          <span>Proposed improvement</span>
          <span>Evidence of implementation · prototype</span>
          <span>Expected benefit</span>
        </div>
        <div className="flex min-h-0 flex-1 flex-col">
          {TRANSFORMATION.map((row) => (
            <div
              key={row.challenge}
              className="grid flex-1 grid-cols-[1.1fr_1fr_1.5fr_0.9fr] items-center gap-5 border-b border-ink/15 last:border-b-0"
            >
              <span className="font-display text-[25px] font-semibold uppercase leading-[0.95] text-ink">
                {row.challenge}
              </span>
              <span className="text-[16px] font-medium leading-[1.32] text-ink-2">{row.improvement}</span>
              <span className="text-[15px] leading-[1.34] text-ink-2">{row.evidence}</span>
              <span className="font-display text-[22px] font-semibold uppercase leading-[0.98] text-blue">{row.benefit}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 border-t border-amber/40 pt-2 text-[13.5px] leading-[1.38] text-ink-2">
          <span className="font-semibold text-amber">Status:</span> controls are specified in the prototype design and deterministic Lead Lab; actual
          n8n execution evidence is not yet attached. Benefits are expected, not measured.
        </p>
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Process design results — AS-IS vs TO-BE                                    */
/* -------------------------------------------------------------------------- */

export function ResultsProcessScene() {
  const bp01 = BPMN_MODEL_METRICS['BP-01'];
  const bp02 = BPMN_MODEL_METRICS['BP-02'];
  const asIsTasks = bp01.tasks + bp02.tasks;
  const asIsGateways = bp01.gateways + bp02.gateways;
  const asIsMessageFlows = bp01.messageFlows + bp02.messageFlows;
  const asIsBoundaryEvents = bp01.boundaryEvents + bp02.boundaryEvents;

  const tobeCounts = TOBE_STAGES.reduce<Record<string, number>>((acc, stage) => {
    acc[stage.type] = (acc[stage.type] ?? 0) + 1;
    return acc;
  }, {});
  const systemRuleStages =
    (tobeCounts.automated ?? 0) + (tobeCounts.decision ?? 0) + (tobeCounts.data ?? 0) + (tobeCounts.schedule ?? 0);

  const comparisons = [
    {
      label: 'Modelled role tasks / designed stages',
      asIs: asIsTasks,
      tobe: TOBE_STAGES.length,
      detail: `${asIsTasks} AS-IS BPMN tasks → ${TOBE_STAGES.length} TO-BE stages`,
    },
    {
      label: 'System / rule-supported stages',
      asIs: 0,
      tobe: systemRuleStages,
      detail: `0 explicit automated stages → ${systemRuleStages} of ${TOBE_STAGES.length} stages`,
    },
    {
      label: 'Scheduled monitoring stages',
      asIs: 0,
      tobe: tobeCounts.schedule ?? 0,
      detail: `0 → ${tobeCounts.schedule ?? 0} daily follow-up monitor`,
    },
  ];

  return (
    <SceneFrame
      section="Results"
      title="What changed in the process design"
      subtitle="Structural comparison derived from the AS-IS BPMN models and the eight-stage TO-BE design."
    >
      <div className="flex h-full flex-col">
        <div className="grid min-h-0 flex-1 grid-cols-12 gap-9">
          <section className="col-span-8 flex flex-col border-r border-ink/20 pr-8">
            <h2 className="font-display text-[29px] font-semibold uppercase leading-none text-ink">
              Process design comparison
            </h2>
            <div className="mt-5 flex flex-1 flex-col justify-between">
              {comparisons.map((row) => {
                const max = Math.max(row.asIs, row.tobe, 1);
                return (
                  <div key={row.label} className="border-b border-ink/15 pb-3 last:border-b-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-[17px] font-semibold leading-tight text-ink">{row.label}</span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.05em] text-ink-4">{row.detail}</span>
                    </div>
                    <div className="mt-2.5 space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="w-14 shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-3">AS-IS</span>
                        <div className="h-5 flex-1 bg-ink/10">
                          <div className="h-full bg-ink/45" style={{ width: `${(row.asIs / max) * 100}%` }} />
                        </div>
                        <span className="w-8 shrink-0 text-right font-mono text-[13px] font-semibold text-ink">{row.asIs}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="w-14 shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-blue">TO-BE</span>
                        <div className="h-5 flex-1 bg-ink/10">
                          <div className="h-full bg-blue" style={{ width: `${(row.tobe / max) * 100}%` }} />
                        </div>
                        <span className="w-8 shrink-0 text-right font-mono text-[13px] font-semibold text-ink">{row.tobe}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <aside className="col-span-4 flex flex-col justify-center">
            <div className="border-t-2 border-blue pt-3">
              <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-blue">
                Structural changes from the models
              </div>
              <ul className="mt-3 space-y-2.5 text-[15px] leading-[1.38] text-ink-2">
                <li>
                  <span className="font-semibold text-ink">{asIsGateways} gateways</span> → explicit validation, duplicate,
                  consent and transparent scoring controls.
                </li>
                <li>
                  <span className="font-semibold text-ink">{asIsMessageFlows} cross-pool message flows</span> → 2 internal-only
                  alerts; 0 automated customer messages.
                </li>
                <li>
                  <span className="font-semibold text-ink">{asIsBoundaryEvents} boundary events</span> → error-recovery branch
                  plus daily overdue monitor.
                </li>
                <li>
                  BP-01: {bp01.tasks} tasks, {bp01.gateways} gateways, {bp01.messageFlows} message flows, {bp01.boundaryEvents}{' '}
                  boundary event.
                </li>
                <li>
                  BP-02: {bp02.tasks} tasks, {bp02.gateways} gateways, {bp02.messageFlows} message flows, {bp02.boundaryEvents}{' '}
                  boundary event.
                </li>
              </ul>
            </div>
          </aside>
        </div>

        <p className="mt-2 border-t border-ink/20 pt-2 font-mono text-[10.5px] leading-[1.45] text-ink-3">
          Derived from rendered AS-IS BPMN element counts and TO-BE stage types (2 automated, 2 decision, 1 data write, 1
          scheduled trigger, 1 input, 1 human task). Structural comparison only — not measured cycle time or operational
          performance.
        </p>
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Prototype implementation results                                           */
/* -------------------------------------------------------------------------- */

const SHEETS_LABEL: Record<string, string> = {
  row_appended: 'Lead row appended',
  no_new_row_duplicate: 'No new lead row',
  row_suppressed: 'Outreach suppressed',
  no_row_invalid: 'No row written',
};

export function ResultsImplementationScene() {
  const pending = TEST_CASES.filter((t) => t.outcome === 'pending').length;
  const entries = DEMO_PRESETS.map((preset) => {
    const run = runLead(preset.input, SYNTHETIC_REGISTER);
    return { preset, run, meta: OUTCOME_META[run.outcome] };
  });
  const branchCount = ARCH_NODES.filter((n) => n.kind === 'branch').length;

  return (
    <SceneFrame
      section="Results"
      title="Prototype implementation results"
      subtitle="What the deterministic rule engine demonstrates — and what still awaits n8n execution evidence."
    >
      <div className="flex h-full flex-col">
        <div className="grid min-h-0 flex-1 grid-cols-12 gap-9">
          <section className="col-span-8 flex flex-col border-r border-ink/20 pr-8">
            <div className="flex items-baseline justify-between gap-4 border-b border-ink/25 pb-2">
              <h2 className="font-display text-[29px] font-semibold uppercase leading-none text-ink">
                Deterministic rule-engine check
              </h2>
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-4">
                synthetic presets · simulated in browser
              </span>
            </div>

            <div className="mt-4 grid flex-1 grid-cols-3 gap-7">
              {entries.map(({ preset, run, meta }) => (
                <article key={preset.key} className="flex flex-col border-t-2 border-blue pt-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-[14px] font-bold text-blue">{preset.key}</span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink-4">
                      score {run.evaluation.score.total} / 4
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-[27px] font-semibold uppercase leading-[0.9] text-ink">
                    {preset.title}
                  </h3>
                  <div className="mt-3 border-t border-ink/15 pt-2 text-[15px] font-semibold leading-tight text-ink">
                    {meta.label}
                  </div>
                  <dl className="mt-2 space-y-1.5 text-[13px] leading-[1.32] text-ink-2">
                    <div className="flex justify-between gap-2 border-b border-ink/10 pb-1">
                      <dt className="text-ink-3">Duplicate lookup</dt>
                      <dd className="text-right">
                        {run.duplicate.found && run.duplicate.lead
                          ? `Match ${run.duplicate.lead.leadId} (${run.duplicate.matchedFields.join(' + ')})`
                          : 'No exact match'}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2 border-b border-ink/10 pb-1">
                      <dt className="text-ink-3">Queue task</dt>
                      <dd className="text-right">{run.queueItem.taskType ?? 'none queued'}</dd>
                    </div>
                    <div className="flex justify-between gap-2 border-b border-ink/10 pb-1">
                      <dt className="text-ink-3">Internal reviewer</dt>
                      <dd className="text-right">{run.reviewerNotified ? 'notified (Gmail)' : 'not notified'}</dd>
                    </div>
                    <div className="flex justify-between gap-2 border-b border-ink/10 pb-1">
                      <dt className="text-ink-3">Lead register</dt>
                      <dd className="text-right">{SHEETS_LABEL[run.sheetsAction] ?? run.sheetsAction}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-ink-3">Automated customer message</dt>
                      <dd className="text-right">none — never sent</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </section>

          <aside className="col-span-4 flex flex-col justify-center">
            <div className="border-t-2 border-amber pt-3">
              <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-amber">
                Evidence status
              </div>
              <div className="mt-3 grid grid-cols-2 gap-4">
                <div>
                  <div className="font-display text-[48px] font-bold leading-[0.8] text-ink">{ARCH_NODES.length}</div>
                  <div className="mt-1 font-mono text-[10px] uppercase leading-[1.35] tracking-[0.06em] text-ink-3">
                    architecture nodes in {new Set(ARCH_NODES.map((n) => n.workflow)).size} workflows
                  </div>
                </div>
                <div>
                  <div className="font-display text-[48px] font-bold leading-[0.8] text-ink">{branchCount}</div>
                  <div className="mt-1 font-mono text-[10px] uppercase leading-[1.35] tracking-[0.06em] text-ink-3">
                    review / exception branches · {ARCH_EDGES.length} connections
                  </div>
                </div>
              </div>
              <p className="mt-4 text-[15px] leading-[1.38] text-ink-2">
                The rule-engine outputs above are deterministic simulator results, not n8n execution results.
              </p>
              <p className="mt-2 border-l-2 border-red pl-3 text-[14px] leading-[1.38] text-ink-2">
                <span className="font-semibold text-ink">Awaiting execution evidence:</span> n8n logs and screenshots are not
                attached; {pending} of {TEST_CASES.length} test cases remain pending. No success rate is claimed.
              </p>
              <p className="mt-2 font-mono text-[10px] leading-[1.4] text-ink-4">
                {TEST_EVIDENCE_META.title}
              </p>
            </div>
          </aside>
        </div>

        <p className="mt-2 border-t border-ink/20 pt-2 text-[13px] leading-[1.38] text-ink-2">
          What is demonstrated: validation, exact duplicate routing, consent override, explainable score, queue task and
          internal-only notification logic. What is not yet demonstrated: real n8n execution, Google Sheets writes, Gmail
          delivery, scheduled trigger runs and error recovery.
        </p>
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Business impact scorecard                                                  */
/* -------------------------------------------------------------------------- */

const SCORECARD = [
  {
    metric: 'Lead record completeness',
    definition: '% of accepted leads with a name and at least one usable contact channel.',
    baseline: 'Not measured — baseline required',
    prototype: 'Yes — validation logs',
    target: 'Set after baseline',
  },
  {
    metric: 'Duplicate detection rate',
    definition: 'Duplicate candidates flagged ÷ duplicate submissions; exact normalised match only.',
    baseline: 'Not measured — baseline required',
    prototype: 'Partially — exact-match logic; synthetic preset B',
    target: 'Set after baseline',
  },
  {
    metric: 'Lead processing time',
    definition: 'Elapsed time from form submission to lead row availability (median, P90).',
    baseline: 'Not measured — baseline required',
    prototype: 'Yes — submission and row timestamps',
    target: 'Set after baseline',
  },
  {
    metric: 'Time to first follow-up',
    definition: 'Elapsed time from lead availability to first meaningful human outbound contact (median, P90).',
    baseline: 'Not measured — baseline required',
    prototype: 'Partially — queue due date; human contact not automated',
    target: 'Set after baseline',
  },
  {
    metric: 'Overdue follow-up rate',
    definition: 'Open follow-up tasks past due_at ÷ tasks due.',
    baseline: 'Not measured — baseline required',
    prototype: 'Yes — daily monitor logic; test T-07',
    target: 'Set after baseline',
  },
  {
    metric: 'Consent compliance',
    definition: '% of automated outreach actions with explicit consent; opt-out or unknown suppresses.',
    baseline: 'Not measured — baseline required',
    prototype: 'Yes — consent gate; test T-04',
    target: 'Zero automated outreach without consent',
  },
  {
    metric: 'Manual intervention rate',
    definition: 'Manual corrections, duplicate reviews and recovered errors ÷ leads processed.',
    baseline: 'Not measured — baseline required',
    prototype: 'Partially — queue and error records',
    target: 'Set after baseline',
  },
  {
    metric: 'Automation success rate',
    definition: 'Successful workflow executions ÷ attempted executions; failed executions recovered.',
    baseline: 'Not measured — baseline required',
    prototype: 'Yes — n8n execution logs once captured',
    target: 'Set after baseline',
  },
];

export function ResultsImpactScene() {
  return (
    <SceneFrame
      section="Results"
      title="Business impact scorecard"
      subtitle="What we would measure, why it matters, and what remains unmeasured."
    >
      <div className="flex h-full flex-col">
        <div className="grid shrink-0 grid-cols-[1.05fr_1.7fr_1.25fr_1.45fr_1.05fr] gap-4 border-b-2 border-ink pb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.07em] text-ink-3">
          <span>Metric</span>
          <span>What it measures / why it matters</span>
          <span>Baseline status</span>
          <span>Prototype can measure?</span>
          <span>Proposed target</span>
        </div>
        <div className="flex min-h-0 flex-1 flex-col">
          {SCORECARD.map((row) => (
            <div
              key={row.metric}
              className="grid flex-1 grid-cols-[1.05fr_1.7fr_1.25fr_1.45fr_1.05fr] items-center gap-4 border-b border-ink/15 last:border-b-0"
            >
              <span className="font-display text-[20px] font-semibold uppercase leading-[0.95] text-ink">{row.metric}</span>
              <span className="text-[13px] leading-[1.32] text-ink-2">{row.definition}</span>
              <span className="font-mono text-[10px] font-semibold uppercase leading-[1.35] tracking-[0.04em] text-amber">
                {row.baseline}
              </span>
              <span className="text-[13px] leading-[1.32] text-ink-2">{row.prototype}</span>
              <span className="text-[13px] leading-[1.32] text-ink-2">{row.target}</span>
            </div>
          ))}
        </div>
        <p className="mt-2 shrink-0 border-t border-ink/20 pt-2 text-[13px] leading-[1.38] text-ink-2">
          <span className="font-semibold text-ink">No KPI values are claimed.</span> Baselines and post-implementation
          measurement require real operational data; synthetic prototype runs are not business performance. Definitions are
          adapted from the project report (§10); numeric targets are intentionally left unset until a baseline exists.
        </p>
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* References & evidence base                                                 */
/* -------------------------------------------------------------------------- */

const REFERENCE_NUMBERS: Record<string, number> = {
  hbr2011: 1,
  gartner2020: 2,
  experian2021: 3,
  mckinsey2017: 4,
  deloitte2020: 5,
  ico: 6,
  parasuraman1997: 7,
  hubspotCasio: 8,
  report: 9,
};

function ReferenceSheet({
  title,
  subtitle,
  entries,
}: {
  title: string;
  subtitle: string;
  entries: string[];
}) {
  const splitAt = Math.ceil(entries.length / 2);
  const columns = [entries.slice(0, splitAt), entries.slice(splitAt)];
  return (
    <SceneFrame section="References" title={title} subtitle={subtitle}>
      <div className="grid h-full grid-cols-2 gap-10 overflow-hidden">
        {columns.map((column, colIdx) => (
          <div key={colIdx} className="scroll-thin flex min-h-0 flex-col gap-4 overflow-y-auto pr-2">
            {column.map((id) => {
              const s = EVIDENCE_SOURCES[id];
              return (
                <div key={id} className="border-t border-ink/20 pt-2.5">
                  <p className="text-[14.5px] font-semibold leading-[1.34] text-ink">
                    [{REFERENCE_NUMBERS[id]}] {s.lead}. <span className="font-normal italic">“{s.title}.”</span> {s.date}.
                  </p>
                  <p className="mt-1 break-all font-mono text-[11px] leading-[1.4] text-blue">
                    {s.url}
                    {s.accessed ? ` · accessed ${s.accessed}` : ''}
                  </p>
                  <p className="mt-1 text-[12.5px] leading-[1.38] text-ink-3">
                    {s.sample} <span className="text-ink-4">{s.limitation}</span>
                  </p>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </SceneFrame>
  );
}

export function ReferencesEvidenceScene() {
  return (
    <ReferenceSheet
      title="References: industry & analyst evidence"
      subtitle="Original sources behind the lead-response, data-quality and automation charts."
      entries={['hbr2011', 'gartner2020', 'experian2021', 'mckinsey2017', 'deloitte2020']}
    />
  );
}

export function ReferencesGovernanceScene() {
  return (
    <ReferenceSheet
      title="References: governance, case study & report"
      subtitle="Consent, human-factors, vendor case study and project source."
      entries={['ico', 'parasuraman1997', 'hubspotCasio', 'report']}
    />
  );
}
