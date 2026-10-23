// Committees using VERDICT. Nothing here renders publicly unless its `approved` flag is true.
// Collo (2026-10-20): VIBRI ESRC may be shown (logo, card, case study, quote). The committee type,
// start date and final quote wording are NOT confirmed. Leave them undefined; never guess them.
// Collo (2026-10-23): describe VIBRI ESRC as an "independent research ethics committee (REC)"; show NO start date.
// Quote and case study stay gated until Collo supplies the quote wording.
export type PartnerType = 'university' | 'hospital' | 'research-institute' | 'independent-rec' | 'national-rec';
export type Partner = {
  slug: string; name: string; logo?: string; logoAlt?: string;
  country: string;
  type?: PartnerType;           // undefined until confirmed
  since?: string;               // 'YYYY-MM', undefined until confirmed
  quote?: { text: string; final: boolean; by?: string; role?: string };
  approved: { listing: boolean; logo: boolean; quote: boolean; caseStudy: boolean };
  approvedRef?: string;         // where Collo's written OK is recorded
};
export const TYPE_LABEL: Record<PartnerType, string> = {
  university: 'University', hospital: 'Hospital', 'research-institute': 'Research institute',
  'independent-rec': 'Independent research ethics committee (REC)', 'national-rec': 'National REC',
};
export const PARTNERS: Partner[] = [{
  slug: 'vibri-esrc', name: 'VIBRI ESRC', country: 'Kenya', type: 'independent-rec', // since: deliberately unset (Collo, 2026-10-23: no start date)
  logo: '/partners/vibri-esrc.webp', logoAlt: 'VIBRI ESRC logo: VIBRI (Victoria Biomedical Research Institute), an independent research ethics committee (REC)',
  // DRAFT wording, not final: stays unpublished until Collo confirms the exact text.
  quote: { text: '[DRAFT, NOT FINAL] VERDICT has made our review process faster, more transparent and easier to track, for applicants, reviewers and our secretariat alike.', final: false },
  approved: { listing: true, logo: true, quote: false, caseStudy: false },
  approvedRef: 'Collo, chat 2026-10-20 01:54 EAT: VIBRI ESRC logo, card, case study and quote may be shown; 2026-10-23: type = independent research ethics committee (REC), no start date shown; quote wording pending',
}];

// Build-time guard: a quote can only be published if it is final and approval is recorded.
for (const p of PARTNERS) {
  if (p.approved.quote && (!p.approvedRef || !p.quote?.final || /\[DRAFT|TBC|TODO/i.test(p.quote.text)))
    throw new Error(`partners.ts: quote for ${p.slug} is approved but not final/recorded`);
  if (p.approved.caseStudy && (!p.type || !p.approvedRef))
    throw new Error(`partners.ts: case study for ${p.slug} needs a confirmed type and recorded approval`);
  if (p.slug === 'vibri-esrc' && p.since)
    throw new Error('partners.ts: Collo (2026-10-23) asked for no start date on VIBRI ESRC');
}
export const visible = (k: keyof Partner['approved']) => PARTNERS.filter(p => p.approved.listing && p.approved[k]);
export const listed = () => PARTNERS.filter(p => p.approved.listing);
