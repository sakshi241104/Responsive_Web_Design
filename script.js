const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

// Open and close the mobile menu
function setMenu(open) {
  navLinks.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
}

menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// Contact form (demo only: nothing is sent anywhere)
const form = document.getElementById('contact-form');
form.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  document.getElementById('form-status').textContent =
    `Thanks, ${name}! (Demo only, no message was sent.)`;
  form.reset();
});

document.getElementById('year').textContent = new Date().getFullYear();
