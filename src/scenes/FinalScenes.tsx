import { SceneFrame, cx } from '../components/ui';
import { SourceCitation } from '../components/Citation';
import { FIVE_WHYS, MATRIX_ITEMS, PROPOSED_KPIS, ROOT_CAUSE } from '../content/analysis';
import { BPMN_MODEL_METRICS } from '../content/bpmn';
import { TOBE_STAGES } from '../content/tobe';

/* -------------------------------------------------------------------------- */
/* Scene 1 — The business challenge                                           */
/* -------------------------------------------------------------------------- */

export function BusinessChallengeScene() {
  return (
    <SceneFrame
      section="Business context & case study"
      title="A strong business — a customer-management system under strain"
      subtitle="Casio UK & Ireland already had a strong inbound strategy; the question was whether its CRM and automation could keep up with the customer journey."
    >
      <div className="flex h-full flex-col">
        <div className="grid min-h-0 flex-1 grid-cols-12 items-center gap-8">
          <section className="col-span-7 flex flex-col justify-center border-r border-ink/20 pr-8">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-blue">
              Reference business · Casio UK &amp; Ireland
            </div>
            <div className="mt-2 flex items-end justify-between gap-5">
              <h2 className="font-display text-[64px] font-semibold uppercase leading-[0.8] tracking-[-0.015em] text-ink">
                Casio UK
                <br />
                <span className="text-blue">&amp; Ireland</span>
              </h2>
              <p className="mb-1 max-w-[255px] text-[14.5px] leading-[1.35] text-ink-2">
                Global consumer-electronics business — watches including G-Shock, calculators, musical instruments and other
                electronics. Strong inbound strategy; 2015 goal to multiply eCommerce growth.
              </p>
            </div>

            <div className="mt-5 border-t-2 border-blue pt-3">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-4">
                Previous arrangement · conceptual, not a verified architecture
              </div>
              <div className="mt-3 flex items-stretch gap-3">
                <div className="flex w-[20%] shrink-0 flex-col justify-center border border-ink/25 px-3 py-3">
                  <div className="font-display text-[24px] font-semibold uppercase leading-none text-ink">Prospects</div>
                  <div className="mt-1 text-[12.5px] leading-tight text-ink-3">Inbound interest</div>
                </div>
                <span className="flex w-5 shrink-0 items-center justify-center text-[20px] text-ink/35" aria-hidden="true">→</span>
                <div className="flex flex-1 flex-col gap-2">
                  <div className="border-t-2 border-blue px-3 py-2">
                    <div className="font-display text-[26px] font-semibold uppercase leading-none text-ink">Custom-built CRM</div>
                    <p className="mt-1 text-[13.5px] leading-[1.3] text-ink-2">
                      No clear picture of prospects from first touch to closed deal.
                    </p>
                  </div>
                  <div className="border-t-2 border-amber px-3 py-2">
                    <div className="font-display text-[26px] font-semibold uppercase leading-none text-ink">Marketo</div>
                    <p className="mt-1 text-[13.5px] leading-[1.3] text-ink-2">
                      Difficult and inefficient to use for marketing automation.
                    </p>
                  </div>
                </div>
                <span className="flex w-5 shrink-0 items-center justify-center text-[20px] text-ink/35" aria-hidden="true">↔</span>
                <div className="flex w-[21%] shrink-0 flex-col justify-center border border-ink/25 px-3 py-3">
                  <div className="font-display text-[24px] font-semibold uppercase leading-none text-ink">Marketing ↔ Sales</div>
                  <div className="mt-1 text-[12.5px] leading-tight text-ink-3">Coordination needed</div>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3 border-y-2 border-red py-2">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-red">Visibility gap</span>
                <span className="h-px flex-1 bg-red/50" aria-hidden="true" />
                <span className="font-mono text-[9.5px] uppercase tracking-[0.05em] text-ink-3">first touch → closed deal</span>
              </div>
            </div>
          </section>

          <aside className="col-span-5 flex flex-col justify-center">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink-3">
              Why system + process change mattered
            </div>
            <div className="mt-3 divide-y divide-ink/20 border-y border-ink/25">
              {[
                ['01', 'End-to-end visibility', 'The CRM gave no clear prospect picture from first touch to closed deal, making the journey and handovers harder to manage.'],
                ['02', 'Automation friction', 'Marketo was difficult and inefficient to use; repetitive marketing tasks were hard to run consistently.'],
                ['03', 'Handover & relevance', 'Casio needed more relevant, timely communication, efficient automation and a smoother marketing-to-sales handover.'],
              ].map(([n, title, body]) => (
                <div key={n} className="py-3">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] font-semibold text-red">{n}</span>
                    <h3 className="font-display text-[30px] font-semibold uppercase leading-none text-ink">{title}</h3>
                  </div>
                  <p className="mt-1.5 text-[14.5px] leading-[1.36] text-ink-2">{body}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 border-l-2 border-amber pl-3 text-[13.5px] leading-[1.38] text-ink-2">
              Documented system limits are kept separate from derived process implications. No old CRM modules, schemas,
              incidents or baselines are invented.
            </p>
          </aside>
        </div>
        <SourceCitation ids={['hubspotCasio']} note="Old-system relationships are conceptual; integration details are not specified in the published case study." />
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene 5 — Process discovery & findings                                     */
/* -------------------------------------------------------------------------- */

const METHOD_STEPS = [
  ['01', 'Evidence', 'Public material + platform facts'],
  ['02', 'Analysis', 'Facts separated from assumptions'],
  ['03', 'Process ID', 'BP-01 and BP-02 scope'],
  ['04', 'Narrative', 'Provisional AS-IS'],
  ['05', 'Validation', 'Pending — not claimed'],
];

export function ProcessDiscoveryFindingsScene() {
  return (
    <SceneFrame
      section="Process discovery"
      title="Process discovery: evidence, findings and open questions"
      subtitle="A hybrid reconstruction from public material, platform observation and structured walkthroughs — validation is still open."
    >
      <div className="flex h-full flex-col">
        <div className="grid grid-cols-5 gap-4 border-b border-ink/25 pb-3">
          {METHOD_STEPS.map(([n, label, sub], i) => (
            <div key={n} className={cx('relative border-t-2 pt-2', i === 4 ? 'border-amber border-dashed' : 'border-blue')}>
              <div className="font-mono text-[9.5px] font-semibold text-red">{n}</div>
              <div className="mt-1 font-display text-[24px] font-semibold uppercase leading-none text-ink">{label}</div>
              <div className="mt-1 text-[12.5px] leading-[1.3] text-ink-3">{sub}</div>
            </div>
          ))}
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-12 gap-7 pt-3">
          <section className="col-span-4 flex flex-col border-r border-ink/20 pr-6">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-blue">
              Process frame &amp; stakeholders
            </div>
            <div className="mt-2.5 space-y-2 text-[14.5px] leading-[1.36] text-ink-2">
              <p><span className="font-semibold text-ink">Inputs:</span> visitor form data — name, contact channels, product interest, requirement, preferred contact method and explicit consent state.</p>
              <p><span className="font-semibold text-ink">Outputs:</span> validated lead record plus an owned follow-up task; BP-01 output is BP-02 input.</p>
              <p><span className="font-semibold text-ink">Boundary:</span> lead management only; order fulfilment, inventory, courier and payment are out of scope.</p>
              <p><span className="font-semibold text-ink">Stakeholders · working assumptions:</span> marketing/digital team, marketing and sales teams, human reviewer, workflow maintainer.</p>
            </div>
          </section>

          <section className="col-span-4 flex flex-col border-r border-ink/20 pr-6">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-amber">
              Provisional findings · hypotheses to validate
            </div>
            <ul className="mt-2.5 space-y-2.5 text-[14.5px] leading-[1.36] text-ink-2">
              {[
                'Capture and validation rely on forms, inboxes and manual re-entry; touchpoints are fragmented.',
                'Handoffs rely on messages and inbox checks; ownership and due dates are not explicit.',
                'Duplicate and consent checks are not standardised as hard gates before follow-up.',
                'Follow-up lacks a scheduled overdue monitor; prioritisation is not transparent.',
                'Volumes, cycle times, role ownership and failure frequencies remain unvalidated.',
              ].map((item, i) => (
                <li key={item} className="flex gap-2.5 border-b border-ink/15 pb-2 last:border-b-0 last:pb-0">
                  <span className="font-mono text-[10px] font-semibold text-red">0{i + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="col-span-4 flex flex-col">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-violet">
              Evidence boundary &amp; open questions
            </div>
            <div className="mt-2.5 grid gap-2.5">
              <div className="border-l-2 border-mint pl-3">
                <div className="font-display text-[21px] font-semibold uppercase text-ink">Supported by public evidence</div>
                <p className="mt-1 text-[13.5px] leading-[1.34] text-ink-2">High-level context; product areas and channels; public technology context; Sheets/n8n capability.</p>
              </div>
              <div className="border-l-2 border-amber pl-3">
                <div className="font-display text-[21px] font-semibold uppercase text-ink">Reconstructed · open questions</div>
                <p className="mt-1 text-[13.5px] leading-[1.34] text-ink-2">AS-IS task sequences and handoffs; role ownership; volumes/cadence; actual cycle times and failure rates.</p>
              </div>
              <div className="border border-dashed border-amber/70 px-3 py-2 text-[13.5px] leading-[1.36] text-ink-2">
                <span className="font-semibold text-ink">Validation pending:</span> no interview, workshop, shadowing, internal
                document review or business-owner sign-off is claimed.
              </div>
            </div>
          </section>
        </div>

        <p className="shrink-0 border-t border-ink/20 pt-2 text-[12.5px] leading-[1.36] text-ink-3">
          Sources: assignment report · public Casio/HubSpot context · Google Sheets &amp; n8n documentation · structured
          walkthroughs. Findings are analytical hypotheses, not measured operational facts.
        </p>
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene 8 — Analysis & prioritisation                                        */
/* -------------------------------------------------------------------------- */

const ZONES = [
  { priority: '1 · Quick win', desc: 'High impact · low effort', tone: 'border-blue', icon: 'text-blue', items: MATRIX_ITEMS.filter((i) => i.priority.startsWith('1')) },
  { priority: '2 · Build next', desc: 'High impact · medium effort', tone: 'border-violet', icon: 'text-violet', items: MATRIX_ITEMS.filter((i) => i.priority.startsWith('2')) },
  { priority: '3 · Defer', desc: 'Needs validated rules & data', tone: 'border-amber', icon: 'text-amber', items: MATRIX_ITEMS.filter((i) => i.priority.startsWith('3')) },
];

export function ProcessAnalysisScene() {
  return (
    <SceneFrame
      section="Process analysis"
      title="Prioritising improvements with process analysis"
      subtitle="5 Whys isolates a process-control gap; Impact × Effort orders the improvements; metrics remain unmeasured baselines."
    >
      <div className="flex h-full flex-col">
        <div className="grid min-h-0 flex-1 grid-cols-12 gap-7">
          <section className="col-span-4 flex flex-col border-r border-ink/20 pr-6">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-blue">
              5 Whys · root-cause hypothesis
            </div>
            <div className="mt-2.5 space-y-1.5">
              {FIVE_WHYS.map((w) => (
                <div key={w.level} className="grid grid-cols-[28px_1fr] gap-2 border-t border-ink/15 pt-1.5 text-[13.5px] leading-[1.32] text-ink-2">
                  <span className="font-mono text-[10px] font-semibold text-red">W{w.level}</span>
                  <span>{w.cause}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 border-l-2 border-red pl-3">
              <div className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em] text-red">Root-cause hypothesis</div>
              <p className="mt-1 text-[13.5px] leading-[1.34] text-ink-2">{ROOT_CAUSE.conclusion}</p>
            </div>
          </section>

          <section className="col-span-8 flex flex-col">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-amber">
              Impact × Effort · qualitative delivery order
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-4">
              {ZONES.map((zone) => (
                <div key={zone.priority} className={cx('flex flex-col border-t-2 pt-2', zone.tone)}>
                  <div className={cx('font-mono text-[10px] font-semibold uppercase tracking-[0.06em]', zone.icon)}>{zone.priority}</div>
                  <div className="mt-0.5 font-display text-[21px] font-semibold uppercase leading-none text-ink">{zone.desc}</div>
                  <div className="mt-2.5 space-y-2">
                    {zone.items.map((item) => (
                      <div key={item.id} className="border-b border-ink/15 pb-1.5">
                        <div className="text-[14px] font-medium leading-[1.3] text-ink">{item.label}</div>
                        <div className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.04em] text-ink-4">
                          Impact {item.impactLabel} · Effort {item.effortLabel}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-3 grid shrink-0 grid-cols-12 gap-7 border-t border-ink/25 pt-2.5">
          <section className="col-span-8">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-blue">
              Process metrics to baseline — no measured values exist
            </div>
            <div className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1">
              {PROPOSED_KPIS.map((kpi) => (
                <span key={kpi.id} className="font-display text-[20px] font-semibold uppercase leading-none text-ink">
                  {kpi.name} <span className="font-mono text-[9px] font-medium tracking-[0.04em] text-ink-4">{kpi.process} · not measured</span>
                </span>
              ))}
            </div>
          </section>
          <p className="col-span-4 border-l-2 border-amber pl-3 text-[12.5px] leading-[1.36] text-ink-3">
            Limitations: waste points and root cause are hypotheses; impact and effort are qualitative planning judgements, not
            financial estimates; all metrics require a baseline before any improvement claim.
          </p>
        </div>
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene 10 — Automation overview                                             */
/* -------------------------------------------------------------------------- */

const INTAKE_STEPS = [
  ['Website form', 'Structured inquiry', 'BP-01 capture'],
  ['n8n Webhook', 'POST triggers workflow', 'BP-01 start'],
  ['Validate & normalise', 'Fields · formats · originals kept', 'BP-01 validate'],
  ['Duplicate & consent gates', 'Exact lookup · hard permission gate', 'BP-01 decide'],
  ['Score & register', 'Explainable +2 / +1 / +1 score', 'BP-01 register'],
  ['Google Sheets', 'Leads · Follow_Up_Queue · Error_Log', 'Data stores'],
  ['Gmail → human review', 'Internal notice only · person decides', 'BP-01 notify'],
];

const MONITOR_STEPS = [
  ['Daily n8n schedule', 'Separate BP-02 workflow', 'BP-02 timed start'],
  ['Read Follow_Up_Queue', 'Open queue items + due dates', 'BP-02 data read'],
  ['Overdue?', 'due_at < now · still open', 'BP-02 decision'],
  ['Gmail owner alert', 'Internal reminder only', 'BP-02 notify'],
  ['Update queue row', 'Escalate · log action', 'BP-02 record'],
];

export function AutomationOverviewScene() {
  return (
    <SceneFrame
      section="Automation"
      title="From process design to automation"
      subtitle="n8n connects the TO-BE BPMN activities into two workflows: BP-01 lead intake and BP-02 daily follow-up monitoring."
    >
      <div className="flex h-full flex-col justify-center gap-4">
        <section>
          <div className="flex items-baseline justify-between border-b border-ink/25 pb-1.5">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-blue">
              Workflow A · BP-01 lead intake
            </div>
            <div className="font-mono text-[9.5px] uppercase tracking-[0.05em] text-ink-4">webhook-triggered · internal reviewer notification only</div>
          </div>
          <div className="mt-2.5 flex items-stretch">
            {INTAKE_STEPS.map(([title, sub, map], i) => (
              <div key={title} className="contents">
                {i > 0 ? <span className="flex w-4 shrink-0 items-center justify-center text-[16px] text-ink/35" aria-hidden="true">→</span> : null}
                <div className="flex min-w-0 flex-1 flex-col justify-center border-t-2 border-blue px-2 py-2">
                  <div className="font-display text-[23px] font-semibold uppercase leading-[0.92] text-ink">{title}</div>
                  <div className="mt-1 text-[11.5px] leading-[1.28] text-ink-3">{sub}</div>
                  <div className="mt-1 font-mono text-[8px] font-semibold uppercase tracking-[0.05em] text-blue">{map}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-ink/20 pt-1.5 text-[12.5px] leading-[1.3] text-ink-2">
            <span><span className="font-semibold text-amber">Duplicate match</span> → duplicate_review queue item · human decides.</span>
            <span><span className="font-semibold text-red">Consent not granted</span> → suppress outreach; no message node.</span>
            <span><span className="font-semibold text-amber">API failure</span> → Error_Log + bounded retry → error_recovery item.</span>
          </div>
        </section>

        <section>
          <div className="flex items-baseline justify-between border-b border-ink/25 pb-1.5">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-violet">
              Workflow B · BP-02 daily monitor
            </div>
            <div className="font-mono text-[9.5px] uppercase tracking-[0.05em] text-ink-4">separate workflow · scheduled daily</div>
          </div>
          <div className="mt-2.5 flex items-stretch">
            {MONITOR_STEPS.map(([title, sub, map], i) => (
              <div key={title} className="contents">
                {i > 0 ? <span className="flex w-5 shrink-0 items-center justify-center text-[17px] text-ink/35" aria-hidden="true">→</span> : null}
                <div className="flex min-w-0 flex-1 flex-col border-t-2 border-violet px-3 py-2">
                  <div className="font-display text-[24px] font-semibold uppercase leading-[0.92] text-ink">{title}</div>
                  <div className="mt-1 text-[12.5px] leading-[1.28] text-ink-3">{sub}</div>
                  <div className="mt-1 font-mono text-[8.5px] font-semibold uppercase tracking-[0.05em] text-violet">{map}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <p className="border-l-2 border-red pl-3 text-[14px] leading-[1.36] text-ink-2">
          <span className="font-semibold text-ink">Design boundary:</span> n8n orchestrates registration, gates, alerts and
          monitoring; humans own qualification, uncertain duplicates, consent resolution, complaints and conversion. No
          automated customer message exists in either workflow. This is the prototype design architecture; live execution
          evidence is not attached.
        </p>
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene 14 — What improved & what remains                                    */
/* -------------------------------------------------------------------------- */

const STRUCTURE_ROWS = (() => {
  const bp01 = BPMN_MODEL_METRICS['BP-01'];
  const bp02 = BPMN_MODEL_METRICS['BP-02'];
  const asIsTasks = bp01.tasks + bp02.tasks;
  const tobeCounts = TOBE_STAGES.reduce<Record<string, number>>((acc, stage) => {
    acc[stage.type] = (acc[stage.type] ?? 0) + 1;
    return acc;
  }, {});
  const systemRuleStages =
    (tobeCounts.automated ?? 0) + (tobeCounts.decision ?? 0) + (tobeCounts.data ?? 0) + (tobeCounts.schedule ?? 0);
  return [
    { label: 'Modelled role tasks / designed stages', asIs: asIsTasks, tobe: TOBE_STAGES.length, detail: `${asIsTasks} AS-IS BPMN tasks → ${TOBE_STAGES.length} TO-BE stages` },
    { label: 'Explicit system / rule-supported stages', asIs: 0, tobe: systemRuleStages, detail: `0 → ${systemRuleStages} of ${TOBE_STAGES.length} stages` },
    { label: 'Scheduled monitoring stages', asIs: 0, tobe: tobeCounts.schedule ?? 0, detail: `0 → ${tobeCounts.schedule ?? 0} daily follow-up monitor` },
  ];
})();

const EXPECTED_BENEFITS = [
  ['Structured capture & validation', 'One lead schema; cleaner records at source.'],
  ['Duplicate detection + human review', 'Consistent records without automatic merging.'],
  ['Hard consent gate', 'Responsible communication; unknown suppresses outreach.'],
  ['Transparent priority score', 'Better reviewer visibility for explicit requests.'],
  ['Owned queue + daily monitor', 'Follow-up visibility and overdue escalation.'],
  ['Human-controlled communication', 'No automated customer marketing messages.'],
];

const LIMITS = [
  'Sheets is a lightweight register, not a full CRM; simultaneous duplicate race remains.',
  'Human decisions stay necessary; benefits depend on reviewer action and adoption.',
  'n8n, Sheets API and Gmail can fail; manual recovery path exists.',
  'Consent accuracy depends on recorded consent; missing/unknown is not granted.',
  'Reconstructed baseline is not business-validated; no n8n execution evidence attached.',
];

const UNMEASURED_KPIS =
  'Record completeness · duplicate detection rate · lead processing time · time to first follow-up · overdue follow-up rate · consent compliance · manual intervention rate · automation success rate';

export function WhatImprovedScene() {
  const bp01 = BPMN_MODEL_METRICS['BP-01'];
  const bp02 = BPMN_MODEL_METRICS['BP-02'];
  return (
    <SceneFrame
      section="Results, benefits & limits"
      title="What improved — and what remains"
      subtitle="Structural comparison comes from the BPMN models; benefits remain expected; baselines and validation remain open."
    >
      <div className="flex h-full flex-col">
        <div className="grid min-h-0 flex-1 grid-cols-12 gap-7">
          <section className="col-span-5 flex flex-col border-r border-ink/20 pr-5">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-blue">
              Actual structural change · derived from models
            </div>
            <div className="mt-3 space-y-3">
              {STRUCTURE_ROWS.map((row) => {
                const max = Math.max(row.asIs, row.tobe, 1);
                return (
                  <div key={row.label} className="border-b border-ink/15 pb-2.5 last:border-b-0">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[14.5px] font-semibold leading-tight text-ink">{row.label}</span>
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.04em] text-ink-4">{row.detail}</span>
                    </div>
                    <div className="mt-2 space-y-1.5">
                      <div className="flex items-center gap-2.5">
                        <span className="w-12 shrink-0 font-mono text-[9px] font-semibold uppercase text-ink-3">AS-IS</span>
                        <div className="h-4 flex-1 bg-ink/10"><div className="h-full bg-ink/45" style={{ width: `${(row.asIs / max) * 100}%` }} /></div>
                        <span className="w-6 text-right font-mono text-[12px] font-semibold text-ink">{row.asIs}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <span className="w-12 shrink-0 font-mono text-[9px] font-semibold uppercase text-blue">TO-BE</span>
                        <div className="h-4 flex-1 bg-ink/10"><div className="h-full bg-blue" style={{ width: `${(row.tobe / max) * 100}%` }} /></div>
                        <span className="w-6 text-right font-mono text-[12px] font-semibold text-ink">{row.tobe}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-3 space-y-1.5 border-t border-ink/20 pt-2 text-[13.5px] leading-[1.34] text-ink-2">
              <p><span className="font-semibold text-ink">{bp01.messageFlows + bp02.messageFlows} cross-pool message flows</span> → 2 internal-only alerts; 0 automated customer messages.</p>
              <p><span className="font-semibold text-ink">{bp01.boundaryEvents + bp02.boundaryEvents} boundary events</span> → error-recovery branch + daily overdue monitor.</p>
              <p><span className="font-semibold text-ink">{bp01.gateways + bp02.gateways} AS-IS gateways</span> → explicit validation, duplicate, consent and scoring controls.</p>
            </div>
          </section>

          <section className="col-span-4 flex flex-col border-r border-ink/20 pr-5">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-amber">
              Expected operational benefits · projected
            </div>
            <div className="mt-3 space-y-2.5">
              {EXPECTED_BENEFITS.map(([title, body], i) => (
                <div key={title} className="border-t border-ink/20 pt-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="font-display text-[21px] font-semibold uppercase leading-none text-ink">{title}</div>
                    <span className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.05em] text-amber">B{i + 1}</span>
                  </div>
                  <p className="mt-1 text-[13px] leading-[1.3] text-ink-3">{body}</p>
                </div>
              ))}
            </div>
            <p className="mt-auto border-l-2 border-amber pl-3 text-[12.5px] leading-[1.34] text-ink-3">
              No baseline exists; expected benefits are projected design outcomes, not measured business results.
            </p>
          </section>

          <section className="col-span-3 flex flex-col">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-red">
              Limits, risks &amp; unmeasured KPIs
            </div>
            <ul className="mt-3 space-y-2 text-[13.5px] leading-[1.34] text-ink-2">
              {LIMITS.map((limit) => (
                <li key={limit} className="border-b border-ink/15 pb-1.5 last:border-b-0 last:pb-0">{limit}</li>
              ))}
            </ul>
            <div className="mt-3 border-t-2 border-amber pt-2">
              <div className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em] text-amber">
                KPIs requiring future measurement
              </div>
              <p className="mt-1.5 font-display text-[20px] font-semibold uppercase leading-[0.94] text-ink">
                All “not measured — baseline required”
              </p>
              <p className="mt-1.5 text-[12.5px] leading-[1.34] text-ink-3">{UNMEASURED_KPIS}.</p>
            </div>
          </section>
        </div>

        <p className="mt-2 shrink-0 border-t border-ink/20 pt-2 text-[12.5px] leading-[1.38] text-ink-3">
          Structural comparison derived from rendered AS-IS BPMN element counts and TO-BE stage types — not measured cycle
          time, cost, conversion or business performance. Synthetic prototype runs are not business results.
        </p>
      </div>
    </SceneFrame>
  );
}
