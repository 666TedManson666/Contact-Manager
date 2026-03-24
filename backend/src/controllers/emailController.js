'use strict';

require('dotenv').config();
const nodemailer = require('nodemailer');

/**
 * Creates a reusable Nodemailer transporter configured from environment variables.
 * Supports any SMTP provider (Gmail, Outlook, SendGrid, Mailgun, etc.).
 */
const createTransporter = () =>
  nodemailer.createTransport({
    host:   process.env.SMTP_HOST,
    port:   parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true', // true for port 465, false for 587
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

/**
 * Sends a contact notification email.
 * @param {Object} contact - The contact record from the database
 */
const sendContactEmail = async (contact) => {
  const transporter = createTransporter();

  const { name, email, subject, message, created_at } = contact;

  const htmlBody = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f4f4f5; margin: 0; padding: 20px; }
        .card { background: #ffffff; border-radius: 12px; padding: 32px; max-width: 560px; margin: 0 auto; box-shadow: 0 4px 24px rgba(0,0,0,0.07); }
        .header { border-bottom: 2px solid #6366f1; padding-bottom: 16px; margin-bottom: 24px; }
        .header h1 { color: #6366f1; margin: 0; font-size: 22px; }
        .field { margin-bottom: 16px; }
        .label { font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #9ca3af; font-weight: 600; margin-bottom: 4px; }
        .value { color: #111827; font-size: 15px; line-height: 1.5; }
        .message-box { background: #f9fafb; border-left: 4px solid #6366f1; padding: 16px; border-radius: 0 8px 8px 0; }
        .footer { margin-top: 24px; font-size: 12px; color: #9ca3af; border-top: 1px solid #e5e7eb; padding-top: 16px; }
      </style>
    </head>
    <body>
      <div class="card">
        <div class="header">
          <h1>📬 Nuevo Contacto Recibido</h1>
        </div>
        <div class="field">
          <div class="label">Nombre</div>
          <div class="value">${name}</div>
        </div>
        <div class="field">
          <div class="label">Email</div>
          <div class="value"><a href="mailto:${email}" style="color:#6366f1;">${email}</a></div>
        </div>
        <div class="field">
          <div class="label">Asunto</div>
          <div class="value">${subject}</div>
        </div>
        <div class="field">
          <div class="label">Mensaje</div>
          <div class="message-box">${message.replace(/\n/g, '<br>')}</div>
        </div>
        <div class="footer">
          Recibido el ${new Date(created_at).toLocaleString('es-ES', { dateStyle: 'long', timeStyle: 'short' })} · Contact Manager
        </div>
      </div>
    </body>
    </html>
  `;

  const info = await transporter.sendMail({
    from:    process.env.SMTP_FROM || process.env.SMTP_USER,
    to:      process.env.NOTIFICATION_EMAIL,
    subject: `[Contact Manager] ${subject} — de ${name}`,
    html:    htmlBody,
    text:    `Nuevo contacto:\nNombre: ${name}\nEmail: ${email}\nAsunto: ${subject}\nMensaje: ${message}`,
  });

  console.log(`[EMAIL] Notification sent: ${info.messageId}`);
  return info;
};

module.exports = { sendContactEmail };
