import { useEffect, useState } from 'react';
import { SceneFrame, cx } from '../components/ui';
import { DEMO_CHECKLIST, DEMO_CONFIG, FALLBACK_BLUEPRINT } from '../content/prototype';
import { formatClock } from '../config/timing';
import { SCENES } from '../content/deck';
import { usePresentation } from '../state/PresentationContext';

const FALLBACK_EVIDENCE_TONE: Record<string, string> = {
  'Synthetic workflow execution': 'text-blue',
  'Actual HTTP webhook test': 'text-violet',
  'Scheduled trigger verification': 'text-amber',
};

/* -------------------------------------------------------------------------- */
/* Scene 25 — Live demo handoff                                               */
/* -------------------------------------------------------------------------- */

export function PrototypeLiveScene() {
  const { playCue, goTo } = usePresentation();
  const timer = useDemoTimer(DEMO_CONFIG.demoSeconds);
  const hasVideo = DEMO_CONFIG.backupVideoUrl.trim().length > 0;
  const hasScreenshots = DEMO_CONFIG.screenshots.length > 0;
  const openFallback = () => {
    const idx = SCENES.findIndex((s) => s.id === 'prototype-fallback');
    if (idx >= 0) {
      playCue('open');
      goTo(idx);
    }
  };

  return (
    <SceneFrame
      num="25"
      section="Live prototype"
      title="Hand off to the live n8n demo"
      subtitle="The deck stays on this sheet while you switch windows. Synthetic payloads only."
      right={<span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-red">No live connection in this deck</span>}
    >
      <div className="grid h-full grid-cols-12 gap-8">
        {/* Seven moments sequence */}
        <section className="col-span-7 flex min-h-0 flex-col border-r border-ink/20 pr-8">
          <div className="flex shrink-0 items-baseline justify-between gap-4 border-b border-ink/25 pb-2">
            <h2 className="font-display text-[30px] font-semibold uppercase leading-none tracking-[0.005em] text-ink">
              Seven moments — in this order
            </h2>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-4">total ≈ 3 min</span>
          </div>

          <div className="relative flex min-h-0 flex-1 flex-col">
            <div className="pointer-events-none absolute bottom-5 left-[17px] top-5 w-px bg-ink/20" aria-hidden="true" />
            {DEMO_CHECKLIST.map((item, i) => {
              const last = i === DEMO_CHECKLIST.length - 1;
              return (
                <div
                  key={item.id}
                  className={cx(
                    'relative z-10 flex flex-1 items-center gap-4 border-b border-ink/10 pl-0 last:border-b-0',
                    last ? 'mt-1 border-t border-t-violet/50 pt-1' : '',
                  )}
                >
                  <span
                    className={cx(
                      'grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 bg-paper font-mono text-[11px] font-bold',
                      last ? 'border-violet text-violet' : 'border-red text-red',
                    )}
                  >
                    {item.n}
                  </span>
                  <span className={cx('min-w-0 flex-1 font-display text-[27px] font-semibold uppercase leading-none', last ? 'text-violet' : 'text-ink')}>
                    {item.title}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] font-semibold tracking-[0.04em] text-ink-4">{item.time}</span>
                </div>
              );
            })}
          </div>

          <p className="mt-2 shrink-0 border-l-2 border-red pl-3 text-[14px] leading-[1.35] text-ink-2">
            Point only at what the n8n screen actually shows. If anything fails, switch to the fallback rather than narrating unseen output.
          </p>
        </section>

        {/* Right rail */}
        <aside className="scroll-thin col-span-5 flex min-h-0 flex-col gap-4 overflow-y-auto pr-1">
          <section className="shrink-0 border-b border-ink/25 pb-3">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-blue">Presenter switch cue</div>
            <h2 className="mt-2 font-display text-[42px] font-semibold uppercase leading-[0.88] tracking-[0.005em] text-ink">
              Alt-Tab to the real n8n workspace
            </h2>
            <p className="mt-2 text-[16px] leading-[1.38] text-ink-2">
              Keep the deck in one window and your n8n project in the other. Run synthetic payloads, then return to Testing &amp; Results.
            </p>
            <div className="mt-2 border-l-2 border-red pl-3 text-[13.5px] leading-[1.35] text-ink-2">
              The deck cannot click, trigger or read anything in n8n.
            </div>
          </section>

          <section className="shrink-0 border-b border-ink/25 pb-3">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="label-mono text-ink-4">Optional demo timer</div>
                <div className="mt-0.5 font-display text-[25px] font-semibold uppercase leading-none text-ink">
                  Keep it under three minutes
                </div>
              </div>
              <div
                className={cx(
                  'font-mono text-[50px] font-semibold leading-none tabular-nums tracking-[-0.02em]',
                  timer.remaining === 0 ? 'text-red' : timer.remaining <= 30 ? 'text-amber' : 'text-ink',
                )}
                role="timer"
                aria-live="off"
                aria-label={`Demo timer ${formatClock(timer.remaining)} remaining`}
              >
                {formatClock(timer.remaining)}
              </div>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden bg-ink/10">
              <div
                className={cx(
                  'h-full transition-[width] duration-500 ease-linear',
                  timer.remaining === 0 ? 'bg-red' : timer.remaining <= 30 ? 'bg-amber' : 'bg-blue',
                )}
                style={{ width: `${(timer.remaining / DEMO_CONFIG.demoSeconds) * 100}%` }}
              />
            </div>
            <div className="mt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={timer.toggle}
                className="h-10 flex-1 border border-ink bg-ink px-3 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-paper transition hover:bg-ink-2"
              >
                {timer.running ? 'Pause timer' : timer.remaining === 0 ? 'Restart timer' : 'Start timer'}
              </button>
              <button
                type="button"
                onClick={timer.reset}
                aria-label="Reset demo timer"
                title="Reset demo timer"
                className="h-10 border border-ink/35 px-3 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-ink-2 transition hover:border-ink hover:text-ink"
              >
                Reset
              </button>
            </div>
            {timer.remaining === 0 ? (
              <div className="mt-1.5 text-[13px] font-medium text-red">Time is up — wrap up and return to the deck.</div>
            ) : (
              <div className="mt-1.5 text-[12px] leading-snug text-ink-4">Timer is local to this sheet.</div>
            )}
          </section>

          <section className="flex min-h-0 flex-1 flex-col border-b border-ink/25 pb-3">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-4">Contingency</div>
            <div className="mt-0.5 font-display text-[28px] font-semibold uppercase leading-none text-ink">
              If live n8n is unavailable
            </div>
            <p className="mt-2 text-[14px] leading-[1.38] text-ink-2">
              {hasVideo || hasScreenshots
                ? 'Fallback media is attached. Open the fallback sheet to walk the blueprint alongside verified captures.'
                : 'No fallback media attached yet. The fallback sheet walks the blueprint without claiming execution.'}
            </p>
            <button
              type="button"
              onClick={openFallback}
              className="mt-3 h-10 shrink-0 border border-amber px-4 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-amber transition hover:bg-amber/10"
            >
              Open fallback walkthrough
            </button>
          </section>
        </aside>
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene 26 — Fallback walkthrough & evidence                                 */
/* -------------------------------------------------------------------------- */

export function PrototypeFallbackScene() {
  const { playCue, goTo } = usePresentation();
  const hasVideo = DEMO_CONFIG.backupVideoUrl.trim().length > 0;
  const hasScreenshots = DEMO_CONFIG.screenshots.length > 0;
  const ready = hasVideo || hasScreenshots;
  const jumpToLive = () => {
    const idx = SCENES.findIndex((s) => s.id === 'prototype-live');
    if (idx >= 0) {
      playCue('open');
      goTo(idx);
    }
  };

  return (
    <SceneFrame
      num="26"
      section="Live prototype"
      title="Fallback walkthrough & evidence"
      subtitle="Only if live n8n is unavailable — never simulate results."
      right={
        <span className={cx('font-mono text-[11px] font-semibold uppercase tracking-[0.1em]', ready ? 'text-mint' : 'text-amber')}>
          {ready ? 'Evidence partially attached' : 'Evidence awaiting upload'}
        </span>
      }
    >
      <div className="grid h-full grid-cols-12 gap-8">
        <section className="col-span-7 flex min-h-0 flex-col border-r border-ink/20 pr-8">
          <div className="shrink-0 border-l-2 border-amber pl-3 text-[15px] leading-[1.38] text-ink-2">
            <span className="font-semibold text-amber">Guardrail:</span> these six steps are a narration blueprint, not evidence. Only show captures from the group’s own n8n environment.
          </div>

          <div className="mt-4 grid min-h-0 flex-1 grid-cols-2 grid-rows-3 gap-x-7">
            {FALLBACK_BLUEPRINT.map((step) => (
              <article key={step.n} className="flex min-h-0 flex-col border-t border-ink/20 pb-2 pt-3">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-[12px] font-bold text-red">{step.n}</span>
                  <h2 className="font-display text-[30px] font-semibold uppercase leading-[0.9] tracking-[0.005em] text-ink">
                    {step.title}
                  </h2>
                </div>
                <div className="mt-auto border-t border-ink/10 pt-2 font-mono text-[10px] uppercase leading-[1.4] tracking-[0.05em] text-ink-4">
                  Evidence class: <span className={FALLBACK_EVIDENCE_TONE[step.evidenceClass] ?? 'text-ink-3'}>{step.evidenceClass}</span>
                </div>
                <div className="mt-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.07em] text-amber">
                  Awaiting evidence
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="col-span-5 flex min-h-0 flex-col">
          <div className="flex shrink-0 items-start justify-between gap-3 border-b border-ink/25 pb-2">
            <div>
              <div className="label-mono text-ink-4">Fallback evidence</div>
              <div className="mt-0.5 font-display text-[32px] font-semibold uppercase leading-[0.9] tracking-[0.005em] text-ink">
                Only verified material is shown
              </div>
            </div>
            <span className={cx('shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.08em]', ready ? 'text-mint' : 'text-amber')}>
              {ready ? 'Partially attached' : 'None attached'}
            </span>
          </div>

          <div className="scroll-thin mt-3 min-h-0 flex-1 overflow-y-auto pr-1">
            {hasVideo ? (
              <div className="mb-3">
                <div className="label-mono mb-1.5 text-ink-4">Backup recording</div>
                <video
                  controls
                  preload="metadata"
                  src={DEMO_CONFIG.backupVideoUrl}
                  className="aspect-video w-full border border-ink/30 bg-ink"
                >
                  Your browser cannot play this recording.
                </video>
              </div>
            ) : null}

            {hasScreenshots ? (
              <div className="mb-3 grid grid-cols-2 gap-3">
                {DEMO_CONFIG.screenshots.map((shot) => (
                  <figure key={shot.src} className="overflow-hidden border border-ink/30 bg-paper">
                    <img src={shot.src} alt={shot.caption} className="aspect-video w-full object-cover" />
                    <figcaption className="border-t border-ink/20 px-2.5 py-1.5 text-[12px] leading-snug text-ink-3">{shot.caption}</figcaption>
                  </figure>
                ))}
              </div>
            ) : null}

            {!ready ? (
              <div className="border border-dashed border-amber/70 px-5 py-6 text-center">
                <div className="font-display text-[32px] font-semibold uppercase leading-none text-ink">
                  No fallback media attached
                </div>
                <p className="mx-auto mt-2 max-w-[410px] text-[15px] leading-[1.4] text-ink-3">
                  The deck shows an empty state instead of placeholder screenshots. Add only real captures from your own n8n execution.
                </p>
              </div>
            ) : null}
          </div>

          <div className="mt-3 shrink-0 border-l-2 border-amber pl-3 text-[13.5px] leading-[1.38] text-ink-2">
            If no evidence is attached: say “The live environment is unavailable and we have no recording to show.” Then walk the blueprint without claiming execution.
          </div>

          <div className="mt-3 grid shrink-0 grid-cols-2 gap-5">
            <div className={cx('border-t-2 pt-2', hasVideo ? 'border-mint' : 'border-amber')}>
              <div className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em] text-ink-4">Backup recording</div>
              <div className={cx('mt-0.5 font-display text-[22px] font-semibold uppercase leading-none', hasVideo ? 'text-mint' : 'text-amber')}>
                {hasVideo ? 'Attached' : 'Not attached'}
              </div>
            </div>
            <div className={cx('border-t-2 pt-2', hasScreenshots ? 'border-mint' : 'border-amber')}>
              <div className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em] text-ink-4">Verified screenshots</div>
              <div className={cx('mt-0.5 font-display text-[22px] font-semibold uppercase leading-none', hasScreenshots ? 'text-mint' : 'text-amber')}>
                {hasScreenshots ? `${DEMO_CONFIG.screenshots.length} attached` : 'None attached'}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={jumpToLive}
            className="mt-3 h-10 shrink-0 border border-ink bg-ink px-4 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-paper transition hover:bg-ink-2"
          >
            Back to the live demo sheet
          </button>
        </aside>
      </div>
    </SceneFrame>
  );
}

/* --------------------------------- Hooks --------------------------------- */

function useDemoTimer(totalSeconds: number) {
  const [remaining, setRemaining] = useState(totalSeconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemaining((r) => Math.max(0, r - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (remaining === 0 && running) setRunning(false);
  }, [remaining, running]);

  const toggle = () => {
    if (remaining === 0) {
      setRemaining(totalSeconds);
      setRunning(true);
      return;
    }
    setRunning((r) => !r);
  };

  const reset = () => {
    setRunning(false);
    setRemaining(totalSeconds);
  };

  return { remaining, running, toggle, reset };
}
