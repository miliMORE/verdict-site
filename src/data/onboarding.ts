// Onboarding steps for /how-it-works. Facts only: no numbers or customers beyond existing copy.
export type Step = { id: string; title: string; icon: string; benefit: string; we: string; you: string };
export const STEPS: Step[] = [
  { id: 'deployment', title: 'Your own deployment', icon: 'server', benefit: "Your data lives in its own database, never next to another committee's.", we: 'Provision an isolated deployment and database for your committee.', you: 'Nothing yet.' },
  { id: 'address', title: 'Your own address', icon: 'globe', benefit: "Applicants and reviewers land on a URL that's clearly yours.", we: 'Set up yourcommittee.verdictethics.com.', you: 'Choose the name.' },
  { id: 'config', title: 'Branding, forms and fees', icon: 'sliders', benefit: 'The system follows your SOPs instead of the other way round.', we: 'Configure letterhead, reference prefixes, submission types, required fields, checklists and optional fees.', you: 'Share your current forms and rules.' },
  { id: 'users', title: 'Import your users', icon: 'people', benefit: 'Everyone starts with the right access on day one.', we: 'Add Secretariat, Chair, reviewers and existing applicants with their roles.', you: 'Send us the list.' },
  { id: 'training', title: 'Train your team', icon: 'cap', benefit: 'Your secretariat runs the system confidently from the first submission.', we: 'Run walkthroughs per role and hand over onboarding documents.', you: 'Book the sessions.' },
  { id: 'live', title: 'Go live', icon: 'flag', benefit: 'Submissions open, and every step is recorded from the start.', we: 'Switch on submissions alongside you.', you: 'Announce your new address.' },
  { id: 'support', title: 'Ongoing support', icon: 'chat', benefit: 'Your processes change, and VERDICT changes with them.', we: 'Answer questions and adjust configuration as your SOPs evolve.', you: 'Tell us what you need.' },
];
