import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { SCENES } from '../content/deck';
import { usePresentation } from '../state/PresentationContext';

export type Tone = 'cyan' | 'violet' | 'amber' | 'rose' | 'mint' | 'electric' | 'teal' | 'neutral';

export const TONE: Record<
  Tone,
  { text: string; border: string; bg: string; soft: string; dot: string; stroke: string; hex: string }
> = {
  cyan: {
    text: 'text-blue',
    border: 'border-blue/45',
    bg: 'bg-blue/10',
    soft: 'bg-blue/[0.06]',
    dot: 'bg-blue',
    stroke: 'stroke-blue',
    hex: '#456787',
  },
  violet: {
    text: 'text-violet',
    border: 'border-violet/45',
    bg: 'bg-violet/10',
    soft: 'bg-violet/[0.06]',
    dot: 'bg-violet',
    stroke: 'stroke-violet',
    hex: '#675a7a',
  },
  amber: {
    text: 'text-amber',
    border: 'border-amber/45',
    bg: 'bg-amber/10',
    soft: 'bg-amber/[0.06]',
    dot: 'bg-amber',
    stroke: 'stroke-amber',
    hex: '#8b611d',
  },
  rose: {
    text: 'text-red',
    border: 'border-red/45',
    bg: 'bg-red/10',
    soft: 'bg-red/[0.06]',
    dot: 'bg-red',
    stroke: 'stroke-red',
    hex: '#b23a24',
  },
  mint: {
    text: 'text-mint',
    border: 'border-mint/45',
    bg: 'bg-mint/10',
    soft: 'bg-mint/[0.06]',
    dot: 'bg-mint',
    stroke: 'stroke-mint',
    hex: '#3b6b51',
  },
  electric: {
    text: 'text-blue-deep',
    border: 'border-blue-deep/45',
    bg: 'bg-blue-deep/10',
    soft: 'bg-blue-deep/[0.06]',
    dot: 'bg-blue-deep',
    stroke: 'stroke-blue-deep',
    hex: '#33526c',
  },
  teal: {
    text: 'text-teal',
    border: 'border-teal/45',
    bg: 'bg-teal/10',
    soft: 'bg-teal/[0.06]',
    dot: 'bg-teal',
    stroke: 'stroke-teal',
    hex: '#356468',
  },
  neutral: {
    text: 'text-ink-3',
    border: 'border-ink/30',
    bg: 'bg-ink/[0.05]',
    soft: 'bg-ink/[0.03]',
    dot: 'bg-ink-3',
    stroke: 'stroke-ink-3',
    hex: '#565c53',
  },
};

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export function Chip({
  children,
  tone = 'neutral',
  icon: Icon,
  className,
  title,
}: {
  children: ReactNode;
  tone?: Tone;
  icon?: LucideIcon;
  className?: string;
  title?: string;
}) {
  const t = TONE[tone];
  return (
    <span
      title={title}
      className={cx(
        'inline-flex items-center gap-1.5 rounded-[2px] border px-2 py-[5px] font-mono text-[11px] font-semibold uppercase leading-none tracking-[0.1em]',
        t.border,
        t.text,
        className,
      )}
    >
      {Icon ? <Icon className="h-3 w-3 shrink-0" strokeWidth={1.9} /> : null}
      {children}
    </span>
  );
}

export function SceneFrame({
  section,
  title,
  subtitle,
  right,
  children,
  className,
  bodyClassName,
}: {
  num?: string;
  section: string;
  title: string;
  subtitle?: string;
  right?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  const { sceneIndex } = usePresentation();
  const num = SCENES[sceneIndex]?.num ?? '';
  return (
    <div className={cx('relative flex h-full w-full flex-col bg-paper px-14 pb-4 pt-5 text-ink', className)}>
      <div className="mb-3 flex shrink-0 items-center justify-between gap-6 border-b border-ink/25 pb-2.5 font-mono text-[12px] uppercase tracking-[0.14em]">
        <div className="flex items-center gap-4">
          <span className="border border-ink/50 px-2 py-0.5 font-semibold text-ink">
            Sheet {num} / {SCENES.length}
          </span>
          <span className="text-ink-3">{section}</span>
        </div>
        {right ? <div className="shrink-0 text-right">{right}</div> : null}
      </div>
      <header className="flex shrink-0 items-end justify-between gap-8 pb-4">
        <div className="min-w-0 max-w-[1260px]">
          <h1 className="font-display text-[52px] font-semibold uppercase leading-[0.9] tracking-[-0.015em] text-ink">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-2 max-w-[1040px] text-[18px] leading-[1.35] text-ink-2">{subtitle}</p>
          ) : null}
        </div>
      </header>
      <div className={cx('relative min-h-0 flex-1', bodyClassName)}>{children}</div>
    </div>
  );
}

export function TabBar<T extends string>({
  tabs,
  active,
  onChange,
  size = 'md',
  className,
}: {
  tabs: { id: T; label: string; icon?: LucideIcon; hint?: string }[];
  active: T;
  onChange: (id: T) => void;
  size?: 'sm' | 'md';
  className?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label="Scene sections"
      className={cx('flex items-end gap-7 border-b border-ink/25', className)}
    >
      {tabs.map((tab) => {
        const selected = tab.id === active;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={selected}
            title={tab.hint}
            onClick={() => onChange(tab.id)}
            className={cx(
              'relative -mb-px border-b-2 pb-2 font-display font-semibold uppercase leading-none transition-colors',
              size === 'md' ? 'text-[23px] tracking-[0.015em]' : 'text-[18px] tracking-[0.015em]',
              selected
                ? 'border-red text-ink'
                : 'border-transparent text-ink-3 hover:border-ink/40 hover:text-ink',
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

export function Stepper({
  step,
  count,
  running,
  onPrev,
  onNext,
  onToggle,
  onRestart,
  disabled,
  className,
}: {
  step: number;
  count: number;
  running: boolean;
  onPrev: () => void;
  onNext: () => void;
  onToggle: () => void;
  onRestart: () => void;
  disabled?: boolean;
  className?: string;
}) {
  const atEnd = step >= count;
  return (
    <div className={cx('flex items-center gap-1.5', className)}>
      <button
        type="button"
        aria-label="Previous animation step"
        onClick={onPrev}
        disabled={disabled || step <= 0}
        className="grid h-8 w-8 place-items-center rounded-[2px] border border-ink/30 text-ink-2 transition hover:border-ink hover:text-ink disabled:cursor-not-allowed disabled:opacity-30"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        type="button"
        aria-label={running ? 'Pause scene animation' : atEnd ? 'Replay scene animation' : 'Play scene animation'}
        onClick={atEnd && !running ? onRestart : onToggle}
        disabled={disabled}
        className="grid h-8 w-8 place-items-center rounded-[2px] border border-red/60 text-red transition hover:bg-red/10 disabled:cursor-not-allowed disabled:opacity-30"
      >
        {running ? <Pause className="h-3.5 w-3.5" /> : atEnd ? <RotateCcw className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
      </button>
      <button
        type="button"
        aria-label="Next animation step"
        onClick={onNext}
        disabled={disabled || atEnd}
        className="grid h-8 w-8 place-items-center rounded-[2px] border border-ink/30 text-ink-2 transition hover:border-ink hover:text-ink disabled:cursor-not-allowed disabled:opacity-30"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
      <div className="ml-1.5 flex items-center gap-1" aria-hidden="true">
        {Array.from({ length: count + 1 }, (_, i) => (
          <span
            key={i}
            className={cx(
              'block h-[3px] transition-all duration-300',
              i === step ? 'w-6 bg-red' : i < step ? 'w-2.5 bg-red/55' : 'w-2.5 bg-ink/15',
            )}
          />
        ))}
      </div>
    </div>
  );
}

export function Divider({ className }: { className?: string }) {
  return <div className={cx('h-px w-full bg-ink/20', className)} />;
}

/** Small title-block fact: label over value, with an optional emphasis tone. */
export function SheetField({
  label,
  value,
  tone = 'neutral',
  className,
}: {
  label: string;
  value: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  const t = TONE[tone];
  return (
    <div className={cx('border border-ink/25 px-3 py-2', className)}>
      <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-4">{label}</div>
      <div className={cx('mt-1 text-[15px] font-semibold leading-tight', tone === 'neutral' ? 'text-ink' : t.text)}>
        {value}
      </div>
    </div>
  );
}
