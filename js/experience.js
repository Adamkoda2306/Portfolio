/**
 * experience.js
 * Slide 3 interactions: expand/collapse key impact highlights on experience cards.
 */

(function () {
  const toggleButtons = document.querySelectorAll('.experience-toggle');
  if (toggleButtons.length === 0) return;

  toggleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.experience-card');
      if (!card) return;
      const expanded = card.classList.toggle('expanded');
      btn.setAttribute('aria-expanded', String(expanded));
      btn.textContent = expanded ? 'Hide Highlights' : 'View Highlights';
    });
  });
})();
