import { motion } from 'framer-motion';
import { ArrowRight, CircleDashed, Keyboard, Play, ShieldAlert, VolumeX } from 'lucide-react';
import { GROUP_ROLES } from '../config/presenters';
import { PACING_ORDER, PACING_PRESETS } from '../config/timing';
import { SCENES } from '../content/deck';
import { usePresentation } from '../state/PresentationContext';
import { cx } from './ui';

const SHORTCUTS: { keys: string[]; label: string }[] = [
  { keys: ['→'], label: 'Next sheet' },
  { keys: ['←'], label: 'Previous sheet' },
  { keys: ['Space'], label: 'Pause / resume animation' },
  { keys: ['F'], label: 'Presentation mode' },
  { keys: ['Esc'], label: 'Exit presentation' },
  { keys: ['Home', 'End'], label: 'First / last sheet' },
  { keys: ['N'], label: 'Presenter notes' },
  { keys: ['M'], label: 'Audio cues on / off' },
];

const PRESENTER_OPTIONS = [5] as const;

export function BriefingOverlay({ onStart }: { onStart: () => void }) {
  const { pacing, setPacing, presenterCount, setPresenterCount, playCue } = usePresentation();

  return (
    <motion.div
      key="briefing"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.32 }}
      className="absolute inset-0 z-50 flex items-center justify-center overflow-hidden bg-paper p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Presentation briefing and start"
    >
      <div className="draft-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />

      <div className="scroll-thin relative grid max-h-full w-full max-w-[1360px] grid-cols-12 gap-10 overflow-y-auto border border-ink bg-paper-3 p-10 shadow-[0_26px_60px_-36px_rgba(40,34,24,0.55)]">
        {/* Left: title sheet */}
        <div className="col-span-7 flex min-w-0 flex-col">
          <div className="flex items-center justify-between border-b border-ink pb-3 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-3">
            <span>Business Process Engineering · Group assignment</span>
            <span>Cover sheet</span>
          </div>

          <h1 className="mt-8 font-display text-[86px] font-bold uppercase leading-[0.8] tracking-[-0.025em] text-ink">
            Process
            <br />
            Discovery
            <br />
            <span className="text-blue">&amp; Automation</span>
          </h1>
          <div className="mt-5 text-[25px] font-medium leading-snug text-ink-2">
            From a real system transformation to <span className="font-semibold text-ink">our own lead-process redesign</span>
          </div>
          <p className="mt-4 max-w-[650px] text-[17px] leading-[1.45] text-ink-2">
            {SCENES.length} paced sheets: Casio UK &amp; Ireland’s customer-management transformation as context, then Business
            Process Engineering applied to BP-01 and BP-02 — discovery, AS-IS BPMN, analysis, TO-BE redesign, n8n prototype,
            testing and evidence limits. Presenter-controlled throughout.
          </p>

          <div className="mt-7 grid grid-cols-2 gap-4">
            <div className="border-t-2 border-ink pt-2">
              <div className="label-mono text-ink-4">Group members · BSEF23</div>
              <div className="mt-2.5 flex flex-col">
                {GROUP_ROLES.map((m, i) => (
                  <div
                    key={m.roll}
                    className={cx(
                      'flex items-center justify-between gap-3 border-b border-ink/15 py-1.5',
                      i === GROUP_ROLES.length - 1 ? 'border-b-0' : '',
                    )}
                  >
                    <span className="text-[14px] font-medium text-ink-2">{m.role}</span>
                    <span className="font-mono text-[12px] font-semibold tracking-[0.04em] text-ink">{m.roll}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <div className="border border-red/50 bg-red/[0.04] px-4 py-3">
                <div className="flex items-start gap-2.5">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-red" />
                  <div>
                    <div className="label-mono text-red">Public reference only</div>
                    <p className="mt-1 text-[14px] leading-[1.4] text-ink-2">
                      Casio UK &amp; Ireland is a public, vendor-published case study only — no internal access or independent
                      validation is claimed; our prototype evidence remains separate.
                    </p>
                  </div>
                </div>
              </div>
              <div className="border border-ink/30 px-4 py-3">
                <div className="flex items-start gap-2.5">
                  <CircleDashed className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                  <div>
                    <div className="label-mono text-amber">Evidence pending</div>
                    <p className="mt-1 text-[14px] leading-[1.4] text-ink-2">
                      Test outcomes T-01 to T-07 stay “awaiting evidence” until the group records real n8n execution results.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: controls */}
        <div className="col-span-5 flex min-w-0 flex-col border-l border-ink/25 pl-8">
          <div className="flex items-center justify-between gap-3 border-b border-ink/25 pb-2.5">
            <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-ink-3">Running the deck</span>
            <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-4">
              <Keyboard className="h-3.5 w-3.5" /> {SCENES.length} sheets · presenter-controlled
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-2.5">
            {SHORTCUTS.map((s) => (
              <div key={s.label} className="flex items-start gap-2">
                <span className="flex shrink-0 items-center gap-1">
                  {s.keys.map((k) => (
                    <kbd
                      key={k}
                      className="min-w-[26px] rounded-[2px] border border-ink/30 bg-paper px-1.5 py-1 text-center font-mono text-[10.5px] font-semibold leading-none text-ink-2"
                    >
                      {k}
                    </kbd>
                  ))}
                </span>
                <span className="text-[13.5px] leading-tight text-ink-2">{s.label}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-5 border-t border-ink/25 pt-4">
            <div>
              <div className="label-mono text-ink-4">Speaking time</div>
              <div className="mt-2 flex flex-col gap-1.5" role="group" aria-label="Speaking-time preset">
                {PACING_ORDER.map((k) => {
                  const preset = PACING_PRESETS[k];
                  const active = pacing === k;
                  return (
                    <button
                      key={k}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setPacing(k);
                        playCue('tick');
                      }}
                      className={cx(
                        'flex items-center justify-between gap-2 rounded-[2px] border px-3 py-2 text-left transition-colors',
                        active
                          ? 'border-ink bg-ink text-paper'
                          : 'border-ink/30 text-ink hover:border-ink',
                      )}
                    >
                      <span className="text-[14px] font-semibold">{preset.label}</span>
                      <span
                        className={cx(
                          'whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.06em]',
                          active ? 'text-paper/70' : 'text-ink-3',
                        )}
                      >
                        {k === 'full' ? '≈ 17 min' : '10 min + Q&A'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="label-mono text-ink-4">Presenters</div>
              <div className="mt-2 flex flex-col gap-1.5" role="group" aria-label="Number of presenters">
                {PRESENTER_OPTIONS.map((n) => {
                  const active = presenterCount === n;
                  return (
                    <button
                      key={n}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setPresenterCount(n);
                        playCue('tick');
                      }}
                      className={cx(
                        'flex items-center justify-between gap-2 rounded-[2px] border px-3 py-2 text-left transition-colors',
                        active
                          ? 'border-ink bg-ink text-paper'
                          : 'border-ink/30 text-ink hover:border-ink',
                      )}
                    >
                      <span className="text-[14px] font-semibold">{n} presenters</span>
                      <span
                        className={cx(
                          'whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.06em]',
                          active ? 'text-paper/70' : 'text-ink-3',
                        )}
                      >
                        {n === 5 ? 'brief plan' : 'redistributed'}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-[12px] leading-snug text-ink-3">
                Four presenters moves the later sheets to Presenter 4; all five roll numbers stay listed.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onStart}
            className="mt-6 flex w-full items-center justify-between gap-3 rounded-[2px] border border-ink bg-ink px-5 py-4 text-left text-paper transition hover:bg-ink-2 active:translate-y-px"
          >
            <span className="flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[2px] border border-paper/40 text-paper">
                <Play className="h-4 w-4 fill-current" />
              </span>
              <span>
                <span className="block font-display text-[25px] font-semibold uppercase leading-none tracking-[0.02em]">
                  Start presentation
                </span>
                <span className="mt-1 block text-[12px] text-paper/65">
                  Resets the timer and opens sheet 01
                </span>
              </span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>

          <div className="mt-3 flex items-start gap-2 text-[12px] leading-snug text-ink-3">
            <VolumeX className="mt-[1px] h-3.5 w-3.5 shrink-0" />
            <span>
              Sound is muted by default — nothing autoplays. Deep-link any sheet with its hash, e.g.{' '}
              <span className="font-mono text-ink-2">#lead-lab</span> or add{' '}
              <span className="font-mono text-ink-2">?autostart=1</span> to skip this screen.
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
