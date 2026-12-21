import { SceneFrame, cx } from '../components/ui';
import { SourceCitation } from '../components/Citation';

/* -------------------------------------------------------------------------- */
/* BPE introduction                                                           */
/* -------------------------------------------------------------------------- */

const BPE_STEPS = [
  ['01', 'Discover', 'Scope, stakeholders, evidence and process boundary'],
  ['02', 'Model AS-IS', 'BPMN pools, lanes, events, tasks, gateways, message flows, data'],
  ['03', 'Analyse', 'Wastes, root causes, bottlenecks, handoffs and controls'],
  ['04', 'Design TO-BE', 'Resolve weaknesses; assign automated vs human steps'],
  ['05', 'Automate', 'Connect n8n nodes to BPMN activities and guardrails'],
  ['06', 'Monitor & improve', 'Test, measure, manage exceptions; iterate'],
];

export function BpeLensScene() {
  return (
    <SceneFrame
      section="BPE introduction"
      title="Business Process Engineering: the loop we apply"
      subtitle="Casio shows why systems and processes must change together; BPE gives us the discipline to investigate, model, redesign and verify."
    >
      <div className="flex h-full flex-col">
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <div className="grid grid-cols-6 gap-3">
            {BPE_STEPS.map(([num, title, mapping], i) => (
              <div key={title} className={cx('flex flex-col border-t-2 pt-2.5', i < 2 ? 'border-blue' : i < 5 ? 'border-amber' : 'border-ink/50')}>
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[10px] font-semibold text-red">{num}</span>
                  {i < BPE_STEPS.length - 1 ? <span className="text-[15px] text-ink/30" aria-hidden="true">→</span> : null}
                </div>
                <h2 className="mt-1.5 font-display text-[27px] font-semibold uppercase leading-[0.9] text-ink">{title}</h2>
                <p className="mt-2 text-[13px] leading-[1.36] text-ink-2">{mapping}</p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex items-center gap-3 border-y border-ink/25 py-2.5">
            <span className="text-[19px] leading-none text-blue" aria-hidden="true">↺</span>
            <p className="text-[16px] leading-[1.35] text-ink-2">
              Continuous improvement: monitoring feeds the next discovery and redesign cycle — not a one-off software launch.
            </p>
          </div>
          <p className="mt-3 text-[13.5px] leading-[1.38] text-ink-3">
            <span className="font-semibold text-ink-2">BPMN makes the process visible:</span> who acts in which lane, where decisions
            branch, how message flows cross boundaries, and which data a task reads or writes. The next stages apply this loop to
            our own BP-01 and BP-02 processes.
          </p>
        </div>
        <SourceCitation ids={['report', 'hubspotCasio']} />
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Ch 8 — Casio AS-IS analytical reconstruction                               */
/* -------------------------------------------------------------------------- */

export function CasioAsIsModelScene() {
  return (
    <SceneFrame
      section="Ch 8 · BPE lens on transformation"
      title="Casio’s old workflow as an analytical AS-IS model"
      subtitle="A reconstructed process view derived from publicly documented activities — not Casio’s original BPMN."
    >
      <div className="flex h-full flex-col">
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <div className="flex items-stretch">
            <EventDot label="Start" />
            {[
              ['Prospect', 'Engage content', 'First touch and inbound interest'],
              ['Marketing', 'Capture enquiry', 'Lead enters the process'],
              ['Custom CRM', 'Record prospect', 'Custom-built CRM'],
              ['Marketo', 'Run automation', 'Marketing automation platform'],
              ['Marketing → Sales', 'Handoff lead', 'Sales takes the baton'],
              ['Sales / CRM', 'Closed deal', 'End of the prospect journey'],
            ].map(([owner, title, sub], i) => (
              <div key={title} className="contents">
                <ChainArrow />
                <ModelNode owner={owner} title={title} sub={sub} end={i === 5} />
              </div>
            ))}
            <EventDot label="End" />
          </div>

          <div className="mt-6 grid grid-cols-3 gap-5 border-t border-ink/25 pt-3">
            {[
              ['Documented visibility gap', 'No clear picture from first touch to closed deal across the custom CRM.', 'border-red'],
              ['Reported automation friction', 'Marketo was difficult and inefficient to use for marketing automation.', 'border-amber'],
              ['Derived coordination need', 'Marketing and sales needed a smoother handover across the journey.', 'border-blue'],
            ].map(([title, body, tone]) => (
              <div key={title} className={cx('border-l-2 pl-3', tone)}>
                <div className="font-display text-[23px] font-semibold uppercase leading-none text-ink">{title}</div>
                <p className="mt-1.5 text-[13.5px] leading-[1.34] text-ink-3">{body}</p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-[13px] leading-[1.38] text-ink-3">
            <span className="font-semibold text-ink-2">Analytical reconstruction:</span> high-level chain of documented activities;
            exact old task sequence, integrations, rules and data model are not public. No old CRM modules are invented.
          </p>
        </div>
        <SourceCitation ids={['hubspotCasio']} />
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Ch 8 — Casio TO-BE analytical reconstruction                               */
/* -------------------------------------------------------------------------- */

export function CasioToBeModelScene() {
  return (
    <SceneFrame
      section="Ch 8 · BPE lens on transformation"
      title="The redesigned process as a TO-BE analytical model"
      subtitle="Derived from the public case study; this is our process interpretation, not Casio’s internal model."
    >
      <div className="flex h-full flex-col">
        <div className="flex min-h-0 flex-1 flex-col justify-center">
          <div className="flex items-stretch">
            <EventDot label="Start" />
            {[
              ['Customer', 'Landing page / form', 'Content, Smart CTA, events'],
              ['HubSpot CRM', 'Auto-register contact', 'Automatic database entry'],
              ['Marketing Hub', 'Segment & personalise', 'Lists and tailored emails'],
              ['Workflows', 'Nurture / cart series', 'Triggered automation'],
              ['Sales Hub', 'Sales pipeline', 'Connected handover and deals'],
              ['Reporting', 'Monitor & feed back', 'Dashboards tie activity to revenue'],
            ].map(([owner, title, sub], i) => (
              <div key={title} className="contents">
                <ChainArrow />
                <ModelNode owner={owner} title={title} sub={sub} end={i === 5} />
              </div>
            ))}
            <EventDot label="End" />
          </div>

          <div className="mt-5 flex items-center gap-3 border-y border-ink/25 py-2.5">
            <span className="text-[19px] leading-none text-blue" aria-hidden="true">↺</span>
            <p className="text-[14.5px] leading-[1.35] text-ink-2">
              Feedback from reporting returns to segmentation, workflows and sales alignment — the process is monitored, not just
              executed.
            </p>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-5">
            {[
              ['Capture → record', 'Form submission automatically adds a contact to the database.'],
              ['Connected handover', 'Marketing and sales work from connected CRM and Sales Hub pipelines.'],
              ['Measurable loop', 'Reporting and dashboards connect activity to revenue and decisions.'],
            ].map(([title, body]) => (
              <div key={title} className="border-l-2 border-blue pl-3">
                <div className="font-display text-[23px] font-semibold uppercase leading-none text-ink">{title}</div>
                <p className="mt-1.5 text-[13.5px] leading-[1.34] text-ink-3">{body}</p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-[13px] leading-[1.38] text-ink-3">
            <span className="font-semibold text-ink-2">Analytical reconstruction:</span> exact internal triggers, workflow logic and
            data schemas are not published. This model translates the public case into a BPE-readable TO-BE view.
          </p>
        </div>
        <SourceCitation ids={['hubspotCasio']} />
      </div>
    </SceneFrame>
  );
}

function EventDot({ label }: { label: string }) {
  return (
    <div className="flex w-12 shrink-0 flex-col items-center justify-center gap-1.5">
      <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-blue bg-paper" />
      <span className="font-mono text-[8.5px] font-semibold uppercase tracking-[0.06em] text-ink-4">{label}</span>
    </div>
  );
}

function ChainArrow() {
  return (
    <div className="flex w-5 shrink-0 items-center justify-center text-[18px] leading-none text-ink/35" aria-hidden="true">
      →
    </div>
  );
}

function ModelNode({ owner, title, sub, end = false }: { owner: string; title: string; sub: string; end?: boolean }) {
  return (
    <div className={cx('flex min-w-0 flex-1 flex-col border-2 px-2.5 py-2.5', end ? 'rounded-2xl border-ink/50' : 'rounded-[4px] border-ink/30')}>
      <div className="font-mono text-[8.5px] font-semibold uppercase leading-[1.25] tracking-[0.06em] text-blue">{owner}</div>
      <div className="mt-1 font-display text-[22px] font-semibold uppercase leading-[0.9] text-ink">{title}</div>
      <p className="mt-1.5 text-[11.5px] leading-[1.3] text-ink-3">{sub}</p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Ch 9 — Bridge into our own BP-01 / BP-02 project                           */
/* -------------------------------------------------------------------------- */

export function ProjectBridgeScene() {
  return (
    <SceneFrame
      section="Ch 9 · Applying BPE to our project"
      title="Applying the same BPE thinking to our own lead processes"
      subtitle="BP-01 Lead Generation and Registration and BP-02 Lead Nurturing and Conversion — our prototype is separate from Casio."
    >
      <div className="flex h-full flex-col">
        <div className="grid min-h-0 flex-1 grid-cols-12 gap-8">
          <section className="col-span-7 flex flex-col justify-center border-r border-ink/20 pr-8">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-blue">
              Our project scope · student prototype
            </div>
            <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-stretch gap-3">
              <div className="border-2 border-ink/30 px-4 py-4">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-red">BP-01</div>
                <div className="mt-1.5 font-display text-[34px] font-semibold uppercase leading-[0.9] text-ink">
                  Lead generation &amp; registration
                </div>
              </div>
              <div className="flex items-center justify-center text-[25px] text-ink/35" aria-hidden="true">→</div>
              <div className="border-2 border-ink/30 px-4 py-4">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-red">BP-02</div>
                <div className="mt-1.5 font-display text-[34px] font-semibold uppercase leading-[0.9] text-ink">
                  Lead nurturing &amp; conversion
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-ink/25 pt-3">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-4">
                Prototype path · synthetic scenarios
              </div>
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-2 font-display text-[21px] font-semibold uppercase text-ink">
                {['Website form', 'n8n workflow', 'Google Sheets', 'Gmail internal notice', 'Human review'].map((step, i, arr) => (
                  <span key={step} className="inline-flex items-center gap-3">
                    {step}
                    {i < arr.length - 1 ? <span className="text-ink/30" aria-hidden="true">→</span> : null}
                  </span>
                ))}
              </div>
              <p className="mt-2 text-[13.5px] leading-[1.38] text-ink-3">
                Lead management only; order fulfilment is out of scope. The prototype demonstrates synchronous rules and
                notification logic — no live n8n execution logs are attached yet.
              </p>
            </div>
          </section>

          <aside className="col-span-5 flex flex-col justify-center">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink-3">
              Same method · new context
            </div>
            <div className="mt-3 grid gap-1.5">
              {['Process discovery', 'AS-IS BPMN models', 'Process analysis', 'TO-BE redesign', 'n8n automation & testing'].map((step, i) => (
                <div key={step} className="flex items-baseline gap-3 border-b border-ink/15 pb-1.5">
                  <span className="font-mono text-[10px] font-semibold text-red">0{i + 1}</span>
                  <span className="font-display text-[25px] font-semibold uppercase leading-none text-ink">{step}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 border-l-2 border-red pl-4">
              <p className="text-[14px] leading-[1.38] text-ink-2">
                <span className="font-semibold text-ink">Boundary:</span> Casio’s reported outcomes are not our results. Our
                evidence uses the assignment report, synthetic test scenarios and the working rule-engine prototype.
              </p>
            </div>
          </aside>
        </div>
        <SourceCitation ids={['report', 'hubspotCasio']} note="Casio provides the public reference case; our BP-01/BP-02 project is a separate student prototype." />
      </div>
    </SceneFrame>
  );
}
