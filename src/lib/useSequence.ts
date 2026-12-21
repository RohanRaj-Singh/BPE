import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { usePresentation } from '../state/PresentationContext';

export interface SequenceOptions {
  /** Duration in ms for each timed step. Step count = durations.length + 1 (final state). */
  durations: number[];
  autoStart?: boolean;
}

export interface SequenceApi {
  /** Current step index, 0..durations.length. */
  step: number;
  /** Number of timed transitions; the final resting state is index `count`. */
  count: number;
  /** True while auto-advance is enabled. */
  running: boolean;
  /** True when the final step is visible. */
  done: boolean;
  pausedGlobal: boolean;
  reducedMotion: boolean;
  next: () => void;
  prev: () => void;
  goTo: (step: number) => void;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  restart: () => void;
}

/**
 * Timer-driven step sequencer with pause/resume that preserves the remaining time
 * of the current step. Respects the global Space-to-pause control and the user's
 * reduced-motion preference (no automatic advancement when reduced motion is set;
 * the presenter can still step manually).
 */
export function useSequence({ durations, autoStart = true }: SequenceOptions): SequenceApi {
  const { paused: pausedGlobal, reducedMotion } = usePresentation();
  const steps = durations.length;
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(autoStart);

  const remainingRef = useRef<number>(durations[0] ?? 0);
  const durationsRef = useRef(durations);
  durationsRef.current = durations;

  useEffect(() => {
    if (!running || pausedGlobal || reducedMotion) return;
    if (step >= steps) {
      setRunning(false);
      return;
    }
    const delay = Math.max(120, remainingRef.current);
    const armedAt = performance.now();
    let fired = false;
    const id = window.setTimeout(() => {
      fired = true;
      const nextStep = Math.min(step + 1, steps);
      remainingRef.current = durationsRef.current[nextStep] ?? 0;
      setStep(nextStep);
    }, delay);
    return () => {
      window.clearTimeout(id);
      if (!fired) {
        const elapsed = performance.now() - armedAt;
        remainingRef.current = Math.max(150, delay - elapsed);
      }
    };
  }, [running, pausedGlobal, reducedMotion, step, steps]);

  const goTo = useCallback(
    (target: number) => {
      const clamped = Math.max(0, Math.min(steps, Math.round(target)));
      remainingRef.current = durationsRef.current[clamped] ?? 0;
      setStep(clamped);
      setRunning(clamped < steps);
    },
    [steps],
  );

  const play = useCallback(() => {
    if (step >= steps) {
      remainingRef.current = durationsRef.current[0] ?? 0;
      setStep(0);
    }
    setRunning(true);
  }, [step, steps]);

  const pause = useCallback(() => setRunning(false), []);

  const toggle = useCallback(() => {
    if (running) {
      setRunning(false);
      return;
    }
    if (step >= steps) {
      remainingRef.current = durationsRef.current[0] ?? 0;
      setStep(0);
    }
    setRunning(true);
  }, [running, step, steps]);

  const restart = useCallback(() => {
    remainingRef.current = durationsRef.current[0] ?? 0;
    setStep(0);
    setRunning(true);
  }, []);

  const next = useCallback(() => goTo(step + 1), [goTo, step]);
  const prev = useCallback(() => goTo(step - 1), [goTo, step]);

  return useMemo(
    () => ({
      step,
      count: steps,
      running,
      done: step >= steps,
      pausedGlobal,
      reducedMotion,
      next,
      prev,
      goTo,
      play,
      pause,
      toggle,
      restart,
    }),
    [step, steps, running, pausedGlobal, reducedMotion, next, prev, goTo, play, pause, toggle, restart],
  );
}
