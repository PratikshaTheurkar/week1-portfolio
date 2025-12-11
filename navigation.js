document.addEventListener('DOMContentLoaded', () => {
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('nav-links');

  burger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Year values
  const y = new Date().getFullYear();
  const ySpan = document.getElementById('year');
  const yFooter = document.getElementById('year-footer');
  if (ySpan) ySpan.textContent = y;
  if (yFooter) yFooter.textContent = y;

  // Simple form validation (demo)
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.elements['name'].value.trim();
      const email = form.elements['email'].value.trim();
      const message = form.elements['message'].value.trim();

      if (!name || !email || !message) {
        alert('Please fill in all fields.');
        return;
      }
      if (!/^\S+@\S+\.\S+$/.test(email)) {
        alert('Please enter a valid email.');
        return;
      }

      // For internship submission just show success message
      alert('Message sent (demo). Thank you!');
      form.reset();
    });
  }
});
