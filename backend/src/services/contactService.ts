import nodemailer from 'nodemailer';
import { AppError } from '../middleware/errorHandler';

type ContactPayload = {
  name: string;
  email: string;
  phone?: string;
  eventType: string;
  eventDate?: string;
  guests?: string;
  message: string;
  language?: 'EN' | 'FR';
};

// empty values (e.g. from docker compose) count as unset
const getEnv = (key: string, fallback?: string) => process.env[key] || fallback;

const getTransporter = () => {
  const host = getEnv('SMTP_HOST', 'smtp.sendgrid.net');
  const port = Number(getEnv('SMTP_PORT', '587'));
  const user = getEnv('SMTP_USER', 'apikey');
  const pass = getEnv('SMTP_PASS');

  if (!pass) {
    throw new AppError('SMTP_PASS is not configured', 500);
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
};

const formatField = (label: string, value?: string) => (value ? `${label}: ${value}` : `${label}: -`);

const buildAdminText = (payload: ContactPayload) => [
  'New contact form submission',
  '',
  formatField('Name', payload.name),
  formatField('Email', payload.email),
  formatField('Phone', payload.phone),
  formatField('Event Type', payload.eventType),
  formatField('Event Date', payload.eventDate),
  formatField('Guests', payload.guests),
  '',
  'Message:',
  payload.message,
].join('\n');

const buildAdminHtml = (payload: ContactPayload) => `
  <h2>New contact form submission</h2>
  <ul>
    <li><strong>Name:</strong> ${payload.name}</li>
    <li><strong>Email:</strong> ${payload.email}</li>
    <li><strong>Phone:</strong> ${payload.phone || '-'}</li>
    <li><strong>Event Type:</strong> ${payload.eventType}</li>
    <li><strong>Event Date:</strong> ${payload.eventDate || '-'}</li>
    <li><strong>Guests:</strong> ${payload.guests || '-'}</li>
  </ul>
  <h3>Message</h3>
  <p style="white-space: pre-wrap;">${payload.message}</p>
`;

const buildAutoReply = (payload: ContactPayload) => {
  const isFr = payload.language === 'FR';
  const subject = isFr
    ? 'Nous avons bien reçu votre message'
    : 'We received your message';
  const greeting = isFr ? `Bonjour ${payload.name},` : `Hi ${payload.name},`;
  const body = isFr
    ? 'merci pour votre message à Éclat Traiteur. Nous avons bien reçu votre demande et nous vous répondrons dans les plus brefs délais.'
    : 'thanks for contacting Éclat Traiteur. We received your message and will reply as soon as possible.';
  const closing = isFr
    ? 'Si c\'est urgent, veuillez nous appeler au +216 50 228 852.'
    : 'If this is urgent, please call us at +216 50 228 852.';

  return {
    subject,
    text: `${greeting}\n\n${body}\n\n${closing}\n\nÉclat Traiteur`,
    html: `<p>${greeting}</p><p>${body}</p><p>${closing}</p><p>Éclat Traiteur</p>`,
  };
};

export const contactService = {
  async sendContactEmail(payload: ContactPayload) {
    // Never fall back to a hard-coded person: use CONTACT_RECEIVER, else the owner's admin e-mail
    const receiver = getEnv('CONTACT_RECEIVER') || getEnv('ADMIN_EMAIL');
    if (!receiver) throw new Error('CONTACT_RECEIVER (or ADMIN_EMAIL) must be set to receive contact messages');
    const from = getEnv('SMTP_FROM', 'Éclat Traiteur <no-reply@eclat-traiteur.com>');
    const transporter = getTransporter();

    await transporter.sendMail({
      from,
      to: receiver,
      replyTo: payload.email,
      subject: `New contact form submission - ${payload.name}`,
      text: buildAdminText(payload),
      html: buildAdminHtml(payload),
    });

    const autoReply = buildAutoReply(payload);
    await transporter.sendMail({
      from,
      to: payload.email,
      subject: autoReply.subject,
      text: autoReply.text,
      html: autoReply.html,
    });
  },
};
