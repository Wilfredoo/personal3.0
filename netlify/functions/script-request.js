const nodemailer = require('nodemailer');

// Receives the "Request the full script" form on /healingisforgetting and
// emails it to the site inbox, with the visitor's address as Reply-To.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  let data;
  try {
    data = JSON.parse(event.body);
  } catch (_) {
    return { statusCode: 400, body: 'Bad Request' };
  }

  const email = String(data.email || '').trim();
  const message = String(data.message || '').trim();

  // Honeypot: real visitors never fill this hidden field
  if (data.website) return { statusCode: 200, body: 'OK' };

  if (!EMAIL_RE.test(email) || email.length > 200) {
    return { statusCode: 400, body: 'Please enter a valid email address.' };
  }
  if (!message || message.length > 3000) {
    return { statusCode: 400, body: 'Please write a short message (up to 3000 characters).' };
  }

  const transporter = nodemailer.createTransport({
    host: 'smtp.zoho.eu',
    port: 465,
    secure: true,
    auth: {
      user: process.env.ZOHO_EMAIL,
      pass: process.env.ZOHO_APP_PASSWORD,
    },
  });

  try {
    await transporter.sendMail({
      from: `"Healing is Forgetting" <${process.env.ZOHO_EMAIL}>`,
      to: process.env.ZOHO_EMAIL,
      replyTo: email,
      subject: 'Script request - Healing is Forgetting',
      text: `From: ${email}\n\n${message}`,
      html: `<p><strong>From:</strong> ${escapeHtml(email)}</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    });
    return { statusCode: 200, body: 'OK' };
  } catch (err) {
    return { statusCode: 500, body: 'The message could not be sent. Please email inbox@wilfredocasas.com directly.' };
  }
};
