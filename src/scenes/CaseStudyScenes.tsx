import { SceneFrame, cx } from '../components/ui';
import { SourceCitation } from '../components/Citation';
import { CASIO_HUBSPOT_FIRST_YEAR, CASIO_HUBSPOT_RECENT } from '../content/research';

/* -------------------------------------------------------------------------- */
/* Casio 1 — old system landscape + documented limits                        */
/* -------------------------------------------------------------------------- */

export function CaseOldSystemScene() {
  return (
    <SceneFrame
      section="Casio case study"
      title="The old customer-management system and its limits"
      subtitle="A conceptual view from the published case study — documented limits kept separate from derived process implications."
    >
      <div className="flex h-full flex-col">
        <div className="grid min-h-0 flex-1 grid-cols-12 gap-8">
          <section className="col-span-7 flex flex-col justify-center border-r border-ink/20 pr-8">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-blue">
              Previous arrangement · conceptual
            </div>
            <div className="mt-4 flex items-center gap-3">
              <div className="border border-ink/25 px-3 py-3">
                <div className="font-display text-[26px] font-semibold uppercase leading-none text-ink">Prospects</div>
                <div className="mt-1 text-[12.5px] text-ink-3">inbound interest</div>
              </div>
              <span className="text-[20px] text-ink/35" aria-hidden="true">→</span>
              <div className="flex flex-1 flex-col gap-2">
                <div className="border-t-2 border-blue px-3 py-2">
                  <div className="font-display text-[25px] font-semibold uppercase leading-none text-ink">Custom-built CRM</div>
                  <p className="mt-1 text-[13px] leading-[1.3] text-ink-2">No clear prospect picture from first touch to closed deal.</p>
                </div>
                <div className="border-t-2 border-amber px-3 py-2">
                  <div className="font-display text-[25px] font-semibold uppercase leading-none text-ink">Marketo</div>
                  <p className="mt-1 text-[13px] leading-[1.3] text-ink-2">Difficult and inefficient to use for marketing automation.</p>
                </div>
              </div>
              <span className="text-[20px] text-ink/35" aria-hidden="true">↔</span>
              <div className="border border-ink/25 px-3 py-3">
                <div className="font-display text-[24px] font-semibold uppercase leading-none text-ink">Marketing ↔ Sales</div>
                <div className="mt-1 text-[12.5px] text-ink-3">coordination needed</div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3 border-y-2 border-red py-2.5">
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-red">Visibility gap</span>
              <span className="h-px flex-1 bg-red/50" aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink-3">first touch → closed deal</span>
            </div>
            <p className="mt-3 text-[12.5px] leading-[1.38] text-ink-3">
              Integration details between the old systems are not specified in the public case study; no old CRM modules or
              schemas are invented.
            </p>
          </section>

          <aside className="col-span-5 flex flex-col justify-center">
            <div className="border-t-2 border-amber pt-3">
              <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-amber">
                Documented limits & derived implications
              </div>
              <ul className="mt-3 space-y-2.5 text-[14.5px] leading-[1.34] text-ink-2">
                <li><span className="font-semibold text-ink">Documented:</span> no clear end-to-end prospect visibility; automation difficult to use.</li>
                <li><span className="font-semibold text-ink">Documented need:</span> more relevant, timely communication; efficient automation; smoother sales handover.</li>
                <li><span className="font-semibold text-ink">Derived:</span> harder journey management, handoff friction and pressure on staff/resources.</li>
                <li><span className="font-semibold text-ink">Not claimed:</span> incidents, cycle times, baselines, old CRM architecture or platform-only causation.</li>
              </ul>
            </div>
          </aside>
        </div>
        <SourceCitation ids={['hubspotCasio']} note="Conceptual old-system view and derived process implications — not a verified Casio technical architecture." />
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Casio 2 — HubSpot decision + old/new + migration                           */
/* -------------------------------------------------------------------------- */

const MAPPING = [
  ['Custom-built CRM', 'HubSpot CRM'],
  ['Marketo', 'HubSpot Marketing Hub'],
  ['Separate sales functionality', 'Connected HubSpot Sales Hub'],
  ['Limited prospect visibility', 'More integrated contact and deal visibility'],
  ['Difficult automation experience', 'HubSpot workflows'],
];

const MIGRATION = [
  ['01', 'Old CRM'],
  ['02', 'Data cleanup'],
  ['03', 'Data migration'],
  ['04', 'New CRM'],
  ['05', 'Process configuration'],
];

export function CaseTransformationScene() {
  return (
    <SceneFrame
      section="Casio case study"
      title="From separate tools to one connected system"
      subtitle="HubSpot CRM, Marketing Hub and Sales Hub replaced the old stack; data cleanup, migration and workflow configuration changed how work ran."
    >
      <div className="flex h-full flex-col">
        <div className="grid min-h-0 flex-1 grid-cols-12 gap-8">
          <section className="col-span-7 flex flex-col justify-center border-r border-ink/20 pr-8">
            <div className="grid grid-cols-[1fr_1.15fr] items-baseline border-b-2 border-ink pb-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.07em]">
              <span className="text-ink-3">Previous arrangement</span>
              <span className="text-blue">Adopted arrangement</span>
            </div>
            {MAPPING.map(([oldItem, newItem]) => (
              <div key={oldItem} className="grid grid-cols-[1fr_1.15fr] items-center border-b border-ink/15 py-2">
                <span className="pr-5 text-[15.5px] leading-[1.28] text-ink-3">{oldItem}</span>
                <span className="border-l border-ink/15 pl-5 font-display text-[25px] font-semibold uppercase leading-[0.94] text-ink">
                  {newItem}
                </span>
              </div>
            ))}
            <p className="mt-3 text-[12.5px] leading-[1.38] text-ink-3">
              Selection cited capability, ease of use, quick setup and support. Connected stack does not imply every old function
              was absent or every new function is fully automated.
            </p>
          </section>

          <aside className="col-span-5 flex flex-col justify-center">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-blue">
              Migration & implementation
            </div>
            <div className="mt-3 space-y-1.5">
              {MIGRATION.map(([num, label]) => (
                <div key={num} className="flex items-baseline gap-3 border-t border-ink/20 pt-1.5">
                  <span className="font-mono text-[10px] font-semibold text-red">{num}</span>
                  <span className="font-display text-[27px] font-semibold uppercase leading-none text-ink">{label}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 border-l-2 border-amber pl-3 text-[14px] leading-[1.36] text-ink-2">
              Cleaned and ported <span className="font-semibold text-ink">thousands</span> of contacts, custom fields and deals;
              configured the platform and improved processes during implementation.
            </p>
            <p className="mt-3 text-[14px] leading-[1.36] text-ink-3">
              Case reports completion in <span className="font-semibold text-ink">a matter of weeks</span> with HubSpot Advanced
              Onboarding. Exact counts, schemas and week-by-week durations are not disclosed.
            </p>
          </aside>
        </div>
        <div className="mt-3 flex shrink-0 items-baseline gap-4 border-t border-ink/20 pt-2">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-amber">Operational process change</span>
          <span className="text-[14px] leading-[1.34] text-ink-2">
            Automatic contact registration · triggered workflows · connected marketing–sales handover · reporting feedback loop
          </span>
        </div>
        <SourceCitation ids={['hubspotCasio']} note="Process transformation, not a licence-only change: data cleanup, migration, configuration and workflow redesign were part of the work." />
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Casio 3 — redesigned process architecture                                  */
/* -------------------------------------------------------------------------- */

const CASE_PROCESS = [
  ['01', 'Capture', 'Landing pages, smart CTAs, forms'],
  ['02', 'Auto-register', 'Form completion adds a contact'],
  ['03', 'Segment & personalise', 'Lists + tailored email content'],
  ['04', 'Automate', 'Nurture and abandoned-cart workflows'],
  ['05', 'Sales handover', 'Connected CRM and deal pipelines'],
  ['06', 'Monitor', 'Dashboards; revenue feedback loop'],
];

export function CaseProcessRedesignScene() {
  return (
    <SceneFrame
      section="Casio case study"
      title="Redesigning the customer journey as a process"
      subtitle="A connected process architecture derived from the public case — not Casio’s internal BPMN diagrams."
    >
      <div className="flex h-full flex-col">
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <div className="grid grid-cols-6 gap-4">
            {CASE_PROCESS.map(([num, label, sub], i) => (
              <div key={num} className={cx('relative flex flex-col border-t-2 pt-2.5', i < 2 ? 'border-blue' : i < 4 ? 'border-amber' : 'border-ink/50')}>
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[10px] font-semibold text-red">{num}</span>
                  {i < CASE_PROCESS.length - 1 ? <span className="text-[15px] text-ink/30" aria-hidden="true">→</span> : null}
                </div>
                <h2 className="mt-1.5 font-display text-[27px] font-semibold uppercase leading-[0.92] text-ink">{label}</h2>
                <p className="mt-1.5 text-[13px] leading-[1.32] text-ink-3">{sub}</p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex items-center gap-3 border-y border-ink/25 py-2.5">
            <span className="text-[18px] leading-none text-blue" aria-hidden="true">↺</span>
            <p className="text-[15.5px] leading-[1.35] text-ink-2">
              Reporting feeds back into segmentation, workflow and sales-alignment decisions — monitoring closes the process loop.
            </p>
          </div>
          <p className="mt-3 text-[13.5px] leading-[1.38] text-ink-3">
            <span className="font-semibold text-ink-2">Analytical reconstruction:</span> documented activities and their logical
            relationships; exact internal triggers, rules and task sequences are not published. Marketing activity is included
            only where it explains process redesign.
          </p>
        </div>
        <SourceCitation ids={['hubspotCasio']} />
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Casio 4 — concise results visualisation                                    */
/* -------------------------------------------------------------------------- */

const REVENUE = [
  { label: 'Lead nurture programme', value: '≈ £900k', tone: 'text-blue', border: 'border-blue' },
  { label: 'Abandoned-cart series', value: '≈ £800k', tone: 'text-amber', border: 'border-amber' },
  { label: 'Email net revenue', value: '> £1m', tone: 'text-ink', border: 'border-ink/45' },
];

export function CaseResultsScene() {
  return (
    <SceneFrame
      section="Casio case study"
      title="The results and the BPE connection"
      subtitle="Casio’s published outcomes support the case for process transformation — period-specific, vendor-reported and not our prototype results."
    >
      <div className="flex h-full flex-col">
        <div className="grid min-h-0 flex-1 grid-cols-12 gap-6">
          <section className="col-span-4 flex flex-col border-r border-ink/20 pr-5">
            <div className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.07em] text-blue">
              First year after implementation (2016)
            </div>
            <div className="mt-4 space-y-4">
              {CASIO_HUBSPOT_FIRST_YEAR.map((row) => (
                <div key={row.label} className="border-t border-ink/20 pt-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-[25px] font-semibold uppercase leading-none text-ink">{row.label}</span>
                    <span className="font-mono text-[18px] font-semibold text-blue">+{row.value}%</span>
                  </div>
                  <div className="mt-1.5 h-3 w-full border border-ink/20 bg-paper-2">
                    <div className="h-full bg-blue" style={{ width: `${Math.max(3, (row.value / 500) * 100)}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[12px] leading-[1.36] text-ink-3">Lead quality also described as improved.</p>
          </section>

          <section className="col-span-4 flex flex-col border-r border-ink/20 pr-5">
            <div className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.07em] text-blue">
              Reported past financial year
            </div>
            <div className="mt-4 space-y-3.5">
              {CASIO_HUBSPOT_RECENT.map((row, i) => (
                <div key={row.label} className="border-t border-ink/20 pt-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-[24px] font-semibold uppercase leading-none text-ink">{row.label}</span>
                    <span className={cx('font-mono text-[17px] font-semibold', i === 2 ? 'text-amber' : 'text-blue')}>
                      +{row.value}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-3 w-full border border-ink/20 bg-paper-2">
                    <div
                      className={cx('h-full', i === 2 ? 'bg-amber' : 'bg-blue/80')}
                      style={{ width: `${(row.value / 80) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[12px] leading-[1.36] text-ink-3">Separate reporting period from first-year figures.</p>
          </section>

          <section className="col-span-4 flex flex-col">
            <div className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.07em] text-ink-3">
              Revenue associated with programmes
            </div>
            <div className="mt-3 space-y-2">
              {REVENUE.map((item) => (
                <div key={item.label} className={cx('border-t-2 pt-1.5', item.border)}>
                  <div className={cx('font-display text-[45px] font-semibold leading-[0.82]', item.tone)}>{item.value}</div>
                  <div className="mt-1 font-display text-[22px] font-semibold uppercase leading-none text-ink">{item.label}</div>
                </div>
              ))}
            </div>
            <p className="mt-3 border-l-2 border-red pl-2.5 text-[12px] leading-[1.36] text-ink-2">
              Do not sum: periods and attribution are not fully specified. Casio’s outcomes are not evidence for our prototype.
            </p>
          </section>
        </div>

        <div className="mt-2 grid shrink-0 grid-cols-12 gap-5 border-t border-ink/20 pt-2">
          <p className="col-span-6 border-l-2 border-blue pl-3 text-[12.5px] leading-[1.36] text-ink-2">
            <span className="font-semibold text-ink">BPE connection:</span> visibility, integration and automation mattered only
            as a combined redesign of systems, data, workflows and roles — not as a platform purchase alone.
          </p>
          <p className="col-span-6 border-l-2 border-red pl-3 text-[12.5px] leading-[1.36] text-ink-3">
            <span className="font-semibold text-ink-2">Read with caution:</span> platform, migration, workflow redesign, data
            cleanup and team adoption changed together. Vendor-published, single-company, undated; not independently verified;
            no platform-only causation claimed.
          </p>
        </div>
        <SourceCitation ids={['hubspotCasio']} />
      </div>
    </SceneFrame>
  );
}
