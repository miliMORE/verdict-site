// Product modules. Every bullet carries the F-ID from the feature map in
// plans/2026-10-20-verdict-site-content-upgrade.md §2, re-verified against VERDICT main 0b496f6 (20 Oct 2026).
export type Bullet = { t: string; f: string };
export type Module = {
  slug: string; nav: string; title: string; h1: string; sub: string; description: string;
  does: Bullet[]; configured: { where: string; what: string }[]; mock: string[]; related: string[];
};
export const MODULES: Module[] = [
  {
    slug: 'applications', nav: 'Applications', title: 'Online ethics application and submission system',
    h1: 'Complete applications, before review starts.',
    sub: 'Applicants register, submit studies and amendments, and upload documents against your own checklist.',
    description: 'Applicants register, submit studies and amendments, and upload documents against your checklist.',
    does: [
      { t: 'Registration as an institution or as an individual researcher, including students and independent researchers', f: 'F1' },
      { t: 'Study registration and submission packages: initial, amendments and other submission types you define', f: 'F2' },
      { t: 'Document upload against a completeness checklist for each submission type', f: 'F4' },
      { t: 'Required fields you choose, so incomplete applications are caught at submission', f: 'F4' },
      { t: 'Change requests and amendments kept on the same study record', f: 'F2' },
    ],
    configured: [
      { where: 'Submission types', what: 'which kinds of submission you accept and their default review pathway' },
      { where: 'Checklists', what: 'the documents each submission type needs' },
      { where: 'Form fields', what: 'which fields are required' },
    ],
    mock: ['Applicant: institution', 'Initial submission', 'Checklist: 6 of 6 documents', 'Required fields complete', 'Submitted for screening'],
    related: ['review', 'letters'],
  },
  {
    slug: 'review', nav: 'Review', title: 'Ethics reviewer assignment and blind review',
    h1: 'Reviews that stay independent until they’re in.',
    sub: 'Invite reviewers, keep opinions independent until each is submitted, and track turnaround for full-board and expedited review.',
    description: 'Invite reviewers, keep opinions independent until submitted, and track turnaround for full-board and expedited review.',
    does: [
      { t: 'Reviewer invitations that reviewers accept or decline', f: 'F5' },
      { t: 'Reviewers see only the studies they are assigned', f: 'F5' },
      { t: 'A reviewer sees other reviewers’ opinions only after recording their own; the secretariat sees all', f: 'F6' },
      { t: 'Your own opinion options, such as Satisfactory, Requires clarification and Not satisfactory', f: 'F7' },
      { t: 'Review pathways including full board, expedited, exempt, limited, administrative and reliance', f: 'F3' },
      { t: 'Turnaround targets for full-board and for expedited-type review, set per submission type', f: 'F3' },
      { t: '“2 of 3 responded” at a glance for the secretariat', f: 'F5' },
    ],
    configured: [
      { where: 'Review opinions', what: 'the opinion options reviewers choose from, and which need a comment' },
      { where: 'Submission types', what: 'the default pathway and turnaround targets' },
    ],
    mock: ['Reviewer A: accepted', 'Reviewer B: accepted', 'Reviewer C: invited', '2 of 3 responded', 'Opinions hidden until submitted'],
    related: ['meetings', 'letters'],
  },
  {
    slug: 'meetings', nav: 'Meetings', title: 'REC meeting and agenda management',
    h1: 'Meetings tied to the studies on the agenda.',
    sub: 'Plan committee meetings around the studies that need them, with a schedule that keeps its history.',
    description: 'Meetings linked to studies, with a versioned schedule and calendar PDF.',
    does: [
      { t: 'Committee meetings linked to the studies on the agenda', f: 'F8' },
      { t: 'A meeting schedule with changes recorded', f: 'F8' },
      { t: 'A versioned meeting calendar, available as a PDF', f: 'F8' },
    ],
    configured: [{ where: 'Meetings', what: 'your meeting dates and which studies go on each agenda' }],
    mock: ['Next meeting', 'Agenda: 4 studies', 'Calendar v3 published', 'Schedule change recorded'],
    related: ['review', 'letters'],
  },
  {
    slug: 'letters', nav: 'Decisions & letters', title: 'Verifiable ethics approval letters',
    h1: 'Letters anyone can check.',
    sub: 'Record decisions with your own outcomes, issue versioned approval and query letters, and let anyone confirm a letter is genuine.',
    description: 'Versioned approval and query letters with a public verification page.',
    does: [
      { t: 'Decision outcomes configured to match your committee', f: 'F7' },
      { t: 'Approval letters with versions; upload the signed copy to each version', f: 'F9' },
      { t: 'Formal query letters, with reviewer acknowledgement', f: 'F10' },
      { t: 'A public verification page: approval letters, query letters and invoices each carry a code anyone can check', f: 'F11' },
      { t: 'QR codes on query letters and acknowledgements', f: 'F12' },
      { t: 'Your letterhead and reference prefixes on generated documents', f: 'F19' },
    ],
    configured: [
      { where: 'Decision outcomes', what: 'the outcomes your committee records' },
      { where: 'Settings', what: 'letterhead and reference prefixes' },
    ],
    mock: ['Decision: Approved', 'Approval letter v2', 'Signed copy uploaded', 'Verification code issued'],
    related: ['review', 'billing'],
  },
  {
    slug: 'billing', nav: 'Billing (optional)', title: 'Ethics review fee invoicing',
    h1: 'Fees, handled on the study record.',
    sub: 'An optional module for committees that charge review fees. Switch it on only if you need it.',
    description: 'Optional fee schedules, invoices, waivers, refunds and receipts in your currency.',
    does: [
      { t: 'Off by default; switch it on if your committee charges fees', f: 'F14' },
      { t: 'A fee schedule by category and submission type, with proforma invoices', f: 'F14' },
      { t: 'Payment channels, proof of payment and confirmation', f: 'F14' },
      { t: 'Waivers, refunds and receipts, in the currencies you use', f: 'F14' },
      { t: 'An optional payment gate, so unpaid fees can hold review or a favourable decision', f: 'F14' },
      { t: 'Invoices carry a verification code, and invoice data exports to CSV', f: 'F11' },
    ],
    configured: [{ where: 'Fees', what: 'fee categories, rules, payment channels and currencies' }],
    mock: ['Proforma invoice issued', 'Proof of payment received', 'Payment confirmed', 'Receipt issued'],
    related: ['applications', 'reporting'],
  },
  {
    slug: 'reporting', nav: 'Reports & audit', title: 'Ethics committee reports and audit log',
    h1: 'See turnaround, and every key action.',
    sub: 'Reports and metrics on submissions and turnaround, CSV exports, and an audit log administrators can review.',
    description: 'Turnaround metrics, CSV exports and an audit log of key actions.',
    does: [
      { t: 'Reports and metrics on submissions and turnaround', f: 'F15' },
      { t: 'CSV exports', f: 'F15' },
      { t: 'An audit log of key actions that administrators can review', f: 'F16' },
      { t: 'Roles and capabilities, with per-user adjustments', f: 'F17' },
    ],
    configured: [{ where: 'Reports', what: 'which reports you run and export' }, { where: 'Roles', what: 'who can see reports and the audit log' }],
    mock: ['Submissions this quarter', 'Turnaround vs target', 'Export to CSV', 'Audit log: key actions'],
    related: ['review', 'billing'],
  },
];
export const OTHER = [
  { t: 'Communications', b: [{ t: 'Study messages kept with the study record', f: 'F13' }, { t: 'In-app and email notifications', f: 'F13' }, { t: 'Editable notification templates', f: 'F13' }] },
  { t: 'Administration', b: [{ t: 'Committee name, letterhead and reference prefixes', f: 'F19' }, { t: 'Roles and capabilities', f: 'F17' }, { t: 'User management, onboarding documents and in-app help', f: 'F20' }] },
];
export const bySlug = (s: string) => MODULES.find(m => m.slug === s)!;
