import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SceneFrame, Stepper, cx } from '../components/ui';
import {
  FIVE_WHYS,
  MATRIX_ITEMS,
  PROPOSED_KPIS,
  ROOT_CAUSE,
  SEVEN_WASTES,
  type WasteItem,
} from '../content/analysis';
import { useSequence } from '../lib/useSequence';
import { usePresentation } from '../state/PresentationContext';

export function AnalysisWastesScene() {
  return (
    <SceneFrame
      num="15"
      section="Process analysis"
      title="What is wrong with the existing process?"
      subtitle="Seven waste hypotheses linked to reconstructed AS-IS handoffs and controls — weaknesses to validate, not measured findings."
    >
      <WastesTab />
    </SceneFrame>
  );
}

export function AnalysisWhysScene() {
  return (
    <SceneFrame
      num="16"
      section="Process analysis"
      title="5 Whys: root-cause hypothesis"
      subtitle="The likely root cause is a process-control gap, not an individual failure."
    >
      <WhysTab />
    </SceneFrame>
  );
}

export function AnalysisMatrixScene() {
  return (
    <SceneFrame
      num="17"
      section="Process analysis"
      title="Impact × Effort: where to start"
      subtitle="Start with validation, ownership and overdue reminders — high impact, low effort."
    >
      <MatrixTab />
    </SceneFrame>
  );
}

export function AnalysisKpisScene() {
  return (
    <SceneFrame
      num="18"
      section="Process analysis"
      title="KPIs to measure before claiming"
      subtitle="Every measure needs a baseline before any improvement claim can be made."
    >
      <KpisTab />
    </SceneFrame>
  );
}

/* ------------------------------- Seven wastes ------------------------------- */

const WASTE_DURATIONS = SEVEN_WASTES.map(() => 2600);

function WastesTab() {
  const seq = useSequence({ durations: WASTE_DURATIONS });
  const index = Math.min(seq.step, SEVEN_WASTES.length - 1);
  const waste = SEVEN_WASTES[index];

  return (
    <div className="grid h-full grid-cols-12 gap-8">
      <section className="col-span-4 flex min-h-0 flex-col border-r border-ink/20 pr-6">
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-ink/25 pb-2">
          <h2 className="font-display text-[26px] font-semibold uppercase leading-none tracking-[0.005em] text-ink">
            Waste points to investigate
          </h2>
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
        <div className="flex min-h-0 flex-1 flex-col">
          {SEVEN_WASTES.map((w, i) => {
            const active = i === index;
            return (
              <button
                key={w.id}
                type="button"
                aria-pressed={active}
                onClick={() => seq.goTo(i)}
                className={cx(
                  'flex flex-1 items-center gap-3 border-b border-ink/15 px-2 text-left transition-colors last:border-b-0',
                  active ? 'border-l-2 border-l-red bg-red/[0.04]' : 'hover:bg-ink/[0.03]',
                )}
              >
                <span className={cx('w-7 shrink-0 font-mono text-[11px] font-semibold', active ? 'text-red' : 'text-ink-4')}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className={cx('font-display text-[25px] font-semibold uppercase leading-none tracking-[0.005em]', active ? 'text-ink' : 'text-ink-2')}>
                  {w.name}
                </span>
                <span className={cx('ml-auto font-mono text-[10px] uppercase tracking-[0.08em]', active ? 'text-red' : 'text-ink-4')}>
                  {w.process}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="col-span-8 flex min-h-0 flex-col">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={waste.id}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex min-h-0 flex-1 flex-col"
          >
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-ink/25 pb-3">
              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-red">
                  Waste hypothesis {index + 1} of 7
                </div>
                <h2 className="mt-1 font-display text-[49px] font-semibold uppercase leading-[0.86] tracking-[-0.01em] text-ink">
                  {waste.name}
                </h2>
              </div>
              <div className="pt-1 text-right font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.08em] text-ink-4">
                {waste.process}
                <br />
                Hypothesis · not observed
              </div>
            </div>

            <div className="mt-4 grid min-h-0 flex-1 grid-cols-12 gap-6">
              <div className="col-span-5 flex flex-col border border-ink/25 bg-paper-3 p-4">
                <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-ink-3">Mechanism</div>
                <div className="flex flex-1 items-center justify-center">
                  <WasteMini waste={waste} />
                </div>
              </div>
              <div className="col-span-7 flex min-h-0 flex-col">
                <div className="border-t-2 border-amber pt-2">
                  <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-amber">Possible manifestation</div>
                  <p className="mt-1.5 text-[20px] leading-[1.3] text-ink">{waste.manifestation}</p>
                </div>
                <div className="mt-5 border-t-2 border-mint pt-2">
                  <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-mint">Countermeasure direction</div>
                  <p className="mt-1.5 text-[20px] leading-[1.3] text-ink">{waste.countermeasure}</p>
                </div>
                <p className="mt-auto border-t border-ink/20 pt-2 text-[13.5px] leading-[1.38] text-ink-3">
                  <span className="font-semibold text-ink-2">Evidence link:</span> reconstructed AS-IS flow, manual handoffs and
                  control gaps. Treat as a question to validate with the process owner — not a measured finding.
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>
    </div>
  );
}

function WasteMini({ waste }: { waste: WasteItem }) {
  const stroke = '#565c53';
  const blue = '#456787';
  const amber = '#8b611d';
  const red = '#b23a24';
  const fontSans = "'Barlow', sans-serif";
  const fontMono = "'Azeret Mono Variable', monospace";

  const box = (x: number, y: number, w: number, h: number, label: string, hot?: boolean) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={w} height={h} rx={2} fill={hot ? '#eaf0f5' : '#f7f3eb'} stroke={hot ? blue : stroke} strokeWidth={hot ? 1.8 : 1.25} />
      <text x={x + w / 2} y={y + h / 2 + 3.5} textAnchor="middle" fill="#1c1f1b" fontSize="10" fontWeight="600" style={{ fontFamily: fontSans }}>
        {label}
      </text>
    </g>
  );
  const arrow = (x1: number, y: number, x2: number, dashed?: boolean, color = stroke) => (
    <g key={`${x1}-${x2}-${y}`}>
      <line x1={x1} y1={y} x2={x2 - 5} y2={y} stroke={color} strokeWidth="1.4" strokeDasharray={dashed ? '3 4' : undefined} />
      <path d={`M${x2 - 6} ${y - 3.5} L${x2} ${y} L${x2 - 6} ${y + 3.5} Z`} fill={color} />
    </g>
  );

  return (
    <svg viewBox="0 0 250 138" className="h-auto w-full max-w-[330px]" role="img" aria-label={`${waste.name} mechanism illustration`}>
      {waste.id === 'waiting' ? (
        <>
          {box(10, 44, 76, 36, 'Submit')}
          {arrow(90, 62, 152, true, red)}
          {box(156, 44, 82, 36, 'First reply', true)}
          <circle cx={121} cy={34} r={12} fill="#f7f3eb" stroke={red} strokeWidth="1.4" />
          <path d="M121 27v7l5 3" fill="none" stroke={red} strokeWidth="1.4" strokeLinecap="round" />
          <text x={125} y={102} textAnchor="middle" fill="#565c53" fontSize="9.5" style={{ fontFamily: fontMono }}>
            queue · no owner · no due date
          </text>
        </>
      ) : null}
      {waste.id === 'defects' ? (
        <>
          {box(14, 44, 78, 36, 'Inquiry')}
          {arrow(96, 62, 152, true, amber)}
          {box(158, 44, 78, 36, 'Rework', true)}
          <path d="M125 18 L140 44 H110 Z" fill="#f7f3eb" stroke={amber} strokeWidth="1.3" strokeLinejoin="round" />
          <text x={125} y={40} textAnchor="middle" fill={amber} fontSize="12" fontWeight="700">
            !
          </text>
          <text x={125} y={102} textAnchor="middle" fill="#565c53" fontSize="9.5" style={{ fontFamily: fontMono }}>
            missing field → clarification loop
          </text>
        </>
      ) : null}
      {waste.id === 'overprocessing' ? (
        <>
          <rect x={18} y={28} width={66} height={70} rx={2} fill="#efeae0" stroke={stroke} strokeWidth="1.2" />
          <rect x={32} y={20} width={66} height={70} rx={2} fill="#f2ede3" stroke={stroke} strokeWidth="1.2" />
          <rect x={46} y={12} width={66} height={70} rx={2} fill="#f7f3eb" stroke={blue} strokeWidth="1.4" />
          <text x={79} y={44} textAnchor="middle" fill="#1c1f1b" fontSize="9.5" fontWeight="600" style={{ fontFamily: fontSans }}>
            same details
          </text>
          <text x={79} y={58} textAnchor="middle" fill="#565c53" fontSize="9" style={{ fontFamily: fontMono }}>
            copied ×3
          </text>
          <g stroke={amber} strokeWidth="1.4" strokeLinecap="round">
            <path d="M150 32h76M150 52h76M150 72h76" />
          </g>
          <text x={188} y={102} textAnchor="middle" fill="#565c53" fontSize="9.5" style={{ fontFamily: fontMono }}>
            re-keying &amp; re-checking
          </text>
        </>
      ) : null}
      {waste.id === 'motion' ? (
        <>
          {box(10, 22, 58, 32, 'Inbox')}
          {box(10, 84, 58, 32, 'Forms')}
          {box(176, 22, 62, 32, 'Files')}
          {box(176, 84, 62, 32, 'Queue')}
          <circle cx={112} cy={68} r={16} fill="#f7f3eb" stroke={blue} strokeWidth="1.4" />
          <text x={112} y={72} textAnchor="middle" fill={blue} fontSize="11" fontWeight="700" style={{ fontFamily: fontSans }}>
            ?
          </text>
          <g fill="none" stroke={amber} strokeWidth="1.25" strokeDasharray="3 4">
            <path d="M72 38 C 96 34, 104 46, 112 52" />
            <path d="M72 100 C 96 104, 104 90, 112 84" />
            <path d="M172 38 C 146 34, 124 48, 112 52" />
            <path d="M172 100 C 146 104, 124 88, 112 84" />
          </g>
          <text x={125} y={126} textAnchor="middle" fill="#565c53" fontSize="9.5" style={{ fontFamily: fontMono }}>
            searching for lead context
          </text>
        </>
      ) : null}
      {waste.id === 'handoffs' ? (
        <>
          {box(8, 42, 78, 38, 'Marketing')}
          {box(164, 42, 78, 38, 'Sales', true)}
          <line x1={90} y1={54} x2={160} y2={54} stroke={amber} strokeWidth="1.4" strokeDasharray="4 4" />
          <line x1={160} y1={68} x2={90} y2={68} stroke={amber} strokeWidth="1.4" strokeDasharray="4 4" />
          <path d="M160 50 166 54 160 58Z" fill={amber} />
          <path d="M90 64 84 68 90 72Z" fill={amber} />
          <text x={125} y={34} textAnchor="middle" fill={amber} fontSize="9.5" style={{ fontFamily: fontMono }}>
            owner?
          </text>
          <text x={125} y={104} textAnchor="middle" fill="#565c53" fontSize="9.5" style={{ fontFamily: fontMono }}>
            unclear responsibility between teams
          </text>
        </>
      ) : null}
      {waste.id === 'inventory' ? (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={30 + i * 38}
              y={96 - i * 13}
              width={28}
              height={22 + i * 13}
              rx={1}
              fill={i === 4 ? '#f4ead2' : '#f7f3eb'}
              stroke={i === 4 ? amber : stroke}
              strokeWidth="1.2"
            />
          ))}
          <text x={125} y={26} textAnchor="middle" fill="#565c53" fontSize="9.5" style={{ fontFamily: fontMono }}>
            unworked leads pile up over time
          </text>
          <text x={125} y={128} textAnchor="middle" fill={amber} fontSize="9.5" style={{ fontFamily: fontMono }}>
            ageing without a next action
          </text>
        </>
      ) : null}
      {waste.id === 'talent' ? (
        <>
          <circle cx={56} cy={44} r={14} fill="#f7f3eb" stroke={stroke} strokeWidth="1.3" />
          <path d="M32 92c2-18 12-26 24-26s22 8 24 26" fill="#f7f3eb" stroke={stroke} strokeWidth="1.3" />
          <circle cx={194} cy={44} r={14} fill="#eaf0f5" stroke={blue} strokeWidth="1.3" />
          <rect x={174} y={72} width={40} height={22} rx={2} fill="#f7f3eb" stroke={blue} strokeWidth="1.2" />
          <text x={194} y={87} textAnchor="middle" fill={blue} fontSize="9.5" fontWeight="600" style={{ fontFamily: fontMono }}>
            RULES
          </text>
          <text x={112} y={86} textAnchor="middle" fill={amber} fontSize="9.5" style={{ fontFamily: fontMono }}>
            repetitive work →
          </text>
          <text x={112} y={100} textAnchor="middle" fill="#565c53" fontSize="9.5" style={{ fontFamily: fontMono }}>
            automate · keep judgement
          </text>
        </>
      ) : null}
    </svg>
  );
}

/* --------------------------------- 5 Whys --------------------------------- */

const WHY_DURATIONS = FIVE_WHYS.map(() => 2100);

function WhysTab() {
  const seq = useSequence({ durations: WHY_DURATIONS });
  const { reducedMotion } = usePresentation();
  const reveal = reducedMotion ? FIVE_WHYS.length : Math.min(seq.count - seq.step, FIVE_WHYS.length);

  return (
    <div className="grid h-full grid-cols-12 gap-8">
      <section className="col-span-8 flex min-h-0 flex-col border-r border-ink/20 pr-8">
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-ink/25 pb-2">
          <div>
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-blue">Root-cause hypothesis chain</div>
            <h2 className="mt-1 font-display text-[34px] font-semibold uppercase leading-[0.94] tracking-[0.005em] text-ink">
              Why might a valid lead miss timely follow-up?
            </h2>
          </div>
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

        <div className="flex min-h-0 flex-1 flex-col justify-between pt-2">
          {FIVE_WHYS.map((w, i) => {
            const shown = i < reveal || seq.step >= seq.count;
            return (
              <div key={w.level} className="flex min-h-0 flex-1 items-stretch gap-4 border-b border-ink/15 last:border-b-0">
                <div className="flex w-11 shrink-0 flex-col items-center pt-2">
                  <motion.span
                    initial={false}
                    animate={{ opacity: shown ? 1 : 0.3 }}
                    transition={{ duration: reducedMotion ? 0 : 0.4, delay: reducedMotion ? 0 : i * 0.08 }}
                    className={cx(
                      'grid h-9 w-9 place-items-center rounded-full border-2 font-mono text-[11px] font-bold',
                      i === FIVE_WHYS.length - 1 ? 'border-red text-red' : 'border-blue text-blue',
                    )}
                  >
                    W{i + 1}
                  </motion.span>
                  {i < FIVE_WHYS.length - 1 ? <span className="my-1 w-px flex-1 bg-ink/25" /> : null}
                </div>
                <motion.div
                  initial={false}
                  animate={{ opacity: shown ? 1 : 0.28, y: shown ? 0 : 8 }}
                  transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : i * 0.08 }}
                  className="flex min-h-0 flex-1 flex-col justify-center py-2"
                >
                  <div className="text-[13.5px] leading-snug text-ink-3">{w.question}</div>
                  <div className="mt-0.5 text-[19px] font-medium leading-[1.25] text-ink">{w.cause}</div>
                </motion.div>
              </div>
            );
          })}
        </div>

        <p className="mt-1 shrink-0 border-t border-ink/20 pt-2 text-[13px] leading-[1.38] text-ink-3">
          {ROOT_CAUSE.caveat}. Validate each link with a process walkthrough before treating it as a cause.
        </p>
      </section>

      <aside className="col-span-4 flex min-h-0 flex-col">
        <motion.div
          initial={false}
          animate={{ opacity: reveal >= FIVE_WHYS.length || seq.step >= seq.count ? 1 : 0.4 }}
          transition={{ duration: reducedMotion ? 0 : 0.55 }}
          className="flex flex-1 flex-col border-t-2 border-red pt-3"
        >
          <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-red">Root-cause hypothesis</div>
          <h3 className="mt-2 font-display text-[38px] font-semibold uppercase leading-[0.9] tracking-[0.005em] text-ink">
            A process-control gap, not an individual failure.
          </h3>
          <p className="mt-3 text-[17px] leading-[1.4] text-ink-2">{ROOT_CAUSE.conclusion}</p>
          <div className="mt-4 border-t border-ink/20 pt-3">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-3">What the redesign must add</div>
            <p className="mt-1 text-[15px] leading-[1.4] text-ink-2">
              Standard capture · explicit owner · recorded next action · exception monitoring
            </p>
          </div>
        </motion.div>

        <div className="mt-5 shrink-0 border-t border-ink/25 pt-3">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-3">Scenario used</div>
          <p className="mt-1 text-[15px] leading-[1.38] text-ink-2">{ROOT_CAUSE.problem}</p>
          <p className="mt-1.5 text-[13px] leading-[1.38] text-ink-3">
            A hypothetical failure scenario to structure discovery — not a documented incident at Casio.
          </p>
        </div>
      </aside>
    </div>
  );
}

/* ----------------------------- Impact × Effort ----------------------------- */

const PRIORITY_TONE: Record<string, { dot: string; text: string }> = {
  '1 · Quick win': { dot: '#456787', text: 'text-blue' },
  '2 · Build next': { dot: '#675a7a', text: 'text-violet' },
  '3 · Defer': { dot: '#8b611d', text: 'text-amber' },
};

const PX = { left: 58, right: 536, top: 20, bottom: 312 };
const toX = (effort: number) => PX.left + (effort / 100) * (PX.right - PX.left);
const toY = (impact: number) => PX.bottom - (impact / 100) * (PX.bottom - PX.top);

function MatrixTab() {
  const [selectedId, setSelectedId] = useState<string>('validation');
  const selected = useMemo(
    () => MATRIX_ITEMS.find((m) => m.id === selectedId) ?? MATRIX_ITEMS[0],
    [selectedId],
  );
  const { playCue } = usePresentation();
  const st = PRIORITY_TONE[selected.priority];

  return (
    <div className="grid h-full grid-cols-12 gap-8">
      <section className="col-span-8 flex min-h-0 flex-col border-r border-ink/20 pr-8">
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-ink/25 pb-2">
          <div>
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-blue">Qualitative prioritisation</div>
            <h2 className="mt-1 font-display text-[33px] font-semibold uppercase leading-[0.94] tracking-[0.005em] text-ink">
              Where to start, what to build next, what to defer
            </h2>
          </div>
          <div className="flex shrink-0 flex-col gap-1 pt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-3">
            {Object.entries(PRIORITY_TONE).map(([label, tone]) => (
              <span key={label} className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full" style={{ background: tone.dot }} />
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-2 min-h-0 flex-1">
          <svg viewBox="0 0 560 360" className="h-full w-full" role="img" aria-label="Impact versus effort matrix of proposed improvements">
            <rect x={PX.left} y={PX.top} width={(PX.right - PX.left) * 0.5} height={(PX.bottom - PX.top) * 0.52} fill="rgba(69,103,135,0.07)" />
            <rect x={PX.left + (PX.right - PX.left) * 0.5} y={PX.top} width={(PX.right - PX.left) * 0.5} height={(PX.bottom - PX.top) * 0.6} fill="rgba(103,90,122,0.06)" />
            <rect x={PX.left + (PX.right - PX.left) * 0.5} y={PX.top + (PX.bottom - PX.top) * 0.6} width={(PX.right - PX.left) * 0.5} height={(PX.bottom - PX.top) * 0.4} fill="rgba(139,97,29,0.06)" />

            {[0.25, 0.5, 0.75].map((f) => (
              <g key={f}>
                <line x1={PX.left + (PX.right - PX.left) * f} y1={PX.top} x2={PX.left + (PX.right - PX.left) * f} y2={PX.bottom} stroke="rgba(28,31,27,0.2)" strokeDasharray="3 5" />
                <line x1={PX.left} y1={PX.bottom - (PX.bottom - PX.top) * f} x2={PX.right} y2={PX.bottom - (PX.bottom - PX.top) * f} stroke="rgba(28,31,27,0.2)" strokeDasharray="3 5" />
              </g>
            ))}
            <line x1={PX.left} y1={PX.bottom} x2={PX.right} y2={PX.bottom} stroke="#1c1f1b" strokeWidth="1.4" />
            <line x1={PX.left} y1={PX.top} x2={PX.left} y2={PX.bottom} stroke="#1c1f1b" strokeWidth="1.4" />

            <text x={(PX.left + PX.right) / 2} y={350} textAnchor="middle" fill="#343933" fontSize="11" fontWeight="600" style={{ fontFamily: "'Azeret Mono Variable', monospace" }}>
              EFFORT →
            </text>
            <text x={16} y={(PX.top + PX.bottom) / 2} textAnchor="middle" transform={`rotate(-90 16 ${(PX.top + PX.bottom) / 2})`} fill="#343933" fontSize="11" fontWeight="600" style={{ fontFamily: "'Azeret Mono Variable', monospace" }}>
              IMPACT →
            </text>
            <text x={PX.left + 8} y={PX.top + 16} fill="#456787" fontSize="10" fontWeight="600" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              QUICK WINS
            </text>
            <text x={PX.right - 8} y={PX.top + 16} textAnchor="end" fill="#675a7a" fontSize="10" fontWeight="600" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              BUILD NEXT
            </text>
            <text x={PX.right - 8} y={PX.bottom - 10} textAnchor="end" fill="#8b611d" fontSize="10" fontWeight="600" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              DEFER
            </text>

            {MATRIX_ITEMS.map((m) => {
              const active = m.id === selectedId;
              const tone = PRIORITY_TONE[m.priority];
              const x = toX(m.effort);
              const y = toY(m.impact);
              return (
                <g
                  key={m.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${m.label}: impact ${m.impactLabel}, effort ${m.effortLabel}, ${m.priority}`}
                  onClick={() => {
                    setSelectedId(m.id);
                    playCue('tick');
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(m.id);
                    }
                  }}
                  className="cursor-pointer outline-none focus-visible:[&>circle]:stroke-white"
                >
                  {active ? <circle cx={x} cy={y} r={24} fill={tone.dot} opacity="0.12" /> : null}
                  <circle cx={x} cy={y} r={active ? 11 : 7.5} fill="#efeae0" stroke={tone.dot} strokeWidth={active ? 3 : 2} />
                  <circle cx={x} cy={y} r={active ? 3.5 : 2.3} fill={tone.dot} />
                  <text
                    x={x + (m.effort > 76 ? -18 : 18)}
                    y={y + (m.id === 'owner' ? -16 : m.id === 'reminders' ? 26 : 4)}
                    textAnchor={m.effort > 76 ? 'end' : 'start'}
                    fill={active ? '#1c1f1b' : '#343933'}
                    fontSize="11.5"
                    fontWeight={active ? 700 : 500}
                    style={{ fontFamily: "'Barlow', sans-serif" }}
                  >
                    {m.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <p className="mt-2 shrink-0 border-t border-ink/20 pt-2 text-[13px] leading-[1.38] text-ink-3">
          Impact and effort are qualitative planning judgements — not financial estimates or measured values. Select a point.
        </p>
      </section>

      <aside className="col-span-4 flex min-h-0 flex-col">
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-ink/25 pb-2">
          <span className={cx('font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em]', st.text)}>{selected.priority}</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-4">Selected item</span>
        </div>
        <h2 className="mt-3 font-display text-[37px] font-semibold uppercase leading-[0.9] tracking-[0.005em] text-ink">{selected.label}</h2>

        <div className="mt-4 grid grid-cols-2 gap-5 border-t border-ink/20 pt-3">
          <div>
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-3">Impact</div>
            <div className="mt-0.5 font-display text-[29px] font-semibold uppercase leading-none text-ink">{selected.impactLabel}</div>
            <div className="mt-2 h-1 bg-ink/10">
              <div className="h-full" style={{ width: `${selected.impact}%`, background: st.dot }} />
            </div>
          </div>
          <div>
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-3">Effort</div>
            <div className="mt-0.5 font-display text-[29px] font-semibold uppercase leading-none text-ink">{selected.effortLabel}</div>
            <div className="mt-2 h-1 bg-ink/10">
              <div className="h-full opacity-70" style={{ width: `${selected.effort}%`, background: st.dot }} />
            </div>
          </div>
        </div>

        <div className="mt-4 border-t border-ink/20 pt-3">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-3">Why this placement</div>
          <p className="mt-1.5 text-[16px] leading-[1.4] text-ink-2">{selected.reason}</p>
        </div>

        <p className="mt-3 border-l-2 border-amber pl-3 text-[13px] leading-[1.38] text-ink-3">
          Ratings are qualitative planning judgements to revisit once real process data is available.
        </p>

        <div className="mt-auto pt-4">
          <div className="mb-2 border-t border-ink/20 pt-2 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-3">
            All proposed improvements
          </div>
          <div className="flex flex-col">
            {MATRIX_ITEMS.map((m) => {
              const active = m.id === selectedId;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedId(m.id)}
                  className={cx(
                    'flex items-center justify-between gap-2 border-b border-ink/10 py-1.5 text-left text-[13.5px] transition-colors last:border-b-0',
                    active ? 'font-semibold text-ink' : 'text-ink-3 hover:text-ink',
                  )}
                >
                  <span className="truncate">{m.label}</span>
                  <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: PRIORITY_TONE[m.priority].dot }} />
                </button>
              );
            })}
          </div>
        </div>
      </aside>
    </div>
  );
}

/* ---------------------------------- KPIs ---------------------------------- */

function KpisTab() {
  const [active, setActive] = useState<string>('capture-completion');
  const current = PROPOSED_KPIS.find((k) => k.id === active) ?? PROPOSED_KPIS[0];

  return (
    <div className="flex h-full flex-col">
      <div className="grid shrink-0 grid-cols-[76px_240px_minmax(0,1fr)_260px_160px] gap-4 border-b border-ink/25 pb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-3">
        <span>Process</span>
        <span>Measure</span>
        <span>Definition</span>
        <span>Source</span>
        <span>Baseline</span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col">
        {PROPOSED_KPIS.map((kpi) => {
          const on = kpi.id === active;
          const processTone = kpi.process === 'BP-01' ? 'border-l-blue text-blue' : 'border-l-violet text-violet';
          return (
            <button
              key={kpi.id}
              type="button"
              onClick={() => setActive(kpi.id)}
              onMouseEnter={() => setActive(kpi.id)}
              className={cx(
                'grid flex-1 grid-cols-[76px_240px_minmax(0,1fr)_260px_160px] items-start gap-4 border-b border-l-2 border-b-ink/15 px-2 py-2.5 text-left transition-colors last:border-b-0',
                on ? 'border-l-red bg-red/[0.04]' : 'border-l-transparent hover:bg-ink/[0.03]',
              )}
            >
              <span className={cx('font-mono text-[11px] font-semibold uppercase tracking-[0.08em]', processTone.split(' ')[1])}>
                {kpi.process}
              </span>
              <span className={cx('font-display text-[21px] font-semibold uppercase leading-[0.98]', on ? 'text-ink' : 'text-ink-2')}>
                {kpi.name}
              </span>
              <span className="text-[13.5px] leading-[1.36] text-ink-2">{kpi.definition}</span>
              <span className="text-[13px] leading-[1.36] text-ink-3">{kpi.source}</span>
              <span className="font-mono text-[10.5px] font-semibold uppercase leading-[1.3] tracking-[0.06em] text-amber">
                No baseline available
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-2 flex shrink-0 items-start justify-between gap-6 border-t border-amber/40 pt-2.5">
        <p className="text-[14.5px] leading-[1.38] text-ink-2">
          <span className="font-semibold text-ink">Measure before claiming:</span> each definition needs a baseline from an authorised business or a controlled prototype test. No Casio baseline values are available.
        </p>
        <div className="shrink-0 text-right font-mono text-[10px] uppercase tracking-[0.08em] text-ink-4">
          Inspecting · <span className="text-ink-2">{current.name}</span>
        </div>
      </div>
    </div>
  );
}
