import { ArrowRight } from 'lucide-react';
import { SceneFrame, cx } from '../components/ui';

/* -------------------------------------------------------------------------- */
/* Scene 05 — The public reference case                                       */
/* -------------------------------------------------------------------------- */

export function ReferenceContextScene() {
  return (
    <SceneFrame
      num="05"
      section="Context & scope"
      title="The public reference case"
      right={<span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-red">Public reference · not internal practice</span>}
    >
      <div className="flex h-full flex-col justify-center">
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-5 flex flex-col border-r border-ink/20 pr-8">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-blue">Reference business</div>
            <h2 className="mt-3 font-display text-[82px] font-semibold uppercase leading-[0.82] tracking-[-0.015em] text-ink">
              Casio UK
              <br />
              <span className="text-blue">&amp; Ireland</span>
            </h2>
            <p className="mt-4 max-w-[430px] text-[19px] leading-[1.32] text-ink-2">
              Global consumer-electronics manufacturer.
            </p>
          </div>

          <div className="col-span-7 flex flex-col justify-center">
            {[
              {
                label: 'Products',
                value: 'Watches (incl. G-Shock), calculators, musical instruments and other electronics.',
              },
              {
                label: 'Customers',
                value: 'Individual consumers (B2C) and organisational buyers (B2B); exact mix not publicly established.',
              },
              {
                label: 'Digital channels',
                value: 'Website · landing pages & forms · CTAs & campaigns · email marketing · high-level sales communication.',
              },
            ].map((item, i) => (
              <div key={item.label} className={cx('border-t border-ink/25 py-4', i === 0 ? 'border-t-2 border-ink' : '')}>
                <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-ink-3">{item.label}</div>
                <p className="mt-1 text-[20px] leading-[1.32] text-ink-2">{item.value}</p>
              </div>
            ))}
            <p className="mt-2 text-[13px] leading-[1.35] text-ink-3">
              Public evidence only: no internal Casio procedures, volumes or performance data are claimed.
            </p>
          </div>
        </div>
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene 06 — Two technology layers                                           */
/* -------------------------------------------------------------------------- */

const PUBLIC_CHAIN = ['Custom lead register', 'Marketo', 'HubSpot'];
const PROTOTYPE_CHAIN = ['Website form', 'n8n', 'Google Sheets', 'Gmail'];

export function TechnologyContextScene() {
  return (
    <SceneFrame
      num="06"
      section="Context & scope"
      title="Two technology layers"
      subtitle="Public case study vs the group’s own prototype — never the same stack."
    >
      <div className="flex h-full flex-col justify-center gap-8">
        <ChainRow
          label="Public case study · high-level context"
          tone="blue"
          chain={PUBLIC_CHAIN}
          note="What the published case study describes at a high level."
        />
        <ChainRow
          label="Our student prototype · group build"
          tone="red"
          chain={PROTOTYPE_CHAIN}
          note="A lightweight lead register and internal reviewer notification — not Casio’s stack."
        />
        <p className="border-t border-ink/25 pt-3 text-[15px] leading-[1.4] text-ink-2">
          <span className="font-semibold text-ink">Boundary:</span> no claim is made that Casio uses n8n, Google Sheets or our workflow.
        </p>
      </div>
    </SceneFrame>
  );
}

function ChainRow({
  label,
  tone,
  chain,
  note,
}: {
  label: string;
  tone: 'blue' | 'red';
  chain: string[];
  note: string;
}) {
  const accent = tone === 'blue' ? 'border-blue text-blue' : 'border-red text-red';
  return (
    <section className={cx('border-t-2 pt-3', accent)}>
      <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em]">{label}</div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {chain.map((item, i) => (
          <div key={item} className="flex items-center gap-3">
            <span className="font-display text-[38px] font-semibold uppercase leading-none tracking-[0.005em] text-ink">
              {item}
            </span>
            {i < chain.length - 1 ? <ArrowRight className="h-6 w-6 text-ink-3" strokeWidth={1.8} aria-hidden="true" /> : null}
          </div>
        ))}
      </div>
      <p className="mt-2 text-[15px] leading-[1.35] text-ink-3">{note}</p>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene 07 — Two connected processes                                         */
/* -------------------------------------------------------------------------- */

export function ProcessScopeScene() {
  return (
    <SceneFrame
      section="Process discovery"
      title="Understanding the business process"
      subtitle="BP-01 captures and registers a lead; BP-02 nurtures and progresses it. Order fulfilment is out of scope."
      right={<span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-amber">Scope · inputs · stakeholders</span>}
    >
      <div className="flex h-full flex-col justify-center">
        <div className="flex items-stretch gap-3">
          <div className="flex w-[17%] shrink-0 flex-col justify-center border border-ink/25 px-3 py-3">
            <div className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em] text-ink-4">Upstream</div>
            <div className="mt-1 font-display text-[22px] font-semibold uppercase leading-[0.94] text-ink-2">
              Digital touchpoints &amp; visitors
            </div>
          </div>
          <ArrowRight className="h-5 w-5 shrink-0 self-center text-red" strokeWidth={1.8} aria-hidden="true" />
          <div className="flex min-w-0 flex-1 flex-col justify-center border-2 border-blue bg-blue/[0.04] px-4 py-3">
            <div className="font-mono text-[11px] font-bold tracking-[0.1em] text-blue">BP-01</div>
            <div className="mt-1.5 font-display text-[31px] font-semibold uppercase leading-[0.92] text-ink">
              Lead generation &amp; registration
            </div>
          </div>
          <div className="flex w-[52px] shrink-0 flex-col items-center justify-center" aria-hidden="true">
            <ArrowRight className="h-5 w-5 text-red" strokeWidth={1.8} />
            <span className="mt-1 text-center font-mono text-[8.5px] uppercase leading-tight tracking-[0.04em] text-red">
              lead
              <br />
              record
            </span>
          </div>
          <div className="flex min-w-0 flex-1 flex-col justify-center border-2 border-violet bg-violet/[0.04] px-4 py-3">
            <div className="font-mono text-[11px] font-bold tracking-[0.1em] text-violet">BP-02</div>
            <div className="mt-1.5 font-display text-[31px] font-semibold uppercase leading-[0.92] text-ink">
              Lead nurturing &amp; conversion
            </div>
          </div>
          <ArrowRight className="h-5 w-5 shrink-0 self-center text-ink/30" strokeWidth={1.8} aria-hidden="true" />
          <div className="flex w-[17%] shrink-0 flex-col justify-center border border-dashed border-ink/30 px-3 py-3 opacity-80">
            <div className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em] text-ink-4">Out of scope</div>
            <div className="mt-1 font-display text-[21px] font-semibold uppercase leading-[0.94] text-ink-3">
              Sales fulfilment &amp; operations
            </div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-7 border-t border-ink/25 pt-3">
          <section>
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-blue">Inputs &amp; outputs</div>
            <p className="mt-1.5 text-[14.5px] leading-[1.36] text-ink-2">
              Input: visitor form data — name, contact channels, product interest, requirement, preferred contact and explicit
              consent state. Output: one validated lead record and an owned follow-up task handed from BP-01 to BP-02.
            </p>
          </section>
          <section>
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-amber">Activities &amp; boundary</div>
            <p className="mt-1.5 text-[14.5px] leading-[1.36] text-ink-2">
              BP-01: capture → validate → duplicate check → consent gate → register. BP-02: review and assign owner → permissioned
              engagement → follow up → progress or retain. Out of scope: order fulfilment, inventory, courier and payment.
            </p>
          </section>
          <section>
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-violet">Stakeholders &amp; evidence</div>
            <p className="mt-1.5 text-[14.5px] leading-[1.36] text-ink-2">
              Working assumptions: marketing/digital team, marketing and sales teams, human reviewer, workflow maintainer. No
              interviews, shadowing, workshops or business-owner sign-off are claimed.
            </p>
          </section>
        </div>
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene 08 — BP-01 profile                                                   */
/* -------------------------------------------------------------------------- */

const BP01_FLOW = ['Visitor enquiry', 'Capture & validate', 'Create / route lead', 'Lead available'];

export function ProcessBp01Scene() {
  return (
    <ProcessProfile
      num="08"
      id="BP-01"
      tone="blue"
      title="BP-01: Lead generation & registration"
      subtitle="Capture a valid inquiry once and make the prospect available as a lead."
      owner="Marketing / digital team · working assumption"
      trigger="Trigger: visitor responds to a digital touchpoint or submits an inquiry."
      flow={BP01_FLOW}
      outcome="Outcome: prospect details captured and made available as a lead for engagement."
      systems="Website · landing pages / forms · lead register · marketing tools"
    />
  );
}

/* -------------------------------------------------------------------------- */
/* Scene 09 — BP-02 profile                                                   */
/* -------------------------------------------------------------------------- */

const BP02_FLOW = ['Lead available', 'Review & assign owner', 'Engage & assess', 'Progress / retain in nurture'];

export function ProcessBp02Scene() {
  return (
    <ProcessProfile
      num="09"
      id="BP-02"
      tone="violet"
      title="BP-02: Lead nurturing & conversion"
      subtitle="Review the lead, engage with consent, and progress only when sales-ready."
      owner="Marketing and sales teams · working assumption"
      trigger="Trigger: lead is available for engagement or meets a follow-up condition."
      flow={BP02_FLOW}
      outcome="Outcome: prospect nurtured and may progress to a sales opportunity; otherwise retained for nurture."
      systems="Lead register · marketing automation · email · sales tools"
    />
  );
}

function ProcessProfile({
  num,
  id,
  tone,
  title,
  subtitle,
  owner,
  trigger,
  flow,
  outcome,
  systems,
}: {
  num: string;
  id: string;
  tone: 'blue' | 'violet';
  title: string;
  subtitle: string;
  owner: string;
  trigger: string;
  flow: string[];
  outcome: string;
  systems: string;
}) {
  const accent = tone === 'blue' ? 'border-blue text-blue' : 'border-violet text-violet';
  return (
    <SceneFrame
      num={num}
      section="Context & scope"
      title={title}
      subtitle={subtitle}
      right={<span className={cx('font-mono text-[11px] font-semibold uppercase tracking-[0.1em]', accent.split(' ')[1])}>{owner}</span>}
    >
      <div className="flex h-full flex-col justify-center">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-4 flex flex-col border-r border-ink/20 pr-8">
            <div className={cx('font-mono text-[14px] font-bold tracking-[0.12em]', accent.split(' ')[1])}>{id}</div>
            <div className="mt-3 font-display text-[78px] font-semibold uppercase leading-[0.8] tracking-[-0.02em] text-ink">
              {tone === 'blue' ? 'Capture' : 'Nurture'}
              <br />
              <span className={accent.split(' ')[1]}>{tone === 'blue' ? 'Register' : 'Convert'}</span>
            </div>
            <p className="mt-4 text-[15px] leading-[1.38] text-ink-2">{trigger}</p>
          </div>

          <div className="col-span-8 flex flex-col justify-center">
            <div className="flex items-stretch gap-2">
              {flow.map((step, i) => (
                <div key={step} className="flex min-w-0 flex-1 items-center gap-2">
                  <div className={cx('flex min-h-[126px] flex-1 flex-col justify-center border-t-2 px-3 py-3', accent)}>
                    <span className="font-mono text-[10px] font-semibold tracking-[0.1em] text-ink-4">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="mt-2 font-display text-[24px] font-semibold uppercase leading-[0.94] text-ink">
                      {step}
                    </span>
                  </div>
                  {i < flow.length - 1 ? <ArrowRight className="h-5 w-5 shrink-0 text-ink/35" strokeWidth={1.8} aria-hidden="true" /> : null}
                </div>
              ))}
            </div>

            <div className="mt-7 border-t border-ink/25 pt-3">
              <p className="text-[18px] leading-[1.35] text-ink-2">{outcome}</p>
              <p className="mt-2 font-mono text-[11px] uppercase leading-[1.5] tracking-[0.06em] text-ink-4">
                Systems: {systems}
              </p>
            </div>
          </div>
        </div>
      </div>
    </SceneFrame>
  );
}
