/**
 * Pure, deterministic reproduction of the prototype's documented routing rules.
 * Source: report §12.3, §13.2–13.4, Appendix D and the project brief (Scene 09).
 *
 * Order implemented for the demonstration:
 *   1. Hard validation (required name + at least one usable contact channel)
 *   2. Duplicate lookup on normalized email / phone (exact match, no fuzzy merge)
 *   3. Consent gate — overrides the priority score; unknown is not consent
 *   4. Priority scoring — +2 quote/sales request, +1 product/requirement, +1 valid preferred contact
 *   5. Routing — score >= 2 high-priority human review; 0–1 standard queue; blocked -> suppressed
 *
 * The prototype never sends automated customer marketing messages. A Gmail notification
 * goes to the human reviewer only. No customer email is sent by the workflow.
 */

export type ConsentStatus = 'granted' | 'unknown' | 'opted_out';
export type RequestType = 'quote' | 'general' | 'support';
export type PreferredContact = 'email' | 'phone' | 'none';

export interface LeadInput {
  fullName: string;
  email: string;
  phone: string;
  preferredContact: PreferredContact;
  productInterest: string;
  requirement: string;
  requestType: RequestType;
  consent: ConsentStatus;
}

export interface ScoreRule {
  id: 'quote' | 'product' | 'preferred';
  label: string;
  points: number;
  earned: boolean;
  note: string;
}

export interface LeadEvaluation {
  validation: {
    valid: boolean;
    nameValid: boolean;
    emailValid: boolean;
    phoneValid: boolean;
    preferredValid: boolean;
    issues: string[];
  };
  score: {
    total: number;
    rules: ScoreRule[];
  };
  scoreBand: 'high_review' | 'standard';
  consent: {
    status: ConsentStatus;
    outreachAllowed: boolean;
    label: string;
    detail: string;
  };
  /** Final routing band stored in the lead register. */
  routing: 'high_review' | 'standard' | 'suppressed' | 'correction';
}

export interface RegisterLead {
  leadId: string;
  fullName: string;
  email: string;
  phone: string;
  productInterest: string;
  status: string;
  owner: string;
}

export interface DuplicateMatch {
  found: boolean;
  lead: RegisterLead | null;
  matchedFields: Array<'email' | 'phone'>;
  emailNormalized: string;
  phoneNormalized: string;
}

export interface LeadRun {
  evaluation: LeadEvaluation;
  duplicate: DuplicateMatch;
  outcome: 'correction' | 'duplicate' | 'suppressed' | 'high_review' | 'standard';
  sheetsAction:
    | 'no_row_invalid'
    | 'no_new_row_duplicate'
    | 'row_suppressed'
    | 'row_appended';
  queueItem: {
    taskType: 'duplicate_review' | 'human_approval' | 'follow_up' | 'correction' | null;
    assignedTo: string;
    label: string;
  };
  reviewerNotified: boolean;
  automatedCustomerMessage: false;
  priorityBand: 'high_review' | 'standard' | 'suppressed' | 'n/a';
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function normalizePhone(phone: string): string {
  return phone.replace(/[^\d+]/g, '').replace(/^\+/, '');
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normalizeEmail(email));
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function evaluateLead(input: LeadInput): LeadEvaluation {
  const nameValid = input.fullName.trim().length > 0;
  const emailValid = isValidEmail(input.email);
  const phoneValid = isValidPhone(input.phone);
  const issues: string[] = [];
  if (!nameValid) issues.push('Name is required');
  if (!emailValid && !phoneValid) issues.push('At least one usable contact channel (valid email or phone) is required');

  const preferredValid =
    (input.preferredContact === 'email' && emailValid) || (input.preferredContact === 'phone' && phoneValid);

  const valid = nameValid && (emailValid || phoneValid);

  const hasProductInfo = input.productInterest.trim().length > 0 || input.requirement.trim().length > 0;
  const quoteRequest = input.requestType === 'quote';

  const rules: ScoreRule[] = [
    {
      id: 'quote',
      label: 'Quote or sales-contact request',
      points: 2,
      earned: quoteRequest,
      note: quoteRequest ? 'Explicit quote / sales-contact request' : 'No explicit quote or sales-contact request',
    },
    {
      id: 'product',
      label: 'Product or requirements information',
      points: 1,
      earned: hasProductInfo,
      note: hasProductInfo ? 'Product interest or requirement supplied' : 'No product or requirement supplied',
    },
    {
      id: 'preferred',
      label: 'Valid preferred contact method',
      points: 1,
      earned: preferredValid,
      note:
        input.preferredContact === 'none'
          ? 'No preferred contact method selected'
          : preferredValid
            ? `Valid ${input.preferredContact} selected as preferred method`
            : `Preferred ${input.preferredContact} is missing or invalid`,
    },
  ];

  const total = rules.reduce((sum, r) => sum + (r.earned ? r.points : 0), 0);
  const scoreBand: LeadEvaluation['scoreBand'] = total >= 2 ? 'high_review' : 'standard';

  const consentGranted = input.consent === 'granted';
  const consentLabel =
    input.consent === 'granted' ? 'Consent granted' : input.consent === 'opted_out' ? 'Opted out' : 'Consent unknown';
  const consentDetail =
    input.consent === 'granted'
      ? 'Eligible for human-reviewed follow-up. Consent still does not authorise automated marketing.'
      : input.consent === 'opted_out'
        ? 'Communication suppressed. Opt-out overrides priority scoring.'
        : 'Outreach suppressed until consent is resolved. Missing or unknown consent is not treated as consent.';

  const routing: LeadEvaluation['routing'] = !valid
    ? 'correction'
    : !consentGranted
      ? 'suppressed'
      : scoreBand;

  return {
    validation: { valid, nameValid, emailValid, phoneValid, preferredValid, issues },
    score: { total, rules },
    scoreBand,
    consent: {
      status: input.consent,
      outreachAllowed: consentGranted,
      label: consentLabel,
      detail: consentDetail,
    },
    routing,
  };
}

/** Exact normalized lookup against the lightweight lead register. No fuzzy merge. */
export function findDuplicate(input: LeadInput, register: RegisterLead[]): DuplicateMatch {
  const emailNormalized = normalizeEmail(input.email);
  const phoneNormalized = normalizePhone(input.phone);
  let best: RegisterLead | null = null;
  let matchedFields: Array<'email' | 'phone'> = [];

  for (const lead of register) {
    const fields: Array<'email' | 'phone'> = [];
    if (emailNormalized && normalizeEmail(lead.email) === emailNormalized) fields.push('email');
    if (phoneNormalized && normalizePhone(lead.phone) === phoneNormalized) fields.push('phone');
    if (fields.length > matchedFields.length) {
      best = lead;
      matchedFields = fields;
    }
  }

  return { found: best !== null, lead: best, matchedFields, emailNormalized, phoneNormalized };
}

export function runLead(input: LeadInput, register: RegisterLead[]): LeadRun {
  const evaluation = evaluateLead(input);
  const duplicate = findDuplicate(input, register);

  if (!evaluation.validation.valid) {
    return {
      evaluation,
      duplicate,
      outcome: 'correction',
      sheetsAction: 'no_row_invalid',
      queueItem: {
        taskType: 'correction',
        assignedTo: 'Submission returned to prospect',
        label: 'No lead created — correction response',
      },
      reviewerNotified: false,
      automatedCustomerMessage: false,
      priorityBand: 'n/a',
    };
  }

  if (duplicate.found && duplicate.lead) {
    return {
      evaluation,
      duplicate,
      outcome: 'duplicate',
      sheetsAction: 'no_new_row_duplicate',
      queueItem: {
        taskType: 'duplicate_review',
        assignedTo: 'Duplicate review queue',
        label: `Human duplicate review — existing ${duplicate.lead.leadId}`,
      },
      reviewerNotified: true,
      automatedCustomerMessage: false,
      priorityBand: evaluation.consent.outreachAllowed ? evaluation.scoreBand : 'suppressed',
    };
  }

  if (!evaluation.consent.outreachAllowed) {
    return {
      evaluation,
      duplicate,
      outcome: 'suppressed',
      sheetsAction: 'row_suppressed',
      queueItem: {
        taskType: null,
        assignedTo: 'Suppressed — no reviewer outreach queued',
        label: 'Automated outreach suppressed by consent gate',
      },
      reviewerNotified: false,
      automatedCustomerMessage: false,
      priorityBand: 'suppressed',
    };
  }

  const high = evaluation.scoreBand === 'high_review';
  return {
    evaluation,
    duplicate,
    outcome: high ? 'high_review' : 'standard',
    sheetsAction: 'row_appended',
    queueItem: {
      taskType: high ? 'human_approval' : 'follow_up',
      assignedTo: high ? 'Assigned human reviewer' : 'Standard follow-up queue',
      label: high ? 'High-priority human review task' : 'Standard follow-up task',
    },
    reviewerNotified: true,
    automatedCustomerMessage: false,
    priorityBand: high ? 'high_review' : 'standard',
  };
}

export const OUTCOME_META: Record<
  LeadRun['outcome'],
  { label: string; short: string; tone: 'cyan' | 'violet' | 'amber' | 'rose' | 'mint' }
> = {
  high_review: { label: 'High-priority human review', short: 'high_review', tone: 'cyan' },
  standard: { label: 'Standard follow-up queue', short: 'standard', tone: 'violet' },
  duplicate: { label: 'Possible duplicate — human review', short: 'duplicate_review', tone: 'amber' },
  suppressed: { label: 'Outreach suppressed by consent gate', short: 'suppressed', tone: 'rose' },
  correction: { label: 'Returned for correction — not registered', short: 'needs_correction', tone: 'amber' },
};
