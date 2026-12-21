import { SceneFrame, cx } from '../components/ui';
import { SourceCitation } from '../components/Citation';

/* -------------------------------------------------------------------------- */
/* Ch 1 — Was Casio's customer-management system keeping up?                 */
/* -------------------------------------------------------------------------- */

export function CasioBusinessScene() {
  return (
    <SceneFrame
      section="Business context"
      title="Was Casio’s customer-management system keeping up?"
      subtitle="Casio UK & Ireland had a strong business and inbound strategy — the question was whether its systems could support the next stage of growth."
    >
      <div className="flex h-full flex-col">
        <div className="grid min-h-0 flex-1 grid-cols-12 items-center gap-10">
          <section className="col-span-5 flex flex-col border-r border-ink/20 pr-8">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-blue">Reference business</div>
            <h2 className="mt-3 font-display text-[76px] font-semibold uppercase leading-[0.82] tracking-[-0.015em] text-ink">
              Casio UK
              <br />
              <span className="text-blue">&amp; Ireland</span>
            </h2>
            <p className="mt-4 max-w-[430px] text-[18px] leading-[1.35] text-ink-2">
              Global consumer-electronics business — watches including G-Shock, calculators, musical instruments and other
              electronics.
            </p>
          </section>

          <section className="col-span-7 flex flex-col gap-4 pl-2">
            {[
              ['Starting point', 'Strong inbound strategy already in place.'],
              ['2015 ambition', 'Multiply eCommerce growth — not fully satisfied with the engine driving it.'],
              ['Engineering question', 'Could the customer-management system keep up with the business?'],
            ].map(([label, body]) => (
              <div key={label} className="border-t border-ink/25 pt-3">
                <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink-3">{label}</div>
                <p className="mt-1.5 font-display text-[32px] font-semibold uppercase leading-[0.94] text-ink">{body}</p>
              </div>
            ))}
          </section>
        </div>
        <SourceCitation ids={['hubspotCasio']} />
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Ch 1 — Old system landscape (conceptual)                                   */
/* -------------------------------------------------------------------------- */

export function CasioOldArchitectureScene() {
  return (
    <SceneFrame
      section="Ch 1 · System behind the business"
      title="The system behind the customer journey"
      subtitle="A conceptual view based on the published case study — not a verified Casio technical architecture."
    >
      <div className="flex h-full flex-col">
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <div className="grid grid-cols-12 items-stretch gap-3">
            <div className="col-span-3 flex flex-col justify-center border border-ink/25 px-4 py-4">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-4">Entry</div>
              <div className="mt-1.5 font-display text-[29px] font-semibold uppercase leading-[0.92] text-ink">
                Customer prospects
              </div>
              <p className="mt-2 text-[14px] leading-[1.32] text-ink-3">Digital touchpoints and inbound interest.</p>
            </div>

            <Arrow />

            <div className="col-span-5 flex flex-col gap-3">
              <div className="border-t-2 border-blue px-4 py-3">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-blue">Existing system</div>
                <div className="mt-1 font-display text-[30px] font-semibold uppercase leading-none text-ink">Custom-built CRM</div>
                <p className="mt-1.5 text-[14px] leading-[1.32] text-ink-2">
                  No clear picture of prospects from first touch to closed deal.
                </p>
              </div>
              <div className="border-t-2 border-amber px-4 py-3">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-amber">Existing system</div>
                <div className="mt-1 font-display text-[30px] font-semibold uppercase leading-none text-ink">Marketo</div>
                <p className="mt-1.5 text-[14px] leading-[1.32] text-ink-2">Marketing automation was difficult and inefficient to use.</p>
              </div>
              <div className="border border-dashed border-ink/30 px-4 py-2 font-mono text-[10px] uppercase leading-[1.4] tracking-[0.05em] text-ink-4">
                Integration details between old systems are not specified in the public case study.
              </div>
            </div>

            <Arrow />

            <div className="col-span-3 flex flex-col justify-center border border-ink/25 px-4 py-4">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-4">Coordination</div>
              <div className="mt-1.5 font-display text-[29px] font-semibold uppercase leading-[0.92] text-ink">
                Marketing ↔ Sales
              </div>
              <p className="mt-2 text-[14px] leading-[1.32] text-ink-3">
                Needed to coordinate across the prospect journey.
              </p>
            </div>
          </div>

          <div className="mt-7 flex items-center gap-4 border-y-2 border-red py-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-red">Visibility gap</span>
            <span className="h-px flex-1 bg-red/60" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-3">first prospect touch → closed deal</span>
          </div>
        </div>
        <SourceCitation ids={['hubspotCasio']} />
      </div>
    </SceneFrame>
  );
}

function Arrow() {
  return (
    <div className="flex w-7 shrink-0 items-center justify-center text-[24px] leading-none text-ink/35" aria-hidden="true">
      →
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Ch 1 — What is documented about the limits                                 */
/* -------------------------------------------------------------------------- */

export function CasioDocumentedLimitsScene() {
  return (
    <SceneFrame
      section="Ch 1 · System behind the business"
      title="What the case study actually documents"
      subtitle="Documented limitations — without inventing old CRM modules or missing features."
    >
      <div className="flex h-full flex-col">
        <div className="grid min-h-0 flex-1 grid-cols-12 gap-10">
          <section className="col-span-7 flex flex-col border-r border-ink/20 pr-8">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-blue">
              Documented in the published case study
            </div>
            <div className="mt-4 flex flex-1 flex-col justify-between">
              {[
                ['Custom-built CRM', 'No clear picture of prospects from first touch to closed deal.'],
                ['Marketo', 'Marketing automation was difficult and inefficient to use.'],
                ['What Casio wanted', 'More relevant and timely content, automation that extends resources, smoother marketing-to-sales handover.'],
              ].map(([title, body], i) => (
                <div key={title} className={cx('border-t-2 pt-3', i === 0 ? 'border-blue' : i === 1 ? 'border-amber' : 'border-ink/40')}>
                  <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-ink-4">{title}</div>
                  <p className="mt-2 font-display text-[34px] font-semibold uppercase leading-[0.94] text-ink">{body}</p>
                </div>
              ))}
            </div>
          </section>

          <aside className="col-span-5 flex flex-col justify-center">
            <div className="border border-dashed border-ink/35 px-5 py-4">
              <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink-3">
                Not disclosed / not claimed
              </div>
              <ul className="mt-3 space-y-2 text-[15px] leading-[1.38] text-ink-2">
                <li>Old CRM modules, databases, integrations or technical architecture.</li>
                <li>Exact internal task sequences, rules, service levels or incident data.</li>
                <li>Record counts, schemas or migration duration beyond “a matter of weeks”.</li>
              </ul>
            </div>
            <p className="mt-4 border-l-2 border-amber pl-3 text-[14px] leading-[1.38] text-ink-2">
              We can analyse process implications, but we cannot invent the old architecture.
            </p>
          </aside>
        </div>
        <SourceCitation ids={['hubspotCasio']} />
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Ch 2 — The problem was bigger than software                                */
/* -------------------------------------------------------------------------- */

export function CasioProcessGapScene() {
  return (
    <SceneFrame
      section="Ch 2 · Process falling short"
      title="The problem was bigger than software"
      subtitle="Documented system limits, translated into process implications — not verified incidents."
    >
      <div className="flex h-full flex-col">
        <div className="grid min-h-0 flex-1 grid-cols-12 gap-8">
          <section className="col-span-4 flex flex-col justify-center border-r border-ink/20 pr-7">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-blue">Documented limits</div>
            <div className="mt-3 space-y-4">
              <div className="border-t-2 border-blue pt-2">
                <div className="font-display text-[29px] font-semibold uppercase leading-none text-ink">CRM visibility</div>
                <p className="mt-1 text-[14px] leading-[1.34] text-ink-2">No clear picture from first touch to closed deal.</p>
              </div>
              <div className="border-t-2 border-amber pt-2">
                <div className="font-display text-[29px] font-semibold uppercase leading-none text-ink">Marketo friction</div>
                <p className="mt-1 text-[14px] leading-[1.34] text-ink-2">Difficult and inefficient to use.</p>
              </div>
            </div>
          </section>

          <div className="col-span-1 flex items-center justify-center text-[30px] text-ink/35" aria-hidden="true">
            →
          </div>

          <section className="col-span-7 flex flex-col justify-center">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-amber">
              Derived business-process implications
            </div>
            <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-3">
              {[
                'Limited end-to-end prospect visibility',
                'Harder customer-journey management',
                'Inefficient handling of repetitive automation',
                'Need for more relevant, timely communication',
                'Need for smoother marketing-to-sales handover',
                'Pressure to use staff and operational resources better',
              ].map((item) => (
                <div key={item} className="border-t border-ink/25 pt-2 font-display text-[24px] font-semibold uppercase leading-[0.95] text-ink">
                  {item}
                </div>
              ))}
            </div>
            <p className="mt-4 border-l-2 border-amber pl-3 text-[14px] leading-[1.38] text-ink-2">
              These are process interpretations, not additional Casio facts or measured incidents.
            </p>
          </section>
        </div>
        <SourceCitation ids={['hubspotCasio']} />
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Ch 2 — Documented / derived / unverified                                   */
/* -------------------------------------------------------------------------- */

export function CasioBoundaryScene() {
  return (
    <SceneFrame
      section="Ch 2 · Process falling short"
      title="Documented, derived and unverified"
      subtitle="Keeping the evidence classes separate before interpreting the transformation."
    >
      <div className="flex h-full flex-col">
        <div className="grid min-h-0 flex-1 grid-cols-3 gap-7">
          {[
            {
              title: 'Documented',
              tone: 'border-blue text-blue',
              items: [
                'Custom CRM lacked clear prospect visibility from first touch to closed deal.',
                'Marketo was difficult and inefficient to use.',
                'Casio wanted relevant content, efficient automation and smoother sales handover.',
              ],
            },
            {
              title: 'Derived process implication',
              tone: 'border-amber text-amber',
              items: [
                'Visibility gaps make the customer journey harder to manage and coordinate.',
                'Automation friction can slow repetitive work and consume staff time.',
                'Handoffs, relevance and timely communication need process design.',
              ],
            },
            {
              title: 'Unverified / not claimed',
              tone: 'border-red text-red',
              items: [
                'Incident counts, cycle times, failure rates or baseline performance.',
                'Old CRM modules, schemas, integrations or internal service levels.',
                'Platform-only causation or results for our own prototype.',
              ],
            },
          ].map((col) => (
            <section key={col.title} className={cx('flex flex-col border-t-2 pt-3', col.tone)}>
              <h2 className="font-display text-[32px] font-semibold uppercase leading-[0.9] text-ink">{col.title}</h2>
              <ul className="mt-4 space-y-3">
                {col.items.map((item) => (
                  <li key={item} className="border-b border-ink/15 pb-2.5 text-[16px] leading-[1.36] text-ink-2">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <SourceCitation ids={['hubspotCasio']} />
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Ch 3 — The decision to transform                                           */
/* -------------------------------------------------------------------------- */

export function CasioDecisionScene() {
  return (
    <SceneFrame
      section="Ch 3 · The decision to transform"
      title="Casio chose to rebuild how its systems worked together"
      subtitle="A platform decision driven by capability, usability, support and a connected stack."
    >
      <div className="flex h-full flex-col">
        <div className="grid min-h-0 flex-1 grid-cols-12 gap-9">
          <section className="col-span-7 flex flex-col justify-center border-r border-ink/20 pr-8">
            <div className="border-l-2 border-blue pl-4">
              <p className="font-display text-[37px] font-semibold leading-[1.02] tracking-[-0.01em] text-ink">
                “HubSpot was the most attractive solution for our capability and needs. It was easy to use… and the support on
                offer was excellent.”
              </p>
              <div className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.06em] text-ink-4">
                Jennifer Kelly · Head of DTC &amp; Marketing · Casio
              </div>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-5 border-t border-ink/25 pt-3">
              {[
                ['Capability fit', 'Solution matched Casio’s capability and needs.'],
                ['Usability & speed', 'Easy to use; needed to get up and running quickly.'],
                ['Support', 'Support on offer was described as excellent.'],
              ].map(([title, body]) => (
                <div key={title}>
                  <div className="font-display text-[24px] font-semibold uppercase leading-none text-ink">{title}</div>
                  <p className="mt-1.5 text-[13.5px] leading-[1.34] text-ink-2">{body}</p>
                </div>
              ))}
            </div>
          </section>

          <aside className="col-span-5 flex flex-col justify-center">
            <div className="border-t-2 border-blue pt-3">
              <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-blue">
                Adopted connected stack
              </div>
              <div className="mt-3 space-y-2">
                {['HubSpot CRM', 'Marketing Hub', 'Sales Hub'].map((item, i) => (
                  <div key={item} className="flex items-baseline gap-3 border-b border-ink/15 pb-2">
                    <span className="font-mono text-[11px] font-semibold text-red">0{i + 1}</span>
                    <span className="font-display text-[38px] font-semibold uppercase leading-none text-ink">{item}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[15px] leading-[1.38] text-ink-2">
                A consolidated stack to align teams, support relevant customer journeys and move deals faster.
              </p>
            </div>
          </aside>
        </div>
        <SourceCitation ids={['hubspotCasio']} />
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Ch 3 — Old vs new arrangement                                              */
/* -------------------------------------------------------------------------- */

const STACK_ROWS = [
  ['Custom-built CRM', 'HubSpot CRM'],
  ['Marketo', 'HubSpot Marketing Hub'],
  ['Separate sales functionality', 'Connected HubSpot Sales Hub'],
  ['Limited prospect visibility', 'More integrated contact and deal visibility'],
  ['Difficult automation experience', 'HubSpot workflows'],
];

export function CasioOldVsNewScene() {
  return (
    <SceneFrame
      section="Ch 3 · The decision to transform"
      title="Previous arrangement vs adopted arrangement"
      subtitle="A comparison of the documented old stack and the HubSpot stack — not a claim every old function was absent."
    >
      <div className="flex h-full flex-col">
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <div className="grid grid-cols-2 border-b-2 border-ink pb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.08em]">
            <span className="text-ink-3">Previous arrangement</span>
            <span className="text-blue">Adopted arrangement</span>
          </div>
          {STACK_ROWS.map(([oldItem, newItem]) => (
            <div key={oldItem} className="grid flex-1 grid-cols-2 items-center border-b border-ink/15">
              <div className="pr-8 text-[20px] leading-[1.3] text-ink-3">{oldItem}</div>
              <div className="border-l border-ink/15 pl-8 font-display text-[29px] font-semibold uppercase leading-[0.94] text-ink">
                {newItem}
              </div>
            </div>
          ))}
          <p className="mt-3 text-[13.5px] leading-[1.38] text-ink-2">
            <span className="font-semibold text-ink">Boundary:</span> the case study describes a connected stack; it does not say
            every old function was absent or every new function is fully automated.
          </p>
        </div>
        <SourceCitation ids={['hubspotCasio']} />
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Ch 4 — Migration and implementation                                        */
/* -------------------------------------------------------------------------- */

const MIGRATION = [
  { label: 'Old CRM', sub: 'Custom-built CRM + Marketo' },
  { label: 'Data cleanup', sub: 'Clean existing records before porting' },
  { label: 'Data migration', sub: 'Contacts, custom fields and deals' },
  { label: 'New CRM', sub: 'HubSpot CRM + Marketing + Sales Hub' },
  { label: 'Process configuration', sub: 'Configure platform; improve processes' },
];

export function CasioMigrationScene() {
  return (
    <SceneFrame
      section="Ch 4 · Migration & implementation"
      title="Replacing the system was only the beginning"
      subtitle="Migration and implementation were part of the process transformation, not a simple software swap."
    >
      <div className="flex h-full flex-col">
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <div className="grid grid-cols-5 gap-4">
            {MIGRATION.map((step, i) => (
              <div key={step.label} className="relative flex flex-col border-t-2 border-blue pt-3">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[10.5px] font-semibold text-red">0{i + 1}</span>
                  {i < MIGRATION.length - 1 ? <span className="text-[20px] text-ink/35" aria-hidden="true">→</span> : null}
                </div>
                <h2 className="mt-2 font-display text-[28px] font-semibold uppercase leading-[0.92] text-ink">{step.label}</h2>
                <p className="mt-2 text-[14px] leading-[1.34] text-ink-3">{step.sub}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 border-l-2 border-amber pl-4 text-[17px] leading-[1.38] text-ink-2">
            The case study reports that implementation was completed in <span className="font-semibold text-ink">a matter of weeks</span> with
            HubSpot’s Advanced Onboarding team — including cleaning and porting thousands of contacts, custom fields and deals
            and improving processes during implementation.
          </div>
          <p className="mt-3 text-[13.5px] leading-[1.38] text-ink-3">
            Exact record counts, data schemas and week-by-week durations are not disclosed.
          </p>
        </div>
        <SourceCitation ids={['hubspotCasio']} />
      </div>
    </SceneFrame>
  );
}
