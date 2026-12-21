import { useCallback, useEffect, useRef, useState, type ComponentType } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Clock3,
  Maximize2,
  Minimize2,
  Pause,
  StickyNote,
  Timer,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SCENES, sceneIndexFromHash } from '../content/deck';
import { SCENE_SPEAKERS, getSpeaker } from '../config/presenters';
import { PACING_ORDER, PACING_PRESETS, formatClock, type SceneId } from '../config/timing';
import { useElapsed, usePresentation } from '../state/PresentationContext';
import { cx } from './ui';
import { BriefingOverlay } from './BriefingOverlay';
import { NotesPanel } from './NotesPanel';
import {
  AutomationOverviewScene,
  BusinessChallengeScene,
  ProcessAnalysisScene,
  ProcessDiscoveryFindingsScene,
  WhatImprovedScene,
} from '../scenes/FinalScenes';
import { CaseResultsScene, CaseTransformationScene } from '../scenes/CaseStudyScenes';
import { ProcessScopeScene } from '../scenes/ContextScene';
import { AsIsModelsScene } from '../scenes/AsIsScene';
import { AnalysisWastesScene } from '../scenes/AnalysisScene';
import { ToBeBpmnScene } from '../scenes/BpmnGuideScenes';
import { InsideAutomationScene } from '../scenes/ArchitectureScene';
import { LeadLabScene } from '../scenes/LeadLabScene';
import { TestingEvidenceScene } from '../scenes/TestingScene';
import { ConclusionScene } from '../scenes/ConclusionScene';

const STAGE_W = 1600;
const STAGE_H = 900;

/** Central scene registry — exactly 15 scenes, one component each. */
const SCENE_COMPONENTS: Record<SceneId, ComponentType> = {
  'business-challenge': BusinessChallengeScene,
  'case-transformation': CaseTransformationScene,
  'case-results-bpe': CaseResultsScene,
  'understanding-process': ProcessScopeScene,
  'discovery-findings': ProcessDiscoveryFindingsScene,
  'as-is-models': AsIsModelsScene,
  'process-weaknesses': AnalysisWastesScene,
  'analysis-prioritisation': ProcessAnalysisScene,
  'to-be-process': ToBeBpmnScene,
  'automation-overview': AutomationOverviewScene,
  'automation-workflow': InsideAutomationScene,
  'prototype-demo': LeadLabScene,
  'testing-verification': TestingEvidenceScene,
  'what-improved': WhatImprovedScene,
  conclusion: ConclusionScene,
};

/** Scale the fixed 1600×900 stage to fit any viewport while keeping 16:9. */
function useStageScale(): number {
  const [scale, setScale] = useState<number>(() => {
    if (typeof window === 'undefined') return 1;
    return Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H);
  });

  useEffect(() => {
    const fit = () => {
      const next = Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H);
      setScale(Math.max(0.2, next));
    };
    fit();
    window.addEventListener('resize', fit);
    window.addEventListener('fullscreenchange', fit);
    window.visualViewport?.addEventListener('resize', fit);
    return () => {
      window.removeEventListener('resize', fit);
      window.removeEventListener('fullscreenchange', fit);
      window.visualViewport?.removeEventListener('resize', fit);
    };
  }, []);

  return scale;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (target.isContentEditable) return true;
  return Boolean(target.closest('[contenteditable="true"]'));
}

function isActivatableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return Boolean(target.closest('button, [role="button"], a[href], summary, [role="tab"], [role="switch"]'));
}

/** Isolated 500 ms ticking clock so scene content never re-renders for the chrome. */
function ElapsedClock() {
  const { pacing, sceneIndex, isPresenting } = usePresentation();
  const { sceneSeconds, totalSeconds } = useElapsed();
  const preset = PACING_PRESETS[pacing];
  const sceneBudget = preset.sceneSeconds[SCENES[sceneIndex].id];
  const sceneOver = sceneSeconds > sceneBudget;
  const totalOver = totalSeconds > preset.targetSeconds;

  return (
    <div
      className={cx(
        'items-center gap-3 rounded-[2px] border border-ink/30 bg-paper px-3 py-1.5 font-mono text-[10.5px] tabular-nums leading-none',
        isPresenting ? 'hidden' : 'flex',
      )}
      title={`Running timer — scene budget and speaking-time target (${preset.label})`}
      aria-label={`Elapsed time. Scene ${formatClock(sceneSeconds)} of ${formatClock(sceneBudget)} budget. Total ${formatClock(totalSeconds)} of ${formatClock(preset.targetSeconds)} target.`}
    >
      <span className="flex items-center gap-1.5">
        <Clock3 className="h-3.5 w-3.5 text-blue" />
        <span className="text-ink-4">SHEET</span>
        <span className={sceneOver ? 'font-semibold text-red' : 'text-ink'}>{formatClock(sceneSeconds)}</span>
        <span className="text-ink-4">/ {formatClock(sceneBudget)}</span>
      </span>
      <span className="h-3.5 w-px bg-ink/20" aria-hidden="true" />
      <span className="flex items-center gap-1.5">
        <span className="text-ink-4">TOTAL</span>
        <span className={totalOver ? 'font-semibold text-red' : 'text-ink'}>{formatClock(totalSeconds)}</span>
        <span className="text-ink-4">/ {formatClock(preset.targetSeconds)}</span>
      </span>
    </div>
  );
}

function TopChrome() {
  const {
    sceneIndex,
    pacing,
    setPacing,
    audioMuted,
    toggleMute,
    notesOpen,
    toggleNotes,
    isPresenting,
    togglePresenting,
    playCue,
  } = usePresentation();
  const scene = SCENES[sceneIndex];

  return (
    <header className="relative z-20 flex h-[48px] shrink-0 items-center justify-between gap-4 border-b border-ink/25 bg-paper-3 px-6">
      {/* Identity + current scene */}
      <div className="flex min-w-0 items-center gap-3.5">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-[2px] border border-ink/70 bg-paper font-display text-[15px] font-bold leading-none text-ink">
            B
          </span>
          <span className="font-display text-[16px] font-semibold tracking-[0.01em] text-ink">BPE</span>
        </div>
        <span className="h-4 w-px bg-ink/25" aria-hidden="true" />
        <div className="flex min-w-0 items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em]">
          <span className="text-ink-4">
            {String(sceneIndex + 1).padStart(2, '0')} / {SCENES.length}
          </span>
          <span className="text-ink-4">·</span>
          <span className="truncate text-ink-2">{scene.section}</span>
          <span className="hidden truncate text-ink-4 xl:inline">— {scene.title}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex shrink-0 items-center gap-2">
        <ElapsedClock />

        <button
          type="button"
          onClick={() => {
            const i = PACING_ORDER.indexOf(pacing);
            setPacing(PACING_ORDER[(i + 1) % PACING_ORDER.length]);
            playCue('tick');
          }}
          title={`Speaking-time budget: ${PACING_PRESETS[pacing].label} — click to switch (the timer keeps running)`}
          className="flex items-center gap-1.5 rounded-[2px] border border-ink/30 px-2.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-2 transition hover:border-ink hover:text-ink"
        >
          <Timer className="h-3.5 w-3.5 text-blue" />
          {pacing === 'full' ? 'Full · ≈17m' : '10 min'}
        </button>

        <span className="mx-0.5 h-5 w-px bg-ink/20" aria-hidden="true" />

        <button
          type="button"
          aria-pressed={notesOpen}
          aria-label={notesOpen ? 'Close presenter notes' : 'Open presenter notes'}
          title="Presenter notes (N)"
          onClick={() => {
            toggleNotes();
            playCue('tick');
          }}
          className={cx(
            'flex h-8 items-center gap-1.5 rounded-[2px] border px-2.5 text-[12px] font-semibold transition',
            notesOpen
              ? 'border-red bg-red/10 text-red'
              : 'border-ink/30 text-ink-2 hover:border-ink hover:text-ink',
          )}
        >
          <StickyNote className="h-3.5 w-3.5" />
          Notes
        </button>

        <button
          type="button"
          aria-pressed={!audioMuted}
          aria-label={audioMuted ? 'Unmute UI sound cues' : 'Mute UI sound cues'}
          title={audioMuted ? 'Sound cues off — click or press M to enable' : 'Sound cues on — click or press M to mute'}
          onClick={toggleMute}
          className={cx(
            'grid h-8 w-8 place-items-center rounded-[2px] border transition',
            audioMuted
              ? 'border-ink/30 text-ink-3 hover:border-ink hover:text-ink'
              : 'border-mint bg-mint/10 text-mint',
          )}
        >
          {audioMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>

        <button
          type="button"
          onClick={() => {
            togglePresenting();
            playCue('open');
          }}
          aria-pressed={isPresenting}
          title={isPresenting ? 'Exit presentation mode (Esc)' : 'Presentation mode (F)'}
          className="flex h-8 items-center gap-1.5 rounded-[2px] border border-ink bg-ink px-2.5 text-[12px] font-semibold text-paper transition hover:bg-ink-2"
        >
          {isPresenting ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          {isPresenting ? 'Exit' : 'Present'}
        </button>
      </div>
    </header>
  );
}

function SceneRail({ compact = false }: { compact?: boolean }) {
  const { sceneIndex, goTo } = usePresentation();
  return (
    <div
      className={cx('flex items-center', compact ? 'w-[320px] gap-1' : 'w-full max-w-[560px] gap-1.5')}
      role="group"
      aria-label="Scene progress"
    >
      {SCENES.map((s, i) => {
        const active = i === sceneIndex;
        const visited = i < sceneIndex;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Scene ${s.num}: ${s.title}`}
            aria-current={active ? 'step' : undefined}
            title={`${s.num} · ${s.title}`}
            className={cx(
              'group flex items-center rounded-full py-2',
              active ? 'flex-[2.4]' : 'flex-1',
              compact ? 'min-w-[10px]' : 'min-w-[18px]',
            )}
          >
            <span
              className={cx(
                'block h-[3px] w-full transition-all duration-300',
                active ? 'bg-red' : visited ? 'bg-ink/55 group-hover:bg-ink/80' : 'bg-ink/20 group-hover:bg-ink/40',
              )}
            />
          </button>
        );
      })}
    </div>
  );
}

function BottomBar() {
  const { sceneIndex, next, prev, first, last, isPresenting, paused } = usePresentation();
  const scene = SCENES[sceneIndex];
  const atStart = sceneIndex === 0;
  const atEnd = sceneIndex === SCENES.length - 1;

  if (isPresenting) {
    return (
      <div className="relative z-20 flex h-[44px] shrink-0 items-center justify-center border-t border-ink/20 bg-paper-3">
        <div className="flex items-center gap-2 rounded-[2px] border border-ink/30 bg-paper px-2 py-1">
          <button
            type="button"
            onClick={prev}
            disabled={atStart}
            aria-label="Previous scene"
            title="Previous scene (←)"
            className="grid h-7 w-7 place-items-center rounded-[2px] text-ink-2 transition hover:bg-ink/5 hover:text-ink disabled:opacity-25"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="px-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-3">
            <span className="font-semibold text-red">{scene.num}</span> / {SCENES.length} · {scene.section}
          </span>
          <SceneRail compact />
          <button
            type="button"
            onClick={next}
            disabled={atEnd}
            aria-label="Next scene"
            title="Next scene (→)"
            className="grid h-7 w-7 place-items-center rounded-[2px] text-ink-2 transition hover:bg-ink/5 hover:text-ink disabled:opacity-25"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <span className="ml-1 hidden items-center rounded-[2px] border border-ink/25 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-4 md:inline-flex">
            Esc exit · {paused ? 'paused' : 'Space pause'}
          </span>
        </div>
      </div>
    );
  }

  return (
    <footer className="relative z-20 flex h-[44px] shrink-0 items-center justify-between gap-5 border-t border-ink/25 bg-paper-3 px-6">
      {/* Prev / next */}
      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={prev}
          disabled={atStart}
          aria-label="Previous scene"
          title="Previous scene (←)"
          className="flex h-7 items-center gap-1 rounded-[2px] border border-ink/30 pl-1.5 pr-2.5 text-[12px] font-semibold text-ink-2 transition hover:border-ink hover:text-ink disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Prev
        </button>
        <button
          type="button"
          onClick={next}
          disabled={atEnd}
          aria-label="Next scene"
          title="Next scene (→)"
          className="flex h-7 items-center gap-1 rounded-[2px] border border-ink bg-ink pl-2.5 pr-1.5 text-[12px] font-semibold text-paper transition hover:bg-ink-2 disabled:cursor-not-allowed disabled:opacity-30"
        >
          Next
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={first}
          disabled={atStart}
          aria-label="First scene"
          title="First scene (Home)"
          className="ml-1 grid h-7 w-7 place-items-center rounded-[2px] text-ink-3 transition hover:bg-ink/5 hover:text-ink disabled:opacity-25"
        >
          <span className="font-mono text-[10px]">⇤</span>
        </button>
        <button
          type="button"
          onClick={last}
          disabled={atEnd}
          aria-label="Last scene"
          title="Last scene (End)"
          className="grid h-7 w-7 place-items-center rounded-[2px] text-ink-3 transition hover:bg-ink/5 hover:text-ink disabled:opacity-25"
        >
          <span className="font-mono text-[10px]">⇥</span>
        </button>
      </div>

      {/* Progress rail */}
      <div className="flex min-w-0 flex-1 items-center justify-center">
        <SceneRail />
      </div>

      {/* Keyboard hints */}
      <div className="flex shrink-0 items-center gap-3 font-mono text-[9px] uppercase tracking-[0.1em] text-ink-4">
        <span className="hidden items-center gap-1.5 lg:flex">
          <kbd className="rounded-[2px] border border-ink/30 bg-paper px-1.5 py-0.5 text-[9px] text-ink-3">←</kbd>
          <kbd className="rounded-[2px] border border-ink/30 bg-paper px-1.5 py-0.5 text-[9px] text-ink-3">→</kbd>
          sheets
        </span>
        <span className="hidden items-center gap-1.5 lg:flex">
          <kbd className="rounded-[2px] border border-ink/30 bg-paper px-1.5 py-0.5 text-[9px] text-ink-3">Space</kbd>
          pause
        </span>
        <span className="hidden items-center gap-1.5 xl:flex">
          <kbd className="rounded-[2px] border border-ink/30 bg-paper px-1.5 py-0.5 text-[9px] text-ink-3">F</kbd>
          present
        </span>
        <span className="flex items-center gap-1.5">
          <kbd className="rounded-[2px] border border-ink/30 bg-paper px-1.5 py-0.5 text-[9px] text-ink-3">N</kbd>
          notes
        </span>
      </div>
    </footer>
  );
}

export function PresentationShell() {
  const {
    sceneIndex,
    direction,
    isPresenting,
    briefingOpen,
    setBriefingOpen,
    notesOpen,
    setNotesOpen,
    exitPresenting,
    next,
    prev,
    first,
    last,
    goTo,
    togglePause,
    togglePresenting,
    toggleNotes,
    toggleMute,
    paused,
    setPaused,
    resetTimer,
    playCue,
    reducedMotion,
    presenterCount,
  } = usePresentation();

  const scale = useStageScale();
  const [runKey, setRunKey] = useState(0);
  const scene = SCENES[sceneIndex];
  const SceneComponent = SCENE_COMPONENTS[scene.id];
  const speaker = getSpeaker(SCENE_SPEAKERS[presenterCount][scene.id]);
  const stageRef = useRef<HTMLDivElement>(null);

  // Keep deep links in sync when the hash changes from outside (address bar, shared links).
  useEffect(() => {
    const onHash = () => {
      const target = sceneIndexFromHash();
      goTo(target);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [goTo]);

  // If the briefing is somehow open while presenting, presentation wins.
  useEffect(() => {
    if (isPresenting && briefingOpen) setBriefingOpen(false);
  }, [isPresenting, briefingOpen, setBriefingOpen]);

  // Restore focus to the stage when a scene changes so arrow keys do not stay trapped on a removed button.
  useEffect(() => {
    if (document.activeElement instanceof HTMLElement && document.activeElement !== document.body) {
      const tag = document.activeElement.tagName;
      if (tag === 'BUTTON' && document.activeElement.closest('[data-scene-root]')) {
        document.activeElement.blur();
      }
    }
  }, [sceneIndex]);

  const handleStart = useCallback(() => {
    resetTimer();
    setPaused(false);
    setBriefingOpen(false);
    setRunKey((k) => k + 1);
    playCue('open');
    try {
      window.history.replaceState(null, '', `#${SCENES[0].id}`);
    } catch {
      /* ignore */
    }
  }, [resetTimer, setPaused, setBriefingOpen, playCue]);

  // Central keyboard navigation.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (isEditableTarget(e.target)) return;

      // Briefing overlay: only Escape dismisses it; other navigation waits until the deck starts.
      if (briefingOpen) {
        if (e.key === 'Escape') {
          e.preventDefault();
          setBriefingOpen(false);
        }
        return;
      }

      const key = e.key;

      if (key === 'ArrowRight') {
        e.preventDefault();
        next();
        return;
      }
      if (key === 'ArrowLeft') {
        e.preventDefault();
        prev();
        return;
      }
      if (key === 'Home') {
        e.preventDefault();
        first();
        return;
      }
      if (key === 'End') {
        e.preventDefault();
        last();
        return;
      }

      // Remaining shortcuts must not double-fire when a button/link has focus.
      if (isActivatableTarget(e.target)) return;

      if (key === ' ' || key === 'Spacebar') {
        if (e.repeat) return;
        e.preventDefault();
        togglePause();
        return;
      }
      if (e.repeat) return;

      if (key === 'f' || key === 'F') {
        e.preventDefault();
        togglePresenting();
        return;
      }
      if (key === 'Escape') {
        if (isPresenting) {
          e.preventDefault();
          exitPresenting();
        } else if (notesOpen) {
          e.preventDefault();
          setNotesOpen(false);
        }
        return;
      }
      if (key === 'n' || key === 'N') {
        if (isPresenting) return;
        e.preventDefault();
        toggleNotes();
        return;
      }
      if (key === 'm' || key === 'M') {
        e.preventDefault();
        toggleMute();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    briefingOpen,
    setBriefingOpen,
    next,
    prev,
    first,
    last,
    togglePause,
    togglePresenting,
    exitPresenting,
    isPresenting,
    notesOpen,
    setNotesOpen,
    toggleNotes,
    toggleMute,
  ]);

  const offset = reducedMotion ? 0 : 34 * direction;
  const sceneTransition = reducedMotion
    ? { duration: 0.12 }
    : { duration: 0.42, ease: [0.16, 1, 0.3, 1] as const };

  return (
    <div className="fixed inset-0 flex items-center justify-center overflow-hidden bg-table">
      <div
        ref={stageRef}
        data-presenting={isPresenting ? 'true' : 'false'}
        className="relative shrink-0 overflow-hidden bg-paper text-ink shadow-[0_28px_70px_-38px_rgba(40,34,24,0.65)]"
        style={{
          width: STAGE_W,
          height: STAGE_H,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        <div className="draft-grid pointer-events-none absolute inset-0 z-0 opacity-30" aria-hidden="true" />

        <div className="relative z-10 flex h-full flex-col">
          <AnimatePresence initial={false}>
            {!isPresenting ? (
              <motion.div
                key="top-chrome"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 48, opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="shrink-0 overflow-hidden"
              >
                <TopChrome />
              </motion.div>
            ) : null}
          </AnimatePresence>

          {/* Scene area */}
          <main className="relative min-h-0 flex-1 overflow-hidden" aria-roledescription="slide" aria-label={`Scene ${scene.num} of ${SCENES.length}: ${scene.title}`}>
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.div
                key={`${scene.id}:${runKey}`}
                data-scene-root
                custom={direction}
                initial={{ opacity: 0, x: offset }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: reducedMotion ? 0 : -offset * 0.7 }}
                transition={sceneTransition}
                className="h-full w-full"
              >
                <SceneComponent />
              </motion.div>
            </AnimatePresence>

            {/* Paused indicator */}
            <AnimatePresence>
              {paused ? (
                <motion.div
                  key="paused"
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: reducedMotion ? 0 : 0.22 }}
                  role="status"
                  aria-live="polite"
                  className="pointer-events-none absolute left-1/2 top-3 z-30 flex -translate-x-1/2 items-center gap-2 rounded-[2px] border border-ink/40 bg-paper-3 px-4 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-red shadow-[0_10px_26px_-18px_rgba(40,34,24,0.6)]"
                >
                  <Pause className="h-3 w-3 fill-current" />
                  Paused — Space to resume
                </motion.div>
              ) : null}
            </AnimatePresence>
          </main>

          <BottomBar />
        </div>

        {/* Presenter notes (never shown while presenting) */}
        <NotesPanel />

        {/* Briefing overlay */}
        <AnimatePresence>{briefingOpen ? <BriefingOverlay onStart={handleStart} /> : null}</AnimatePresence>

        {/* Screen-reader announcements */}
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {`Scene ${scene.num} of ${SCENES.length}: ${scene.title}. Presenter: ${speaker.label}, roll ${speaker.roll}. ${paused ? 'Animation paused.' : ''}`}
        </div>
      </div>
    </div>
  );
}
