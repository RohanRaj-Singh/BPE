import { motion } from 'framer-motion';
import { SCENES } from '../content/deck';
import { usePresentation } from '../state/PresentationContext';
import { useSequence } from '../lib/useSequence';
import { Stepper } from '../components/ui';
import { GROUP_ROLES } from '../config/presenters';

const DURATIONS = [1700, 1600, 1800, 1600];

const STAGES = [
  { n: '01', label: 'Discover' },
  { n: '02', label: 'Model' },
  { n: '03', label: 'Analyse' },
  { n: '04', label: 'Redesign' },
  { n: '05', label: 'Automate' },
];

export function OpeningScene() {
  const { reducedMotion } = usePresentation();
  const seq = useSequence({ durations: DURATIONS });
  const step = reducedMotion ? seq.count : seq.step;

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-paper px-14 pb-14 pt-6 text-ink">
      {/* Sheet registration marks */}
      <div className="pointer-events-none absolute inset-7 border border-ink/20" aria-hidden="true" />
      <div className="pointer-events-none absolute left-7 top-7 h-5 w-5 border-b border-r border-ink/40" aria-hidden="true" />
      <div className="pointer-events-none absolute right-7 top-7 h-5 w-5 border-b border-l border-ink/40" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-7 left-7 h-5 w-5 border-l border-t border-ink/40" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-7 right-7 h-5 w-5 border-r border-t border-ink/40" aria-hidden="true" />

      <div className="relative flex items-start justify-between gap-6 border-b border-ink/25 pb-3 font-mono text-[12px] uppercase tracking-[0.14em]">
        <div className="flex items-center gap-4">
          <span className="border border-ink/50 px-2 py-0.5 font-semibold text-ink">BPE-01</span>
          <span className="text-ink-3">Business Process Engineering · group assignment</span>
        </div>
        <div className="flex items-center gap-4 text-ink-4">
          <span>
            Sheet 01 / {SCENES.length}
          </span>
          <span className="h-3 w-px bg-ink/25" aria-hidden="true" />
          <span>Rev. A</span>
        </div>
      </div>

      <div className="relative grid min-h-0 flex-1 grid-cols-12 items-center gap-10 pt-4">
        <div className="col-span-8 min-w-0">
          <motion.div
            initial={false}
            animate={{ opacity: step >= 3 ? 1 : 0, y: step >= 3 ? 0 : 14 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="font-mono text-[14px] font-semibold uppercase tracking-[0.18em] text-blue">
              Process discovery &amp; automation
            </div>
            <h1 className="mt-2 font-display text-[132px] font-bold uppercase leading-[0.78] tracking-[-0.025em] text-ink">
              Process
              <br />
              Discovery
              <br />
              <span className="font-medium text-blue">&amp; Automation</span>
            </h1>
            <p className="mt-4 max-w-[760px] text-[29px] font-medium leading-[1.15] tracking-[-0.005em] text-ink-2">
              From a real system transformation to <span className="border-b-2 border-red pb-0.5 font-semibold text-ink">our own lead-process redesign</span>
            </p>
          </motion.div>
        </div>

        <motion.div
          className="col-span-4 flex flex-col items-end justify-center"
          initial={false}
          animate={{ opacity: step >= 4 ? 1 : 0, x: step >= 4 ? 0 : 12 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="w-full max-w-[360px]">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-red">Public case → our project</span>
              <span className="h-px flex-1 bg-red/60" aria-hidden="true" />
            </div>
            <div className="mt-3 border-l-2 border-ink/35 pl-4">
              <div className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em] text-ink-4">Reference case</div>
              <div className="mt-0.5 font-display text-[24px] font-semibold uppercase leading-none text-ink">Casio UK &amp; Ireland</div>
              <div className="mt-1 text-[14px] leading-tight text-ink-3">Customer-management transformation</div>
            </div>
            <div className="mt-4 border-l-2 border-blue pl-4">
              <div className="font-display text-[26px] font-semibold uppercase leading-none text-ink">BP-01</div>
              <div className="mt-1 text-[17px] leading-tight text-ink-2">Lead Generation &amp; Registration</div>
            </div>
            <div className="mt-3 border-l-2 border-red pl-4">
              <div className="font-display text-[26px] font-semibold uppercase leading-none text-ink">BP-02</div>
              <div className="mt-1 text-[17px] leading-tight text-ink-2">Lead Nurturing &amp; Conversion</div>
            </div>
            <div className="mt-5 border-t border-ink/25 pt-3 font-mono text-[11px] uppercase leading-relaxed tracking-[0.1em] text-ink-3">
              One BPE loop · human decisions stay human
            </div>
          </div>
        </motion.div>
      </div>

      {/* Drafted process line */}
      <div className="relative shrink-0">
        <svg viewBox="0 0 1488 168" className="h-[164px] w-full" fill="none" aria-hidden="true">
          <g opacity={step >= 1 ? 1 : 0.18} style={{ transition: 'opacity 900ms ease' }}>
            <line x1="58" y1="62" x2="1400" y2="62" stroke="#1c1f1b" strokeWidth="1.6" />
            <path d="M1400 62 l-16 -8 v16 Z" fill="#1c1f1b" />
            <line x1="58" y1="62" x2="58" y2="96" stroke="#1c1f1b" strokeWidth="1.4" />
            <line x1="1400" y1="62" x2="1400" y2="96" stroke="#1c1f1b" strokeWidth="1.4" />
            <path d="M58 96 l-7 -13 h14 M1400 96 l-7 -13 h14" stroke="#1c1f1b" strokeWidth="1.4" />
            <text x="742" y="24" textAnchor="middle" fill="#565c53" fontSize="13" fontWeight="600" letterSpacing="2" fontFamily="Azeret Mono, monospace">
              PROCESS-ENGINEERING LOOP · ONE CONTINUOUS RUN
            </text>
            <text x="742" y="116" textAnchor="middle" fill="#565c53" fontSize="11" fontWeight="500" letterSpacing="1.2" fontFamily="Azeret Mono, monospace">
              DISCOVER → MODEL → ANALYSE → REDESIGN → AUTOMATE
            </text>
          </g>

          {step >= 2 ? (
            <motion.path
              d="M58 62 H1400"
              stroke="#b23a24"
              strokeWidth="3"
              strokeLinecap="round"
              initial={false}
              animate={{ pathLength: reducedMotion ? 1 : step >= 2 ? 1 : 0 }}
              transition={{ duration: reducedMotion ? 0 : 1.4, ease: [0.16, 1, 0.3, 1] }}
            />
          ) : null}

          {STAGES.map((stage, i) => {
            const x = 58 + i * 292;
            const shown = step >= 2 && (step === 2 ? true : true);
            return (
              <g key={stage.n} transform={`translate(${x} 0)`} opacity={shown ? 1 : 0.25} style={{ transition: 'opacity 700ms ease' }}>
                <circle cx="0" cy="62" r="19" fill="#efeae0" stroke="#1c1f1b" strokeWidth="1.6" />
                <circle cx="0" cy="62" r="14" fill="none" stroke="#b23a24" strokeWidth={step >= 2 ? 2 : 1} opacity={step >= 2 ? 1 : 0.35} />
                <text x="0" y="67" textAnchor="middle" fill="#1c1f1b" fontSize="13" fontWeight="700" fontFamily="Azeret Mono, monospace">
                  {i + 1}
                </text>
                <text x="0" y="146" textAnchor="middle" fill="#1c1f1b" fontSize="24" fontWeight="600" fontFamily="'Barlow Condensed', sans-serif" letterSpacing="1">
                  {stage.label.toUpperCase()}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bottom title block */}
      <div className="relative mt-1 flex shrink-0 items-end justify-end gap-8 pr-2">
        <motion.div
          initial={false}
          animate={{ opacity: step >= 4 ? 1 : 0 }}
          transition={{ duration: 0.8 }}
          className="w-[500px] shrink-0 border-t-2 border-ink pt-2"
        >
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-3">
            <span>Project BPE · BSEF23</span>
            <span>Sheet 01 / {SCENES.length}</span>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-1">
            {GROUP_ROLES.map((m) => (
              <div key={m.roll} className="flex items-baseline justify-between gap-3 border-b border-ink/15 pb-1">
                <span className="text-[13px] font-medium text-ink-2">{m.role}</span>
                <span className="font-mono text-[11.5px] font-semibold tracking-[0.03em] text-ink">{m.roll}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Subtle drafting sequence control */}
      <div className="absolute inset-x-0 bottom-4 z-20 flex items-center justify-center gap-3">
        <div className="flex items-center gap-3 border border-ink/25 bg-paper/95 px-3 py-1.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-3">Drafting sequence</span>
          <Stepper
            step={step}
            count={seq.count}
            running={seq.running}
            onPrev={seq.prev}
            onNext={seq.next}
            onToggle={seq.toggle}
            onRestart={seq.restart}
          />
        </div>
      </div>
    </div>
  );
}
