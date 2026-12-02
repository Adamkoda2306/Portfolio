/**
 * hero.js
 * Slide 1 interactions: subtle role subtitle cycling.
 */

(function () {
  const roleHighlight = document.getElementById('hero-role-cycle');
  if (!roleHighlight) return;

  const roles = [
    'Backend Developer',
    'Mobile App Developer',
    'AI & ML',
    'IoT & Embedded Engineer',
  ];

  let idx = 0;
  setInterval(() => {
    idx = (idx + 1) % roles.length;
    roleHighlight.style.opacity = '0';
    setTimeout(() => {
      roleHighlight.textContent = roles[idx];
      roleHighlight.style.opacity = '1';
    }, 220);
  }, 3200);
})();
