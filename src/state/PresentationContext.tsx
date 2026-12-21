import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { SCENES, sceneIndexFromHash } from '../content/deck';
import type { PresenterCount } from '../config/presenters';
import type { PacingKey } from '../config/timing';
import { sound, type Cue } from '../lib/audio';

type Direction = 1 | -1;

interface PresentationState {
  sceneIndex: number;
  direction: Direction;
  paused: boolean;
  isPresenting: boolean;
  notesOpen: boolean;
  briefingOpen: boolean;
  audioMuted: boolean;
  pacing: PacingKey;
  presenterCount: PresenterCount;
  reducedMotion: boolean;
  /** Epoch ms when the current scene was entered. */
  sceneStartedAt: number;
  /** Epoch ms when the current timing session was (re)started. */
  sessionStartedAt: number;
  /** Accumulated ms for previous scenes in this timing session. */
  totalBaseMs: number;

  goTo: (index: number) => void;
  next: () => void;
  prev: () => void;
  first: () => void;
  last: () => void;
  togglePause: () => void;
  setPaused: (paused: boolean) => void;
  togglePresenting: () => void;
  exitPresenting: () => void;
  toggleNotes: () => void;
  setNotesOpen: (open: boolean) => void;
  setBriefingOpen: (open: boolean) => void;
  toggleMute: () => void;
  setPacing: (pacing: PacingKey) => void;
  setPresenterCount: (count: PresenterCount) => void;
  resetTimer: () => void;
  playCue: (cue: Cue) => void;
}

const PresentationContext = createContext<PresentationState | null>(null);

const STORAGE_PREFIX = 'bpe.presentation.';

function readStored<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + key);
    if (raw && (allowed as readonly string[]).includes(raw)) return raw as T;
  } catch {
    /* localStorage can be unavailable in private contexts */
  }
  return fallback;
}

function readStoredBool(key: string, fallback: boolean): boolean {
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + key);
    if (raw === '1') return true;
    if (raw === '0') return false;
  } catch {
    /* ignore */
  }
  return fallback;
}

function writeStored(key: string, value: string) {
  try {
    window.localStorage.setItem(STORAGE_PREFIX + key, value);
  } catch {
    /* ignore */
  }
}

function initialPacing(): PacingKey {
  const q = new URLSearchParams(window.location.search).get('pacing');
  if (q === 'full' || q === 'condensed') return q;
  return readStored('pacing', ['full', 'condensed'] as const, 'full');
}

function initialPresenterCount(): PresenterCount {
  return 5;
}

/** The briefing overlay opens on a clean URL; ?autostart=1 or a scene hash (#lead-lab) skips it. */
function initialBriefingOpen(): boolean {
  try {
    const q = new URLSearchParams(window.location.search);
    if (q.get('autostart') === '1') return false;
    if (window.location.hash.replace(/^#\/?/, '').trim().length > 0) return false;
  } catch {
    /* ignore */
  }
  return true;
}

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function PresentationProvider({ children }: { children: ReactNode }) {
  const [sceneIndex, setSceneIndex] = useState<number>(() => sceneIndexFromHash());
  const [direction, setDirection] = useState<Direction>(1);
  const [paused, setPaused] = useState(false);
  const [isPresenting, setIsPresenting] = useState(false);
  const [notesOpen, setNotesOpenState] = useState<boolean>(() => readStoredBool('notes', false));
  const [briefingOpen, setBriefingOpen] = useState<boolean>(initialBriefingOpen);
  const [audioMuted, setAudioMuted] = useState<boolean>(() => readStoredBool('muted', true));
  const [pacing, setPacingState] = useState<PacingKey>(initialPacing);
  const [presenterCount, setPresenterCountState] = useState<PresenterCount>(initialPresenterCount);
  const [reducedMotion, setReducedMotion] = useState<boolean>(prefersReducedMotion);
  const [sceneStartedAt, setSceneStartedAt] = useState<number>(() => Date.now());
  const [sessionStartedAt, setSessionStartedAt] = useState<number>(() => Date.now());
  const [totalBaseMs, setTotalBaseMs] = useState(0);

  const sceneIndexRef = useRef(sceneIndex);
  sceneIndexRef.current = sceneIndex;
  const sessionRef = useRef({ startedAt: sessionStartedAt, baseMs: 0 });
  const presentingRef = useRef(false);
  const notesBeforePresenting = useRef(false);
  const mutedRef = useRef(audioMuted);

  // Keep the sound engine in sync with mute state. Audio is muted by default.
  useEffect(() => {
    mutedRef.current = audioMuted;
    sound.setMuted(audioMuted);
    writeStored('muted', audioMuted ? '1' : '0');
  }, [audioMuted]);

  // Reduced-motion preference listener.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Track native fullscreen exit (Esc by the browser) so state never desyncs.
  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement && presentingRef.current) {
        presentingRef.current = false;
        setIsPresenting(false);
        setNotesOpenState(notesBeforePresenting.current);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const playCue = useCallback((cue: Cue) => {
    if (mutedRef.current) return;
    sound.play(cue);
  }, []);

  const goTo = useCallback(
    (target: number) => {
      const clamped = Math.max(0, Math.min(SCENES.length - 1, target));
      const current = sceneIndexRef.current;
      if (clamped === current) return;
      const now = Date.now();
      // Roll elapsed time into the session total.
      const elapsedThisScene = now - sessionRef.current.startedAt;
      sessionRef.current = { startedAt: now, baseMs: sessionRef.current.baseMs + elapsedThisScene };
      setTotalBaseMs(sessionRef.current.baseMs);
      setSessionStartedAt(now);
      setSceneStartedAt(now);
      setDirection(clamped > current ? 1 : -1);
      setSceneIndex(clamped);
      sceneIndexRef.current = clamped;
      setBriefingOpen(false);
      try {
        window.history.replaceState(null, '', `#${SCENES[clamped].id}`);
      } catch {
        /* ignore */
      }
      if (!mutedRef.current) sound.play('transition');
    },
    [],
  );

  const next = useCallback(() => goTo(sceneIndexRef.current + 1), [goTo]);
  const prev = useCallback(() => goTo(sceneIndexRef.current - 1), [goTo]);
  const first = useCallback(() => goTo(0), [goTo]);
  const last = useCallback(() => goTo(SCENES.length - 1), [goTo]);

  const togglePause = useCallback(() => {
    setPaused((p) => {
      const nextVal = !p;
      if (!mutedRef.current) sound.play('tick');
      return nextVal;
    });
  }, []);

  const setNotesOpen = useCallback((open: boolean) => {
    setNotesOpenState(open);
    writeStored('notes', open ? '1' : '0');
  }, []);

  const toggleNotes = useCallback(() => {
    setNotesOpenState((open) => {
      if (presentingRef.current) return open;
      writeStored('notes', !open ? '1' : '0');
      return !open;
    });
  }, []);

  const exitPresenting = useCallback(() => {
    if (!presentingRef.current) return;
    presentingRef.current = false;
    setIsPresenting(false);
    setNotesOpenState(notesBeforePresenting.current);
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => undefined);
    }
  }, []);

  const togglePresenting = useCallback(() => {
    if (presentingRef.current) {
      exitPresenting();
      return;
    }
    notesBeforePresenting.current = notesOpen;
    presentingRef.current = true;
    setIsPresenting(true);
    setNotesOpenState(false);
    setBriefingOpen(false);
    const el = document.documentElement as HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void };
    try {
      if (el.requestFullscreen) {
        void el.requestFullscreen().catch(() => undefined);
      } else if (el.webkitRequestFullscreen) {
        void Promise.resolve(el.webkitRequestFullscreen()).catch(() => undefined);
      }
    } catch {
      /* Fullscreen may be blocked (e.g. embedded preview). Chrome-less mode still works. */
    }
  }, [exitPresenting, notesOpen]);

  const toggleMute = useCallback(() => {
    setAudioMuted((muted) => {
      const nextMuted = !muted;
      // This runs inside a user gesture, so the AudioContext can be created safely.
      sound.setMuted(nextMuted);
      if (!nextMuted) {
        sound.warm();
        sound.play('tick');
      }
      return nextMuted;
    });
  }, []);

  const setPacing = useCallback((nextPacing: PacingKey) => {
    setPacingState(nextPacing);
    writeStored('pacing', nextPacing);
  }, []);

  const setPresenterCount = useCallback((count: PresenterCount) => {
    setPresenterCountState(count);
    writeStored('presenters', String(count));
  }, []);

  const resetTimer = useCallback(() => {
    const now = Date.now();
    sessionRef.current = { startedAt: now, baseMs: 0 };
    setTotalBaseMs(0);
    setSessionStartedAt(now);
    setSceneStartedAt(now);
  }, []);

  const value = useMemo<PresentationState>(
    () => ({
      sceneIndex,
      direction,
      paused,
      isPresenting,
      notesOpen,
      briefingOpen,
      audioMuted,
      pacing,
      presenterCount,
      reducedMotion,
      sceneStartedAt,
      sessionStartedAt,
      totalBaseMs,
      goTo,
      next,
      prev,
      first,
      last,
      togglePause,
      setPaused,
      togglePresenting,
      exitPresenting,
      toggleNotes,
      setNotesOpen,
      setBriefingOpen,
      toggleMute,
      setPacing,
      setPresenterCount,
      resetTimer,
      playCue,
    }),
    [
      sceneIndex,
      direction,
      paused,
      isPresenting,
      notesOpen,
      briefingOpen,
      audioMuted,
      pacing,
      presenterCount,
      reducedMotion,
      sceneStartedAt,
      sessionStartedAt,
      totalBaseMs,
      goTo,
      next,
      prev,
      first,
      last,
      togglePause,
      togglePresenting,
      exitPresenting,
      toggleNotes,
      setNotesOpen,
      toggleMute,
      setPacing,
      setPresenterCount,
      resetTimer,
      playCue,
    ],
  );

  return <PresentationContext.Provider value={value}>{children}</PresentationContext.Provider>;
}

export function usePresentation(): PresentationState {
  const ctx = useContext(PresentationContext);
  if (!ctx) throw new Error('usePresentation must be used inside <PresentationProvider>');
  return ctx;
}

/** Local ticking hook — isolates 500ms timer re-renders to the components that display clocks. */
export function useElapsed(): { sceneSeconds: number; totalSeconds: number } {
  const { sceneStartedAt, sessionStartedAt, totalBaseMs } = usePresentation();
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(id);
  }, [sceneStartedAt, sessionStartedAt, totalBaseMs]);
  return {
    sceneSeconds: Math.max(0, (now - sceneStartedAt) / 1000),
    totalSeconds: Math.max(0, (totalBaseMs + now - sessionStartedAt) / 1000),
  };
}
