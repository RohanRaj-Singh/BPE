import { useMemo, useState, type KeyboardEvent, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SceneFrame, Stepper, cx } from '../components/ui';
import {
  ARCH_EDGES,
  ARCH_NODE_MAP,
  ARCH_NODES,
  ARCH_TIMELINE,
  type ArchEdge,
  type ArchEdgeTone,
  type ArchNode,
  type ArchWorkflow,
} from '../content/architecture';
import { useSequence } from '../lib/useSequence';
import { usePresentation } from '../state/PresentationContext';

const TONE_HEX: Record<string, string> = {
  cyan: '#456787',
  violet: '#675a7a',
  amber: '#8b611d',
  rose: '#b23a24',
  mint: '#3b6b51',
  electric: '#33526c',
};

const EDGE_HEX: Record<ArchEdgeTone, string> = {
  main: '#456787',
  amber: '#8b611d',
  rose: '#b23a24',
  mint: '#3b6b51',
};

const EDGE_LABELS: Record<string, { x: number; y: number; anchor: 'start' | 'middle' | 'end' }> = {
  e7: { x: 552, y: 264, anchor: 'end' },
  e8: { x: 744, y: 268, anchor: 'start' },
  e9: { x: 892, y: 252, anchor: 'start' },
  e12: { x: 709, y: 558, anchor: 'middle' },
};

const VIEWBOX: Record<ArchWorkflow, string> = {
  intake: '0 70 1180 360',
  monitor: '0 470 1180 190',
};

function edgeD(edge: ArchEdge): string {
  return `M${edge.points.map((p) => `${p[0]} ${p[1]}`).join(' L ')}`;
}

function wrapLabel(label: string, maxChars: number): string[] {
  if (label.length <= maxChars) return [label];
  const words = label.split(' ');
  if (words.length < 2) return [label];
  let best: [string, string] | null = null;
  let bestMax = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(' ');
    const b = words.slice(i).join(' ');
    const m = Math.max(a.length, b.length);
    if (m < bestMax) {
      bestMax = m;
      best = [a, b];
    }
  }
  return best ? [best[0], best[1]] : [label];
}

export function ArchitectureIntakeScene() {
  return (
    <ArchitectureWorkflowScene
      num="22"
      focus="intake"
      title="Workflow A — BP-01 lead intake"
      subtitle="Website form → webhook → validate & score → duplicate & consent gates → Sheets → human reviewer."
      status="Prototype · internal reviewer notification only"
    />
  );
}

export function ArchitectureMonitorScene() {
  return (
    <ArchitectureWorkflowScene
      num="23"
      focus="monitor"
      title="Workflow B — BP-02 daily monitor"
      subtitle="A separate scheduled workflow reads Follow_Up_Queue, flags overdue items and alerts the owner."
      status="Separate workflow · daily schedule trigger"
    />
  );
}

export function InsideAutomationScene() {
  const [focus, setFocus] = useState<ArchWorkflow>('intake');
  const { playCue } = usePresentation();
  const switchFocus = (next: ArchWorkflow) => {
    if (next === focus) return;
    playCue('tick');
    setFocus(next);
  };
  const tabs: { key: ArchWorkflow; label: string }[] = [
    { key: 'intake', label: 'A · BP-01 lead intake' },
    { key: 'monitor', label: 'B · BP-02 daily monitor' },
  ];
  return (
    <ArchitectureWorkflowScene
      key={focus}
      num="11"
      focus={focus}
      title="Inside the automation workflow"
      subtitle="Select nodes to inspect validation, duplicate detection, consent gating, priority scoring, Sheets storage, reviewer notices, monitoring and error recovery."
      status={focus === 'intake' ? 'BP-01 intake · n8n prototype specification' : 'BP-02 monitor · separate daily schedule'}
      tabs={
        <div className="flex items-center gap-1.5" role="group" aria-label="Select automation workflow">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              aria-pressed={focus === tab.key}
              onClick={() => switchFocus(tab.key)}
              className={
                focus === tab.key
                  ? 'rounded-[2px] border border-ink bg-ink px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.05em] text-paper'
                  : 'rounded-[2px] border border-ink/30 px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.05em] text-ink-2 transition hover:border-ink'
              }
            >
              {tab.label}
            </button>
          ))}
        </div>
      }
    />
  );
}

function ArchitectureWorkflowScene({
  num,
  focus,
  title,
  subtitle,
  status,
  tabs,
}: {
  num: string;
  focus: ArchWorkflow;
  title: string;
  subtitle: string;
  status: string;
  tabs?: ReactNode;
}) {
  const { reducedMotion, playCue } = usePresentation();
  const timeline = useMemo(() => ARCH_TIMELINE.filter((t) => t.workflow === focus), [focus]);
  const durations = useMemo(() => timeline.map((t) => t.duration), [timeline]);
  const seq = useSequence({ durations });
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const displayStep = reducedMotion ? seq.count : seq.step;
  const activatedCount = reducedMotion ? timeline.length : Math.min(seq.step + 1, timeline.length);
  const activatedIds = useMemo(
    () => new Set(timeline.slice(0, activatedCount).map((t) => t.nodeId)),
    [activatedCount, timeline],
  );
  const latestId = useMemo(() => {
    if (reducedMotion) return null;
    return timeline[Math.max(0, activatedCount - 1)]?.nodeId ?? null;
  }, [activatedCount, reducedMotion, timeline]);

  const animating = seq.running && !seq.pausedGlobal && !reducedMotion && latestId !== null;
  const selected = selectedId ? ARCH_NODE_MAP[selectedId] ?? null : null;
  const allActivated = activatedCount >= timeline.length;

  const nodes = useMemo(() => ARCH_NODES.filter((n) => n.workflow === focus), [focus]);
  const edges = useMemo(() => ARCH_EDGES.filter((e) => e.workflow === focus), [focus]);

  const selectNode = (id: string) => {
    if (!ARCH_NODE_MAP[id]) return;
    setSelectedId(id);
    playCue('tick');
  };

  return (
    <SceneFrame
      num={num}
      section="Automation"
      title={title}
      subtitle={subtitle}
      right={<span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-amber">{status}</span>}
    >
      <div className="flex h-full flex-col gap-3">
        <div className="flex shrink-0 items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            {tabs}
            <span className="hidden truncate font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-4 lg:inline">
              Select any node to inspect it · {reducedMotion ? 'all nodes shown' : `activation ${Math.min(displayStep + 1, timeline.length)} / ${timeline.length}`}
            </span>
          </div>
          <Stepper
            step={displayStep}
            count={seq.count}
            running={seq.running}
            onPrev={seq.prev}
            onNext={seq.next}
            onToggle={seq.toggle}
            onRestart={seq.restart}
          />
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-12 gap-7">
          {/* Drawing canvas */}
          <section className="col-span-8 flex min-h-0 flex-col border border-ink/25 bg-paper-3">
            <div className="flex shrink-0 items-center justify-between border-b border-ink/15 px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-3">
              <span>{focus === 'intake' ? 'Workflow A · BP-01 intake drawing' : 'Workflow B · BP-02 monitor drawing'}</span>
              <span>{focus === 'intake' ? 'webhook-triggered' : 'daily schedule'}</span>
            </div>
            <div className="draft-dots relative min-h-0 flex-1 p-2">
              <svg
                viewBox={VIEWBOX[focus]}
                className="h-full w-full"
                preserveAspectRatio="xMidYMid meet"
                role="group"
                aria-label={`${focus === 'intake' ? 'Workflow A' : 'Workflow B'} architecture canvas`}
              >
                <defs>
                  {(['main', 'amber', 'rose'] as ArchEdgeTone[]).map((tone) => (
                    <marker
                      key={tone}
                      id={`arch-arrow-${focus}-${tone}`}
                      viewBox="0 0 12 12"
                      refX="9.5"
                      refY="6"
                      markerWidth="8"
                      markerHeight="8"
                      orient="auto-start-reverse"
                    >
                      <path d="M1 1.5 10 6 1 10.5Z" fill={EDGE_HEX[tone]} />
                    </marker>
                  ))}
                  <marker id={`arch-arrow-${focus}-hot`} viewBox="0 0 12 12" refX="9.5" refY="6" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
                    <path d="M1 1.5 10 6 1 10.5Z" fill="#b23a24" />
                  </marker>
                </defs>

                {focus === 'intake' ? (
                  <ZoneFrame
                    x={36}
                    y={88}
                    w={1108}
                    h={322}
                    tag="Workflow A · BP-01 lead intake"
                    meta="webhook-triggered · synchronous intake"
                    tone="#456787"
                  />
                ) : (
                  <ZoneFrame
                    x={64}
                    y={500}
                    w={1084}
                    h={128}
                    tag="Workflow B · BP-02 daily follow-up monitor"
                    meta="separate workflow · daily schedule trigger"
                    tone="#675a7a"
                  />
                )}

                {/* Connectors */}
                {edges.map((edge) => {
                  const fromOn = activatedIds.has(edge.from);
                  const toOn = activatedIds.has(edge.to);
                  const hot = animating && edge.to === latestId;
                  const branch = edge.tone !== 'main';
                  const labelPos = EDGE_LABELS[edge.id];
                  const opacity = hot ? 1 : fromOn && toOn ? 0.9 : fromOn ? 0.36 : 0.16;
                  const color = hot ? '#b23a24' : EDGE_HEX[edge.tone];
                  return (
                    <g key={edge.id} style={{ transition: 'opacity 350ms ease' }} opacity={opacity}>
                      <path
                        d={edgeD(edge)}
                        fill="none"
                        stroke={color}
                        strokeWidth={hot ? 2.4 : 1.5}
                        strokeDasharray={branch ? '7 6' : undefined}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        markerEnd={hot ? `url(#arch-arrow-${focus}-hot)` : `url(#arch-arrow-${focus}-${edge.tone})`}
                      />
                      {edge.label && labelPos ? (
                        <text
                          x={labelPos.x}
                          y={labelPos.y}
                          textAnchor={labelPos.anchor}
                          fill={hot ? '#8f2e1c' : color}
                          fontSize="9.5"
                          fontWeight="600"
                          paintOrder="stroke"
                          stroke="#f7f3eb"
                          strokeWidth="3.5"
                          strokeLinejoin="round"
                          style={{ fontFamily: "'Barlow', sans-serif" }}
                        >
                          {edge.label}
                        </text>
                      ) : null}
                    </g>
                  );
                })}

                {/* Moving data packets on connectors entering the newly activated node */}
                {animating && latestId
                  ? edges
                      .filter((e) => e.to === latestId)
                      .map((edge) => (
                        <circle key={`packet-${edge.id}`} r="5" fill={edge.tone === 'main' ? '#456787' : EDGE_HEX[edge.tone]}>
                          <animateMotion dur="0.85s" repeatCount="indefinite" path={edgeD(edge)} />
                        </circle>
                      ))
                  : null}

                {/* Nodes */}
                {nodes.map((node) => {
                  const active = activatedIds.has(node.id);
                  const hot = animating && node.id === latestId;
                  const opacity = active ? 1 : 0.3;
                  return (
                    <ArchNodeShape
                      key={node.id}
                      node={node}
                      opacity={opacity}
                      hot={hot}
                      selected={selectedId === node.id}
                      onSelect={() => selectNode(node.id)}
                    />
                  );
                })}
              </svg>
            </div>
          </section>

          {/* Inspector */}
          <aside className="col-span-4 flex min-h-0 flex-col border-l border-ink/25 pl-6">
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-ink/25 pb-2">
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink-3">
                {selected ? 'Node inspector' : 'Workflow overview'}
              </span>
              {selected ? (
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="rounded-[2px] border border-ink/30 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-3 transition hover:border-ink hover:text-ink"
                >
                  Overview
                </button>
              ) : (
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-4">
                  {allActivated ? 'Run complete' : animating ? 'Running' : 'Paused'}
                </span>
              )}
            </div>

            <div className="scroll-thin min-h-0 flex-1 overflow-y-auto pr-1">
              <AnimatePresence mode="wait" initial={false}>
                {selected ? (
                  <motion.div
                    key={selected.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col gap-3 pt-3"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em]"
                          style={{ color: TONE_HEX[selected.tone ?? 'cyan'] }}
                        >
                          {selected.kindLabel}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-4">
                          {selected.workflow === 'intake' ? 'BP-01' : 'BP-02'}
                        </span>
                      </div>
                      <h2 className="mt-1.5 font-display text-[32px] font-semibold uppercase leading-[0.9] tracking-[0.005em] text-ink">
                        {selected.label}
                      </h2>
                      <div className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.06em] text-ink-3">{selected.sub}</div>
                    </div>

                    <InfoBlock label="What it does" tone="cyan" text={selected.details.does} />
                    <InfoBlock label="Receives" tone="neutral" text={selected.details.receives} />
                    <InfoBlock label="Decides" tone="amber" text={selected.details.decides} />
                    <InfoBlock label="Outputs" tone="mint" text={selected.details.outputs} />

                    <div className="border-t border-ink/20 pt-2.5">
                      <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-3">Implementation in n8n</div>
                      <p className="mt-1 font-mono text-[12px] leading-[1.5] text-ink-2">{selected.details.implementation}</p>
                    </div>

                    {selected.details.caution ? (
                      <div className="border-l-2 border-red pl-3">
                        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-red">Guardrail / caution</div>
                        <p className="mt-1 text-[14px] leading-[1.38] text-ink-2">{selected.details.caution}</p>
                      </div>
                    ) : null}
                  </motion.div>
                ) : (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col gap-4 pt-3"
                  >
                    <p className="text-[17px] leading-[1.4] text-ink-2">
                      Select any node on the drawing to inspect what it does, receives, decides and outputs.
                    </p>

                    <div className="border-t border-ink/20 pt-2.5">
                      <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-3">
                        Nodes in this workflow
                      </div>
                      <div className="mt-1.5 grid grid-cols-2 gap-x-4">
                        {nodes.map((n) => {
                          const on = activatedIds.has(n.id);
                          return (
                            <button
                              key={n.id}
                              type="button"
                              onClick={() => selectNode(n.id)}
                              className="flex min-w-0 items-center gap-2 border-b border-ink/10 py-1 text-left transition hover:text-ink"
                            >
                              <span
                                className="h-2 w-2 shrink-0 rounded-full"
                                style={{ background: TONE_HEX[n.tone ?? 'cyan'], opacity: on ? 1 : 0.35 }}
                              />
                              <span className="truncate text-[13px] text-ink-2">{n.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="border-t border-ink/20 pt-2.5">
                      <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-3">
                        Reading the drawing
                      </div>
                      <div className="mt-2 flex flex-col gap-1.5 text-[13px] text-ink-2">
                        <span className="flex items-center gap-2">
                          <span className="h-0.5 w-6" style={{ background: EDGE_HEX.main }} /> Main flow
                        </span>
                        <span className="flex items-center gap-2">
                          <span className="h-0.5 w-6" style={{ background: EDGE_HEX.amber }} /> Review / exception branch
                        </span>
                        <span className="flex items-center gap-2">
                          <span className="h-0.5 w-6" style={{ background: EDGE_HEX.rose }} /> Suppression branch
                        </span>
                      </div>
                    </div>

                    <div className="border-l-2 border-mint pl-3">
                      <p className="text-[13.5px] leading-[1.38] text-ink-2">
                        <span className="font-semibold text-ink">Boundary:</span> this describes the group’s own prototype. Gmail is internal reviewer notification only; no customer marketing is sent.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </aside>
        </div>
      </div>
    </SceneFrame>
  );
}

/* ------------------------------ Sub-components ------------------------------ */

function ZoneFrame({
  x,
  y,
  w,
  h,
  tag,
  meta,
  tone,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  tag: string;
  meta: string;
  tone: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={2} fill="none" stroke="rgba(28,31,27,0.3)" strokeDasharray="5 7" />
      <rect x={x + 14} y={y + 13} width={7} height={7} fill={tone} />
      <text
        x={x + 30}
        y={y + 22}
        fill={tone}
        fontSize="11.5"
        fontWeight="700"
        letterSpacing="0.06em"
        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
      >
        {tag.toUpperCase()}
      </text>
      <text
        x={x + w - 18}
        y={y + 22}
        textAnchor="end"
        fill="#6f746a"
        fontSize="9.5"
        letterSpacing="0.04em"
        style={{ fontFamily: "'Azeret Mono Variable', monospace" }}
      >
        {meta}
      </text>
    </g>
  );
}

function ArchNodeShape({
  node,
  opacity,
  hot,
  selected,
  onSelect,
}: {
  node: ArchNode;
  opacity: number;
  hot: boolean;
  selected: boolean;
  onSelect: () => void;
}) {
  const baseHex = TONE_HEX[node.tone ?? 'cyan'];
  const stroke = selected || hot ? '#b23a24' : baseHex;
  const { x, y, w, h } = node;
  const cx = x + w / 2;
  const cy = y + h / 2;
  const diamond = node.shape === 'diamond';
  const label =
    node.id === 'm-overdue' ? ['Overdue?'] : wrapLabel(node.label, w <= 130 ? 13 : w <= 152 ? 17 : 24);
  const subMax = diamond ? 22 : Math.floor((w - 22) / 5.05);

  const keyHandler = (e: KeyboardEvent<SVGGElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect();
    }
  };

  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`${node.label} — ${node.kindLabel}. Activate for details.`}
      aria-pressed={selected}
      onClick={onSelect}
      onKeyDown={keyHandler}
      className="cursor-pointer outline-none"
      style={{ opacity, transition: 'opacity 400ms ease' }}
    >
      {diamond ? (
        <>
          <path
            d={`M${cx} ${y} L${x + w} ${cy} L${cx} ${y + h} L${x} ${cy} Z`}
            fill={selected ? '#f4ead2' : '#f7f3eb'}
            stroke={stroke}
            strokeWidth={selected || hot ? 2.2 : 1.5}
          />
          {selected ? (
            <path
              d={`M${cx} ${y - 6} L${x + w + 6} ${cy} L${cx} ${y + h + 6} L${x - 6} ${cy} Z`}
              fill="none"
              stroke="#b23a24"
              strokeWidth="1.1"
              strokeDasharray="4 4"
            />
          ) : null}
          <text x={cx} y={cy - 5} textAnchor="middle" fill="#1c1f1b" fontSize="13.5" fontWeight="600" style={{ fontFamily: "'Barlow', sans-serif" }}>
            {label[0]}
          </text>
          <text x={cx} y={cy + 11} textAnchor="middle" fill="#565c53" fontSize="8.5" style={{ fontFamily: "'Azeret Mono Variable', monospace" }}>
            {node.sub.length > subMax ? `${node.sub.slice(0, subMax - 1)}…` : node.sub}
          </text>
        </>
      ) : (
        <>
          <rect
            x={x}
            y={y}
            width={w}
            height={h}
            rx={2}
            fill={selected || hot ? '#f9f0e6' : '#f7f3eb'}
            stroke={stroke}
            strokeWidth={selected || hot ? 2 : 1.35}
          />
          <rect x={x} y={y} width={w} height={4} fill={baseHex} opacity={0.85} />
          {selected ? (
            <rect x={x - 5} y={y - 5} width={w + 10} height={h + 10} rx={3} fill="none" stroke="#b23a24" strokeWidth="1.1" strokeDasharray="4 4" />
          ) : null}
          {label.length === 1 ? (
            <>
              <text x={cx} y={cy - 2} textAnchor="middle" fill="#1c1f1b" fontSize={label[0].length > 17 ? 12.5 : 13.5} fontWeight="600" style={{ fontFamily: "'Barlow', sans-serif" }}>
                {label[0]}
              </text>
              <text x={cx} y={cy + 13} textAnchor="middle" fill="#565c53" fontSize="8.5" style={{ fontFamily: "'Azeret Mono Variable', monospace" }}>
                {node.sub.length > subMax ? `${node.sub.slice(0, subMax - 1)}…` : node.sub}
              </text>
            </>
          ) : (
            <>
              <text x={cx} y={cy - 11} textAnchor="middle" fill="#1c1f1b" fontSize="13" fontWeight="600" style={{ fontFamily: "'Barlow', sans-serif" }}>
                {label[0]}
              </text>
              <text x={cx} y={cy + 3} textAnchor="middle" fill="#1c1f1b" fontSize="13" fontWeight="600" style={{ fontFamily: "'Barlow', sans-serif" }}>
                {label[1]}
              </text>
              <text x={cx} y={cy + 18} textAnchor="middle" fill="#565c53" fontSize="8.3" style={{ fontFamily: "'Azeret Mono Variable', monospace" }}>
                {node.sub.length > subMax ? `${node.sub.slice(0, subMax - 1)}…` : node.sub}
              </text>
            </>
          )}
        </>
      )}
    </g>
  );
}

function InfoBlock({ label, tone, text }: { label: string; tone: 'cyan' | 'neutral' | 'amber' | 'mint'; text: string }) {
  const labelColor =
    tone === 'cyan' ? 'text-blue' : tone === 'amber' ? 'text-amber' : tone === 'mint' ? 'text-mint' : 'text-ink-3';
  return (
    <div className="border-t border-ink/20 pt-2">
      <div className={cx('font-mono text-[10px] font-semibold uppercase tracking-[0.1em]', labelColor)}>{label}</div>
      <p className="mt-1 text-[14.5px] leading-[1.4] text-ink-2">{text}</p>
    </div>
  );
}
