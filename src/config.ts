export const SITE = {
  name: 'VERDICT',
  url: 'https://verdictethics.com',
  email: 'contact@verdictethics.com',
  description: 'VERDICT is research ethics review software for committees, RECs and IRBs worldwide: submissions, blind review, meetings, decisions and verifiable letters, each committee on its own database.',
};
// Partner content (logo, card, quote, case study) is gated per item in src/data/partners.ts.
// The old PUBLIC_SHOW_TESTIMONIAL env flag is no longer read, so no env var can publish a quote.

// Set to true to re-enable the VIBRI ESRC hero line, partner card and logo wall,
// /partners pages and links, the about-page sentence, and the logo asset.
// Re-enabling is this one-line change. While false, none of that is emitted in the build.
export const SHOW_VIBRI_CLIENT = false;
