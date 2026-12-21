import { SceneFrame } from '../components/ui';

/* -------------------------------------------------------------------------- */
/* Scene 30 — Expected benefits                                               */
/* -------------------------------------------------------------------------- */

const BENEFITS: { id: string; title: string }[] = [
  { id: 'structured', title: 'Structured lead registration' },
  { id: 'duplicates', title: 'Reduced duplicate records' },
  { id: 'validation', title: 'Consistent validation' },
  { id: 'priority', title: 'Rule-based prioritisation' },
  { id: 'visibility', title: 'Follow-up visibility' },
  { id: 'human', title: 'Human-controlled communication' },
];

export function BenefitsScene() {
  return (
    <SceneFrame
      num="30"
      section="Benefits & limits"
      title="Expected benefits — projected"
      subtitle="Six intended improvements — design expectations, not measured results."
      right={<span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-amber">Projected · not verified</span>}
    >
      <div className="flex h-full flex-col justify-center">
        <div className="grid grid-cols-3 gap-x-8 gap-y-7">
          {BENEFITS.map((b, i) => (
            <article key={b.id} className="flex min-h-[150px] flex-col border-t-2 border-ink pt-3">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold tracking-[0.1em] text-red">
                  B{i + 1}
                </span>
                <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em] text-amber">projected</span>
              </div>
              <h2 className="mt-4 font-display text-[36px] font-semibold uppercase leading-[0.9] tracking-[0.005em] text-ink">
                {b.title}
              </h2>
              <div className="mt-auto h-[3px] w-10 bg-amber/70" aria-hidden="true" />
            </article>
          ))}
        </div>

        <p className="mt-7 border-l-2 border-amber pl-4 text-[17px] leading-[1.38] text-ink-2">
          No operational baseline exists, no business validation is claimed, and no test execution evidence is attached.
        </p>
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene 31 — Limits: register & human decisions                             */
/* -------------------------------------------------------------------------- */

const REGISTER_LIMITS = [
  {
    n: 'L1',
    title: 'Google Sheets is a lightweight register, not a full CRM',
    body: 'No transactional unique constraint — two simultaneous identical submissions can both pass duplicate lookup. Not built for enterprise concurrency or role-based access.',
    response: 'Normalised lookup + human duplicate review reduce, but do not remove, the race.',
  },
  {
    n: 'L2',
    title: 'Human decisions remain necessary',
    body: 'Qualification, conversion, uncertain duplicates, complaints and sensitive requests stay with people; benefits depend on reviewers acting on each queue item.',
    response: 'Every queue item has an owner and due date; the daily monitor flags overdue work.',
  },
];

export function LimitsSystemScene() {
  return (
    <SceneFrame
      num="31"
      section="Benefits & limits"
      title="Limits: the register and human decisions"
      subtitle="Google Sheets is a lightweight register; people still own the work."
    >
      <div className="flex h-full flex-col justify-center">
        <div className="grid grid-cols-2 gap-10">
          {REGISTER_LIMITS.map((l) => (
            <article key={l.n} className="border-t-2 border-red pt-3">
              <div className="font-mono text-[11px] font-semibold tracking-[0.1em] text-red">{l.n}</div>
              <h2 className="mt-2 font-display text-[42px] font-semibold uppercase leading-[0.88] tracking-[0.005em] text-ink">
                {l.title}
              </h2>
              <p className="mt-4 text-[17px] leading-[1.4] text-ink-2">{l.body}</p>
              <p className="mt-4 border-t border-ink/20 pt-2.5 text-[15px] leading-[1.38] text-ink-2">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-mint">Response · </span>
                {l.response}
              </p>
            </article>
          ))}
        </div>
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene 32 — Limits: service, consent & measurement                         */
/* -------------------------------------------------------------------------- */

const EVIDENCE_LIMITS = [
  {
    n: 'L3',
    title: 'External service availability',
    body: 'n8n, the Google Sheets API and Gmail can be unavailable or throttle requests, delaying registration or notification.',
    response: 'Error_Log, bounded retry, an error_recovery queue item and a manual recovery path.',
  },
  {
    n: 'L4',
    title: 'Consent accuracy',
    body: 'The gate is only as reliable as the consent value recorded. Missing or unclear consent is treated as not granted and suppresses outreach.',
    response: 'Explicit consent field; opt-out or unknown overrides the score; no automated customer messages.',
  },
  {
    n: 'L5',
    title: 'Real measurement is still needed',
    body: 'No operational baseline exists, the reconstructed baseline is not business-validated, and no test execution evidence is attached.',
    response: 'Run T-01 to T-07 with evidence; agree KPI definitions with a process owner.',
  },
];

export function LimitsEvidenceScene() {
  return (
    <SceneFrame
      num="32"
      section="Benefits & limits"
      title="Limits: service, consent & measurement"
      subtitle="External dependencies, consent accuracy and the missing baseline."
    >
      <div className="grid h-full grid-cols-3 gap-8">
        {EVIDENCE_LIMITS.map((l) => (
          <article key={l.n} className="flex flex-col border-t-2 border-red pt-3">
            <div className="font-mono text-[11px] font-semibold tracking-[0.1em] text-red">{l.n}</div>
            <h2 className="mt-2 font-display text-[36px] font-semibold uppercase leading-[0.9] tracking-[0.005em] text-ink">
              {l.title}
            </h2>
            <p className="mt-4 text-[17px] leading-[1.4] text-ink-2">{l.body}</p>
            <p className="mt-auto border-t border-ink/20 pt-2.5 text-[14.5px] leading-[1.38] text-ink-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-mint">Response · </span>
              {l.response}
            </p>
          </article>
        ))}
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene 33 — Automation vs human decisions                                   */
/* -------------------------------------------------------------------------- */

export function BoundaryScene() {
  return (
    <SceneFrame
      num="33"
      section="Benefits & limits"
      title="Automation vs human decisions"
      subtitle="What automation may do — and what people must decide."
    >
      <div className="flex h-full flex-col justify-center">
        <div className="grid grid-cols-2 border-y border-ink/25 py-8">
          <section className="border-r border-ink/20 pr-10">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-blue">
              Automation may · inside the rules
            </div>
            <p className="mt-4 font-display text-[34px] font-semibold uppercase leading-[1.02] tracking-[0.005em] text-ink">
              Capture &amp; normalise · validate · look up exact duplicates · consent gate · score &amp; route · queue with
              owner &amp; due date · flag overdue items
            </p>
          </section>
          <section className="pl-10">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-violet">
              Humans must decide
            </div>
            <p className="mt-4 font-display text-[34px] font-semibold uppercase leading-[1.02] tracking-[0.005em] text-ink">
              Qualify leads · confirm uncertain duplicates · resolve unknown or withdrawn consent · approve permitted outreach
              · handle complaints &amp; sensitive requests · conversion
            </p>
          </section>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-8">
          <div className="border-l-2 border-amber pl-4">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink-4">Measured business results</div>
            <div className="mt-0.5 font-display text-[36px] font-semibold uppercase leading-none text-amber">None claimed</div>
          </div>
          <p className="border-l-2 border-ink/30 pl-4 text-[16px] leading-[1.38] text-ink-2">
            Every benefit is a projected design outcome. No baseline, business validation or test evidence exists yet to claim a measured improvement.
          </p>
        </div>
      </div>
    </SceneFrame>
  );
}
