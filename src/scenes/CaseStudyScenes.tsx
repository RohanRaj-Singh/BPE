import { SceneFrame, cx } from '../components/ui';
import { SourceCitation } from '../components/Citation';
import { CASIO_HUBSPOT_FIRST_YEAR, CASIO_HUBSPOT_RECENT } from '../content/research';

/* -------------------------------------------------------------------------- */
/* Scene 2 — The transformation                                               */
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
              Migration &amp; implementation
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
/* Scene 3 — Results and the BPE connection                                   */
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
