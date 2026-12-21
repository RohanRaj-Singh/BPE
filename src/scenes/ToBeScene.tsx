import { motion } from 'framer-motion';
import { SceneFrame, Stepper, TONE } from '../components/ui';
import { TOBE_STAGES, type TobeStage } from '../content/tobe';
import { useSequence } from '../lib/useSequence';
import { usePresentation } from '../state/PresentationContext';

const TONE_MAP: Record<TobeStage['type'], 'electric' | 'cyan' | 'amber' | 'violet' | 'mint' | 'teal'> = {
  input: 'electric',
  automated: 'cyan',
  decision: 'amber',
  human: 'violet',
  data: 'mint',
  schedule: 'teal',
};

const SHORT_FROM_TO: Record<string, string> = {
  capture: 'Scattered inquiries → one structured form',
  validate: 'Manual checks → rule-based validation',
  duplicate: 'No check → human duplicate review',
  consent: 'Unclear permission → hard consent gate',
  register: 'Re-entered records → one register + score',
  notify: 'Inbox handoffs → owned task + internal Gmail',
  review: 'Reactive handling → accountable human decision',
  monitor: 'Memory-led follow-up → scheduled overdue watch',
};

/* -------------------------------------------------------------------------- */
/* Scene 19 — TO-BE overview                                                  */
/* -------------------------------------------------------------------------- */

const OVERVIEW_DURATIONS = TOBE_STAGES.map(() => 900);

export function ToBeOverviewScene() {
  const { reducedMotion } = usePresentation();
  const seq = useSequence({ durations: OVERVIEW_DURATIONS });
  const step = reducedMotion ? seq.count : seq.step;
  const revealed = reducedMotion ? TOBE_STAGES.length : Math.max(1, step + 1);

  return (
    <SceneFrame
      num="19"
      section="TO-BE design"
      title="TO-BE: the redesigned pipeline"
      subtitle="A small, explainable redesign — guardrails first, automation second."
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
        <div className="mb-4 flex items-center gap-4 border-b border-ink/25 pb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em]">
          <span className="text-red">Before · manual weak points</span>
          <span className="h-px flex-1 bg-ink/20" aria-hidden="true" />
          <span className="text-blue">To-be · designed pipeline</span>
        </div>

        <div className="relative grid grid-cols-8 gap-3">
          <div className="pointer-events-none absolute left-2 right-2 top-[8px] h-px bg-ink/25" aria-hidden="true" />
          {TOBE_STAGES.map((stage, i) => {
            const shown = i < revealed;
            const t = TONE[TONE_MAP[stage.type]];
            return (
              <motion.div
                key={stage.id}
                initial={false}
                animate={{ opacity: reducedMotion || shown ? 1 : 0.22 }}
                transition={{ duration: reducedMotion ? 0 : 0.3 }}
                className="min-w-0"
              >
                <span
                  className="relative z-10 block h-[18px] w-[18px] rounded-full border-2 bg-paper"
                  style={{ borderColor: shown ? t.hex : 'rgba(28,31,27,0.3)' }}
                />
                <div className="mt-3 font-mono text-[10px] font-semibold tracking-[0.1em] text-ink-4">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="mt-1 font-display text-[27px] font-semibold uppercase leading-[0.9] tracking-[0.005em] text-ink">
                  {stage.label}
                </div>
                <div className="mt-2 h-[3px] w-8" style={{ background: t.hex }} aria-hidden="true" />
              </motion.div>
            );
          })}
        </div>

        <p className="mt-9 border-l-2 border-amber pl-4 text-[17px] leading-[1.35] text-ink-2">
          Each stage answers one reconstructed weakness. Humans keep every qualification and communication decision.
        </p>
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene 20 — Capture, validate, duplicate, consent                           */
/* -------------------------------------------------------------------------- */

const GUARDRAIL_IDS = ['capture', 'validate', 'duplicate', 'consent'] as const;
const GUARDRAIL_DURATIONS = [1500, 1500, 1500, 1500];

export function ToBeGuardrailsScene() {
  return (
    <StageGroupScene
      num="20"
      title="Guardrails before automation"
      subtitle="Capture, validation, duplicate review and consent are decided before scoring."
      ids={[...GUARDRAIL_IDS]}
      durations={GUARDRAIL_DURATIONS}
      footer="Prototype design choice — not a verified Casio procedure."
    />
  );
}

/* -------------------------------------------------------------------------- */
/* Scene 21 — Register, notify, review, monitor                               */
/* -------------------------------------------------------------------------- */

const HUMAN_IDS = ['register', 'notify', 'review', 'monitor'] as const;
const HUMAN_DURATIONS = [1500, 1500, 1500, 1500];

export function ToBeHumanScene() {
  return (
    <StageGroupScene
      num="21"
      title="Register, notify, review, monitor"
      subtitle="Automation writes and alerts; people decide; a daily monitor watches overdue work."
      ids={[...HUMAN_IDS]}
      durations={HUMAN_DURATIONS}
      footer="Automation never makes the final qualification or conversion decision."
    />
  );
}

function StageGroupScene({
  num,
  title,
  subtitle,
  ids,
  durations,
  footer,
}: {
  num: string;
  title: string;
  subtitle: string;
  ids: string[];
  durations: number[];
  footer: string;
}) {
  const { reducedMotion } = usePresentation();
  const seq = useSequence({ durations });
  const step = reducedMotion ? seq.count : seq.step;
  const stages = ids
    .map((id) => TOBE_STAGES.find((s) => s.id === id))
    .filter((s): s is TobeStage => Boolean(s));

  return (
    <SceneFrame
      num={num}
      section="TO-BE design"
      title={title}
      subtitle={subtitle}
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
      <div className="flex h-full flex-col justify-between">
        <div className="grid flex-1 grid-cols-4 gap-7">
          {stages.map((stage, i) => {
            const t = TONE[TONE_MAP[stage.type]];
            const shown = reducedMotion || i <= step;
            return (
              <motion.article
                key={stage.id}
                initial={false}
                animate={{ opacity: shown ? 1 : 0.24, y: shown ? 0 : 8 }}
                transition={{ duration: reducedMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="flex min-h-0 flex-col border-t-2 pt-3"
                style={{ borderColor: t.hex }}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[10.5px] font-semibold tracking-[0.1em] text-ink-4">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.07em]" style={{ color: t.hex }}>
                    {stage.typeLabel}
                  </span>
                </div>
                <h2 className="mt-2 font-display text-[34px] font-semibold uppercase leading-[0.88] tracking-[0.005em] text-ink">
                  {stage.label}
                </h2>
                <div className="mt-4 border-t border-red/60 pt-2">
                  <div className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em] text-red">From</div>
                  <p className="mt-1 text-[15px] leading-[1.32] text-ink-3">{stage.from}</p>
                </div>
                <div className="mt-3 border-t border-blue/60 pt-2">
                  <div className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em] text-blue">To</div>
                  <p className="mt-1 text-[17px] font-medium leading-[1.32] text-ink">{SHORT_FROM_TO[stage.id]?.split(' → ')[1] ?? stage.to}</p>
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="shrink-0 border-t border-ink/25 pt-3 text-[15px] leading-[1.38] text-ink-2">{footer}</p>
      </div>
    </SceneFrame>
  );
}
