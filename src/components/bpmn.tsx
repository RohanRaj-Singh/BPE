import type { ReactNode } from 'react';

export type ElState = 'normal' | 'hot' | 'off';

export function makeElState(focus: Set<string>) {
  return (id: string): ElState => {
    if (focus.size === 0) return 'normal';
    return focus.has(id) ? 'hot' : 'off';
  };
}

export function elCls(state: ElState): string {
  return state === 'hot' ? 'bpmn-el bpmn-hot' : state === 'off' ? 'bpmn-el bpmn-off' : 'bpmn-el';
}

export type FlowTone = 'seq' | 'msg' | 'warn' | 'danger' | 'success';

const FLOW_COLOR: Record<FlowTone, string> = {
  seq: '#565c53',
  msg: '#456787',
  warn: '#8b611d',
  danger: '#b23a24',
  success: '#3b6b51',
};

const MARKER_ID: Record<FlowTone, string> = {
  seq: 'arrow-seq',
  msg: 'arrow-msg',
  warn: 'arrow-warn',
  danger: 'arrow-danger',
  success: 'arrow-success',
};

const LEGACY_TONE: Record<string, string> = {
  '#67e8f9': '#456787',
  '#5eead4': '#3b6b51',
  '#fb7185': '#b23a24',
  '#fbbf24': '#8b611d',
  '#a78bfa': '#675a7a',
  '#c4b5fd': '#675a7a',
  '#7ea2ff': '#456787',
  '#7f9cc9': '#456787',
  '#8ea5cc': '#565c53',
  '#9db0ce': '#565c53',
};

export function draftTone(tone: string): string {
  return LEGACY_TONE[tone.toLowerCase()] ?? tone;
}

const FONT_SANS = "'Barlow', sans-serif";
const FONT_DISPLAY = "'Barlow Condensed', 'Barlow', sans-serif";
const FONT_MONO = "'Azeret Mono Variable', monospace";

export function BpmnDefs() {
  return (
    <defs>
      <linearGradient id="taskFill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f7f3eb" />
        <stop offset="1" stopColor="#efeae0" />
      </linearGradient>
      <linearGradient id="taskFillWarn" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f4ead2" />
        <stop offset="1" stopColor="#ece0c5" />
      </linearGradient>
      <linearGradient id="laneFill" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="rgba(28,31,27,0.035)" />
        <stop offset="1" stopColor="rgba(28,31,27,0.015)" />
      </linearGradient>
      <linearGradient id="laneFillSoft" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="rgba(28,31,27,0.025)" />
        <stop offset="1" stopColor="rgba(28,31,27,0.01)" />
      </linearGradient>
      {(Object.keys(FLOW_COLOR) as FlowTone[]).map((tone) =>
        tone === 'msg' ? (
          <marker
            key={tone}
            id={MARKER_ID[tone]}
            viewBox="0 0 14 14"
            refX="12"
            refY="7"
            markerWidth="11"
            markerHeight="11"
            orient="auto-start-reverse"
          >
            <path d="M1.5 1.5 12 7 1.5 12.5" fill="none" stroke={FLOW_COLOR[tone]} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </marker>
        ) : (
          <marker
            key={tone}
            id={MARKER_ID[tone]}
            viewBox="0 0 12 12"
            refX="10"
            refY="6"
            markerWidth="9"
            markerHeight="9"
            orient="auto-start-reverse"
          >
            <path d="M1 1.5 10.5 6 1 10.5Z" fill={FLOW_COLOR[tone]} />
          </marker>
        ),
      )}
      <marker id="arrow-hot" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="10" markerHeight="10" orient="auto-start-reverse">
        <path d="M1 1.5 10.5 6 1 10.5Z" fill="#b23a24" />
      </marker>
      <marker id="arrow-msg-hot" viewBox="0 0 14 14" refX="12" refY="7" markerWidth="12" markerHeight="12" orient="auto-start-reverse">
        <path d="M1.5 1.5 12 7 1.5 12.5" fill="none" stroke="#b23a24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </marker>
    </defs>
  );
}

/** Pools / lanes. Pools keep their geometry while steps change; only content elements dim. */
export function PoolFrame({
  x,
  y,
  w,
  h,
  label,
  labelW = 30,
  children,
  fill = 'url(#laneFill)',
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  labelW?: number;
  children?: ReactNode;
  fill?: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={3} fill={fill} stroke="rgba(28,31,27,0.32)" strokeWidth="1.1" />
      <path
        d={`M${x + 3} ${y} h${labelW - 3} v${h} h${-(labelW - 3)} a3 3 0 0 1 -3 -3 v${-(h - 6)} a3 3 0 0 1 3 -3 Z`}
        fill="rgba(28,31,27,0.035)"
        stroke="rgba(28,31,27,0.2)"
        strokeWidth="1"
      />
      <text
        x={x + labelW / 2}
        y={y + h / 2}
        transform={`rotate(-90 ${x + labelW / 2} ${y + h / 2})`}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="#565c53"
        fontSize="12"
        fontWeight="600"
        letterSpacing="0.06em"
        style={{ fontFamily: FONT_DISPLAY }}
      >
        {label}
      </text>
      {children}
    </g>
  );
}

export function Lane({
  x,
  y,
  w,
  h,
  label,
  labelW = 28,
  first,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  labelW?: number;
  first?: boolean;
}) {
  return (
    <g>
      {first ? null : <line x1={x} y1={y} x2={x + w} y2={y} stroke="rgba(28,31,27,0.2)" strokeWidth="1" />}
      <line x1={x + labelW} y1={y} x2={x + labelW} y2={y + h} stroke="rgba(28,31,27,0.16)" strokeWidth="1" />
      <text
        x={x + labelW / 2}
        y={y + h / 2}
        transform={`rotate(-90 ${x + labelW / 2} ${y + h / 2})`}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="#565c53"
        fontSize="10.5"
        fontWeight="600"
        letterSpacing="0.05em"
        style={{ fontFamily: FONT_DISPLAY }}
      >
        {label}
      </text>
    </g>
  );
}

export function Task({
  id,
  x,
  y,
  w,
  h,
  lines,
  state,
  tone = '#456787',
  small,
}: {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  lines: string[];
  state: ElState;
  tone?: string;
  small?: boolean;
}) {
  const cx = x + w / 2;
  const fs = small ? 11.5 : 12.5;
  const lh = fs + 2.2;
  const startY = y + h / 2 - ((lines.length - 1) * lh) / 2 + 0.5;
  const hot = state === 'hot';
  const stroke = hot ? '#b23a24' : draftTone(tone);
  return (
    <g className={elCls(state)} data-el={id}>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={2}
        fill="url(#taskFill)"
        stroke={stroke}
        strokeWidth={hot ? 2 : 1.25}
      />
      <text
        x={cx}
        textAnchor="middle"
        fill="#1c1f1b"
        fontSize={fs}
        fontWeight="600"
        style={{ fontFamily: FONT_SANS }}
      >
        {lines.map((line, i) => (
          <tspan key={line + i} x={cx} y={startY + i * lh}>
            {line}
          </tspan>
        ))}
      </text>
    </g>
  );
}

export function Gate({
  id,
  cx,
  cy,
  half = 30,
  state,
  label,
  labelPos = 'below',
  marker = true,
}: {
  id: string;
  cx: number;
  cy: number;
  half?: number;
  state: ElState;
  label: string;
  labelPos?: 'below' | 'above';
  marker?: boolean;
}) {
  const s = half;
  const d = `M${cx} ${cy - s} L${cx + s} ${cy} L${cx} ${cy + s} L${cx - s} ${cy} Z`;
  const labelY = labelPos === 'above' ? cy - s - 8 : cy + s + 13;
  const hot = state === 'hot';
  const stroke = hot ? '#b23a24' : '#8b611d';
  return (
    <g className={elCls(state)} data-el={id}>
      <path d={d} fill="#f7f3eb" stroke={stroke} strokeWidth={hot ? 2 : 1.3} />
      {marker ? (
        <g stroke={hot ? '#b23a24' : '#8b611d'} strokeWidth="1.5" strokeLinecap="round">
          <line x1={cx - 4.5} y1={cy - 4.5} x2={cx + 4.5} y2={cy + 4.5} />
          <line x1={cx + 4.5} y1={cy - 4.5} x2={cx - 4.5} y2={cy + 4.5} />
        </g>
      ) : null}
      <text
        x={cx}
        y={labelY}
        textAnchor="middle"
        fill={hot ? '#8f2e1c' : '#4a3b1f'}
        fontSize="10.5"
        fontWeight="600"
        style={{ fontFamily: FONT_SANS }}
      >
        {label}
      </text>
    </g>
  );
}

export function StartEvent({
  id,
  cx,
  cy,
  state,
  label,
  labelDy = 28,
  tone = '#456787',
  message,
}: {
  id: string;
  cx: number;
  cy: number;
  state: ElState;
  label?: string;
  labelDy?: number;
  tone?: string;
  message?: boolean;
}) {
  const hot = state === 'hot';
  const color = hot ? '#b23a24' : draftTone(tone);
  return (
    <g className={elCls(state)} data-el={id}>
      <circle cx={cx} cy={cy} r={14} fill="#f7f3eb" stroke={color} strokeWidth={hot ? 2 : 1.5} />
      {message ? (
        <g fill="none" stroke={color} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
          <rect x={cx - 6.5} y={cy - 4.5} width="13" height="9" rx="1" />
          <path d={`M${cx - 6} ${cy - 3.5} L${cx} ${cy + 1.5} L${cx + 6} ${cy - 3.5}`} />
        </g>
      ) : null}
      {label ? (
        <text
          x={cx}
          y={cy + labelDy}
          textAnchor="middle"
          fill="#343933"
          fontSize="10.5"
          fontWeight="500"
          style={{ fontFamily: FONT_SANS }}
        >
          {label}
        </text>
      ) : null}
    </g>
  );
}

export function EndEvent({
  id,
  cx,
  cy,
  state,
  label,
  labelDy = 29,
  labelAnchor = 'middle',
  tone = '#3b6b51',
  r = 14,
}: {
  id: string;
  cx: number;
  cy: number;
  state: ElState;
  label?: string;
  labelDy?: number;
  labelAnchor?: 'middle' | 'start' | 'end';
  tone?: string;
  r?: number;
}) {
  const hot = state === 'hot';
  const color = hot ? '#b23a24' : draftTone(tone);
  return (
    <g className={elCls(state)} data-el={id}>
      <circle cx={cx} cy={cy} r={r} fill="#f7f3eb" stroke={color} strokeWidth={hot ? 3.4 : 2.8} />
      <circle cx={cx} cy={cy} r={r - 4.5} fill="none" stroke={color} strokeWidth="1.1" opacity="0.75" />
      {label ? (
        <text
          x={labelAnchor === 'middle' ? cx : labelAnchor === 'start' ? cx + r + 6 : cx - r - 6}
          y={labelAnchor === 'middle' ? cy + labelDy : cy + 3.5}
          textAnchor={labelAnchor}
          fill="#343933"
          fontSize="10.5"
          fontWeight="500"
          style={{ fontFamily: FONT_SANS }}
        >
          {label}
        </text>
      ) : null}
    </g>
  );
}

/** Intermediate boundary event attached to a task border (timer or error). */
export function BoundaryEvent({
  id,
  cx,
  cy,
  state,
  kind,
  tone,
}: {
  id: string;
  cx: number;
  cy: number;
  state: ElState;
  kind: 'timer' | 'error';
  tone: string;
}) {
  const hot = state === 'hot';
  const color = hot ? '#b23a24' : draftTone(tone);
  return (
    <g className={elCls(state)} data-el={id}>
      <circle cx={cx} cy={cy} r={10.5} fill="#f7f3eb" stroke={color} strokeWidth={hot ? 2 : 1.6} />
      <circle cx={cx} cy={cy} r={7.5} fill="none" stroke={color} strokeWidth="0.9" opacity="0.85" />
      {kind === 'timer' ? (
        <g stroke={color} strokeWidth="1.3" strokeLinecap="round">
          <line x1={cx} y1={cy} x2={cx} y2={cy - 4.6} />
          <line x1={cx} y1={cy} x2={cx + 3.6} y2={cy + 1.8} />
        </g>
      ) : (
        <path
          d={`M${cx + 1} ${cy - 5.5} L${cx - 3.2} ${cy + 0.3} H${cx + 0.2} L${cx - 1} ${cy + 5.5} L${cx + 3.4} ${cy - 0.8} H${cx + 0.1} Z`}
          fill={color}
        />
      )}
    </g>
  );
}

export function Flow({
  id,
  pts,
  state,
  tone = 'seq',
  kind = 'seq',
  label,
  labelAt,
  labelAnchor = 'middle',
}: {
  id: string;
  pts: [number, number][];
  state: ElState;
  tone?: FlowTone;
  kind?: 'seq' | 'msg' | 'dashed';
  label?: string;
  labelAt?: [number, number];
  labelAnchor?: 'start' | 'middle' | 'end';
}) {
  const hot = state === 'hot';
  const color = hot ? '#b23a24' : FLOW_COLOR[tone];
  const marker = hot ? (tone === 'msg' ? 'url(#arrow-msg-hot)' : 'url(#arrow-hot)') : `url(#${MARKER_ID[tone]})`;
  const dash = kind === 'msg' ? '6 6' : kind === 'dashed' ? '5 5' : undefined;
  const d = `M${pts.map((p) => `${p[0]} ${p[1]}`).join(' L ')}`;
  const labelFill =
    hot ? '#8f2e1c' : tone === 'warn' ? '#6f4d17' : tone === 'danger' ? '#8f2e1c' : tone === 'msg' ? '#33526c' : '#343933';
  return (
    <g className={elCls(state)} data-el={id}>
      {kind === 'msg' ? (
        <circle cx={pts[0][0]} cy={pts[0][1]} r={3.2} fill="#efeae0" stroke={color} strokeWidth="1.4" />
      ) : null}
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={hot ? 2.2 : 1.35}
        strokeDasharray={dash}
        strokeLinecap="round"
        strokeLinejoin="round"
        markerEnd={marker}
        className={hot && kind === 'msg' ? 'animate-dash-flow' : undefined}
      />
      {label && labelAt ? (
        <text
          x={labelAt[0]}
          y={labelAt[1]}
          textAnchor={labelAnchor}
          fill={labelFill}
          fontSize="10"
          fontWeight="600"
          paintOrder="stroke"
          stroke="#efeae0"
          strokeWidth="4"
          strokeLinejoin="round"
          style={{ fontFamily: FONT_SANS }}
        >
          {label}
        </text>
      ) : null}
    </g>
  );
}

/** Data object (page with folded corner) and its label. */
export function DataObject({
  id,
  x,
  y,
  label,
  state,
  tone = '#456787',
  w = 46,
  h = 48,
  lines = 2,
}: {
  id: string;
  x: number;
  y: number;
  label: string;
  state: ElState;
  tone?: string;
  w?: number;
  h?: number;
  lines?: 1 | 2;
}) {
  const fold = 11;
  const words = label.split(' ');
  const rows =
    lines === 2
      ? (() => {
          const mid = Math.ceil(words.length / 2);
          return [words.slice(0, mid).join(' '), words.slice(mid).join(' ')];
        })()
      : [label];
  const cx = x + w / 2;
  const hot = state === 'hot';
  const color = hot ? '#b23a24' : draftTone(tone);
  return (
    <g className={elCls(state)} data-el={id}>
      <path
        d={`M${x} ${y} H${x + w - fold} L${x + w} ${y + fold} V${y + h} H${x} Z`}
        fill="#f7f3eb"
        stroke={color}
        strokeWidth={hot ? 2 : 1.3}
      />
      <path d={`M${x + w - fold} ${y} V${y + fold} H${x + w}`} fill="none" stroke={color} strokeWidth="1.2" />
      {rows.map((r, i) => (
        <text
          key={i}
          x={cx}
          y={y + h + 13 + i * 11.5}
          textAnchor="middle"
          fill="#343933"
          fontSize="10"
          fontWeight="500"
          style={{ fontFamily: FONT_SANS }}
        >
          {r}
        </text>
      ))}
      <text x={cx} y={y + 26} textAnchor="middle" fill={color} fontSize="8.5" opacity="0.9" style={{ fontFamily: FONT_MONO }}>
        DATA
      </text>
    </g>
  );
}

export function DataStore({
  id,
  x,
  y,
  w = 104,
  h = 54,
  label,
  state,
  tone = '#3b6b51',
}: {
  id: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  label: string;
  state: ElState;
  tone?: string;
}) {
  const ry = 9;
  const hot = state === 'hot';
  const color = hot ? '#b23a24' : draftTone(tone);
  return (
    <g className={elCls(state)} data-el={id}>
      <path
        d={`M${x} ${y + ry} V${y + h - ry} A${w / 2} ${ry} 0 0 0 ${x + w} ${y + h - ry} V${y + ry}`}
        fill="#f7f3eb"
        stroke={color}
        strokeWidth={hot ? 2 : 1.3}
      />
      <ellipse cx={x + w / 2} cy={y + ry} rx={w / 2} ry={ry} fill="#e6dfd2" stroke={color} strokeWidth={hot ? 2 : 1.3} />
      <text
        x={x + w / 2}
        y={y + h / 2 + 7}
        textAnchor="middle"
        fill="#1c1f1b"
        fontSize="11"
        fontWeight="600"
        style={{ fontFamily: FONT_SANS }}
      >
        {label}
      </text>
    </g>
  );
}

/** Dotted association line (no arrowhead) between data symbols and tasks. */
export function Assoc({
  id,
  pts,
  state,
}: {
  id: string;
  pts: [number, number][];
  state: ElState;
}) {
  const hot = state === 'hot';
  return (
    <g className={elCls(state)} data-el={id}>
      <path
        d={`M${pts.map((p) => `${p[0]} ${p[1]}`).join(' L ')}`}
        fill="none"
        stroke={hot ? '#b23a24' : 'rgba(28,31,27,0.5)'}
        strokeWidth={hot ? 1.8 : 1.15}
        strokeDasharray="1.5 4.5"
        strokeLinecap="round"
      />
    </g>
  );
}

/** Static loop label for scenarios where an arrow marker is re-used; kept for clarity. */
export function EdgeLabel({
  x,
  y,
  children,
  tone = '#343933',
}: {
  x: number;
  y: number;
  children: ReactNode;
  tone?: string;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fill={draftTone(tone)}
      fontSize="10"
      fontWeight="600"
      style={{ fontFamily: FONT_SANS }}
    >
      {children}
    </text>
  );
}
