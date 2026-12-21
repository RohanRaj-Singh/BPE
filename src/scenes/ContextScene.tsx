import { ArrowRight } from 'lucide-react';
import { SceneFrame } from '../components/ui';

/* -------------------------------------------------------------------------- */
/* Scene 4 — Understanding the business process                               */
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
            <div className="mt-1 text-[13.5px] leading-[1.3] text-ink-3">
              Objective: capture a valid inquiry once and make the prospect available as a lead.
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
            <div className="mt-1 text-[13.5px] leading-[1.3] text-ink-3">
              Objective: nurture with consent and progress only when sales-ready.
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
