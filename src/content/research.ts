/* External research and project evidence register.
 * Every statistic used in the deck is traceable to a source below.
 * External findings are industry context only — they are not Casio data,
 * business validation, or measured results of this prototype. */

export interface EvidenceSource {
  id: string;
  lead: string;
  title: string;
  date: string;
  url: string;
  accessed?: string;
  sample: string;
  limitation: string;
}

export const EVIDENCE_SOURCES: Record<string, EvidenceSource> = {
  hbr2011: {
    id: 'hbr2011',
    lead: 'Oldroyd, McElheran & Elkington (2011)',
    title: 'The Short Life of Online Sales Leads',
    date: 'March 2011, Harvard Business Review',
    url: 'https://hbr.org/2011/03/the-short-life-of-online-sales-leads',
    accessed: '21 Dec 2026',
    sample:
      'Audit of 2,241 U.S. companies responding to a web-generated test lead; separate study of 1.25 million sales leads from 29 B2C and 13 B2B U.S. companies.',
    limitation:
      'U.S. cross-industry research from 2011; not online-retail-only, not Casio, and not our prototype. Associations, not proof of causation.',
  },
  gartner2020: {
    id: 'gartner2020',
    lead: 'Gartner (2020 research)',
    title: 'Data Quality: Why It Matters and How to Achieve It',
    date: 'Gartner research from 2020; page updated 2026',
    url: 'https://www.gartner.com/en/data-analytics/topics/data-quality',
    accessed: '21 Dec 2026',
    sample:
      'Gartner research and surveys; exact sample method is not stated on the public summary page.',
    limitation:
      'Analyst estimate across industries; not a lead-management study, not Casio, and not a measured result of our prototype.',
  },
  experian2021: {
    id: 'experian2021',
    lead: 'Experian / Abraham (2021)',
    title: 'Highlights from Our 2021 Global Data Management Research',
    date: '25 February 2021',
    url: 'https://www.experian.com/blogs/news/2021/02/25/highlights-2021-global-data-management-research/',
    accessed: '21 Dec 2026',
    sample: 'Survey of 700 business leaders across the U.S., U.K. and Brazil.',
    limitation:
      'Vendor research, self-reported, cross-industry and collected during the pandemic; not Casio or our prototype.',
  },
  mckinsey2017: {
    id: 'mckinsey2017',
    lead: 'Manyika et al. / McKinsey Global Institute (2017)',
    title: 'A Future That Works: Automation, Employment, and Productivity',
    date: 'January 2017',
    url: 'https://www.mckinsey.com/~/media/mckinsey/featured%20insights/digital%20disruption/harnessing%20automation%20for%20a%20future%20that%20works/mgi-a-future-that-works_executive-summary.pdf',
    accessed: '21 Dec 2026',
    sample:
      'Analysis of more than 2,000 work activities across about 800 occupations; 46 economies representing about 80% of the global workforce; US activity exhibits use BLS data.',
    limitation:
      'Technical automation potential, not actual adoption or guaranteed business results; global macro analysis, not lead-management-specific.',
  },
  deloitte2020: {
    id: 'deloitte2020',
    lead: 'Telford, Schaefer & Polner / Deloitte Insights (2020)',
    title: 'Automation with intelligence: Pursuing organisation-wide reimagination',
    date: '25 November 2020',
    url: 'https://www.deloitte.com/us/en/insights/topics/talent/intelligent-automation-2020-survey-results.html',
    accessed: '21 Dec 2026',
    sample:
      'Annual global survey of executives; the article reports responses but does not state the sample size.',
    limitation:
      'Self-reported, cross-industry executive survey; not specific to online retail, lead management or our prototype.',
  },
  ico: {
    id: 'ico',
    lead: 'Information Commissioner’s Office (UK)',
    title: 'What is valid consent?',
    date: 'Accessed 21 Dec 2026; guidance under review following the Data (Use and Access) Act',
    url: 'https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/consent/what-is-valid-consent/',
    accessed: '21 Dec 2026',
    sample: 'Regulatory guidance on UK GDPR consent; not a statistical sample.',
    limitation:
      'UK legal/regulatory guidance, not legal advice; other jurisdictions may differ.',
  },
  hubspotCasio: {
    id: 'hubspotCasio',
    lead: 'HubSpot (vendor-published case study)',
    title: 'Casio grows eCommerce customers 27% in a year with HubSpot CRM',
    date: 'Undated; accessed 21 Dec 2026',
    url: 'https://www.hubspot.com/case-studies/casio',
    accessed: '21 Dec 2026',
    sample: 'Single-company case study of Casio UK & Ireland’s HubSpot adoption.',
    limitation:
      'Vendor-published and self-reported; outcomes are not independently verified and describe Casio’s HubSpot adoption — not our prototype or internal Casio lead-handling procedures.',
  },
  parasuraman1997: {
    id: 'parasuraman1997',
    lead: 'Parasuraman & Riley (1997)',
    title: 'Humans and Automation: Use, Misuse, Disuse, Abuse',
    date: 'Human Factors, 39(2), 230–253, June 1997',
    url: 'https://doi.org/10.1518/001872097778543886',
    accessed: '21 Dec 2026',
    sample: 'Conceptual/review paper in human factors; not a single empirical sample.',
    limitation:
      'Foundational human-factors framework, not lead-management research; used as design principles (monitoring, feedback, override, overreliance), not quantitative predictions.',
  },
  report: {
    id: 'report',
    lead: 'Project team',
    title: 'BPE_Assignment_Report_Professional_v2.docx — Process Discovery & Automation',
    date: 'Course assignment report (project source)',
    url: 'local file: BPE_Assignment_Report_Professional_v2.docx',
    sample: 'Primary source for BP-01, BP-02, prototype design and evidence boundaries.',
    limitation:
      'Contains expected outcomes only; no n8n execution logs, screenshots or business-owner validation are attached.',
  },
};

export const HBR_RESPONSE_AUDIT = [
  { label: 'Within 1 hour', value: 37, color: '#3b6b51' },
  { label: '1–24 hours', value: 16, color: '#456787' },
  { label: 'More than 24 hours', value: 24, color: '#8b611d' },
  { label: 'Never responded', value: 23, color: '#b23a24' },
];

export const HBR_QUALIFICATION = [
  { label: 'Contacted within 1 hour vs even 1 hour later', multiple: 7, text: '≈7×' },
  { label: 'Contacted within 1 hour vs 24 hours or later', multiple: 60, text: '>60×' },
];

export const GARTNER_STATS = {
  averageAnnualCost: '$12.9M',
  doNotMeasure: 59,
};

export const EXPERIAN_STATS = [
  { label: 'Lack trust in data assets', value: 55 },
  { label: 'Customer/prospect data inaccurate (≈1 in 3)', value: 33 },
  { label: 'Have seen impacts of poor data quality', value: 95 },
];

export const MCKINSEY_ACTIVITY_POTENTIAL = [
  { label: 'Collect data', value: 64, kind: 'data' },
  { label: 'Process data', value: 69, kind: 'data' },
  { label: 'Predictable physical', value: 81, kind: 'other' },
  { label: 'Interfacing with stakeholders', value: 20, kind: 'human' },
  { label: 'Applying expertise', value: 18, kind: 'human' },
  { label: 'Managing people', value: 9, kind: 'human' },
] as const;

export const DELOITTE_STATS = {
  embarked: 73,
  piloting: 37,
  scaling: 13,
  processMonitoring: 33,
  processMining: 20,
};

export const CASIO_HUBSPOT_FIRST_YEAR = [
  { label: 'Website traffic', value: 12 },
  { label: 'Leads', value: 496 },
];

export const CASIO_HUBSPOT_RECENT = [
  { label: 'Web visits', value: 54 },
  { label: 'New contacts', value: 71 },
  { label: 'Customers', value: 27 },
];
