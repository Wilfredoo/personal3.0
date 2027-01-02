const nodemailer = require('nodemailer');

const esc = (v) => String(v || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clip = (v, n) => String(v || '').trim().slice(0, n);

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method Not Allowed' };

  let data;
  try {
    data = JSON.parse(event.body || '{}');
  } catch (_) {
    return { statusCode: 400, body: 'Bad Request' };
  }

  // Honeypot: real visitors never fill this hidden field.
  if (data.website) return { statusCode: 200, body: 'OK' };

  const name = clip(data.name, 100);
  const email = clip(data.email, 200);
  const about = clip(data.about, 100);
  const pets = clip(data.pets, 300);
  const message = clip(data.message, 3000);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
    return { statusCode: 400, body: 'Please fill in your name, a valid email and a message.' };
  }

  const transporter = nodemailer.createTransport({
    host: 'smtp.zoho.eu',
    port: 465,
    secure: true,
    auth: { user: process.env.ZOHO_EMAIL, pass: process.env.ZOHO_APP_PASSWORD },
  });

  const html = `
    <div style="font-family:monospace;max-width:600px;margin:0 auto;padding:24px;border:2px solid #000">
      <h2 style="margin:0 0 16px;text-transform:uppercase">Pet sitting enquiry</h2>
      <p style="margin:0 0 6px"><strong>Name:</strong> ${esc(name)}</p>
      <p style="margin:0 0 6px"><strong>Email:</strong> ${esc(email)}</p>
      <p style="margin:0 0 6px"><strong>About:</strong> ${esc(about) || '—'}</p>
      <p style="margin:0 0 6px"><strong>Pets:</strong> ${esc(pets) || '—'}</p>
      <p style="margin:16px 0 0;white-space:pre-wrap">${esc(message)}</p>
    </div>`;

  try {
    await transporter.sendMail({
      from: `"Pet Sitting Site" <${process.env.ZOHO_EMAIL}>`,
      to: process.env.ZOHO_EMAIL,
      replyTo: `"${name.replace(/"/g, '')}" <${email}>`,
      subject: `[Pet sitting] ${about || 'Enquiry'} — ${name}`,
      html,
    });
    return { statusCode: 200, body: 'OK' };
  } catch (err) {
    console.error('Zoho SMTP error:', err.message);
    return { statusCode: 500, body: 'Could not send right now.' };
  }
};
