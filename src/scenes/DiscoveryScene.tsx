import { motion } from 'framer-motion';
import { SceneFrame, Stepper, cx } from '../components/ui';
import { useSequence } from '../lib/useSequence';
import { usePresentation } from '../state/PresentationContext';

/* -------------------------------------------------------------------------- */
/* Scene 10 — A hybrid discovery method                                       */
/* -------------------------------------------------------------------------- */

const STAGES = [
  { n: '01', label: 'Evidence', tone: 'blue', output: 'Public material + platform facts' },
  { n: '02', label: 'Analysis', tone: 'blue', output: 'Facts separated from assumptions' },
  { n: '03', label: 'Process identification', tone: 'teal', output: 'BP-01 and BP-02 scope' },
  { n: '04', label: 'Process narrative', tone: 'blue-deep', output: 'Provisional AS-IS' },
  { n: '05', label: 'Validation', tone: 'amber', output: 'Pending — not claimed' },
] as const;

const STAGE_DURATIONS = [1700, 1700, 1700, 2000];

const TONE_CLASS: Record<string, string> = {
  blue: 'border-blue text-blue',
  'blue-deep': 'border-blue-deep text-blue-deep',
  teal: 'border-teal text-teal',
  amber: 'border-amber text-amber',
};

export function DiscoveryMethodScene() {
  const { reducedMotion } = usePresentation();
  const seq = useSequence({ durations: STAGE_DURATIONS });
  const stage = reducedMotion ? STAGES.length - 1 : seq.step;

  return (
    <SceneFrame
      num="10"
      section="Process discovery"
      title="A hybrid discovery method"
      subtitle="How the process was understood — document analysis, platform observation and structured walkthroughs; validation is still open."
      right={
        <Stepper
          step={seq.step}
          count={seq.count}
          running={seq.running}
          onPrev={seq.prev}
          onNext={seq.next}
          onToggle={seq.toggle}
          onRestart={seq.restart}
        />
      }
    >
      <div className="flex h-full flex-col justify-center">
        <div className="relative grid grid-cols-5 gap-5">
          <div className="pointer-events-none absolute left-[4%] right-[4%] top-[17px] h-px bg-ink/25" aria-hidden="true" />
          {STAGES.map((s, i) => {
            const active = i === stage;
            const done = i < stage;
            const pending = i === 4;
            const accent = TONE_CLASS[s.tone];
            return (
              <motion.div
                key={s.n}
                initial={false}
                animate={{ opacity: i <= stage ? 1 : 0.3, y: active ? -2 : 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative min-w-0 border-t-0 pt-0"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={cx(
                      'relative z-10 grid h-9 w-9 place-items-center rounded-full border-2 bg-paper font-mono text-[11px] font-bold',
                      pending
                        ? 'border-dashed border-amber text-amber'
                        : active || done
                          ? 'border-red bg-red text-paper'
                          : 'border-ink/35 text-ink-3',
                    )}
                  >
                    {s.n}
                  </span>
                </div>
                <div className="mt-3 font-display text-[27px] font-semibold uppercase leading-[0.92] tracking-[0.005em] text-ink">
                  {s.label}
                </div>
                <div className={cx('mt-3 border-t-2 pt-2 text-[15px] leading-[1.35]', accent, pending ? 'border-dashed' : '')}>
                  {s.output}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 border-l-2 border-amber pl-4 text-[16px] leading-[1.38] text-ink-2">
          Sources: document analysis (public context, platform docs) · system observation (Sheets/n8n capability) · structured
          walkthroughs (reconstructed narrative). No interviews, workshops, shadowing, internal review or business-owner sign-off is claimed.
        </div>
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene 11 — What evidence went in                                           */
/* -------------------------------------------------------------------------- */

const SOURCES = [
  {
    title: 'Document analysis',
    tone: 'blue',
    supports: 'Public context, channels and stated technology; platform documentation.',
    cannot: 'No internal Casio procedures, volumes, rules or performance data.',
  },
  {
    title: 'System observation',
    tone: 'teal',
    supports: 'What Google Sheets and n8n can reliably support in our own environment.',
    cannot: 'Platform capability does not prove how Casio operates.',
  },
  {
    title: 'Structured walkthroughs',
    tone: 'violet',
    supports: 'A concrete, testable AS-IS narrative, decisions and exception paths.',
    cannot: 'Not observed on site; no interviews or workshops were conducted.',
  },
] as const;

export function DiscoverySourcesScene() {
  return (
    <SceneFrame
      num="11"
      section="Discovery"
      title="What evidence went in"
      subtitle="Three source streams, each with a clear limit."
    >
      <div className="flex h-full flex-col justify-between">
        <div className="grid flex-1 grid-cols-3 gap-7">
          {SOURCES.map((src) => {
            const border =
              src.tone === 'teal' ? 'border-teal text-teal' : src.tone === 'violet' ? 'border-violet text-violet' : 'border-blue text-blue';
            return (
              <article key={src.title} className={cx('flex flex-col border-t-2 pt-3', border)}>
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-display text-[38px] font-semibold uppercase leading-[0.88] tracking-[0.005em] text-ink">
                    {src.title}
                  </h2>
                </div>
                <div className="mt-5 border-t border-ink/20 pt-2.5">
                  <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-mint">Can support</div>
                  <p className="mt-1.5 text-[18px] leading-[1.34] text-ink-2">{src.supports}</p>
                </div>
                <div className="mt-5 border-t border-ink/20 pt-2.5">
                  <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-amber">Cannot establish</div>
                  <p className="mt-1.5 text-[18px] leading-[1.34] text-ink-2">{src.cannot}</p>
                </div>
              </article>
            );
          })}
        </div>

        <p className="shrink-0 border-t border-ink/25 pt-3 text-[15px] leading-[1.38] text-ink-2">
          Method: document analysis + platform examination + structured walkthroughs — <span className="font-semibold text-ink">not</span> interviews, shadowing or internal Casio access.
        </p>
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene 12 — The evidence boundary                                           */
/* -------------------------------------------------------------------------- */

export function DiscoveryBoundaryScene() {
  return (
    <SceneFrame
      num="12"
      section="Discovery"
      title="The evidence boundary"
      subtitle="What public evidence supports — and what remains reconstructed."
    >
      <div className="flex h-full flex-col justify-center">
        <div className="grid grid-cols-2 gap-10 border-y border-ink/25 py-6">
          <section>
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-mint">
              Supported by public evidence
            </div>
            <ul className="mt-4 space-y-2.5 text-[21px] leading-[1.32] text-ink-2">
              <li className="flex gap-3"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />High-level process context</li>
              <li className="flex gap-3"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />Product areas &amp; digital channels</li>
              <li className="flex gap-3"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />Publicly described technology context</li>
              <li className="flex gap-3"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />Google Sheets &amp; n8n platform capabilities</li>
            </ul>
          </section>
          <section>
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-amber">
              Reconstructed · to validate
            </div>
            <ul className="mt-4 space-y-2.5 text-[21px] leading-[1.32] text-ink-2">
              <li className="flex gap-3"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />AS-IS task sequences &amp; handoffs</li>
              <li className="flex gap-3"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />Role ownership &amp; decision rights</li>
              <li className="flex gap-3"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />Volumes, cadence &amp; failure frequency</li>
              <li className="flex gap-3"><span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />Actual cycle times &amp; performance</li>
            </ul>
          </section>
        </div>

        <div className="mt-6 flex items-start justify-between gap-6 border border-dashed border-amber/70 px-5 py-4">
          <div>
            <div className="font-display text-[34px] font-semibold uppercase leading-none text-ink">
              Stage 5 · Validation is still open
            </div>
            <p className="mt-1.5 text-[16px] leading-[1.38] text-ink-2">
              No interview, workshop, shadowing session, internal review or sign-off is claimed. An instructor-approved validation route is still needed.
            </p>
          </div>
          <span className="shrink-0 border border-amber px-3 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-amber">
            Pending
          </span>
        </div>
      </div>
    </SceneFrame>
  );
}
