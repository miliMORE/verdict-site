// /faq. Every answer is checked against VERDICT main 0b496f6 or existing site facts; F-IDs per the content plan.
export const FAQ = [
  { q: 'What is VERDICT?', a: 'Research ethics management software. Committees use it for applications, reviewer assignment, meetings, decisions and verifiable letters, all on one shared study record.' },
  { q: 'Who is it for?', a: 'Research ethics committees, RECs and IRBs: university committees, hospital and research-institute committees, and independent or national committees that review research from many institutions.' },
  { q: 'Can we keep our own forms and outcomes?', a: 'Yes. Your administrators set the submission types, the documents each one needs, required fields, decision outcomes and review opinions, so VERDICT follows your SOPs.' },
  { q: 'Where is our data hosted?', a: 'On reliable cloud infrastructure managed by the Internet Congress team. Each committee has its own deployment and database, in a region chosen from the available regions: US West, US East, EU West (Amsterdam) and Southeast Asia (Singapore). In-country hosting is not available today.' },
  { q: 'Is there single sign-on or two-factor sign-in?', a: 'Authenticator-app two-factor sign-in (TOTP) is built in — optional for all users and required for super-administrators — along with 30-day trusted devices, immediate session revocation, and single-use backup codes. Single sign-on (SSO) and SMS codes are not available today.' },
  { q: 'Can sponsors or funders check our letters?', a: 'Yes. Approval letters, query letters and invoices carry a code that anyone can check on your committee’s verification page.' },
  { q: 'How long does onboarding take?', a: 'It depends on your committee. Onboarding runs in seven steps, from your own deployment and address through configuration, user import and training to go-live and ongoing support.' },
  { q: 'Is VERDICT certified?', a: 'No. VERDICT does not claim any third-party certification. We provide documentation for your vendor review.' },
];
