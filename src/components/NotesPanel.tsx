import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Clock3, Keyboard, ShieldAlert, StickyNote, UserRound, X } from 'lucide-react';
import { SCENES } from '../content/deck';
import { PRESENTER_NOTES } from '../content/notes';
import { SCENE_SPEAKERS, getSpeaker } from '../config/presenters';
import { PACING_PRESETS, formatClock } from '../config/timing';
import { usePresentation } from '../state/PresentationContext';

/**
 * Optional presenter-notes slide-over. Lives inside the 1600×900 stage on the right.
 * Always hidden in presentation mode; the open state persists in localStorage.
 */
export function NotesPanel() {
  const {
    notesOpen,
    isPresenting,
    briefingOpen,
    sceneIndex,
    pacing,
    presenterCount,
    toggleNotes,
    playCue,
  } = usePresentation();

  const scene = SCENES[sceneIndex];
  const note = PRESENTER_NOTES[scene.id];
  const speaker = getSpeaker(SCENE_SPEAKERS[presenterCount][scene.id]);
  const preset = PACING_PRESETS[pacing];
  const budget = preset.sceneSeconds[scene.id];
  const open = notesOpen && !isPresenting && !briefingOpen;

  return (
    <AnimatePresence>
      {open ? (
        <motion.aside
          key="notes-panel"
          initial={{ x: 480, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 480, opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-y-0 right-0 z-40 flex w-[460px] flex-col border-l-2 border-ink bg-paper-3 text-ink shadow-[-20px_0_50px_-28px_rgba(40,34,24,0.45)]"
          aria-label={`Presenter notes for scene ${scene.num}: ${scene.title}`}
        >
          <div className="flex shrink-0 items-center justify-between border-b border-ink/25 px-5 py-3.5">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-[2px] border border-ink/50 bg-paper text-ink">
                <StickyNote className="h-4 w-4" />
              </span>
              <div>
                <div className="font-display text-[22px] font-semibold uppercase leading-none tracking-[0.01em] text-ink">
                  Presenter script
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-3">
                  Sheet {scene.num} / {SCENES.length} · {scene.section}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                toggleNotes();
                playCue('tick');
              }}
              aria-label="Close presenter notes"
              title="Close notes (N or Esc)"
              className="grid h-8 w-8 place-items-center rounded-[2px] border border-ink/30 text-ink-3 transition hover:border-ink hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="shrink-0 border-b border-ink/25 px-5 py-4">
            <h2 className="font-display text-[27px] font-semibold uppercase leading-[0.98] tracking-[0.005em] text-ink">
              {scene.title}
            </h2>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <div className="border border-ink/25 px-3 py-2">
                <div className="label-mono text-ink-4">Speaker</div>
                <div className="mt-1.5 flex items-start gap-2">
                  <UserRound className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet" />
                  <div className="min-w-0">
                    <div className="text-[14px] font-semibold leading-tight text-ink">{speaker.label}</div>
                    <div className="mt-0.5 truncate font-mono text-[10px] uppercase tracking-[0.06em] text-ink-3">
                      {speaker.memberLabel} · {speaker.roll}
                    </div>
                  </div>
                </div>
              </div>
              <div className="border border-ink/25 px-3 py-2">
                <div className="label-mono text-ink-4">Suggested duration</div>
                <div className="mt-1.5 flex items-start gap-2">
                  <Clock3 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue" />
                  <div className="min-w-0">
                    <div className="text-[14px] font-semibold leading-tight text-ink">≈ {formatClock(budget)}</div>
                    <div className="mt-0.5 truncate font-mono text-[10px] uppercase tracking-[0.06em] text-ink-3">
                      {preset.label}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="scroll-thin min-h-0 flex-1 overflow-y-auto px-5 py-4">
            <NoteSection label="How to frame it">
              <p className="text-[16px] leading-[1.5] text-ink-2">{note.explanation}</p>
            </NoteSection>

            <NoteSection label="Key points to land">
              <ul className="flex flex-col gap-2.5">
                {note.points.map((point, i) => (
                  <li key={point} className="flex gap-3 border-b border-ink/10 pb-2.5 text-[15px] leading-[1.4] text-ink-2 last:border-b-0 last:pb-0">
                    <span className="mt-0.5 w-5 shrink-0 font-mono text-[12px] font-semibold text-red">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </NoteSection>

            <NoteSection label="Animation sync cues">
              <div className="flex flex-col">
                {note.cues.map((cue) => (
                  <div key={cue.at} className="grid grid-cols-[92px_1fr] gap-3 border-t border-ink/15 py-2.5 first:border-t-0 first:pt-0">
                    <span className="font-mono text-[11px] font-semibold uppercase leading-snug tracking-[0.02em] text-blue">
                      {cue.at}
                    </span>
                    <span className="text-[14px] leading-[1.4] text-ink-2">{cue.action}</span>
                  </div>
                ))}
              </div>
            </NoteSection>

            <NoteSection label="Hand-off to the next sheet">
              <div className="flex gap-2.5 border-l-2 border-blue pl-3">
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-blue" />
                <p className="text-[15px] leading-[1.4] text-ink-2">{note.transition}</p>
              </div>
            </NoteSection>

            {note.guardrail ? (
              <div className="mt-5 flex items-start gap-2.5 border border-red/50 bg-red/[0.05] px-3.5 py-3">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-red" />
                <div>
                  <div className="label-mono text-red">Academic-integrity guardrail</div>
                  <p className="mt-1 text-[14px] leading-[1.4] text-ink-2">{note.guardrail}</p>
                </div>
              </div>
            ) : null}
          </div>

          <div className="flex shrink-0 items-center justify-between border-t border-ink/25 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-4">
            <span className="flex items-center gap-1.5">
              <Keyboard className="h-3.5 w-3.5" /> N or Esc closes notes
            </span>
            <span>
              {scene.num} / {SCENES.length}
            </span>
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}

function NoteSection({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="mb-5 last:mb-0">
      <div className="mb-2 border-b border-ink/25 pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-3">
        {label}
      </div>
      {children}
    </section>
  );
}
