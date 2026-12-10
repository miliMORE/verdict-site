import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  DEV_FROM_FALLBACK,
  contactTurnstileSiteKey,
  contactUnavailableWarning,
  decideContactConfig,
  type ContactEnv,
} from '../src/lib/contact-config.ts';

const ready: ContactEnv = {
  RESEND_API_KEY: 'test-resend-key',
  CONTACT_TO: 'inbox@example.com',
  TURNSTILE_SECRET: 'test-turnstile-secret',
  TURNSTILE_SITE_KEY: 'test-turnstile-site',
  CONTACT_FROM: 'VERDICT <hello@send.example.com>',
};

test('no env in development refuses because mail is not configured', () => {
  const decision = decideContactConfig({}, false);
  assert.equal(decision.ok, false);
  if (!decision.ok) assert.deepEqual(decision.missing, ['RESEND_API_KEY', 'CONTACT_TO']);
});

test('no env in production also requires Turnstile and CONTACT_FROM', () => {
  const decision = decideContactConfig({}, true);
  assert.equal(decision.ok, false);
  if (!decision.ok) {
    assert.deepEqual(decision.missing, [
      'RESEND_API_KEY',
      'CONTACT_TO',
      'TURNSTILE_SECRET',
      'TURNSTILE_SITE_KEY',
      'CONTACT_FROM',
    ]);
  }
});

test('blank and whitespace values count as missing', () => {
  const decision = decideContactConfig({
    RESEND_API_KEY: '  ',
    CONTACT_TO: ' , ',
    TURNSTILE_SECRET: '',
    TURNSTILE_SITE_KEY: '\n',
    CONTACT_FROM: ' ',
  }, true);
  assert.equal(decision.ok, false);
  if (!decision.ok) assert.deepEqual(decision.missing, [
    'RESEND_API_KEY',
    'CONTACT_TO',
    'TURNSTILE_SECRET',
    'TURNSTILE_SITE_KEY',
    'CONTACT_FROM',
  ]);
});

test('development does not block when Turnstile keys are missing', () => {
  const decision = decideContactConfig({
    RESEND_API_KEY: ready.RESEND_API_KEY,
    CONTACT_TO: ready.CONTACT_TO,
  }, false);
  assert.equal(decision.ok, true);
  if (decision.ok) {
    assert.equal(decision.turnstile, false);
    assert.equal(decision.from, DEV_FROM_FALLBACK);
    assert.deepEqual(decision.to, ['inbox@example.com']);
  }
});

test('development uses CONTACT_FROM when it is set and still skips a half-configured Turnstile', () => {
  const decision = decideContactConfig({
    RESEND_API_KEY: ready.RESEND_API_KEY,
    CONTACT_TO: ' one@example.com, two@example.com ',
    CONTACT_FROM: '  VERDICT <hello@send.example.com>  ',
    TURNSTILE_SITE_KEY: ready.TURNSTILE_SITE_KEY,
  }, false);
  assert.equal(decision.ok, true);
  if (decision.ok) {
    assert.equal(decision.turnstile, false);
    assert.equal(decision.from, 'VERDICT <hello@send.example.com>');
    assert.deepEqual(decision.to, ['one@example.com', 'two@example.com']);
  }
  assert.equal(contactTurnstileSiteKey({
    TURNSTILE_SITE_KEY: ready.TURNSTILE_SITE_KEY,
  }), '');
});

test('production refuses unprotected posts when Turnstile is missing', () => {
  const decision = decideContactConfig({
    RESEND_API_KEY: ready.RESEND_API_KEY,
    CONTACT_TO: ready.CONTACT_TO,
    CONTACT_FROM: ready.CONTACT_FROM,
  }, true);
  assert.equal(decision.ok, false);
  if (!decision.ok) assert.deepEqual(decision.missing, ['TURNSTILE_SECRET', 'TURNSTILE_SITE_KEY']);
});

test('production requires CONTACT_FROM and does not use the dev sender', () => {
  const decision = decideContactConfig({ ...ready, CONTACT_FROM: '' }, true);
  assert.equal(decision.ok, false);
  assert.equal(JSON.stringify(decision).includes('onboarding@resend.dev'), false);
  assert.equal(JSON.stringify(decision).includes(String(ready.RESEND_API_KEY)), false);
  if (!decision.ok) assert.deepEqual(decision.missing, ['CONTACT_FROM']);
});

test('production with only one Turnstile key still refuses and hides the widget', () => {
  const decision = decideContactConfig({ ...ready, TURNSTILE_SECRET: undefined }, true);
  assert.equal(decision.ok, false);
  if (!decision.ok) assert.deepEqual(decision.missing, ['TURNSTILE_SECRET']);
  assert.equal(contactTurnstileSiteKey({ ...ready, TURNSTILE_SECRET: undefined }), '');
});

test('a full production config is ready and does not echo secrets in a refusal warning', () => {
  const decision = decideContactConfig(ready, true);
  assert.equal(decision.ok, true);
  if (decision.ok) {
    assert.equal(decision.turnstile, true);
    assert.equal(decision.from, ready.CONTACT_FROM);
    assert.equal(decision.from.includes('onboarding@resend.dev'), false);
  }
  assert.equal(contactTurnstileSiteKey(ready), 'test-turnstile-site');

  const refused = decideContactConfig({ ...ready, RESEND_API_KEY: '' }, true);
  assert.equal(refused.ok, false);
  if (!refused.ok) {
    const warning = contactUnavailableWarning(refused.missing);
    assert.equal(warning, '[contact] form unavailable; missing RESEND_API_KEY');
    assert.equal(warning.includes('inbox@example.com'), false);
    assert.equal(warning.includes('test-turnstile'), false);
    assert.equal(warning.includes('test-resend'), false);
  }
});
