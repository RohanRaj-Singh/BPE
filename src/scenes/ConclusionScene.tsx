import { Fragment } from 'react';
import { motion } from 'framer-motion';
import { SCENES } from '../content/deck';
import { Stepper, TONE, cx, type Tone } from '../components/ui';
import { GROUP_ROLES } from '../config/presenters';
import { useSequence } from '../lib/useSequence';
import { usePresentation } from '../state/PresentationContext';

const CHAIN: { id: string; n: string; label: string; sub: string; tone: Tone }[] = [
  {
    id: 'manual',
    n: '01',
    label: 'Business problem',
    sub: 'Strong business · disconnected CRM and automation',
    tone: 'rose',
  },
  {
    id: 'redesign',
    n: '02',
    label: 'Discovery & AS-IS',
    sub: 'Scope · evidence boundary · reconstructed BPMN models',
    tone: 'cyan',
  },
  {
    id: 'automation',
    n: '03',
    label: 'Analysis & TO-BE',
    sub: 'Wastes · 5 Whys · prioritised redesign',
    tone: 'electric',
  },
  {
    id: 'human',
    n: '04',
    label: 'Automation & verification',
    sub: 'n8n prototype · testing status · human decisions',
    tone: 'violet',
  },
];

const VERBS: { verb: string; note: string }[] = [
  { verb: 'Discover', note: 'Scope & evidence boundary' },
  { verb: 'Model', note: 'AS-IS BPMN models' },
  { verb: 'Analyse', note: 'Wastes · 5 Whys · matrix' },
  { verb: 'Redesign', note: 'TO-BE BPMN & controls' },
  { verb: 'Automate', note: 'n8n intake + daily monitor' },
  { verb: 'Verify', note: 'Tests, limits & baselines' },
];

const DURATIONS = [700, 650, 650, 750, 360, 360, 360, 360, 360, 1100];
const VERB_START = 4;
const LOCKUP_STEP = 9;

export function ConclusionScene() {
  const { reducedMotion } = usePresentation();
  const seq = useSequence({ durations: DURATIONS });
  const step = reducedMotion ? seq.count : seq.step;

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-paper px-14 pb-5 pt-5 text-ink">
      <div className="pointer-events-none absolute inset-6 border border-ink/20" aria-hidden="true" />
      <div className="pointer-events-none absolute left-6 top-6 h-5 w-5 border-b border-r border-ink/40" aria-hidden="true" />
      <div className="pointer-events-none absolute right-6 top-6 h-5 w-5 border-b border-l border-ink/40" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-6 left-6 h-5 w-5 border-l border-t border-ink/40" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-6 right-6 h-5 w-5 border-r border-t border-ink/40" aria-hidden="true" />

      {/* Top row */}
      <div className="relative flex shrink-0 items-center justify-between gap-4 border-b border-ink/25 pb-2.5">
        <div className="flex items-center gap-4 font-mono text-[12px] uppercase tracking-[0.14em]">
          <span className="border border-ink/50 px-2 py-0.5 font-semibold text-ink">
            Sheet {SCENES.length} / {SCENES.length}
          </span>
          <span className="text-ink-3">Conclusion</span>
        </div>
        <div className="flex items-center gap-5">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-4">BPE · Group presentation</span>
          <Stepper
            step={seq.step}
            count={seq.count}
            running={seq.running}
            onPrev={seq.prev}
            onNext={seq.next}
            onToggle={seq.toggle}
            onRestart={seq.restart}
          />
        </div>
      </div>

      {/* Transformation chain */}
      <div className="relative mt-5 shrink-0">
        <div className="flex items-baseline justify-between gap-4 border-b border-ink/20 pb-1.5">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">The journey</span>
          <span className="font-mono text-[9.5px] uppercase tracking-[0.06em] text-ink-4">
            business problem → discovery → AS-IS → analysis → TO-BE → automation → verification
          </span>
        </div>
        <div className="mt-3 flex items-stretch gap-0">
          {CHAIN.map((c, i) => {
            const shown = step >= i;
            const t = TONE[c.tone];
            return (
              <Fragment key={c.id}>
                <motion.div
                  initial={false}
                  animate={{ opacity: shown ? 1 : 0, y: shown ? 0 : 12 }}
                  transition={{ duration: reducedMotion ? 0 : 0.48, ease: [0.16, 1, 0.3, 1] }}
                  style={{ flexGrow: c.id === 'human' ? 1.3 : 1, flexBasis: 0 }}
                  className={cx('min-w-0 border-t-2 px-4 pb-2', c.id === 'manual' ? 'pl-0' : '')}
                >
                  <span className="block h-[3px] w-10" style={{ background: t.hex }} aria-hidden="true" />
                  <div className="mt-2 flex items-baseline justify-between gap-2">
                    <span className="font-mono text-[10.5px] font-semibold tracking-[0.1em] text-ink-4">{c.n}</span>
                  </div>
                  <div className="mt-1 font-display text-[31px] font-semibold uppercase leading-[0.9] tracking-[0.005em] text-ink">
                    {c.label}
                  </div>
                </motion.div>
                {i < CHAIN.length - 1 ? (
                  <div className="flex w-6 shrink-0 items-start justify-center pt-1 text-ink-3" aria-hidden="true">
                    <span className="font-mono text-[18px] leading-none">→</span>
                  </div>
                ) : null}
              </Fragment>
            );
          })}
        </div>
      </div>

      {/* Engineering discipline — five verbs */}
      <div className="relative mt-5 shrink-0">
        <div className="flex items-center gap-4">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">The engineering discipline</span>
          <span className="h-px flex-1 bg-ink/20" />
        </div>
        <div className="mt-2 grid grid-cols-6 gap-3.5">
          {VERBS.map((v, i) => {
            const shown = step >= VERB_START + i;
            return (
              <motion.div
                key={v.verb}
                initial={false}
                animate={{ opacity: shown ? 1 : 0.2, y: shown ? 0 : 8 }}
                transition={{ duration: reducedMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="border-t border-ink/25 pt-2"
              >
                <div className="font-mono text-[10px] font-semibold tracking-[0.1em] text-red">{String(i + 1).padStart(2, '0')}</div>
                <div className="mt-1 font-display text-[48px] font-semibold uppercase leading-[0.82] tracking-[-0.01em] text-ink">
                  {v.verb}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Closing lock-up + group info */}
      <motion.div
        initial={false}
        animate={{ opacity: step >= LOCKUP_STEP ? 1 : 0, y: step >= LOCKUP_STEP ? 0 : 12 }}
        transition={{ duration: reducedMotion ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mt-auto grid shrink-0 grid-cols-12 items-end gap-8 pt-5"
      >
        <div className="col-span-8 min-w-0">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-red">Thank you — questions welcome</span>
            <span className="h-px w-24 bg-red/50" aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-4">
              BPE · Process Discovery &amp; Automation
            </span>
          </div>
          <h2 className="mt-2 max-w-[1080px] font-display text-[52px] font-semibold uppercase leading-[0.88] tracking-[-0.012em] text-ink">
            Technology is the tool. <span className="text-blue">Process transformation is the change.</span>
          </h2>
          <p className="mt-2 max-w-[820px] text-[16px] leading-[1.35] text-ink-2">
            Business value comes from redesigning work around clear ownership, shared data, hard guardrails and human judgement
            — then verifying what actually changes.
          </p>
        </div>

        <div className="col-span-4 w-full shrink-0 border-t-2 border-ink pt-2">
          <div className="flex items-center justify-between gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-3">
            <span>Group members · BSEF23</span>
            <span>5 members</span>
          </div>
          <div className="mt-2 flex flex-col">
            {GROUP_ROLES.map((m) => (
              <div key={m.roll} className="flex items-center justify-between gap-3 border-b border-ink/15 py-1 last:border-b-0">
                <span className="text-[13.5px] font-medium text-ink-2">{m.role}</span>
                <span className="font-mono text-[11.5px] font-semibold tracking-[0.04em] text-ink">{m.roll}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Integrity footer */}
      <div className="relative mt-4 flex shrink-0 items-center justify-between gap-6 border-t border-ink/25 pt-2 font-mono text-[10.5px] uppercase leading-snug tracking-[0.04em] text-ink-4">
        <span>
          Casio UK &amp; Ireland is a public, vendor-published case study only — no internal access or independent validation is claimed; our prototype evidence remains separate.
        </span>
        <span className="shrink-0">BPE group assignment · {SCENES.length} / {SCENES.length}</span>
      </div>
    </div>
  );
}
