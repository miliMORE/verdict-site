// Committee records. Nothing is public unless its `approved` flag is set.
// listed() and visible() return nothing while the client switch is off, and that
// branch is omitted from the build (see astro.config.mjs).
import { SHOW_VIBRI_CLIENT } from '../config';

export type PartnerType = 'university' | 'hospital' | 'research-institute' | 'independent-rec' | 'national-rec';
export type Partner = {
  slug: string; name: string; logo?: string; logoAlt?: string;
  country: string;
  type?: PartnerType;           // undefined until confirmed
  since?: string;               // 'YYYY-MM', undefined until confirmed
  quote?: { text: string; final: boolean; by?: string; role?: string };
  caseStudyHref?: string;
  approved: { listing: boolean; logo: boolean; quote: boolean; caseStudy: boolean };
  approvedRef?: string;         // where Collo's written OK is recorded
};
export const TYPE_LABEL: Record<PartnerType, string> = {
  university: 'University', hospital: 'Hospital', 'research-institute': 'Research institute',
  'independent-rec': 'Independent research ethics committee (REC)', 'national-rec': 'National REC',
};

// Homepage hero line. Empty in the build while the switch is off.
export const gatedHeroLine = SHOW_VIBRI_CLIENT ? 'Live with VIBRI ESRC, our first committee.' : '';
// Nav, footer, about, and homepage links. Empty in the build while the switch is off.
export const gatedPartnersHref = SHOW_VIBRI_CLIENT ? '/partners' : '';
export const gatedSeePartnersLabel = SHOW_VIBRI_CLIENT ? 'See committees using VERDICT →' : '';
export const gatedPartnersUsingLabel = SHOW_VIBRI_CLIENT ? 'Committees using VERDICT' : '';

async function loadGatedPartners(): Promise<Partner[]> {
  if (!SHOW_VIBRI_CLIENT) return [];
  // Collo (2026-10-20): VIBRI ESRC may be shown (logo, card, case study, quote). The committee type,
  // start date and final quote wording are NOT confirmed. Leave them undefined; never guess them.
  // Collo (2026-10-23): describe VIBRI ESRC as an "independent research ethics committee (REC)"; show NO start date.
  // Quote and case study stay gated until Collo supplies the quote wording.
  const logoMod = await import('../assets/partners/vibri-esrc.webp');
  const imported = logoMod.default as { src: string } | string;
  const logo = typeof imported === 'string' ? imported : imported.src;
  const partners: Partner[] = [{
    slug: 'vibri-esrc', name: 'VIBRI ESRC', country: 'Kenya', type: 'independent-rec', // since: deliberately unset (Collo, 2026-10-23: no start date)
    logo, logoAlt: 'VIBRI ESRC logo: VIBRI (Victoria Biomedical Research Institute), an independent research ethics committee (REC)',
    // DRAFT wording, not final: stays unpublished until Collo confirms the exact text.
    quote: { text: '[DRAFT, NOT FINAL] VERDICT has made our review process faster, more transparent and easier to track, for applicants, reviewers and our secretariat alike.', final: false },
    approved: { listing: true, logo: true, quote: false, caseStudy: false },
    approvedRef: 'Collo, chat 2026-10-20 01:54 EAT: VIBRI ESRC logo, card, case study and quote may be shown; 2026-10-23: type = independent research ethics committee (REC), no start date shown; quote wording pending',
    caseStudyHref: '/partners/vibri-esrc',
  }];
  for (const p of partners) {
    if (p.approved.quote && (!p.approvedRef || !p.quote?.final || /\[DRAFT|TBC|TODO/i.test(p.quote.text)))
      throw new Error(`partners.ts: quote for ${p.slug} is approved but not final/recorded`);
    if (p.approved.caseStudy && (!p.type || !p.approvedRef))
      throw new Error(`partners.ts: case study for ${p.slug} needs a confirmed type and recorded approval`);
    if (p.slug === 'vibri-esrc' && p.since)
      throw new Error('partners.ts: Collo (2026-10-23) asked for no start date on VIBRI ESRC');
  }
  return partners;
}

// The VIBRI ESRC entry stays in this file. These two helpers return nothing for it while the switch is off.
export const PARTNERS: Partner[] = SHOW_VIBRI_CLIENT ? await loadGatedPartners() : [];
export const visible = (k: keyof Partner['approved']) =>
  PARTNERS.filter((p) => SHOW_VIBRI_CLIENT && p.approved.listing && p.approved[k]);
export const listed = () => PARTNERS.filter((p) => SHOW_VIBRI_CLIENT && p.approved.listing);
