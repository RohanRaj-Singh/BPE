import type { LeadInput, RegisterLead } from '../lib/leadEngine';

/* Scene 09 — Lead Intelligence Lab. All data here is synthetic (reserved .test
 * domain and UK 07700 900xxx drama-range numbers). */

export type PresetKey = 'A' | 'B' | 'C';

export interface DemoPreset {
  key: PresetKey;
  title: string;
  tagline: string;
  input: LeadInput;
  legend: string;
}

/** Synthetic existing register used only for the duplicate-lookup demonstration. */
export const SYNTHETIC_REGISTER: RegisterLead[] = [
  {
    leadId: 'L-1042',
    fullName: 'Synthetic existing lead (L-1042)',
    email: 'returning@example.test',
    phone: '+44 7700 900123',
    productInterest: 'Scientific calculators · 30 units',
    status: 'follow_up_due',
    owner: 'Reviewer · synthetic',
  },
];

export const DEMO_PRESETS: DemoPreset[] = [
  {
    key: 'A',
    title: 'High-priority quote request',
    tagline: 'Quote request + product detail + valid email · consent granted',
    legend: 'Score 4 → high-priority human review → registered → reviewer notified.',
    input: {
      fullName: 'Synthetic Lead A',
      email: 'alex.rivera@example.test',
      phone: '+44 7700 900101',
      preferredContact: 'email',
      productInterest: 'G-SHOCK watch range',
      requirement: 'Quotation for 25 units for a retail display',
      requestType: 'quote',
      consent: 'granted',
    },
  },
  {
    key: 'B',
    title: 'Returning enquiry · duplicate',
    tagline: 'Same normalised email + phone as existing lead L-1042',
    legend: 'Lookup matches on email + phone → no new lead row → duplicate_review task.',
    input: {
      fullName: 'Synthetic Lead B',
      email: 'returning@example.test',
      phone: '+44 7700 900123',
      preferredContact: 'phone',
      productInterest: 'Scientific calculators',
      requirement: 'Reorder for the new academic term',
      requestType: 'quote',
      consent: 'granted',
    },
  },
  {
    key: 'C',
    title: 'Unknown / opted-out consent',
    tagline: 'Strong buying intent, but consent blocks outreach',
    legend: 'Score 4 cannot override the consent gate → priority_band suppressed.',
    input: {
      fullName: 'Synthetic Lead C',
      email: 'jordan.blake@example.test',
      phone: '+44 7700 900145',
      preferredContact: 'phone',
      productInterest: 'Digital keyboards',
      requirement: 'Quote for 12 classroom keyboards',
      requestType: 'quote',
      consent: 'opted_out',
    },
  },
];

export const BLANK_INPUT: LeadInput = {
  fullName: 'Synthetic Lead A',
  email: 'alex.rivera@example.test',
  phone: '+44 7700 900101',
  preferredContact: 'email',
  productInterest: 'G-SHOCK watch range',
  requirement: 'Quotation for 25 units for a retail display',
  requestType: 'quote',
  consent: 'granted',
};

export const CONTACT_OPTIONS = [
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone' },
  { value: 'none', label: 'Not provided' },
] as const;

export const REQUEST_OPTIONS = [
  { value: 'quote', label: 'Quote / sales contact' },
  { value: 'general', label: 'General information' },
  { value: 'support', label: 'Product support' },
] as const;

export const CONSENT_OPTIONS = [
  { value: 'granted', label: 'Granted' },
  { value: 'unknown', label: 'Unknown' },
  { value: 'opted_out', label: 'Opted out' },
] as const;
