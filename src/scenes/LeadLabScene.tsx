import { useMemo, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { SceneFrame, TONE, cx, type Tone } from '../components/ui';
import {
  CONSENT_OPTIONS,
  CONTACT_OPTIONS,
  DEMO_PRESETS,
  REQUEST_OPTIONS,
  SYNTHETIC_REGISTER,
  type PresetKey,
} from '../content/leadDemo';
import { OUTCOME_META, runLead, type LeadInput, type LeadRun } from '../lib/leadEngine';
import { WEBHOOK_URL, buildPayload, sendToWebhook, validatePayload, type WebhookResult } from '../lib/n8nWebhook';
import { useSequence } from '../lib/useSequence';
import { usePresentation } from '../state/PresentationContext';

const TRACE_DURATIONS = [260, 260, 260, 260, 260, 260];

type StageStatus = 'ok' | 'stop' | 'skip' | 'info';

interface TraceStage {
  key: string;
  title: string;
  summary: string;
  detail: string;
  status: StageStatus;
}

function buildTrace(run: LeadRun): TraceStage[] {
  const { evaluation, duplicate, outcome, queueItem } = run;
  const valid = evaluation.validation.valid;
  const score = evaluation.score.total;
  const { consent } = evaluation;
  const earned = evaluation.score.rules.filter((r) => r.earned);

  const validate: TraceStage = valid
    ? {
        key: 'validate',
        title: 'Validate required fields',
        summary: 'Pass — name present + at least one usable contact channel',
        detail: `Email ${evaluation.validation.emailValid ? 'valid' : 'invalid or blank'} · phone ${evaluation.validation.phoneValid ? 'valid' : 'invalid or blank'}. Originals are preserved for audit.`,
        status: 'ok',
      }
    : {
        key: 'validate',
        title: 'Validate required fields',
        summary: 'Stop — hard validation gate failed',
        detail: `${evaluation.validation.issues.join(' · ')}. Nothing is looked up or registered until this passes.`,
        status: 'stop',
      };

  let dupStage: TraceStage;
  if (outcome === 'correction') {
    dupStage = {
      key: 'duplicate',
      title: 'Duplicate lookup',
      summary: 'Not reached — validation failed first',
      detail: 'No register lookup or append happens for an invalid payload.',
      status: 'skip',
    };
  } else if (duplicate.found && duplicate.lead) {
    dupStage = {
      key: 'duplicate',
      title: 'Duplicate lookup',
      summary: `Likely duplicate → existing ${duplicate.lead.leadId}`,
      detail: `Exact normalised match on ${duplicate.matchedFields.join(' + ')}. No fuzzy match and no blind second lead row; a person confirms the duplicate.`,
      status: 'stop',
    };
  } else {
    dupStage = {
      key: 'duplicate',
      title: 'Duplicate lookup',
      summary: 'No exact match in the synthetic register',
      detail: `Looked up normalised email (${duplicate.emailNormalized || '—'}) and phone (${duplicate.phoneNormalized || '—'}).`,
      status: 'ok',
    };
  }

  let consentStage: TraceStage;
  if (outcome === 'correction') {
    consentStage = {
      key: 'consent',
      title: 'Consent & opt-out gate',
      summary: 'Not reached — validation failed first',
      detail: 'Consent is only meaningful once the payload is identifiable and contactable.',
      status: 'skip',
    };
  } else if (consent.outreachAllowed) {
    consentStage = {
      key: 'consent',
      title: 'Consent & opt-out gate',
      summary: 'Pass — consent granted',
      detail: `${consent.detail}${outcome === 'duplicate' ? ' Duplicate review is still required.' : ''}`,
      status: 'ok',
    };
  } else {
    consentStage = {
      key: 'consent',
      title: 'Consent & opt-out gate',
      summary: `Stop — ${consent.label.toLowerCase()}`,
      detail: consent.detail,
      status: 'stop',
    };
  }

  const scoreBits = earned.length ? earned.map((r) => `+${r.points} ${r.id === 'quote' ? 'quote request' : r.id === 'product' ? 'product / requirement' : 'valid preferred method'}`).join(' · ') : 'no scoring rules earned';

  let scoreStage: TraceStage;
  if (outcome === 'correction') {
    scoreStage = {
      key: 'score',
      title: 'Priority score',
      summary: 'Not used — no lead is being routed',
      detail: 'Score is only meaningful for a valid, accepted lead.',
      status: 'skip',
    };
  } else if (outcome === 'duplicate') {
    scoreStage = {
      key: 'score',
      title: 'Priority score',
      summary: `Raw score ${score} recorded for context`,
      detail: `${scoreBits}. Score cannot override duplicate handling — a person confirms the match.`,
      status: 'info',
    };
  } else if (outcome === 'suppressed') {
    scoreStage = {
      key: 'score',
      title: 'Priority score',
      summary: `Score ${score} computed — cannot override consent`,
      detail: `${scoreBits}. priority_band becomes suppressed because of eligibility, not because of a low score.`,
      status: 'info',
    };
  } else {
    scoreStage = {
      key: 'score',
      title: 'Priority score',
      summary: `Score ${score} → ${evaluation.scoreBand === 'high_review' ? 'high priority (≥ 2)' : 'standard (0–1)'}`,
      detail: `${scoreBits}. Score is a transparent routing aid — not a purchase prediction or a sales decision.`,
      status: 'ok',
    };
  }

  let routeStage: TraceStage;
  if (outcome === 'correction') {
    routeStage = {
      key: 'route',
      title: 'Route outcome',
      summary: 'Returned for correction — no lead registered',
      detail: `${queueItem.label}. The submission can be corrected and resubmitted.`,
      status: 'stop',
    };
  } else if (outcome === 'duplicate') {
    routeStage = {
      key: 'route',
      title: 'Route outcome',
      summary: 'duplicate_review → human duplicate review',
      detail: `${queueItem.label}, assigned to the ${queueItem.assignedTo.toLowerCase()}. No new accepted lead row is created.`,
      status: 'stop',
    };
  } else if (outcome === 'suppressed') {
    routeStage = {
      key: 'route',
      title: 'Route outcome',
      summary: 'suppressed → no outreach queued',
      detail: `${queueItem.label}. Unknown consent stays suppressed until it is explicitly resolved.`,
      status: 'stop',
    };
  } else if (outcome === 'high_review') {
    routeStage = {
      key: 'route',
      title: 'Route outcome',
      summary: 'high_review → high-priority human review task',
      detail: `${queueItem.label} (queue task_type = human_approval). The reviewer decides qualification and any permitted next step.`,
      status: 'ok',
    };
  } else {
    routeStage = {
      key: 'route',
      title: 'Route outcome',
      summary: 'standard → follow-up queue',
      detail: `${queueItem.label} (queue task_type = follow_up). A person still owns and performs the follow-up.`,
      status: 'ok',
    };
  }

  return [validate, dupStage, consentStage, scoreStage, routeStage];
}

const STATUS_STYLE: Record<StageStatus, { text: string; ring: string; label: string }> = {
  ok: { text: 'text-mint', ring: 'border-mint text-mint', label: 'pass' },
  stop: { text: 'text-red', ring: 'border-red text-red', label: 'stop' },
  skip: { text: 'text-ink-3', ring: 'border-ink/25 text-ink-4', label: 'not reached' },
  info: { text: 'text-amber', ring: 'border-amber text-amber', label: 'recorded' },
};

const OUTCOME_LINE: Record<LeadRun['outcome'], string> = {
  high_review: 'Valid lead registered once, then queued for a high-priority human reviewer.',
  standard: 'Valid lead registered once and placed in the standard follow-up queue.',
  duplicate: 'Matched an existing lead on normalised contact details — a person confirms the duplicate.',
  suppressed: 'Consent blocks outreach no matter how high the score climbs.',
  correction: 'Payload failed hard validation — nothing was registered.',
};

const CONSENT_TONE: Record<LeadInput['consent'], Tone> = {
  granted: 'mint',
  unknown: 'amber',
  opted_out: 'rose',
};

const FIELD_CLS =
  'w-full rounded-none border-0 border-b border-ink/35 bg-transparent px-0 py-[5px] text-[14px] text-ink placeholder:text-ink-4 transition-colors focus:border-red focus:outline-none';

export function LeadLabScene() {
  const { playCue } = usePresentation();
  const [input, setInput] = useState<LeadInput>(DEMO_PRESETS[0].input);
  const [presetKey, setPresetKey] = useState<PresetKey | null>('A');
  const [runId, setRunId] = useState(0);
  const [sending, setSending] = useState(false);
  const [webhook, setWebhook] = useState<WebhookResult | null>(null);

  const run = useMemo(() => runLead(input, SYNTHETIC_REGISTER), [input]);
  const trace = useMemo(() => buildTrace(run), [run]);
  const meta = OUTCOME_META[run.outcome];
  const preset = DEMO_PRESETS.find((p) => p.key === presetKey) ?? null;
  const consentTone = CONSENT_TONE[input.consent];

  const update = <K extends keyof LeadInput>(key: K, value: LeadInput[K]) => {
    setInput((prev) => ({ ...prev, [key]: value }));
    setPresetKey(null);
  };

  const applyPreset = (key: PresetKey) => {
    const found = DEMO_PRESETS.find((p) => p.key === key);
    if (!found) return;
    setInput(found.input);
    setPresetKey(key);
    setRunId((r) => r + 1);
    playCue('open');
  };

  const evaluate = () => {
    setRunId((r) => r + 1);
    playCue(run.outcome === 'correction' || run.outcome === 'suppressed' ? 'block' : run.outcome === 'duplicate' ? 'tick' : 'success');
  };

  const reset = () => {
    setInput(DEMO_PRESETS[0].input);
    setPresetKey(DEMO_PRESETS[0].key);
    setRunId((r) => r + 1);
    setWebhook(null);
    playCue('tick');
  };

  const sendToN8n = async () => {
    const payload = buildPayload(input);
    const issues = validatePayload(payload);
    if (issues.length > 0) {
      setWebhook({
        ok: false,
        status: 0,
        statusText: 'Blocked before sending',
        body: issues.join(' '),
        durationMs: 0,
        at: new Date().toISOString(),
        target: WEBHOOK_URL,
      });
      playCue('block');
      return;
    }

    setSending(true);
    setWebhook(null);
    playCue('open');
    const result = await sendToWebhook(payload);
    setWebhook(result);
    setSending(false);
    playCue(result.ok ? 'success' : 'block');
  };

  const queue = run.queueItem;
  const leadIdText = run.outcome === 'duplicate' && run.duplicate.lead ? run.duplicate.lead.leadId : null;

  const consequences: { label: string; value: string; note: string; tone: Tone }[] = [
    {
      label: 'Google Sheets',
      value:
        run.outcome === 'correction'
          ? 'No row written'
          : run.outcome === 'duplicate'
            ? 'No new lead row'
            : run.outcome === 'suppressed'
              ? 'Outreach suppressed'
              : 'Lead row appended',
      note:
        run.outcome === 'correction'
          ? 'Returned for correction; nothing appended.'
          : run.outcome === 'duplicate'
            ? `Existing ${leadIdText ?? 'lead'} kept; duplicate_review raised instead.`
            : run.outcome === 'suppressed'
              ? 'No outreach queued; record handling follows suppression policy.'
              : `Generated lead_id · priority_band ${run.priorityBand}.`,
      tone: run.outcome === 'high_review' || run.outcome === 'standard' ? 'mint' : run.outcome === 'suppressed' || run.outcome === 'correction' ? 'rose' : 'amber',
    },
    {
      label: 'Queue item',
      value:
        queue.taskType === null
          ? 'None queued'
          : queue.taskType === 'human_approval'
            ? 'human_approval'
            : queue.taskType === 'duplicate_review'
              ? 'duplicate_review'
              : queue.taskType === 'correction'
                ? 'Correction response'
                : 'follow_up',
      note: queue.label,
      tone: queue.taskType === 'human_approval' ? 'violet' : queue.taskType === 'duplicate_review' || queue.taskType === 'correction' ? 'amber' : queue.taskType === 'follow_up' ? 'cyan' : 'neutral',
    },
    {
      label: 'Human reviewer',
      value: run.reviewerNotified ? 'Notified — internal Gmail' : 'Not notified',
      note: run.reviewerNotified
        ? 'Addressed to the assigned internal reviewer, never the prospect.'
        : 'No internal notification is triggered on this path.',
      tone: run.reviewerNotified ? 'violet' : 'neutral',
    },
    {
      label: 'Customer marketing',
      value: 'None — never sent',
      note: 'The workflow contains no automated customer messaging node.',
      tone: 'neutral',
    },
  ];

  return (
    <SceneFrame
      num="12"
      section="Automation"
      title="Working prototype demonstration"
      subtitle="Evaluate the rule engine in-browser, then send the same synthetic payload to the live n8n webhook."
      right={<span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-amber">Synthetic test enquiries · .test domain only</span>}
    >
      <div className="grid h-full grid-cols-12 gap-8">
        {/* Left: presets + editable payload */}
        <div className="col-span-5 flex min-h-0 flex-col border-r border-ink/20 pr-7">
          <section className="shrink-0">
            <div className="flex items-baseline justify-between gap-4 border-b border-ink/25 pb-2">
              <h2 className="font-display text-[27px] font-semibold uppercase leading-none tracking-[0.005em] text-ink">Scenario presets</h2>
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-4">reserved .test domain</span>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-3">
              {DEMO_PRESETS.map((p) => {
                const active = presetKey === p.key;
                return (
                  <button
                    key={p.key}
                    type="button"
                    title={p.legend}
                    aria-pressed={active}
                    onClick={() => applyPreset(p.key)}
                    className={cx(
                      'border-b-2 pb-2 text-left transition-colors',
                      active ? 'border-red' : 'border-transparent hover:border-ink/30',
                    )}
                  >
                    <span className={cx('font-mono text-[11px] font-bold', active ? 'text-red' : 'text-ink-4')}>{p.key}</span>
                    <span className={cx('mt-1 block font-display text-[20px] font-semibold uppercase leading-[0.95]', active ? 'text-ink' : 'text-ink-3')}>
                      {p.title}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-[13.5px] leading-[1.38] text-ink-3">
              {preset ? (
                <>
                  <span className="font-semibold text-ink-2">Preset {preset.key}:</span> {preset.legend}
                </>
              ) : (
                <>
                  <span className="font-semibold text-ink-2">Custom synthetic payload:</span> edit any field below and the engine re-evaluates immediately.
                </>
              )}
            </p>
          </section>

          <section className="mt-3 flex min-h-0 flex-1 flex-col">
            <div className="flex shrink-0 items-baseline justify-between gap-4 border-b border-ink/25 pb-1.5">
              <h2 className="font-display text-[24px] font-semibold uppercase leading-none tracking-[0.005em] text-ink">Synthetic inquiry payload</h2>
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-red">never use real data</span>
            </div>

            <div className="mt-3 grid min-h-0 flex-1 grid-cols-2 content-between gap-x-5 gap-y-2.5">
              <Field label="Full name" htmlFor="lab-name">
                <input
                  id="lab-name"
                  type="text"
                  value={input.fullName}
                  onChange={(e) => update('fullName', e.target.value)}
                  placeholder="Synthetic Lead"
                  className={FIELD_CLS}
                  autoComplete="off"
                  spellCheck={false}
                />
              </Field>
              <Field label="Email address" htmlFor="lab-email">
                <input
                  id="lab-email"
                  type="text"
                  value={input.email}
                  onChange={(e) => update('email', e.target.value)}
                  placeholder="lead@example.test"
                  className={cx(FIELD_CLS, 'font-mono text-[12.5px]')}
                  autoComplete="off"
                  spellCheck={false}
                />
              </Field>
              <Field label="Phone number" htmlFor="lab-phone">
                <input
                  id="lab-phone"
                  type="text"
                  value={input.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  placeholder="+44 7700 900000"
                  className={cx(FIELD_CLS, 'font-mono text-[12.5px]')}
                  autoComplete="off"
                  spellCheck={false}
                />
              </Field>
              <Field label="Preferred contact method" htmlFor="lab-preferred">
                <select
                  id="lab-preferred"
                  value={input.preferredContact}
                  onChange={(e) => update('preferredContact', e.target.value as LeadInput['preferredContact'])}
                  className={cx(FIELD_CLS, '[&>option]:bg-paper')}
                >
                  {CONTACT_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Product interest" htmlFor="lab-product">
                <input
                  id="lab-product"
                  type="text"
                  value={input.productInterest}
                  onChange={(e) => update('productInterest', e.target.value)}
                  placeholder="e.g. G-SHOCK watch range"
                  className={FIELD_CLS}
                  autoComplete="off"
                />
              </Field>
              <Field label="Request type" htmlFor="lab-request">
                <select
                  id="lab-request"
                  value={input.requestType}
                  onChange={(e) => update('requestType', e.target.value as LeadInput['requestType'])}
                  className={cx(FIELD_CLS, '[&>option]:bg-paper')}
                >
                  {REQUEST_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </Field>
              <div className="col-span-2">
                <Field label="Requirement / message" htmlFor="lab-req">
                  <input
                    id="lab-req"
                    type="text"
                    value={input.requirement}
                    onChange={(e) => update('requirement', e.target.value)}
                    placeholder="What the synthetic prospect is asking for"
                    className={FIELD_CLS}
                    autoComplete="off"
                  />
                </Field>
              </div>
              <Field label="Consent to be contacted" htmlFor="lab-consent">
                <select
                  id="lab-consent"
                  value={input.consent}
                  onChange={(e) => update('consent', e.target.value as LeadInput['consent'])}
                  className={cx(FIELD_CLS, '[&>option]:bg-paper')}
                >
                  {CONSENT_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </Field>
              <div className="flex flex-col justify-end pb-1">
                <div className="font-mono text-[10px] uppercase leading-[1.4] tracking-[0.04em] text-ink-4">
                  Existing register: <span className="text-ink-2">{SYNTHETIC_REGISTER[0].email}</span>
                  <br />
                  <span className="text-ink-2">+44 7700 900123</span>
                </div>
              </div>
            </div>

            <div className="mt-3 flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={evaluate}
                className="flex h-10 flex-1 items-center justify-center gap-2 border border-ink bg-ink px-4 font-display text-[18px] font-semibold uppercase tracking-[0.02em] text-paper transition hover:bg-ink-2 active:translate-y-px"
              >
                Evaluate synthetic payload
              </button>
              <button
                type="button"
                onClick={sendToN8n}
                disabled={sending}
                className="flex h-10 shrink-0 items-center justify-center gap-2 border border-blue px-4 font-display text-[15px] font-semibold uppercase tracking-[0.02em] text-blue transition hover:bg-blue/[0.08] active:translate-y-px disabled:opacity-50"
              >
                {sending ? 'Sending…' : 'Send to n8n'}
              </button>
              <button
                type="button"
                onClick={reset}
                title="Reset to Preset A"
                aria-label="Reset to Preset A"
                className="h-10 shrink-0 border border-ink/35 px-4 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-ink-2 transition hover:border-ink hover:text-ink"
              >
                Reset A
              </button>
            </div>

            {webhook ? (
              <div
                className={cx(
                  'mt-2 shrink-0 border px-3 py-2 font-mono text-[10.5px] leading-[1.45]',
                  webhook.ok ? 'border-mint bg-mint/[0.06] text-mint' : 'border-red bg-red/[0.05] text-red',
                )}
              >
                <span className="font-semibold uppercase tracking-[0.06em]">
                  n8n webhook {webhook.ok ? 'accepted' : 'failed'}
                </span>{' '}
                <span className="text-ink-3">
                  HTTP {webhook.status} {webhook.statusText} · {webhook.durationMs} ms · {webhook.at}
                </span>
                {webhook.body ? (
                  <div className="mt-1 break-all text-ink-2">
                    <span className="text-ink-4">Response:</span> {webhook.body}
                  </div>
                ) : null}
                {webhook.ok ? (
                  <div className="mt-1 text-ink-3">
                    The workflow accepted the submission (HTTP {webhook.status}). The webhook acknowledges receipt only —
                    check the n8n execution and the lead sheet for the validation, duplicate and consent outcome.
                  </div>
                ) : (
                  <div className="mt-1 text-ink-3">
                    Target: <span className="text-ink-2">{webhook.target}</span> — if this is a CORS block, add the app origin to
                    the webhook’s Allowed Origins.
                  </div>
                )}
              </div>
            ) : null}
          </section>
        </div>

        {/* Right: outcome + trace + consequences */}
        <div className="col-span-7 flex min-h-0 flex-col">
          {/* Outcome */}
          <section className="shrink-0 border-b-2 border-ink/30 pb-3">
            <div className="grid grid-cols-12 gap-5">
              <div className="col-span-8 min-w-0">
                <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-red">
                  Outcome · {meta.short}
                </div>
                <h2 className="mt-1 font-display text-[40px] font-semibold uppercase leading-[0.9] tracking-[0.005em] text-ink">
                  {meta.label}
                </h2>
                <p className="mt-1.5 max-w-[580px] text-[15px] leading-[1.38] text-ink-2">{OUTCOME_LINE[run.outcome]}</p>
                <div className="mt-2 flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.06em]">
                  <span className={cx('font-semibold', TONE[consentTone].text)}>
                    {input.consent === 'granted' ? 'Consent granted' : input.consent === 'opted_out' ? 'Opted out' : 'Consent unknown'}
                  </span>
                  <span className="h-3 w-px bg-ink/25" aria-hidden="true" />
                  <span className="text-ink-3">
                    {run.evaluation.consent.outreachAllowed ? 'outreach eligible' : 'outreach suppressed'}
                  </span>
                  <span className="h-3 w-px bg-ink/25" aria-hidden="true" />
                  <span className="text-ink-4">evaluated live · run {runId + 1}</span>
                </div>
              </div>
              <div className="col-span-4 flex items-end justify-end gap-3">
                <div className="text-right">
                  <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-3">Priority score</div>
                  <div className="font-display text-[76px] font-bold leading-[0.78] text-ink">
                    {run.evaluation.score.total}
                    <span className="text-[28px] font-medium text-ink-3"> / 4</span>
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.06em] text-ink-4">
                    ≥ 2 high priority · 0–1 standard
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-ink/15 pt-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-3">Score rules</span>
              {run.evaluation.score.rules.map((r) => (
                <span
                  key={r.id}
                  title={r.note}
                  className={cx(
                    'flex items-center gap-2 text-[13px] font-medium',
                    r.earned ? 'text-ink' : 'text-ink-4 line-through decoration-ink-4/60',
                  )}
                >
                  <span className={cx('h-2 w-2 shrink-0', r.earned ? 'bg-mint' : 'border border-ink/30 bg-transparent')} />
                  +{r.points} {r.id === 'quote' ? 'quote / sales-contact request' : r.id === 'product' ? 'product or requirement' : 'valid preferred method'}
                </span>
              ))}
            </div>
          </section>

          {/* Decision trace */}
          <section className="mt-3 flex min-h-0 flex-1 flex-col">
            <div className="flex shrink-0 items-baseline justify-between gap-4 border-b border-ink/25 pb-1.5">
              <div>
                <span className="font-display text-[26px] font-semibold uppercase leading-none tracking-[0.005em] text-ink">Decision trace</span>
                <span className="ml-3 font-mono text-[10.5px] uppercase tracking-[0.06em] text-ink-4">
                  Validate → Duplicate lookup → Consent gate → Score → Route
                </span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink-4">5 gates · 1 outcome</span>
            </div>

            <div className="mt-2 min-h-0 flex-1">
              <TraceView key={runId} stages={trace} />
            </div>
          </section>

          {/* Consequences */}
          <section className="shrink-0 border-t border-ink/25 pt-2.5">
            <div className="flex items-baseline justify-between gap-4 pb-2">
              <span className="font-display text-[23px] font-semibold uppercase leading-none tracking-[0.005em] text-ink">What the workflow would do</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink-4">
                rule engine · browser evaluation
              </span>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {consequences.map((c) => {
                const t = TONE[c.tone];
                return (
                  <div key={c.label} className="border-t-2 pt-2" style={{ borderColor: c.tone === 'neutral' ? 'rgba(28,31,27,0.3)' : t.hex }}>
                    <div className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-ink-4">{c.label}</div>
                    <div className="mt-1 font-display text-[20px] font-semibold uppercase leading-[0.95] text-ink">{c.value}</div>
                    <div className="mt-1 text-[12px] leading-[1.35] text-ink-3">{c.note}</div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </SceneFrame>
  );
}

/* ------------------------------ Form field ------------------------------ */

function Field({ label, htmlFor, children }: { label: string; htmlFor: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <label htmlFor={htmlFor} className="mb-0.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink-3">
        {label}
      </label>
      {children}
    </div>
  );
}

/* ------------------------------ Trace view ------------------------------ */

function TraceView({ stages }: { stages: TraceStage[] }) {
  const { reducedMotion } = usePresentation();
  const seq = useSequence({ durations: TRACE_DURATIONS });
  const revealed = reducedMotion ? stages.length : Math.min(seq.step + 1, stages.length);

  return (
    <div className="flex h-full flex-col">
      {stages.map((stage, i) => {
        const style = STATUS_STYLE[stage.status];
        const shown = i < revealed;
        return (
          <div key={stage.key} className="flex min-h-0 flex-1 items-stretch gap-3 border-b border-ink/10 last:border-b-0">
            <div className="flex w-8 shrink-0 flex-col items-center pt-1">
              <motion.span
                initial={false}
                animate={{ opacity: shown ? 1 : 0.32 }}
                transition={{ duration: reducedMotion ? 0 : 0.3 }}
                className={cx(
                  'relative z-10 grid h-7 w-7 place-items-center rounded-full border-2 bg-paper font-mono text-[10px] font-bold',
                  shown ? style.ring : 'border-ink/20 text-ink-4',
                )}
              >
                {String(i + 1).padStart(2, '0')}
              </motion.span>
              {i < stages.length - 1 ? <span className="my-0.5 w-px flex-1 bg-ink/20" aria-hidden="true" /> : null}
            </div>
            <motion.div
              initial={false}
              animate={{ opacity: shown ? 1 : 0.28, x: shown ? 0 : 8 }}
              transition={{ duration: reducedMotion ? 0 : 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="grid min-h-0 flex-1 grid-cols-12 items-center gap-4 py-1.5"
            >
              <div className="col-span-7 min-w-0">
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-[20px] font-semibold uppercase leading-none text-ink">{stage.title}</span>
                  <span className={cx('font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em]', style.text)}>
                    {style.label}
                  </span>
                </div>
                <div className={cx('mt-0.5 text-[13.5px] font-medium leading-snug', stage.status === 'skip' ? 'text-ink-3' : 'text-ink-2')}>
                  {stage.summary}
                </div>
              </div>
              <p className="col-span-5 text-[12px] leading-[1.38] text-ink-3">{stage.detail}</p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
