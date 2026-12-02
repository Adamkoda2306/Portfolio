/**
 * api/contact.js
 * Serverless contact endpoint (Vercel / Node compatible).
 * Reads EmailJS credentials strictly from server environment variables (.env)
 * so no API keys are exposed in client-side code or browser DevTools.
 */

export default async function handler(req, res) {
  // Allow requests from your site (GitHub Pages custom domain + local dev)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }
  const { name, email, subject, message } = body || {};

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Invalid email address.' });
  }

  if (String(message).trim().length < 10) {
    return res.status(400).json({ error: 'Message must be at least 10 characters.' });
  }

  const serviceId = process.env.EMAILJS_SERVICE_ID;
  const templateId = process.env.EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.EMAILJS_PUBLIC_KEY;
  const privateKey = process.env.EMAILJS_PRIVATE_KEY;
  const recipientEmail = process.env.RECIPIENT_EMAIL || 'adam.koda2995@gmail.com';

  if (!serviceId || !templateId || !publicKey) {
    return res.status(500).json({ error: 'Server email configuration is missing.' });
  }

  const payload = {
    service_id: serviceId,
    template_id: templateId,
    user_id: publicKey,
    template_params: {
      name: name.trim(),
      email: email.trim(),
      title: subject.trim(),
      from_name: name.trim(),
      from_email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
      to_email: recipientEmail,
      reply_to: email.trim(),
    },
  };

  if (privateKey) {
    payload.accessToken = privateKey;
  }

  try {
    const emailRes = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!emailRes.ok) {
      const errText = await emailRes.text();
      return res.status(emailRes.status).json({
        error: errText || 'Email provider rejected the request.',
      });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to reach email service.' });
  }
}
