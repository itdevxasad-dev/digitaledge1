document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('open');
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
      navLinks.classList.remove('active');
      hamburger.classList.remove('open');
    }
  });

  // Form submission (placeholder for future functionality)
  const form = document.querySelector('.ax');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Form submitted! (This is a placeholder action)');
    form.reset();
  });
});