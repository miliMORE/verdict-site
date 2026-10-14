export const SITE = {
  name: 'VERDICT',
  url: 'https://verdictethics.com',
  email: 'collinsmilimo47@gmail.com',
  description: 'VERDICT is research ethics management software for ethics committees, RECs and IRBs: submissions, review, meetings, decisions and verifiable letters in one place.',
};
// Feature flags. Keep OFF until Collo has written permission from VIBRI ESRC.
export const FLAGS = {
  showTestimonial: import.meta.env.PUBLIC_SHOW_TESTIMONIAL === 'true',
  showCustomerStory: false, // /customers/vibri stays draft, unlinked, noindex
};
export const TESTIMONIAL = {
  quote: 'VERDICT has made our review process faster, more transparent and easier to track, for applicants, reviewers and our secretariat alike.',
  org: 'VIBRI ESRC',
};
