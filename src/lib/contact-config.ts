// Decides whether the contact form may send. Pure: no I/O, so tests can call it
// without booting Astro. Callers pass `import.meta.env.PROD` as `prod`.

export const UNAVAILABLE_MESSAGE = 'Our contact form is temporarily unavailable.';

/** Resend's shared test inbox sender. Used only when `prod` is false and CONTACT_FROM is unset. */
export const DEV_FROM_FALLBACK = 'VERDICT <onboarding@resend.dev>';

export type ContactEnv = Record<string, string | undefined>;

export type ContactReady = {
  ok: true;
  from: string;
  to: string[];
  /** When false, skip Turnstile (development with either key missing). */
  turnstile: boolean;
};

export type ContactNotReady = {
  ok: false;
  /** Environment variable names only. Never values. */
  missing: string[];
};

export type ContactDecision = ContactReady | ContactNotReady;

function cleaned(env: ContactEnv, name: string): string | undefined {
  const value = env[name];
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return trimmed === '' ? undefined : trimmed;
}

function recipients(value: string | undefined): string[] {
  if (!value) return [];
  return value.split(',').map((part) => part.trim()).filter(Boolean);
}

/** Site key for the widget. Empty unless both Turnstile keys are set, so a half-configured widget is not shown. */
export function contactTurnstileSiteKey(env: ContactEnv): string {
  if (cleaned(env, 'TURNSTILE_SECRET') && cleaned(env, 'TURNSTILE_SITE_KEY')) {
    return cleaned(env, 'TURNSTILE_SITE_KEY') ?? '';
  }
  return '';
}

export function contactUnavailableWarning(missing: readonly string[]): string {
  return `[contact] form unavailable; missing ${missing.join(', ')}`;
}

/**
 * Mail keys (RESEND_API_KEY, CONTACT_TO) are required in every environment.
 * Turnstile and CONTACT_FROM are required only for a production build.
 * Development may send without Turnstile, and without CONTACT_FROM uses DEV_FROM_FALLBACK.
 */
export function decideContactConfig(env: ContactEnv, prod: boolean): ContactDecision {
  const missing: string[] = [];
  const to = recipients(cleaned(env, 'CONTACT_TO'));
  const turnstileSecret = cleaned(env, 'TURNSTILE_SECRET');
  const turnstileSiteKey = cleaned(env, 'TURNSTILE_SITE_KEY');
  const from = cleaned(env, 'CONTACT_FROM');
  const turnstile = Boolean(turnstileSecret && turnstileSiteKey);

  if (!cleaned(env, 'RESEND_API_KEY')) missing.push('RESEND_API_KEY');
  if (to.length === 0) missing.push('CONTACT_TO');
  if (prod) {
    if (!turnstileSecret) missing.push('TURNSTILE_SECRET');
    if (!turnstileSiteKey) missing.push('TURNSTILE_SITE_KEY');
    if (!from) missing.push('CONTACT_FROM');
    if (missing.length > 0 || !from) return { ok: false, missing };
    return { ok: true, from, to, turnstile };
  }

  if (missing.length > 0) return { ok: false, missing };
  return { ok: true, from: from ?? DEV_FROM_FALLBACK, to, turnstile };
}
