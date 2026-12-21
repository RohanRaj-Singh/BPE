import { motion } from 'framer-motion';
import {
  BadgeCheck,
  ClipboardList,
  GitMerge,
  MessagesSquare,
  Search,
  ShieldQuestion,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { SceneFrame, Stepper, cx } from '../components/ui';
import { useSequence } from '../lib/useSequence';
import { usePresentation } from '../state/PresentationContext';

/* -------------------------------------------------------------------------- */
/* Scene 02 — The lead journey                                                */
/* -------------------------------------------------------------------------- */

const JOURNEY: { key: string; label: string; sub: string; icon: LucideIcon }[] = [
  { key: 'interest', label: 'Customer interest', sub: 'a need appears', icon: Sparkles },
  { key: 'enquiry', label: 'Enquiry', sub: 'a question starts', icon: ClipboardList },
  { key: 'registration', label: 'Registration', sub: 'becomes a lead record', icon: GitMerge },
  { key: 'followup', label: 'Follow-up', sub: 'someone responds', icon: MessagesSquare },
  { key: 'conversion', label: 'Conversion', sub: 'qualified → sale', icon: BadgeCheck },
];

const JOURNEY_DURATIONS = [450, 450, 450, 450];

export function ProblemJourneyScene() {
  const { reducedMotion } = usePresentation();
  const seq = useSequence({ durations: JOURNEY_DURATIONS });
  const step = reducedMotion ? seq.count : seq.step;

  return (
    <SceneFrame
      num="02"
      section="Business problem"
      title="The lead journey"
      subtitle="Customer interest does not convert itself — it has to pass through a defined lead-handling process."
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
      <div className="relative flex h-full flex-col justify-center">
        <div className="relative grid grid-cols-5 gap-5">
          <svg className="pointer-events-none absolute left-[3%] right-[3%] top-[40px] h-16 w-[94%]" viewBox="0 0 1400 60" fill="none" aria-hidden="true">
            <motion.line
              x1="20"
              y1="30"
              x2="1380"
              y2="30"
              stroke="#1c1f1b"
              strokeWidth="1.8"
              initial={false}
              animate={{ pathLength: reducedMotion ? 1 : Math.min(1, (step + 1) / 5) }}
              transition={{ duration: reducedMotion ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] }}
            />
            <path d="M1380 30 l-14 -7 v14 Z" fill="#1c1f1b" />
          </svg>

          {JOURNEY.map((stage, i) => {
            const Icon = stage.icon;
            const shown = step >= i;
            return (
              <motion.div
                key={stage.key}
                initial={false}
                animate={{ opacity: shown ? 1 : 0.25, y: shown ? 0 : 8 }}
                transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : i * 0.05 }}
                className="relative z-10 flex flex-col items-start"
              >
                <span className="grid h-20 w-20 place-items-center rounded-full border-2 border-ink bg-paper">
                  <Icon className="h-7 w-7 text-ink" strokeWidth={1.7} />
                </span>
                <div className="mt-5 font-mono text-[11px] font-semibold tracking-[0.1em] text-red">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h2 className="mt-1 font-display text-[36px] font-semibold uppercase leading-[0.88] tracking-[0.005em] text-ink">
                  {stage.label}
                </h2>
                <p className="mt-1.5 text-[16px] leading-[1.3] text-ink-3">{stage.sub}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 max-w-[760px] border-l-2 border-blue pl-4 text-[18px] leading-[1.35] text-ink-2">
          One journey: <span className="font-semibold text-ink">interest → enquiry → registration → follow-up → conversion.</span>
        </div>
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene 03 — Where the journey breaks                                        */
/* -------------------------------------------------------------------------- */

const BREAKS: { title: string; where: string; tone: 'red' | 'blue' }[] = [
  { title: 'Incomplete information', where: 'Enquiry', tone: 'red' },
  { title: 'Duplicate records', where: 'Registration', tone: 'red' },
  { title: 'Manual handling', where: 'Registration → Follow-up', tone: 'blue' },
  { title: 'Delayed follow-ups', where: 'Follow-up', tone: 'red' },
  { title: 'Missed opportunities', where: 'Follow-up → Conversion', tone: 'red' },
];

const BREAK_DURATIONS = [520, 520, 520, 520, 520];

export function ProblemBreaksScene() {
  const { reducedMotion } = usePresentation();
  const seq = useSequence({ durations: BREAK_DURATIONS });
  const revealed = reducedMotion ? BREAKS.length : Math.min(seq.step + 1, BREAKS.length);

  return (
    <SceneFrame
      num="03"
      section="Business problem"
      title="Where the journey breaks"
      subtitle="Five potential failure modes — process-design signals to validate."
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
        <div className="grid flex-1 grid-cols-5 gap-6">
          {BREAKS.map((item, i) => {
            const shown = i < revealed;
            const accent = item.tone === 'blue' ? 'border-blue' : 'border-red';
            const text = item.tone === 'blue' ? 'text-blue' : 'text-red';
            return (
              <motion.article
                key={item.title}
                initial={false}
                animate={{ opacity: shown ? 1 : 0.16, y: shown ? 0 : 10 }}
                transition={{ duration: reducedMotion ? 0 : 0.42, ease: [0.16, 1, 0.3, 1] }}
                className={cx('flex flex-col border-t-2 pt-3', accent)}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className={cx('font-mono text-[11px] font-bold tracking-[0.1em]', text)}>
                    BREAK {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="h-2 w-2 bg-red" aria-hidden="true" />
                </div>
                <div className="mt-2 font-mono text-[10.5px] uppercase leading-tight tracking-[0.06em] text-ink-4">
                  at {item.where}
                </div>
                <h2 className="mt-3 font-display text-[31px] font-semibold uppercase leading-[0.9] tracking-[0.005em] text-ink">
                  {item.title}
                </h2>
                <div className="mt-auto h-[3px] w-10 bg-red/70" aria-hidden="true" />
              </motion.article>
            );
          })}
        </div>

        <p className="shrink-0 border-t border-ink/25 pt-3 text-[17px] leading-[1.38] text-ink-2">
          Each break is a <span className="font-semibold text-ink">process-design signal</span> — an analytical hypothesis, not a measured Casio incident.
        </p>
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Scene 04 — The engineering question                                        */
/* -------------------------------------------------------------------------- */

export function ProblemQuestionScene() {
  return (
    <SceneFrame
      num="04"
      section="Business problem"
      title="The engineering question"
    >
      <div className="flex h-full flex-col justify-center">
        <div className="border-l-2 border-blue pl-6">
          <div className="flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-blue">
            <Search className="h-4 w-4" strokeWidth={1.8} />
            How might an online retail business
          </div>
          <h2 className="mt-4 max-w-[1280px] font-display text-[68px] font-semibold uppercase leading-[0.9] tracking-[-0.015em] text-ink">
            Make lead capture, registration and nurture{' '}
            <span className="border-b-[6px] border-red text-blue">consistent, visible and timely</span> — without removing human judgement?
          </h2>
        </div>

        <div className="mt-10 flex items-start gap-3 border-t border-ink/25 pt-4">
          <ShieldQuestion className="mt-0.5 h-5 w-5 shrink-0 text-amber" />
          <p className="max-w-[940px] text-[17px] leading-[1.38] text-ink-2">
            <span className="font-semibold text-ink">Evidence boundary:</span> no failure rates, lost revenue or cycle times claimed — analytical hypotheses only.
          </p>
        </div>
      </div>
    </SceneFrame>
  );
}
