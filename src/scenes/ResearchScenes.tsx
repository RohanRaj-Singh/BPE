import { SceneFrame } from '../components/ui';
import {
  CASIO_HUBSPOT_FIRST_YEAR,
  CASIO_HUBSPOT_RECENT,
  DELOITTE_STATS,
  EVIDENCE_SOURCES,
  EXPERIAN_STATS,
  GARTNER_STATS,
  HBR_QUALIFICATION,
  HBR_RESPONSE_AUDIT,
  MCKINSEY_ACTIVITY_POTENTIAL,
} from '../content/research';

function SourceLine({ ids }: { ids: string[] }) {
  return (
    <div className="mt-3 space-y-1 border-t border-ink/20 pt-2 font-mono text-[10px] leading-[1.45] tracking-[0.01em] text-ink-3">
      {ids.map((id) => {
        const s = EVIDENCE_SOURCES[id];
        if (!s) return null;
        return (
          <p key={id}>
            <span className="font-semibold text-ink-2">Source:</span> {s.lead} — “{s.title}” ({s.date}); {s.sample}.{' '}
            <span className="text-ink-4">{s.limitation}</span>{' '}
            <span className="break-all text-blue">{s.url.replace(/^https?:\/\//, '')}</span>
          </p>
        );
      })}
    </div>
  );
}

function BarRow({
  label,
  value,
  max = 100,
  barClass = 'bg-blue',
  display,
}: {
  label: string;
  value: number;
  max?: number;
  barClass?: string;
  display?: string;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[15px] leading-tight text-ink-2">{label}</span>
        <span className="font-mono text-[12px] font-semibold tabular-nums text-ink">{display ?? `${value}%`}</span>
      </div>
      <div className="mt-1 h-2 w-full bg-ink/10">
        <div className={`h-full ${barClass}`} style={{ width: `${Math.max(1.5, (value / max) * 100)}%` }} />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Research 1 — lead response speed                                           */
/* -------------------------------------------------------------------------- */

export function EvidenceResponseScene() {
  return (
    <SceneFrame
      section="Research evidence"
      title="Lead response speed matters"
      subtitle="Industry research shows slow first response is a measurable process risk."
      right={<span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-blue">n=2,241 U.S. firms · 2011</span>}
    >
      <div className="flex h-full flex-col">
        <div className="grid min-h-0 flex-1 grid-cols-12 gap-9">
          <section className="col-span-7 flex flex-col border-r border-ink/20 pr-8">
            <h2 className="font-display text-[29px] font-semibold uppercase leading-none text-ink">
              How long did firms take to answer a web lead?
            </h2>
            <div className="mt-5 flex flex-1 flex-col justify-between">
              {HBR_RESPONSE_AUDIT.map((row) => (
                <div key={row.label} className="flex items-center gap-4">
                  <span className="w-[170px] shrink-0 text-[16px] leading-tight text-ink-2">{row.label}</span>
                  <div className="h-8 flex-1 bg-ink/10">
                    <div
                      className="flex h-full items-center justify-end pr-2 font-mono text-[11px] font-semibold text-paper"
                      style={{ width: `${row.value}%`, background: row.color }}
                    >
                      {row.value}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 border-t border-ink/20 pt-2 text-[13px] leading-[1.4] text-ink-3">
              Audit of 2,241 U.S. companies responding to a web-generated test lead. Average response time among
              companies responding within 30 days was 42 hours.
            </p>
          </section>

          <aside className="col-span-5 flex min-h-0 flex-col justify-center">
            <div className="border-t-2 border-blue pt-3">
              <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-blue">
                Qualification likelihood
              </div>
              {HBR_QUALIFICATION.map((item) => (
                <div key={item.label} className="mt-4 border-b border-ink/15 pb-3 last:border-b-0">
                  <div className="font-display text-[62px] font-bold leading-[0.8] text-ink">{item.text}</div>
                  <div className="mt-1.5 text-[14.5px] leading-[1.3] text-ink-2">{item.label}</div>
                </div>
              ))}
            </div>
            <p className="mt-4 border-l-2 border-red pl-3 text-[14.5px] leading-[1.38] text-ink-2">
              <span className="font-semibold text-ink">Process implication:</span> first-response time is a KPI, and
              every accepted lead needs an owner, task and due date.
            </p>
          </aside>
        </div>

        <SourceLine ids={['hbr2011']} />
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Research 2 — data quality & duplicates                                     */
/* -------------------------------------------------------------------------- */

export function EvidenceDataQualityScene() {
  return (
    <SceneFrame
      section="Research evidence"
      title="Data quality and duplicates carry real cost"
      subtitle="Damaged or duplicated records undermine analytics, customer experience and trust."
    >
      <div className="flex h-full flex-col">
        <div className="grid min-h-0 flex-1 grid-cols-12 gap-9">
          <section className="col-span-5 flex flex-col border-r border-ink/20 pr-8">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-blue">
              Gartner research (2020)
            </div>
            <div className="mt-3 flex items-end justify-between gap-4 border-b border-ink/20 pb-4">
              <div className="font-display text-[76px] font-bold leading-[0.78] text-ink">
                {GARTNER_STATS.averageAnnualCost}
              </div>
              <div className="max-w-[260px] pb-1 text-[15px] leading-[1.32] text-ink-2">
                average annual cost of poor data quality, at least.
              </div>
            </div>
            <div className="mt-5">
              <BarRow
                label="Organizations that do not measure data quality"
                value={GARTNER_STATS.doNotMeasure}
                barClass="bg-blue"
                display={`${GARTNER_STATS.doNotMeasure}%`}
              />
            </div>
            <p className="mt-5 border-l-2 border-amber pl-3 text-[14px] leading-[1.38] text-ink-2">
              Data quality is a business discipline: ownership, entry rules and measurement matter.
            </p>
          </section>

          <section className="col-span-7 flex flex-col">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-amber">
              Experian global data management research (2021) · 700 leaders in U.S., U.K. &amp; Brazil
            </div>
            <div className="mt-5 flex flex-1 flex-col justify-between gap-3">
              {EXPERIAN_STATS.map((row) => (
                <BarRow
                  key={row.label}
                  label={row.label}
                  value={row.value}
                  barClass={row.value >= 90 ? 'bg-red' : row.value >= 50 ? 'bg-amber' : 'bg-blue'}
                  display={row.label.includes('inaccurate') ? '≈33% (1 in 3)' : `${row.value}%`}
                />
              ))}
            </div>
            <p className="mt-4 border-t border-ink/20 pt-2 text-[14px] leading-[1.38] text-ink-2">
              <span className="font-semibold text-ink">Process implication:</span> validate at capture, check
              duplicates before append, and give every accepted lead a visible owner.
            </p>
          </section>
        </div>

        <SourceLine ids={['gartner2020', 'experian2021']} />
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Research 3 — automation potential / process-first                          */
/* -------------------------------------------------------------------------- */

export function EvidenceAutomationScene() {
  return (
    <SceneFrame
      section="Research evidence"
      title="Automate data work; keep human judgement"
      subtitle="McKinsey activity analysis and Deloitte’s survey point to process redesign before automation."
    >
      <div className="flex h-full flex-col">
        <div className="grid min-h-0 flex-1 grid-cols-12 gap-9">
          <section className="col-span-7 flex flex-col border-r border-ink/20 pr-8">
            <h2 className="font-display text-[28px] font-semibold uppercase leading-none text-ink">
              Technical automation potential by activity type (%)
            </h2>
            <p className="mt-1.5 text-[13px] leading-tight text-ink-3">
              McKinsey Global Institute analysis · U.S. time spent by activity
            </p>
            <div className="mt-4 flex flex-1 flex-col justify-between">
              {MCKINSEY_ACTIVITY_POTENTIAL.map((row) => (
                <BarRow
                  key={row.label}
                  label={row.label}
                  value={row.value}
                  barClass={row.kind === 'data' ? 'bg-blue' : row.kind === 'human' ? 'bg-amber' : 'bg-ink/55'}
                  display={`${row.value}%`}
                />
              ))}
            </div>
            <p className="mt-2 border-t border-ink/20 pt-2 text-[13px] leading-[1.4] text-ink-3">
              50% of global work activities are technically automatable; &lt;5% of occupations fully; about 60% of
              occupations have at least 30% automatable activities.
            </p>
          </section>

          <aside className="col-span-5 flex flex-col">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-violet">
              Deloitte intelligent automation survey (2020)
            </div>
            <div className="mt-4 flex items-end gap-6 border-b border-ink/20 pb-3">
              <div className="font-display text-[68px] font-bold leading-[0.8] text-ink">{DELOITTE_STATS.embarked}%</div>
              <div className="pb-1 text-[14.5px] leading-[1.3] text-ink-2">
                of executives say their organizations have embarked on intelligent automation.
              </div>
            </div>
            <ul className="mt-4 space-y-2 text-[15px] leading-[1.38] text-ink-2">
              <li>Process fragmentation and lack of IT readiness are top barriers.</li>
              <li>
                Only <span className="font-semibold text-ink">{DELOITTE_STATS.processMonitoring}%</span> use process
                monitoring and <span className="font-semibold text-ink">{DELOITTE_STATS.processMining}%</span> use
                process mining.
              </li>
              <li>Adoption is common; scaling and monitoring are the harder steps.</li>
            </ul>
            <p className="mt-auto border-l-2 border-blue pl-3 text-[14.5px] leading-[1.38] text-ink-2">
              <span className="font-semibold text-ink">Translation:</span> automate validation, lookup and register
              writes; keep qualification, complaints and sensitive requests human; monitor overdue work.
            </p>
          </aside>
        </div>

        <SourceLine ids={['mckinsey2017', 'deloitte2020']} />
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Research 4 — consent + human oversight                                     */
/* -------------------------------------------------------------------------- */

export function EvidenceGovernanceScene() {
  return (
    <SceneFrame
      section="Research evidence"
      title="Consent and human oversight are design controls"
      subtitle="ICO consent rules and human-automation research set the boundary for our prototype."
    >
      <div className="flex h-full flex-col">
        <div className="grid min-h-0 flex-1 grid-cols-12 gap-9">
          <section className="col-span-6 flex flex-col border-r border-ink/20 pr-8">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-blue">
              ICO · what is valid consent? (UK GDPR)
            </div>
            <div className="mt-3 grid grid-cols-2 gap-x-5 gap-y-4">
              {[
                ['Freely given', 'Genuine choice; refusal and withdrawal possible without detriment.'],
                ['Specific & informed', 'Named controller, purposes, activities and right to withdraw.'],
                ['Unambiguous', 'Clear affirmative action; must be verifiable.'],
                ['Not consent', 'Silence, pre-ticked boxes or inactivity are not consent.'],
              ].map(([title, body]) => (
                <div key={title} className="border-t border-ink/25 pt-2">
                  <div className="font-display text-[24px] font-semibold uppercase leading-none text-ink">{title}</div>
                  <p className="mt-1.5 text-[14px] leading-[1.35] text-ink-2">{body}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 border-l-2 border-red pl-3 text-[14.5px] leading-[1.38] text-ink-2">
              <span className="font-semibold text-ink">Design translation:</span> consent is a hard gate; unknown is
              not consent; opt-out or unknown consent suppresses outreach regardless of score.
            </p>
          </section>

          <section className="col-span-6 flex flex-col">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-violet">
              Human factors · Parasuraman &amp; Riley (1997)
            </div>
            <div className="mt-3 border-t-2 border-violet pt-3">
              <h2 className="font-display text-[36px] font-semibold uppercase leading-[0.88] text-ink">
                Humans and automation: use, misuse, disuse, abuse
              </h2>
              <ul className="mt-4 space-y-2.5 text-[15.5px] leading-[1.38] text-ink-2">
                <li className="border-b border-ink/15 pb-2">
                  <span className="font-semibold text-ink">Keep override authority explicit.</span> Operators need
                  discretion and a clear way to intervene.
                </li>
                <li className="border-b border-ink/15 pb-2">
                  <span className="font-semibold text-ink">Design for monitoring and feedback.</span> Automation state
                  must be visible enough to supervise.
                </li>
                <li>
                  <span className="font-semibold text-ink">Avoid overreliance and neglect.</span> Misuse and disuse are
                  design failures, not only operator failures.
                </li>
              </ul>
            </div>
            <p className="mt-4 border-l-2 border-blue pl-3 text-[14.5px] leading-[1.38] text-ink-2">
              <span className="font-semibold text-ink">Design translation:</span> rules validate and route; people
              decide qualification, uncertain duplicates, complaints, sensitive requests and conversion.
            </p>
          </section>
        </div>

        <SourceLine ids={['ico', 'parasuraman1997']} />
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Case study — public reported outcomes                                      */
/* -------------------------------------------------------------------------- */

export function CaseStudyResultsScene() {
  return (
    <SceneFrame
      section="Context & scope"
      title="Casio case study: reported outcomes"
      subtitle="Vendor-published results from Casio UK & Ireland’s HubSpot adoption — not our project results."
    >
      <div className="flex h-full flex-col">
        <div className="grid min-h-0 flex-1 grid-cols-12 gap-9">
          <section className="col-span-7 flex flex-col border-r border-ink/20 pr-8">
            <div className="border-b border-ink/25 pb-2 text-[13px] leading-[1.4] text-ink-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-blue">What changed: </span>
              Custom-built CRM and Marketo → HubSpot CRM, Marketing Hub and Sales Hub; migrated and cleaned thousands
              of contacts, custom fields and deals; landing pages, smart CTAs, forms, lists, emails, workflows and Ads.
            </div>

            <div className="mt-4 grid flex-1 grid-cols-2 gap-7">
              <div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-3">
                  First year after HubSpot (2016)
                </div>
                <div className="mt-3 flex flex-col gap-4">
                  {CASIO_HUBSPOT_FIRST_YEAR.map((row) => (
                    <div key={row.label}>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-[15px] text-ink-2">{row.label}</span>
                        <span className="font-mono text-[18px] font-semibold text-ink">+{row.value}%</span>
                      </div>
                      <div className="mt-1 h-3 bg-ink/10">
                        <div className="h-full bg-blue" style={{ width: `${(row.value / 500) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-3">
                  Reported past financial year (as published)
                </div>
                <div className="mt-3 flex flex-col gap-4">
                  {CASIO_HUBSPOT_RECENT.map((row) => (
                    <div key={row.label}>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-[15px] text-ink-2">{row.label}</span>
                        <span className="font-mono text-[18px] font-semibold text-ink">+{row.value}%</span>
                      </div>
                      <div className="mt-1 h-3 bg-ink/10">
                        <div className="h-full bg-blue" style={{ width: `${(row.value / 80) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 border-t border-ink/20 pt-2 text-[13.5px] leading-[1.38] text-ink-2">
              <span className="font-semibold text-ink">Other vendor-reported results:</span> 27 million marketing
              emails; open rates +10%, average CTR +7%, net revenue from email &gt;£1m; workflows ≈£900k lead-nurture
              and ≈£800k abandoned-cart revenue.
            </div>
          </section>

          <aside className="col-span-5 flex flex-col justify-center">
            <div className="border-t-2 border-amber pt-3">
              <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-amber">
                How to read this case
              </div>
              <p className="mt-3 text-[16.5px] leading-[1.38] text-ink-2">
                The case study shows <span className="font-semibold text-ink">what a connected lead-management stack was
                reported to change</span> at one company: cleaner records, more contacts, more customers and measurable
                workflow revenue.
              </p>
              <p className="mt-3 text-[16.5px] leading-[1.38] text-ink-2">
                It does <span className="font-semibold text-ink">not</span> disclose Casio’s internal lead-handling
                procedure, validation rules, consent logic, qualification thresholds or baseline values — and it is not
                evidence for our prototype.
              </p>
              <p className="mt-3 border-l-2 border-red pl-3 text-[14px] leading-[1.38] text-ink-2">
                No sales, customer, response-time or revenue result is claimed for our redesign.
              </p>
            </div>
          </aside>
        </div>

        <SourceLine ids={['hubspotCasio']} />
      </div>
    </SceneFrame>
  );
}
