/**
 * n8n webhook client for the BP-01 lead-intake workflow.
 *
 * Field names are case-sensitive and exact (n8n "bpe-lead-intake" webhook contract):
 *   name | email | phone | product_interest | requirements |
 *   preferred_contact_method | marketing_consent | request_quote | request_sales_contact | submitted_at
 *
 * The endpoint is configuration, not code: put the URL in .env as VITE_LEAD_WEBHOOK_URL.
 * Nothing is sent unless the presenter explicitly presses "Send to n8n".
 */

export interface WebhookPayload {
  name: string;
  email: string;
  phone: string;
  product_interest: string;
  requirements: string;
  preferred_contact_method: string;
  marketing_consent: 'yes' | 'no';
  request_quote: boolean;
  request_sales_contact: boolean;
  submitted_at: string;
}

export interface WebhookResult {
  ok: boolean;
  status: number;
  statusText: string;
  body: string;
  durationMs: number;
  at: string;
  target: string;
}

/** Webhook target. VITE_LEAD_WEBHOOK_URL wins; otherwise the documented n8n endpoint. */
export const WEBHOOK_URL =
  (import.meta.env.VITE_LEAD_WEBHOOK_URL as string | undefined)?.trim() ||
  'https://rohanrajsingh.app.n8n.cloud/webhook/bpe-lead-intake';

export function buildPayload(input: {
  fullName: string;
  email: string;
  phone: string;
  preferredContact: string;
  productInterest: string;
  requirement: string;
  requestType: string;
  consent: 'granted' | 'unknown' | 'opted_out';
}): WebhookPayload {
  // Only an explicit affirmative counts as granted; unknown must not become consent.
  const consent: 'yes' | 'no' = input.consent === 'granted' ? 'yes' : 'no';
  const wantsSalesContact = input.requestType === 'quote';

  return {
    name: input.fullName.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    product_interest: input.productInterest.trim(),
    requirements: input.requirement.trim(),
    preferred_contact_method: input.preferredContact,
    marketing_consent: consent,
    request_quote: wantsSalesContact,
    request_sales_contact: wantsSalesContact,
    submitted_at: new Date().toISOString(),
  };
}

/**
 * Client-side validation mirroring the webhook contract, so obviously invalid
 * payloads are caught before they reach the sheet as rejected rows.
 */
export function validatePayload(payload: WebhookPayload): string[] {
  const issues: string[] = [];
  if (!payload.name) issues.push('Name is required.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) issues.push('A valid email address is required.');
  if (!payload.product_interest && !payload.requirements) {
    issues.push('Fill product interest or requirements.');
  }
  if (payload.phone) {
    const digits = payload.phone.replace(/[^\d]/g, '');
    if (digits.length < 7 || digits.length > 15) issues.push('Phone must contain 7–15 digits.');
    if (!/^[+\d\s().-]+$/.test(payload.phone)) issues.push('Phone may only contain + ( ) - . and spaces.');
  }
  return issues;
}

export async function sendToWebhook(payload: WebhookPayload): Promise<WebhookResult> {
  const started = performance.now();
  const at = new Date().toISOString();

  try {
    const response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const body = await response.text();
    return {
      ok: response.ok,
      status: response.status,
      statusText: response.statusText,
      body: body.slice(0, 400),
      durationMs: Math.round(performance.now() - started),
      at,
      target: WEBHOOK_URL,
    };
  } catch (error) {
    return {
      ok: false,
      status: 0,
      statusText: 'Network / CORS error',
      body: error instanceof Error ? error.message : String(error),
      durationMs: Math.round(performance.now() - started),
      at,
      target: WEBHOOK_URL,
    };
  }
}
