import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  buildContactAutoReplyEmail,
  buildContactNotificationEmail,
  stripNewlines,
  type ContactEmailData,
} from '../src/lib/contact-email.ts';

const sample: ContactEmailData = {
  name: 'Ada Okonkwo',
  email: 'ada@example.org',
  organisation: 'Example Ethics Board',
  role: 'Chair',
  country: 'Kenya',
  size: '10–25 members',
  message: 'We would like a walkthrough.',
  topic: 'demo',
};

function headerLine(html: string): string {
  const match = html.match(/<div style="margin-top:12px;[^"]*"><span style="color:#84bd00;">VERDICT<\/span> <span style="color:#ffffff;">([^<]*)<\/span><\/div>/);
  assert.ok(match, 'expected a single branded header line');
  return `VERDICT ${match[1]}`;
}

test('notification HTML escapes user-supplied values', () => {
  const email = buildContactNotificationEmail({
    ...sample,
    name: `Ada <script>alert(1)</script>`,
    organisation: `Board & "Partners" 'Ltd'`,
    message: `Hello <b>there</b> & welcome`,
  });
  assert.equal(email.html.includes('<script>alert(1)</script>'), false);
  assert.equal(email.html.includes('Ada &lt;script&gt;alert(1)&lt;/script&gt;'), true);
  assert.equal(email.html.includes('Board &amp; &quot;Partners&quot; &#39;Ltd&#39;'), true);
  assert.equal(email.html.includes('Hello &lt;b&gt;there&lt;/b&gt; &amp; welcome'), true);
  assert.equal(email.html.includes('<b>there</b>'), false);
});

test('empty size and topic are omitted instead of printed as dashes', () => {
  const email = buildContactNotificationEmail({ ...sample, size: '', topic: '', message: '' });
  assert.equal(email.html.includes('Committee size'), false);
  assert.equal(email.html.includes('>Topic<'), false);
  assert.equal(email.html.includes('Message'), false);
  assert.equal(email.html.includes('>-<'), false);
  assert.equal(email.text.includes('Committee size'), false);
  assert.equal(email.text.includes('Topic:'), false);
  assert.equal(email.text.includes('Message:'), false);
  assert.equal(email.subject, 'VERDICT demo request: Example Ethics Board');
});

test('present size and topic appear with capitalised labels', () => {
  const email = buildContactNotificationEmail({ ...sample, topic: 'pricing' });
  assert.equal(email.html.includes('>Committee size<'), true);
  assert.equal(email.html.includes('10–25 members'), true);
  assert.equal(email.html.includes('>Topic<'), true);
  assert.equal(email.html.includes('>pricing<'), true);
  assert.equal(email.html.includes('>Name<'), true);
  assert.equal(email.html.includes('>Email<'), true);
  assert.equal(email.html.includes('>Organisation<'), true);
  assert.equal(email.html.includes('>Role<'), true);
  assert.equal(email.html.includes('>Country<'), true);
});

test('header is one line and does not repeat VERDICT', () => {
  const demo = buildContactNotificationEmail(sample);
  const contact = buildContactNotificationEmail({ ...sample, topic: 'security' });
  const auto = buildContactAutoReplyEmail(sample);

  assert.equal(headerLine(demo.html), 'VERDICT Demo Request');
  assert.equal(headerLine(contact.html), 'VERDICT Contact');
  assert.equal(headerLine(auto.html), 'VERDICT Demo Request');

  for (const html of [demo.html, contact.html, auto.html]) {
    const line = headerLine(html);
    assert.equal(line.split('VERDICT').length - 1, 1);
    assert.equal(line.includes('VERDICT VERDICT'), false);
    assert.equal(html.includes('https://verdictethics.com/favicon-96.png'), true);
    assert.equal(html.includes('width="40"'), true);
    assert.equal(html.includes('height="40"'), true);
    assert.equal(html.includes('background:#f5f7fa'), true);
    assert.equal(html.includes('background:#030c1d'), true);
    assert.equal(html.includes('background:#e6f4fa'), true);
    assert.equal(html.includes('border-top:3px solid #0082ba'), true);
  }
});

test('notification includes a mailto reply button and clickable email', () => {
  const email = buildContactNotificationEmail(sample);
  assert.equal(email.html.includes('mailto:ada%40example.org'), true);
  assert.equal(email.html.includes('Reply to Ada Okonkwo'), true);
  assert.equal(email.html.includes('background:#0082ba'), true);
  const reply = email.html.match(/href="(mailto:[^"]+)"[^>]*>Reply to /);
  assert.ok(reply);
  assert.equal(reply[1].startsWith('mailto:ada%40example.org?subject='), true);
  assert.equal(decodeURIComponent(reply[1].split('subject=')[1]), 'Re: VERDICT demo request: Example Ethics Board');
});

test('CR/LF is stripped from subjects and mailto subject parameters', () => {
  const email = buildContactNotificationEmail({
    ...sample,
    organisation: 'Example\r\nBcc: attacker@example.org',
    topic: 'demo\nX-Injected: yes',
  });
  assert.equal(email.subject.includes('\n'), false);
  assert.equal(email.subject.includes('\r'), false);
  assert.equal(email.subject, 'VERDICT demo X-Injected: yes request: Example Bcc: attacker@example.org');
  assert.equal(stripNewlines('a\r\nb\nc'), 'a b c');

  const reply = email.html.match(/href="(mailto:[^"]+)"[^>]*>Reply to /);
  assert.ok(reply);
  const decodedSubject = decodeURIComponent(reply[1].split('subject=')[1]);
  assert.equal(decodedSubject.includes('\n'), false);
  assert.equal(decodedSubject.includes('\r'), false);
  assert.equal(decodedSubject.startsWith('Re: '), true);
});

test('plain-text notification and auto-reply include the confirmation copy', () => {
  const notification = buildContactNotificationEmail(sample);
  assert.equal(notification.text.includes('Name: Ada Okonkwo'), true);
  assert.equal(notification.text.includes('Email: ada@example.org'), true);
  assert.equal(notification.text.includes('Organisation: Example Ethics Board'), true);
  assert.equal(notification.text.includes('Role: Chair'), true);
  assert.equal(notification.text.includes('Country: Kenya'), true);
  assert.equal(notification.text.includes('Committee size: 10–25 members'), true);
  assert.equal(notification.text.includes('Topic: demo'), true);
  assert.equal(notification.text.includes('We would like a walkthrough.'), true);
  assert.equal(notification.text.includes('<'), false);

  const auto = buildContactAutoReplyEmail({ ...sample, name: 'Ada <script>' });
  assert.equal(auto.subject, 'We received your VERDICT request');
  assert.equal(auto.html.includes('Hi Ada &lt;script&gt;,'), true);
  assert.equal(auto.html.includes("Thanks for getting in touch about VERDICT. We'll reply shortly to arrange a time."), true);
  assert.equal(auto.html.includes('The VERDICT team'), true);
  assert.equal(auto.text, "Hi Ada <script>,\n\nThanks for getting in touch about VERDICT. We'll reply shortly to arrange a time.\n\nThe VERDICT team");
});

test('message newlines become line breaks after escaping', () => {
  const email = buildContactNotificationEmail({
    ...sample,
    message: 'Line one\nLine <two>',
  });
  assert.equal(email.html.includes('Line one<br/>Line &lt;two&gt;'), true);
  assert.equal(email.html.includes('background:#f8fafc'), true);
  assert.equal(email.html.includes('border-left:4px solid #0082ba'), true);
});
