// Site navigation.
import { gatedPartnersHref } from './partners';
export type NavItem = { label: string; href: string; children?: { label: string; href: string; desc?: string }[] };
export const PRODUCT_LINKS = [
  { label: 'Applications', href: '/product/applications', desc: 'Registration, submissions, amendments' },
  { label: 'Review', href: '/product/review', desc: 'Invitations, scoping, blind opinions' },
  { label: 'Meetings', href: '/product/meetings', desc: 'Agendas and a versioned schedule' },
  { label: 'Decisions & letters', href: '/product/letters', desc: 'Outcomes, versioned and verifiable letters' },
  { label: 'Billing (optional)', href: '/product/billing', desc: 'Fees, invoices, waivers, receipts' },
  { label: 'Reports & audit', href: '/product/reporting', desc: 'Metrics, CSV exports, audit log' },
];
export const SOLUTION_LINKS = [
  { label: 'Universities', href: '/solutions/universities', desc: 'Student and staff applications in one queue' },
  { label: 'Hospitals & research institutes', href: '/solutions/hospitals', desc: 'Full-board and expedited, meetings, letters' },
  { label: 'Independent & national RECs', href: '/solutions/independent', desc: 'Any applicant, optional fees, verifiable letters' },
];
export const NAV: NavItem[] = [
  { label: 'Product', href: '/product', children: [{ label: 'All features', href: '/product', desc: 'Every module on one study record' }, ...PRODUCT_LINKS] },
  { label: 'Solutions', href: '/solutions', children: [{ label: 'All solutions', href: '/solutions', desc: 'By committee type' }, ...SOLUTION_LINKS] },
  { label: 'How it works', href: '/how-it-works' },
  { label: 'Security', href: '/security' },
  ...(gatedPartnersHref ? [{ label: 'Committees', href: gatedPartnersHref }] : []),
  { label: 'Resources', href: '/resources' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Contact', href: '/contact' },
];
// Breadcrumb labels for path segments.
export const CRUMB_LABELS: Record<string, string> = {
  product: 'Product', 'how-it-works': 'How it works', security: 'Security', partners: 'Committees', pricing: 'Pricing',
  contact: 'Contact', privacy: 'Privacy notice', terms: 'Terms of use', solutions: 'Solutions', resources: 'Resources', faq: 'FAQ', about: 'About',
  applications: 'Applications', review: 'Review', meetings: 'Meetings', letters: 'Decisions & letters', billing: 'Billing', reporting: 'Reports & audit',
  universities: 'Universities', hospitals: 'Hospitals & research institutes', independent: 'Independent & national RECs',
};
