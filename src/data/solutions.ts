// Solutions by committee type. F-IDs refer to the feature map in plans/2026-10-20-verdict-site-content-upgrade.md §2,
// re-verified against VERDICT main 0b496f6 (20 Oct 2026). No fee-timing or hosting-region claims here (unverified / C6).
import type { Bullet } from './modules';
export type Solution = {
  slug: string; nav: string; card: string; title: string; description: string; h1: string; sub: string;
  pairs: { p: string; a: Bullet }[]; modules: string[]; note: string; faq: { q: string; a: string }[];
};
export const SOLUTIONS: Solution[] = [
  {
    slug: 'universities', nav: 'Universities', title: 'Research ethics software for universities',
    card: 'Student and staff applications in one queue, with checklists that catch missing documents before review.',
    description: 'One queue for student and staff applications, with checklists and turnaround metrics.',
    h1: 'Ethics review that keeps up with your research students.',
    sub: 'University RECs and IRBs handle a steady flow of student and staff applications. VERDICT keeps them in one queue, complete before review starts.',
    pairs: [
      { p: 'Applications arrive with documents missing.', a: { t: 'Each submission type has its own checklist and required fields, so gaps are caught at submission.', f: 'F4' } },
      { p: 'Reviewers are chased by email.', a: { t: 'Reviewers get invitations they accept or decline, with in-app and email notifications.', f: 'F5 F13' } },
      { p: 'No one can see how long reviews take.', a: { t: 'Reports show turnaround against your full-board and expedited targets.', f: 'F15 F3' } },
    ],
    modules: ['applications', 'review', 'reporting'],
    note: 'Students register as local or international individual applicants, alongside staff and institutions.',
    faq: [
      { q: 'Can students apply without an institutional account?', a: 'Yes. Researchers, including local and international students and independent researchers, can register as individual applicants.' },
      { q: 'Can we use our own forms and checklists?', a: 'Yes. Your administrators choose the submission types, the documents each one needs and which fields are required.' },
      { q: 'Do reviewers see each other’s opinions?', a: 'Only after recording their own. The secretariat sees all opinions as they come in.' },
    ],
  },
  {
    slug: 'hospitals', nav: 'Hospitals & research institutes', title: 'Ethics review software for hospitals',
    card: 'Full-board and expedited pathways, each with its own turnaround target, and meetings tied to the studies on the agenda.',
    description: 'Full-board and expedited pathways, meetings and versioned letters for hospital RECs.',
    h1: 'Full-board and expedited review, run to the same record.',
    sub: 'Hospital and research-institute committees juggle meetings, pathways and letters across many studies. VERDICT keeps them on one study record.',
    pairs: [
      { p: 'Full-board and expedited studies run on different clocks.', a: { t: 'Review pathways with turnaround targets for full-board and expedited-type review.', f: 'F3' } },
      { p: 'Meeting agendas live in separate documents.', a: { t: 'Meetings are linked to the studies on the agenda, with a versioned calendar PDF.', f: 'F8' } },
      { p: 'Letter versions and actions are hard to trace.', a: { t: 'Versioned approval and query letters, and an audit log of key actions.', f: 'F9 F10 F16' } },
    ],
    modules: ['review', 'meetings', 'letters'],
    note: 'Amendments and other submission types stay on the same study record as the original approval.',
    faq: [
      { q: 'Can we define our own review pathways?', a: 'Each submission type has a default pathway, such as full board or expedited, or lets the applicant choose one.' },
      { q: 'Can we keep the signed copy of a letter?', a: 'Yes. Upload the signed copy to each version of the approval letter.' },
      { q: 'Who can see the audit log?', a: 'Administrators, through roles and capabilities you control.' },
    ],
  },
  {
    slug: 'independent', nav: 'Independent & national RECs', title: 'Software for independent and national RECs',
    card: 'Accept applications from any institution or researcher, invoice fees in the currencies you use, and let anyone verify your letters.',
    description: 'Accept applications from any institution, invoice fees, and let anyone verify your letters.',
    h1: 'Built for committees that review everyone’s research.',
    sub: 'Independent and national committees serve applicants from many institutions, often for a fee. VERDICT handles both, under your committee’s own address.',
    pairs: [
      { p: 'Applicants come from many institutions, or none.', a: { t: 'Applicants register as an institution or as an individual researcher.', f: 'F1' } },
      { p: 'Fees are tracked in spreadsheets.', a: { t: 'A fee schedule, proforma invoices, waivers, refunds and receipts, in the currencies you use.', f: 'F14' } },
      { p: 'Funders and journals ask whether a letter is genuine.', a: { t: 'Approval letters, query letters and invoices carry a code anyone can check on your verification page.', f: 'F11' } },
    ],
    modules: ['applications', 'billing', 'letters'],
    note: 'Your committee runs on its own database at its own address, such as yourcommittee.verdictethics.com.',
    faq: [
      { q: 'Is billing required?', a: 'No. Billing is optional and off by default; switch it on if your committee charges fees.' },
      { q: 'How does someone verify a letter?', a: 'Each letter carries a code. Anyone can enter it on your committee’s verification page to confirm the letter is genuine.' },
      { q: 'Is our data shared with other committees?', a: 'No. Each committee runs on its own database.' },
    ],
  },
];
