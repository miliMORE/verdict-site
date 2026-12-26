// Pure contact-form email builders. No I/O, so tests can call them without
// booting Astro or sending mail.

export type ContactEmailData = {
  name: string;
  email: string;
  organisation: string;
  role: string;
  country: string;
  size: string;
  message: string;
  topic: string;
};

export type ContactEmail = {
  subject: string;
  html: string;
  text: string;
};

const SITE_URL = 'https://verdictethics.com';
const LOGO_URL = 'https://verdictethics.com/favicon-96.png';
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** Drop CR/LF so interpolated values cannot inject extra header lines. */
export function stripNewlines(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').replace(/[ \t]+/g, ' ').trim();
}

function isDemoTopic(topic: string): boolean {
  const cleaned = topic.trim().toLowerCase();
  return cleaned === '' || cleaned === 'demo';
}

function headerSubtitle(topic: string): 'Demo Request' | 'Contact' {
  return isDemoTopic(topic) ? 'Demo Request' : 'Contact';
}

function requestKind(topic: string): 'demo' | 'contact' {
  return isDemoTopic(topic) ? 'demo' : 'contact';
}

function notificationSubject(data: ContactEmailData): string {
  const topic = stripNewlines(data.topic) || 'demo';
  const organisation = stripNewlines(data.organisation);
  return stripNewlines(`VERDICT ${topic} request: ${organisation}`);
}

function renderLayout(subtitle: string, bodyHtml: string): string {
  const safeSubtitle = esc(subtitle);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>VERDICT</title>
</head>
<body style="margin:0;padding:0;background:#f5f7fa;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f5f7fa;">
<tr>
<td align="center" style="padding:24px 12px;">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;width:100%;background:#ffffff;border:1px solid #e2e8f0;">
<tr>
<td style="background:#030c1d;padding:18px 24px;">
<img src="${LOGO_URL}" width="40" height="40" alt="VERDICT" style="display:block;border:0;width:40px;height:40px;">
<div style="margin-top:12px;font-family:${FONT};font-size:16px;font-weight:700;line-height:1.3;"><span style="color:#84bd00;">VERDICT</span> <span style="color:#ffffff;">${safeSubtitle}</span></div>
</td>
</tr>
<tr>
<td style="padding:24px;font-family:${FONT};color:#334155;font-size:15px;line-height:1.5;">
${bodyHtml}
</td>
</tr>
<tr>
<td style="background:#e6f4fa;border-top:3px solid #0082ba;padding:14px 24px;font-family:${FONT};color:#64748b;font-size:13px;line-height:1.4;">
VERDICT · Ethics Review Portal<br>
<a href="${SITE_URL}" style="color:#0082ba;text-decoration:underline;">${SITE_URL}</a>
</td>
</tr>
</table>
</td>
</tr>
</table>
</body>
</html>`;
}

function metaRow(label: string, valueHtml: string): string {
  return `<tr>
<td style="padding:8px 16px 8px 0;color:#64748b;font-size:13px;font-weight:700;vertical-align:top;white-space:nowrap;">${esc(label)}</td>
<td style="padding:8px 0;color:#030c1d;font-size:15px;vertical-align:top;">${valueHtml}</td>
</tr>`;
}

function optionalField(value: string): string | undefined {
  const trimmed = value.trim();
  return trimmed === '' ? undefined : trimmed;
}

function textLines(pairs: Array<[string, string | undefined]>): string {
  return pairs
    .filter((entry): entry is [string, string] => Boolean(entry[1]))
    .map(([label, value]) => `${label}: ${value}`)
    .join('\n');
}

export function buildContactNotificationEmail(data: ContactEmailData): ContactEmail {
  const subject = notificationSubject(data);
  const kind = requestKind(data.topic);
  const heading = kind === 'demo'
    ? `New demo request from ${esc(data.organisation)}`
    : `New contact request from ${esc(data.organisation)}`;

  const emailHref = `mailto:${encodeURIComponent(data.email)}`;
  const replySubject = stripNewlines(`Re: ${subject}`);
  const replyHref = `mailto:${encodeURIComponent(data.email)}?subject=${encodeURIComponent(replySubject)}`;

  const size = optionalField(data.size);
  const topic = optionalField(data.topic);
  const message = optionalField(data.message);

  const rows = [
    metaRow('Name', esc(data.name)),
    metaRow('Email', `<a href="${esc(emailHref)}" style="color:#0082ba;text-decoration:underline;">${esc(data.email)}</a>`),
    metaRow('Organisation', esc(data.organisation)),
    metaRow('Role', esc(data.role)),
    metaRow('Country', esc(data.country)),
    size ? metaRow('Committee size', esc(size)) : '',
    topic ? metaRow('Topic', esc(topic)) : '',
  ].join('');

  const messageBlock = message
    ? `<div style="margin:20px 0 0;padding:12px 16px;background:#f8fafc;border-left:4px solid #0082ba;color:#334155;">
<div style="margin:0 0 8px;color:#64748b;font-size:13px;font-weight:700;">Message</div>
<div>${esc(message).replace(/\r\n|\r|\n/g, '<br/>')}</div>
</div>`
    : '';

  const bodyHtml = `<h1 style="margin:0 0 16px;color:#030c1d;font-size:20px;line-height:1.3;font-weight:700;">${heading}</h1>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${rows}</table>
${messageBlock}
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:24px 0 0;">
<tr>
<td style="background:#0082ba;border-radius:6px;">
<a href="${esc(replyHref)}" style="display:inline-block;padding:12px 20px;color:#ffffff;font-weight:700;text-decoration:none;">Reply to ${esc(data.name)}</a>
</td>
</tr>
</table>`;

  const textParts = [
    kind === 'demo'
      ? `New demo request from ${data.organisation}`
      : `New contact request from ${data.organisation}`,
    '',
    textLines([
      ['Name', data.name],
      ['Email', data.email],
      ['Organisation', data.organisation],
      ['Role', data.role],
      ['Country', data.country],
      ['Committee size', size],
      ['Topic', topic],
    ]),
  ];
  if (message) {
    textParts.push('', 'Message:', message);
  }
  textParts.push('', `Reply to ${data.name}: ${data.email}`);

  return {
    subject,
    html: renderLayout(headerSubtitle(data.topic), bodyHtml),
    text: textParts.join('\n'),
  };
}

export function buildContactAutoReplyEmail(data: ContactEmailData): ContactEmail {
  const subject = stripNewlines('We received your VERDICT request');
  const greeting = `Hi ${data.name},`;
  const thanks = "Thanks for getting in touch about VERDICT. We'll reply shortly to arrange a time.";
  const signoff = 'The VERDICT team';

  const bodyHtml = `<p style="margin:0 0 12px;color:#030c1d;">Hi ${esc(data.name)},</p>
<p style="margin:0 0 12px;">Thanks for getting in touch about VERDICT. We'll reply shortly to arrange a time.</p>
<p style="margin:0;color:#030c1d;">The VERDICT team</p>`;

  return {
    subject,
    html: renderLayout(headerSubtitle(data.topic), bodyHtml),
    text: `${greeting}\n\n${thanks}\n\n${signoff}`,
  };
}
