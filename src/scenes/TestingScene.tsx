import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SceneFrame, cx } from '../components/ui';
import {
  OUTCOME_LABEL,
  TEST_CASES,
  TEST_EVIDENCE_META,
  VERIFICATION_CLASSES,
  type TestCase,
  type TestOutcome,
  type VerificationStatus,
} from '../content/testEvidence';
import { usePresentation } from '../state/PresentationContext';

const OUTCOME_CLASS: Record<TestOutcome, string> = {
  pending: 'text-amber',
  pass: 'text-mint',
  fail: 'text-red',
  partial: 'text-violet',
};

const VERIFY_STATUS: Record<VerificationStatus, { label: string; className: string }> = {
  pending: { label: 'Awaiting verification', className: 'text-amber' },
  verified: { label: 'Verified', className: 'text-mint' },
  not_run: { label: 'Not run', className: 'text-red' },
};

/* -------------------------------------------------------------------------- */
/* Scene 27 — Testing: evidence status                                        */
/* -------------------------------------------------------------------------- */

export function TestingStatusScene() {
  const passed = TEST_CASES.filter((t) => t.outcome === 'pass').length;
  const pending = TEST_CASES.filter((t) => t.outcome === 'pending').length;
  const attached = TEST_EVIDENCE_META.evidenceAttached;

  return (
    <SceneFrame
      num="27"
      section="Testing"
      title="Testing: evidence status"
      subtitle="Seven expected outcomes — no actual result is claimed without execution evidence."
      right={
        <span className={cx('font-mono text-[11px] font-semibold uppercase tracking-[0.1em]', attached ? 'text-mint' : 'text-amber')}>
          {attached ? 'Evidence attached' : 'No evidence attached'}
        </span>
      }
    >
      <div className="flex h-full flex-col justify-between">
        <div className={cx('border-y-2 py-6', attached ? 'border-mint' : 'border-amber')}>
          <div className={cx('font-mono text-[11px] font-semibold uppercase tracking-[0.12em]', attached ? 'text-mint' : 'text-amber')}>
            {attached ? 'Execution evidence attached' : TEST_EVIDENCE_META.title}
          </div>
          <div className="mt-2 flex items-end justify-between gap-8">
            <h2 className="max-w-[900px] font-display text-[54px] font-semibold uppercase leading-[0.88] tracking-[-0.01em] text-ink">
              {attached ? 'Evidence linked to expected outcomes' : 'Expected outcomes, pending evidence'}
            </h2>
            <div className="shrink-0 text-right font-mono text-[12px] font-semibold uppercase leading-[1.6] tracking-[0.06em] text-ink-3">
              {pending} awaiting
              <br />
              {passed} passed
              <br />
              {TEST_CASES.length - pending - passed} other
            </div>
          </div>
          <p className="mt-3 max-w-[980px] text-[17px] leading-[1.38] text-ink-2">
            No n8n execution logs, screenshots, timings or recovery records were supplied with the report — so no case is marked passed.
          </p>
        </div>

        <div>
          <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">
            Verification classes · kept separate
          </div>
          <div className="grid grid-cols-3 gap-7">
            {VERIFICATION_CLASSES.map((vc) => {
              const st = VERIFY_STATUS[vc.status];
              return (
                <div key={vc.id} className="border-t-2 border-ink/25 pt-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-[24px] font-semibold uppercase leading-none text-ink">{vc.label}</span>
                    <span className={cx('shrink-0 font-mono text-[9.5px] font-semibold uppercase tracking-[0.07em]', st.className)}>
                      {st.label}
                    </span>
                  </div>
                  <div className="mt-1 text-[14px] leading-[1.35] text-ink-3">{vc.detail}</div>
                </div>
              );
            })}
          </div>

          <p className="mt-5 border-t border-ink/25 pt-3 text-[15px] leading-[1.38] text-ink-2">
            Acceptance rule: a case is marked passed only when execution evidence confirms the expected result.
          </p>
        </div>
      </div>
    </SceneFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* Scenes 28–29 — Test plan splits                                            */
/* -------------------------------------------------------------------------- */

export function TestingPlanNormalScene() {
  const cases = TEST_CASES.filter((t) => ['T-01', 'T-02', 'T-03', 'T-04'].includes(t.id));
  return (
    <TestingPlanScene
      num="28"
      title="Test plan: normal, validation, duplicate, consent"
      subtitle="Expected outcomes T-01–T-04 — actual results not yet recorded."
      cases={cases}
    />
  );
}

export function TestingPlanExceptionScene() {
  const cases = TEST_CASES.filter((t) => ['T-05', 'T-06', 'T-07'].includes(t.id));
  return (
    <TestingPlanScene
      num="29"
      title="Test plan: routing, failure, overdue"
      subtitle="Expected outcomes T-05–T-07 — actual results not yet recorded."
      cases={cases}
    />
  );
}

export function TestingEvidenceScene() {
  return (
    <TestingPlanScene
      num="13"
      title="Testing and verification"
      subtitle="Expected outcomes T-01–T-07 — 0 passed, 7 awaiting evidence. Synthetic rule-engine scenarios are not n8n execution evidence; no logs, screenshots or real operational testing are attached."
      cases={TEST_CASES}
      right={
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-amber">
          No execution evidence attached · {TEST_CASES.length} awaiting
        </span>
      }
    />
  );
}

const ROW_GRID = 'grid grid-cols-[56px_minmax(0,1fr)_190px_116px] items-center gap-3';

function TestingPlanScene({
  num,
  title,
  subtitle,
  cases,
  right,
}: {
  num: string;
  title: string;
  subtitle: string;
  cases: TestCase[];
  right?: ReactNode;
}) {
  const { playCue } = usePresentation();
  const [selectedId, setSelectedId] = useState<string>(cases[0].id);
  const selected = cases.find((t) => t.id === selectedId) ?? cases[0];
  const classOfSelected = VERIFICATION_CLASSES.find((c) => c.label === selected.verificationClass);

  return (
    <SceneFrame
      num={num}
      section="Testing & verification"
      title={title}
      subtitle={subtitle}
      right={
        right ?? (
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-amber">
            Expected outcomes · evidence pending
          </span>
        )
      }
    >
      <div className="grid h-full grid-cols-12 gap-8">
        <section className="col-span-8 flex min-h-0 flex-col border-r border-ink/20 pr-8">
          <div className={cx(ROW_GRID, 'shrink-0 border-b border-ink/25 pb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-3')}>
            <span>ID</span>
            <span>Scenario</span>
            <span>Group</span>
            <span>Outcome</span>
          </div>
          <div className="flex min-h-0 flex-1 flex-col">
            {cases.map((test) => {
              const active = test.id === selected.id;
              return (
                <button
                  key={test.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedId(test.id);
                    playCue('tick');
                  }}
                  className={cx(
                    ROW_GRID,
                    'flex-1 border-b border-l-2 border-b-ink/15 px-2 text-left transition-colors last:border-b-0',
                    active ? 'border-l-red bg-red/[0.04]' : 'border-l-transparent hover:bg-ink/[0.03]',
                  )}
                >
                  <span className={cx('font-mono text-[13px] font-semibold tracking-[0.04em]', active ? 'text-red' : 'text-ink-2')}>
                    {test.id}
                  </span>
                  <span className={cx('font-display text-[28px] font-semibold uppercase leading-[0.95]', active ? 'text-ink' : 'text-ink-2')}>
                    {test.scenario}
                  </span>
                  <span className="font-mono text-[10px] uppercase leading-[1.4] tracking-[0.05em] text-ink-4">{test.group}</span>
                  <span className={cx('font-mono text-[10.5px] font-semibold uppercase tracking-[0.07em]', OUTCOME_CLASS[test.outcome])}>
                    {OUTCOME_LABEL[test.outcome]}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-2 shrink-0 border-t border-amber/40 pt-2 text-[13.5px] leading-[1.38] text-ink-2">
            Full expected result, acceptance criterion and evidence requirements are in the detail column.
          </p>
        </section>

        <aside className="col-span-4 flex min-h-0 flex-col">
          <div className="flex shrink-0 items-baseline justify-between gap-2 border-b border-ink/25 pb-2">
            <span className="font-mono text-[12px] font-semibold tracking-[0.06em] text-red">{selected.id}</span>
            <span className={cx('font-mono text-[10px] font-semibold uppercase tracking-[0.08em]', OUTCOME_CLASS[selected.outcome])}>
              {OUTCOME_LABEL[selected.outcome]}
            </span>
          </div>

          <div className="scroll-thin min-h-0 flex-1 overflow-y-auto pr-1">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-3 pt-3"
              >
                <div>
                  <h2 className="font-display text-[38px] font-semibold uppercase leading-[0.9] tracking-[0.005em] text-ink">
                    {selected.scenario}
                  </h2>
                  <p className="mt-2 text-[15px] leading-[1.38] text-ink-2">
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-ink-4">Condition · </span>
                    {selected.condition}
                  </p>
                </div>

                <DetailBlock label="Expected result" tone="blue">
                  {selected.expected}
                </DetailBlock>

                <DetailBlock label="Actual result" tone="amber">
                  {selected.actual ? (
                    <span className="text-ink">{selected.actual}</span>
                  ) : (
                    'Not recorded. No execution has been evidenced for this case.'
                  )}
                </DetailBlock>

                <DetailBlock label="Acceptance criterion" tone="mint">
                  {selected.acceptance}
                </DetailBlock>

                <DetailBlock label="Evidence to capture" tone="neutral">
                  {selected.evidenceToCapture}
                </DetailBlock>

                <div className="border-t border-ink/20 pt-2.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-3">Verification class</span>
                    <span className="text-right text-[12.5px] font-medium text-ink-2">{selected.verificationClass}</span>
                  </div>
                  <div className="mt-1.5 flex items-baseline justify-between gap-3">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-3">Evidence reference</span>
                    <span className={cx('font-mono text-[10.5px] font-semibold', selected.evidenceRef ? 'text-mint' : 'text-amber')}>
                      {selected.evidenceRef ?? 'Not attached'}
                    </span>
                  </div>
                  {classOfSelected ? (
                    <div className="mt-1.5 text-[12.5px] leading-[1.35] text-ink-3">{classOfSelected.detail}</div>
                  ) : null}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </aside>
      </div>
    </SceneFrame>
  );
}

function DetailBlock({
  label,
  tone,
  children,
}: {
  label: string;
  tone: 'neutral' | 'blue' | 'mint' | 'amber';
  children: ReactNode;
}) {
  const color = tone === 'blue' ? 'text-blue' : tone === 'mint' ? 'text-mint' : tone === 'amber' ? 'text-amber' : 'text-ink-3';
  return (
    <div className="border-t border-ink/20 pt-2">
      <div className={cx('font-mono text-[10px] font-semibold uppercase tracking-[0.08em]', color)}>{label}</div>
      <p className="mt-1 text-[14px] leading-[1.4] text-ink-2">{children}</p>
    </div>
  );
}
