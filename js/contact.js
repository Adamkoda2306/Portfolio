/**
 * contact.js
 * Slide 5 interactions: validates the form and posts to /api/contact.
 * No API keys are stored or sent from the browser.
 */

(function () {
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');
  const submitBtn = document.getElementById('form-submit-btn');

  if (!form || !statusEl) return;

  // When hosted on Vercel or run with `node server.mjs`, '/api/contact' works automatically.
  // If your frontend is on GitHub Pages, set this to your deployed backend URL,
  // e.g. 'https://your-project.vercel.app/api/contact'.
  const CONTACT_API_URL = '/api/contact';

  function showStatus(message, type) {
    statusEl.textContent = message;
    statusEl.className = `form-status visible ${type}`;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = form.querySelector('#contact-name').value.trim();
    const email = form.querySelector('#contact-email').value.trim();
    const subject = form.querySelector('#contact-subject').value.trim();
    const message = form.querySelector('#contact-message').value.trim();

    if (!name || !email || !subject || !message) {
      showStatus('Please fill in all fields before sending.', 'error');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showStatus('Please enter a valid email address.', 'error');
      return;
    }

    if (message.length < 10) {
      showStatus('Please write a message of at least 10 characters.', 'error');
      return;
    }

    submitBtn.disabled = true;
    const originalLabel = submitBtn.innerHTML;
    submitBtn.textContent = 'Sending...';

    try {
      const response = await fetch(CONTACT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || `Request failed (${response.status})`);
      }

      showStatus('Message sent successfully! I will get back to you soon.', 'success');
      form.reset();
    } catch (err) {
      console.error('Contact form error:', err.message);
      showStatus(err.message || 'Failed to send the message. Please try again later.', 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalLabel;
    }
  });
})();
