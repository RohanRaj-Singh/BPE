import { SceneFrame } from '../components/ui';
import { EVIDENCE_SOURCES } from '../content/research';

/* -------------------------------------------------------------------------- */
/* Limits, human boundary & unmeasured impact                                */
/* -------------------------------------------------------------------------- */

export function LimitsBoundaryScene() {
  return (
    <SceneFrame
      section="Limits & integrity"
      title="Limits, human boundary and unmeasured impact"
      subtitle="What automation may do, what people must decide, and what the prototype cannot yet claim."
    >
      <div className="flex h-full flex-col">
        <div className="grid shrink-0 grid-cols-2 border-y border-ink/25 py-4">
          <section className="border-r border-ink/20 pr-8">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-blue">
              Automation may · inside the rules
            </div>
            <p className="mt-2 font-display text-[27px] font-semibold uppercase leading-[1.02] text-ink">
              Capture &amp; normalise · validate · exact duplicate lookup · consent gate · score &amp; route · queue with owner
              &amp; due date · flag overdue items
            </p>
          </section>
          <section className="pl-8">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-violet">
              Humans must decide
            </div>
            <p className="mt-2 font-display text-[27px] font-semibold uppercase leading-[1.02] text-ink">
              Qualify leads · confirm uncertain duplicates · resolve unknown or withdrawn consent · approve permitted outreach ·
              handle complaints &amp; sensitive requests · conversion
            </p>
          </section>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-2 gap-8 py-4">
          <section className="flex flex-col border-r border-ink/20 pr-8">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-red">
              Structural &amp; service limits
            </div>
            <div className="mt-2.5 space-y-2.5">
              <div className="border-t border-ink/20 pt-2">
                <span className="font-display text-[22px] font-semibold uppercase text-ink">L1 · Sheets is not a full CRM.</span>{' '}
                <span className="text-[14px] leading-[1.38] text-ink-2">
                  No transactional unique constraint: simultaneous identical submissions can both pass lookup; human review reduces
                  but does not remove the race.
                </span>
              </div>
              <div className="border-t border-ink/20 pt-2">
                <span className="font-display text-[22px] font-semibold uppercase text-ink">L3 · External services can fail.</span>{' '}
                <span className="text-[14px] leading-[1.38] text-ink-2">
                  n8n, Google Sheets API and Gmail can be unavailable or throttle. Response: Error_Log, bounded retry,
                  error_recovery queue item and manual recovery.
                </span>
              </div>
            </div>
          </section>

          <section>
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-red">
              Decision, consent &amp; measurement limits
            </div>
            <div className="mt-2.5 space-y-2.5">
              <div className="border-t border-ink/20 pt-2">
                <span className="font-display text-[22px] font-semibold uppercase text-ink">L2 · Human decisions remain necessary.</span>{' '}
                <span className="text-[14px] leading-[1.38] text-ink-2">
                  Qualification, conversion, uncertain duplicates, complaints and sensitive requests stay with people; every queue
                  item has an owner and due date, with a daily overdue monitor.
                </span>
              </div>
              <div className="border-t border-ink/20 pt-2">
                <span className="font-display text-[22px] font-semibold uppercase text-ink">L4 · Consent accuracy matters.</span>{' '}
                <span className="text-[14px] leading-[1.38] text-ink-2">
                  Missing or unclear consent is treated as not granted; opt-out or unknown suppresses outreach regardless of score.
                  No automated customer messages are sent.
                </span>
              </div>
              <div className="border-t border-ink/20 pt-2">
                <span className="font-display text-[22px] font-semibold uppercase text-ink">L5 · Real measurement is still needed.</span>{' '}
                <span className="text-[14px] leading-[1.38] text-ink-2">
                  No operational baseline exists, the baseline is not business-validated, and n8n execution evidence is not attached.
                  Run T-01–T-07 and agree KPI definitions with a process owner.
                </span>
              </div>
            </div>
          </section>
        </div>

        <p className="shrink-0 border-t border-ink/25 pt-2 text-[14px] leading-[1.38] text-ink-2">
          <span className="font-semibold text-ink">Measured business results: none claimed.</span> Every benefit is projected;
          baselines, business-owner validation and execution evidence remain open.
        </p>
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Combined references sheet                                                  */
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

const REFERENCE_IDS = ['hbr2011', 'gartner2020', 'experian2021', 'mckinsey2017', 'deloitte2020', 'ico', 'parasuraman1997', 'hubspotCasio', 'report'];

export function ReferencesScene() {
  const columns = [REFERENCE_IDS.slice(0, 5), REFERENCE_IDS.slice(5)];
  return (
    <SceneFrame
      section="References"
      title="References & evidence base"
      subtitle="Every external claim carries a traceable source — with date, sample or method, URL and limitation."
    >
      <div className="grid h-full grid-cols-2 gap-9 overflow-hidden">
        {columns.map((column, colIdx) => (
          <div key={colIdx} className="scroll-thin flex min-h-0 flex-col gap-3 overflow-y-auto pr-2">
            {column.map((id) => {
              const s = EVIDENCE_SOURCES[id];
              return (
                <div key={id} className="border-t border-ink/20 pt-2">
                  <p className="text-[13.5px] font-semibold leading-[1.32] text-ink">
                    [{REFERENCE_NUMBERS[id]}] {s.lead}. <span className="font-normal italic">“{s.title}.”</span> {s.date}.
                  </p>
                  <p className="mt-0.5 break-all font-mono text-[10.5px] leading-[1.35] text-blue">
                    {s.url}
                    {s.accessed ? ` · accessed ${s.accessed}` : ''}
                  </p>
                  <p className="mt-0.5 text-[12px] leading-[1.34] text-ink-3">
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
