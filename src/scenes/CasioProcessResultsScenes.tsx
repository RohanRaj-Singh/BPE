import { SceneFrame, cx } from '../components/ui';
import { SourceCitation } from '../components/Citation';
import { CASIO_HUBSPOT_FIRST_YEAR, CASIO_HUBSPOT_RECENT, DELOITTE_STATS } from '../content/research';

/* -------------------------------------------------------------------------- */
/* Ch 5 — Process architecture overview                                      */
/* -------------------------------------------------------------------------- */

const JOURNEY = [
  ['01', 'Capture', 'Landing pages, Smart CTAs, forms'],
  ['02', 'Auto-register', 'Form completion adds contact'],
  ['03', 'Segment', 'Lists by values / characteristics'],
  ['04', 'Personalise', 'Tailored email content'],
  ['05', 'Nurture', 'Welcome and nurture workflows'],
  ['06', 'Cart follow-up', 'Abandoned-cart series'],
  ['07', 'Sales handover', 'Connected deal pipelines'],
  ['08', 'Report', 'Dashboards + revenue feedback'],
];

export function CasioRedesignedJourneyScene() {
  return (
    <SceneFrame
      section="Ch 5 · Redesigned business process"
      title="From disconnected activities to one connected customer journey"
      subtitle="Process architecture derived from publicly documented activities — not Casio’s internal BPMN diagrams."
    >
      <div className="flex h-full flex-col">
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <div className="grid grid-cols-8 gap-3">
            {JOURNEY.map(([num, title, sub], i) => (
              <div key={title} className={cx('relative flex flex-col border-t-2 pt-2.5', i < 2 ? 'border-blue' : i < 6 ? 'border-amber' : 'border-ink/50')}>
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[10px] font-semibold text-red">{num}</span>
                  {i < JOURNEY.length - 1 ? <span className="text-[15px] text-ink/30" aria-hidden="true">→</span> : null}
                </div>
                <h2 className="mt-1.5 font-display text-[23px] font-semibold uppercase leading-[0.92] text-ink">{title}</h2>
                <p className="mt-1.5 text-[12.5px] leading-[1.32] text-ink-3">{sub}</p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex items-center gap-4 border-t border-ink/25 pt-3">
            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-blue">
              Feedback loop
            </span>
            <span className="text-[15px] leading-none text-blue" aria-hidden="true">↺</span>
            <p className="text-[16px] leading-[1.35] text-ink-2">
              Performance reporting feeds back into segmentation, communication and campaign decisions.
            </p>
          </div>
          <p className="mt-3 text-[13.5px] leading-[1.38] text-ink-3">
            <span className="font-semibold text-ink-2">Analytical reconstruction:</span> the route shows documented activities and
            their logical relationships; exact internal rules, triggers and task sequences are not disclosed.
          </p>
        </div>
        <SourceCitation ids={['hubspotCasio']} />
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Ch 5 — Capture and auto-registration                                       */
/* -------------------------------------------------------------------------- */

export function CasioCaptureScene() {
  return (
    <SceneFrame
      section="Ch 5 · Redesigned business process"
      title="Capture: from visitor to registered contact"
      subtitle="Landing pages, Smart CTAs and forms feed one connected contact record — derived from the public case study."
    >
      <div className="flex h-full flex-col">
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1.15fr_auto_1fr] items-stretch gap-2">
            <CaptureNode kicker="Entry" title="Visitor" sub="Digital touchpoint or inbound interest" />
            <FlowArrow />
            <CaptureNode kicker="Content" title="Landing page" sub="FAQs, user guides, video tutorials" />
            <FlowArrow />
            <CaptureNode kicker="Action" title="Smart CTA / form" sub="Also used at events, product launches and competitions" />
            <FlowArrow />
            <div className="flex flex-col justify-center border-2 border-amber bg-amber/5 px-4 py-3">
              <div className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em] text-amber">Automatic step</div>
              <div className="mt-1 font-display text-[25px] font-semibold uppercase leading-[0.92] text-ink">
                Added to database
              </div>
              <p className="mt-1.5 text-[12.5px] leading-[1.3] text-ink-2">
                Every visitor who submits a form becomes a contact.
              </p>
            </div>
            <FlowArrow />
            <CaptureNode kicker="CRM record" title="Contact record" sub="Ready for lists and segmentation" />
          </div>

          <div className="mt-7 grid grid-cols-12 gap-6 border-t border-ink/25 pt-3">
            <p className="col-span-7 text-[17px] leading-[1.4] text-ink-2">
              Forms proved versatile: the same capture path supported website content, events, product launches and competitions.
              Registration becomes part of the capture step — not a separate manual activity.
            </p>
            <p className="col-span-5 border-l-2 border-blue pl-4 text-[13.5px] leading-[1.38] text-ink-3">
              <span className="font-semibold text-ink-2">Derived process view:</span> analytical flow based on documented public
              activities, not Casio’s internal BPMN. Exact form rules and fields are not disclosed.
            </p>
          </div>
        </div>
        <SourceCitation ids={['hubspotCasio']} />
      </div>
    </SceneFrame>
  );
}

function CaptureNode({ kicker, title, sub }: { kicker: string; title: string; sub: string }) {
  return (
    <div className="flex flex-col justify-center border border-ink/25 px-3.5 py-3">
      <div className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em] text-ink-4">{kicker}</div>
      <div className="mt-1 font-display text-[25px] font-semibold uppercase leading-[0.92] text-ink">{title}</div>
      <p className="mt-1.5 text-[12.5px] leading-[1.3] text-ink-3">{sub}</p>
    </div>
  );
}

function FlowArrow() {
  return (
    <div className="flex w-5 shrink-0 items-center justify-center text-[19px] leading-none text-ink/35" aria-hidden="true">
      →
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Ch 5 — Segmentation, personalisation, workflows                            */
/* -------------------------------------------------------------------------- */

export function CasioNurtureScene() {
  return (
    <SceneFrame
      section="Ch 5 · Redesigned business process"
      title="Segmentation, personalised communication and workflows"
      subtitle="How lists, tailored emails and repetitive-process workflows supported the redesigned journey."
    >
      <div className="flex h-full flex-col">
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr] items-stretch gap-2">
            {[
              ['Data', 'Contacts in CRM', 'Prospect and customer record'],
              ['Segment', 'Smart lists', 'Grouped by values and characteristics'],
              ['Tailor', 'Personalised email', 'Relevant content per segment'],
              ['Automate', 'Workflows', 'Segmentation, welcome and nurture programmes'],
              ['Feedback', 'Engagement data', 'Opens, clicks and responses update the record'],
            ].map(([kicker, title, sub], i) => (
              <div key={title} className="contents">
                {i > 0 ? <FlowArrow /> : null}
                <div className="flex flex-col justify-center border-t-2 border-amber px-2 py-2">
                  <div className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em] text-ink-4">{kicker}</div>
                  <div className="mt-1 font-display text-[25px] font-semibold uppercase leading-[0.92] text-ink">{title}</div>
                  <p className="mt-1.5 text-[12.5px] leading-[1.3] text-ink-3">{sub}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-ink/25 pt-3">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-4">
              Reported context · vendor-published
            </span>
            <span className="font-display text-[22px] font-semibold uppercase text-ink">27m emails in 12 months</span>
            <span className="font-display text-[22px] font-semibold uppercase text-blue">Open rates +10%</span>
            <span className="font-display text-[22px] font-semibold uppercase text-blue">CTR +7%</span>
            <span className="font-display text-[22px] font-semibold uppercase text-ink">Email net revenue &gt; £1m</span>
          </div>
          <p className="mt-3 text-[13.5px] leading-[1.38] text-ink-3">
            <span className="font-semibold text-ink-2">Derived process view:</span> exact segmentation rules, workflow triggers and
            email attribution are not published. These figures are Casio case-study context, not our results.
          </p>
        </div>
        <SourceCitation ids={['hubspotCasio']} />
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Ch 5 — Abandoned cart, sales handover, reporting loop                      */
/* -------------------------------------------------------------------------- */

export function CasioSalesLoopScene() {
  return (
    <SceneFrame
      section="Ch 5 · Redesigned business process"
      title="Abandoned carts, sales handover and reporting feedback"
      subtitle="Automated follow-up connects marketing activity to Sales Hub pipelines and performance visibility."
    >
      <div className="flex h-full flex-col">
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <div className="grid grid-cols-3 gap-6">
            {[
              {
                num: '01',
                kicker: 'Triggered workflow',
                title: 'Abandoned-cart series',
                steps: ['Cart / contact signal', 'Automated follow-up series', 'Relevant next-step content'],
              },
              {
                num: '02',
                kicker: 'Connected handover',
                title: 'Marketing → Sales',
                steps: ['Sales Hub connected to CRM', 'Divisional deal pipelines', 'Marketing and sales aligned'],
              },
              {
                num: '03',
                kicker: 'Monitoring loop',
                title: 'Reporting & analytics',
                steps: ['Team dashboards', 'Activity linked to revenue', 'Feedback into campaigns & segments'],
              },
            ].map((col, i) => (
              <section key={col.num} className={cx('border-t-2 pt-3', i === 0 ? 'border-amber' : i === 1 ? 'border-blue' : 'border-ink/50')}>
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[10.5px] font-semibold text-red">{col.num}</span>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.06em] text-ink-4">{col.kicker}</span>
                </div>
                <h2 className="mt-2 font-display text-[31px] font-semibold uppercase leading-[0.92] text-ink">{col.title}</h2>
                <div className="mt-3 space-y-2">
                  {col.steps.map((s, j) => (
                    <div key={s} className="flex items-center gap-2 border-b border-ink/15 pb-2 text-[14.5px] leading-[1.32] text-ink-2">
                      <span className="font-mono text-[9.5px] text-ink-4">{j + 1}</span>
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-3 border-y border-ink/25 py-2.5">
            <span className="text-[18px] text-blue" aria-hidden="true">↺</span>
            <p className="text-[15.5px] leading-[1.35] text-ink-2">
              Reporting closes the loop: campaign and deal outcomes become input to the next segmentation, workflow and handover
              decision.
            </p>
          </div>
          <p className="mt-3 text-[13.5px] leading-[1.38] text-ink-3">
            <span className="font-semibold text-ink-2">Analytical reconstruction:</span> derived from the public case study; exact
            triggers, APIs and workflow logic are not disclosed.
          </p>
        </div>
        <SourceCitation ids={['hubspotCasio']} />
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Ch 6 — Operational change table                                            */
/* -------------------------------------------------------------------------- */

const OPS_ROWS = [
  ['Limited end-to-end visibility', 'Consolidated CRM', 'Better prospect and deal visibility'],
  ['Difficult automation platform', 'Integrated workflows', 'Easier management of repetitive processes'],
  ['Need for more relevant communication', 'Segmentation and personalised workflows', 'More targeted customer journeys'],
  ['Marketing–sales coordination', 'Connected CRM and Sales Hub', 'Better handover and alignment'],
  ['Limited performance visibility', 'Reporting and analytics', 'Improved monitoring and decision-making'],
];

export function OpsChangeScene() {
  return (
    <SceneFrame
      section="Ch 6 · What changed operationally"
      title="The real transformation was in how work got done"
      subtitle="Previous challenge → process change → operational contribution."
    >
      <div className="flex h-full flex-col">
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <div className="grid grid-cols-[1.05fr_1.15fr_1.1fr] gap-x-6 border-b-2 border-ink pb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.07em] text-ink-3">
            <span>Previous challenge</span>
            <span>Process change</span>
            <span className="text-blue">Operational contribution</span>
          </div>
          {OPS_ROWS.map(([prev, change, contrib]) => (
            <div key={prev} className="grid flex-1 grid-cols-[1.05fr_1.15fr_1.1fr] items-center gap-x-6 border-b border-ink/15">
              <div className="text-[16px] leading-[1.3] text-ink-3">{prev}</div>
              <div className="font-display text-[24px] font-semibold uppercase leading-[0.94] text-ink">{change}</div>
              <div className="text-[16px] leading-[1.3] text-ink-2">{contrib}</div>
            </div>
          ))}
          <p className="mt-3 text-[13.5px] leading-[1.38] text-ink-3">
            <span className="font-semibold text-ink-2">Process interpretation:</span> derived from the published case study; not
            measured internal Casio activity or our prototype results.
          </p>
        </div>
        <SourceCitation ids={['hubspotCasio']} />
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Ch 6 — Technology adoption vs process transformation                       */
/* -------------------------------------------------------------------------- */

export function TechnologyVsProcessScene() {
  const conditions = [
    ['Platform', 'Connected CRM, marketing and sales tools'],
    ['Workflow design', 'Who acts, when, and with what information'],
    ['Data quality', 'Clean records before migration and use'],
    ['Roles & handover', 'Clear marketing-to-sales responsibility'],
    ['Adoption', 'Teams able to use the redesigned process'],
  ];

  return (
    <SceneFrame
      section="Ch 6 · What changed operationally"
      title="A platform alone does not improve a process"
      subtitle="Configuration, workflow design, data quality, roles and adoption decide whether technology changes work."
    >
      <div className="flex h-full flex-col">
        <div className="grid min-h-0 flex-1 grid-cols-12 gap-8">
          <section className="col-span-7 flex flex-col justify-center border-r border-ink/20 pr-8">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink-3">Process change requires</div>
            <div className="mt-3 space-y-2.5">
              {conditions.map(([title, sub], i) => (
                <div key={title} className="grid grid-cols-[28px_210px_1fr] items-baseline gap-3 border-t border-ink/20 pt-2">
                  <span className="font-mono text-[10.5px] font-semibold text-red">0{i + 1}</span>
                  <span className="font-display text-[27px] font-semibold uppercase leading-none text-ink">{title}</span>
                  <span className="text-[14px] leading-[1.32] text-ink-3">{sub}</span>
                </div>
              ))}
            </div>
          </section>

          <aside className="col-span-5 flex flex-col justify-center">
            <div className="border-l-2 border-blue pl-5">
              <p className="font-display text-[39px] font-semibold leading-[0.98] tracking-[-0.01em] text-ink">
                Casio’s results followed migration, data cleanup, workflow redesign and team alignment — not a licence alone.
              </p>
            </div>
            <div className="mt-6 border-t-2 border-amber pt-3">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-amber">
                External evidence · Deloitte 2020
              </div>
              <p className="mt-2 text-[15px] leading-[1.38] text-ink-2">
                Only <span className="font-semibold text-ink">{DELOITTE_STATS.processMonitoring}%</span> of surveyed executives
                reported process monitoring; <span className="font-semibold text-ink">{DELOITTE_STATS.processMining}%</span> used process
                mining. Tooling alone leaves work unmeasured.
              </p>
              <p className="mt-2 text-[12px] leading-[1.38] text-ink-4">
                Cross-industry, self-reported; not Casio or our prototype.
              </p>
            </div>
          </aside>
        </div>
        <SourceCitation ids={['hubspotCasio', 'deloitte2020']} />
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Ch 7 — Results: first-year lead growth                                     */
/* -------------------------------------------------------------------------- */

export function CasioLeadGrowthScene() {
  return (
    <SceneFrame
      section="Ch 7 · Results"
      title="Lead growth: +496% within a year"
      subtitle="Reported first-year outcome after HubSpot implementation (2016) — vendor-published, single company."
    >
      <div className="flex h-full flex-col">
        <div className="grid min-h-0 flex-1 grid-cols-12 gap-9">
          <section className="col-span-5 flex flex-col justify-center border-r border-ink/20 pr-8">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-blue">
              Reported first year after implementation
            </div>
            <div className="mt-2 font-display text-[150px] font-semibold leading-[0.76] tracking-[-0.03em] text-ink">
              +496<span className="text-[78px] align-baseline text-blue">%</span>
            </div>
            <div className="mt-5 font-display text-[33px] font-semibold uppercase leading-[0.94] text-ink">
              Leads in the first year
            </div>
            <p className="mt-3 text-[16px] leading-[1.4] text-ink-2">
              The same published comparison reports website traffic up <span className="font-semibold text-ink">12%</span>, with lead
              quality also described as improved.
            </p>
          </section>

          <section className="col-span-7 flex flex-col justify-center">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink-3">
              Reported change · first-year period (2016)
            </div>
            <div className="mt-4 space-y-5">
              {CASIO_HUBSPOT_FIRST_YEAR.map((row) => (
                <div key={row.label} className="border-t border-ink/25 pt-2">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-display text-[29px] font-semibold uppercase leading-none text-ink">{row.label}</span>
                    <span className="font-mono text-[21px] font-semibold text-blue">+{row.value}%</span>
                  </div>
                  <div className="mt-2 h-4 w-full border border-ink/20 bg-paper-2">
                    <div
                      className={cx('h-full', row.label === 'Leads' ? 'bg-blue' : 'bg-amber')}
                      style={{ width: `${Math.max(3, (row.value / 500) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 text-[13px] leading-[1.38] text-ink-3">
              <span className="font-semibold text-ink-2">Causal boundary:</span> platform, migration, workflow redesign, data cleanup
              and adoption changed together; the case study does not isolate a platform-only effect.
            </p>
          </section>
        </div>
        <SourceCitation ids={['hubspotCasio']} note="Read as supporting evidence for a combined transformation — not proof that HubSpot alone caused the growth." />
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Ch 7 — Results: recent contacts and customers growth                       */
/* -------------------------------------------------------------------------- */

export function CasioRecentGrowthScene() {
  return (
    <SceneFrame
      section="Ch 7 · Results"
      title="More recent reported growth: +71% contacts, +27% customers"
      subtitle="Reported past financial year as published — a separate reporting period from the first-year figures."
    >
      <div className="flex h-full flex-col">
        <div className="grid min-h-0 flex-1 grid-cols-12 gap-9">
          <section className="col-span-5 flex flex-col justify-center border-r border-ink/20 pr-8">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-blue">
              Reported past financial year · as published
            </div>
            <div className="mt-4 space-y-4">
              <div>
                <div className="font-display text-[94px] font-semibold leading-[0.78] tracking-[-0.02em] text-ink">
                  +71<span className="text-[50px] align-baseline text-blue">%</span>
                </div>
                <div className="mt-2 font-display text-[29px] font-semibold uppercase leading-none text-ink">New contacts</div>
              </div>
              <div className="border-t border-ink/25 pt-3">
                <div className="font-display text-[72px] font-semibold leading-[0.78] tracking-[-0.02em] text-ink">
                  +27<span className="text-[40px] align-baseline text-amber">%</span>
                </div>
                <div className="mt-2 font-display text-[29px] font-semibold uppercase leading-none text-ink">Customers</div>
              </div>
            </div>
          </section>

          <section className="col-span-7 flex flex-col justify-center">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink-3">
              Reported change · past financial year
            </div>
            <div className="mt-4 space-y-5">
              {CASIO_HUBSPOT_RECENT.map((row, i) => (
                <div key={row.label} className="border-t border-ink/25 pt-2">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-display text-[29px] font-semibold uppercase leading-none text-ink">{row.label}</span>
                    <span className={cx('font-mono text-[21px] font-semibold', i === 0 ? 'text-blue' : i === 1 ? 'text-blue' : 'text-amber')}>
                      +{row.value}%
                    </span>
                  </div>
                  <div className="mt-2 h-4 w-full border border-ink/20 bg-paper-2">
                    <div
                      className={cx('h-full', i === 0 ? 'bg-blue' : i === 1 ? 'bg-blue/70' : 'bg-amber')}
                      style={{ width: `${(row.value / 80) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 text-[13px] leading-[1.38] text-ink-3">
              <span className="font-semibold text-ink-2">Read carefully:</span> this is a different period from the +496% first-year
              figure. It is vendor-published and undated; it is Casio’s reported result, not our prototype evidence.
            </p>
          </section>
        </div>
        <SourceCitation ids={['hubspotCasio']} />
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Ch 7 — Results: revenue associated with automated programmes               */
/* -------------------------------------------------------------------------- */

export function CasioProgrammeRevenueScene() {
  const programmes = [
    { label: 'Lead nurture programme', value: '≈ £900k', sub: 'Reported revenue · largest division', tone: 'border-blue', text: 'text-blue' },
    { label: 'Abandoned-cart series', value: '≈ £800k', sub: 'Reported total revenue', tone: 'border-amber', text: 'text-amber' },
    { label: 'Email campaigns', value: '> £1m', sub: 'Net revenue · separately reported', tone: 'border-ink/50', text: 'text-ink' },
  ];

  return (
    <SceneFrame
      section="Ch 7 · Results"
      title="Revenue associated with automated programmes"
      subtitle="Lead nurture, abandoned cart and email revenue — reported separately; do not add overlapping attributions."
    >
      <div className="flex h-full flex-col">
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <div className="grid grid-cols-3 gap-6">
            {programmes.map((p, i) => (
              <section key={p.label} className={cx('flex flex-col border-t-2 pt-3', p.tone)}>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-4">Programme 0{i + 1}</div>
                <div className={cx('mt-2 font-display text-[76px] font-semibold leading-[0.8] tracking-[-0.02em]', p.text)}>
                  {p.value}
                </div>
                <h2 className="mt-4 font-display text-[28px] font-semibold uppercase leading-[0.94] text-ink">{p.label}</h2>
                <p className="mt-1.5 text-[14px] leading-[1.34] text-ink-2">{p.sub}</p>
              </section>
            ))}
          </div>

          <div className="mt-7 grid grid-cols-12 gap-6 border-y border-ink/25 py-3">
            <div className="col-span-5">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-4">Reported context</div>
              <p className="mt-1.5 text-[14px] leading-[1.36] text-ink-2">
                27m marketing emails in the past 12 months; open rates +10%; average CTR +7%.
              </p>
            </div>
            <div className="col-span-7 border-l-2 border-red pl-4">
              <p className="text-[14px] leading-[1.38] text-ink-2">
                <span className="font-semibold text-ink">Do not sum these bars.</span> Reporting periods and attribution are not fully
                specified; lead-nurture and abandoned-cart revenue may overlap with email revenue. Each figure is shown as published.
              </p>
            </div>
          </div>
        </div>
        <SourceCitation ids={['hubspotCasio']} note="Programme revenue is an associated outcome, not an isolated causal contribution of automation." />
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Ch 7 — Results boundary / causal caution                                   */
/* -------------------------------------------------------------------------- */

export function CasioResultsBoundaryScene() {
  return (
    <SceneFrame
      section="Ch 7 · Results"
      title="What the reported results do and do not show"
      subtitle="Causal caution: platform, migration, workflow design, data cleanup and adoption changed together."
    >
      <div className="flex h-full flex-col">
        <div className="grid min-h-0 flex-1 grid-cols-12 gap-8">
          <section className="col-span-6 flex flex-col justify-center border-r border-ink/20 pr-8">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-blue">
              Changed together at Casio
            </div>
            <div className="mt-3 space-y-2.5">
              {[
                'Connected HubSpot CRM, Marketing Hub and Sales Hub',
                'Cleaning and migrating contacts, custom fields and deals',
                'Redesigning workflows, segmentation and personalised journeys',
                'Aligning marketing and sales around connected pipelines',
                'Team adoption and support through implementation',
              ].map((item, i) => (
                <div key={item} className="grid grid-cols-[26px_1fr] items-baseline gap-2 border-t border-ink/20 pt-2">
                  <span className="font-mono text-[10px] font-semibold text-red">0{i + 1}</span>
                  <span className="text-[17px] leading-[1.34] text-ink-2">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-ink-4">
              → Published outcomes are after this combined transformation
            </div>
          </section>

          <aside className="col-span-6 flex flex-col justify-center">
            <div className="border-t-2 border-red pt-3">
              <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-red">
                What cannot be isolated
              </div>
              <div className="mt-3 grid gap-3">
                {[
                  ['Platform-only effect', 'No controlled comparison separates HubSpot’s licence from migration, process redesign and team adoption.'],
                  ['Casio internal baselines', 'Old-process cycle times, error rates, costs and internal task rules are not published.'],
                  ['Independent validation', 'The case study is single-company, vendor-published and undated; outcomes are self-reported.'],
                  ['Our prototype results', 'Casio’s reported outcomes are not evidence for our student prototype.'],
                ].map(([title, body]) => (
                  <div key={title} className="border-b border-ink/15 pb-2">
                    <div className="font-display text-[25px] font-semibold uppercase leading-none text-ink">{title}</div>
                    <p className="mt-1 text-[14px] leading-[1.34] text-ink-3">{body}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
        <SourceCitation ids={['hubspotCasio']} note="Case study evidence supports a business-process narrative; it is not an experiment and does not establish platform-only causation." />
      </div>
    </SceneFrame>
  );
}
