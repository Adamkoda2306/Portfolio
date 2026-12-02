/**
 * skills.js
 * Slide 2 interactions: interactive skill pill highlight on click.
 */

(function () {
  const pills = document.querySelectorAll('.skill-pills .pill');
  if (pills.length === 0) return;

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const wasActive = pill.dataset.selected === 'true';
      pills.forEach((p) => {
        p.dataset.selected = 'false';
        p.style.borderColor = '';
        p.style.color = '';
      });

      if (!wasActive) {
        pill.dataset.selected = 'true';
        pill.style.borderColor = 'var(--color-accent)';
        pill.style.color = 'var(--color-accent)';
      }
    });
  });
})();
