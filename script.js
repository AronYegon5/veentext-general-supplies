
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent =
  new Date().getFullYear();

document.getElementById('quoteForm').addEventListener('submit', (event) => {
  event.preventDefault();

  const data = new FormData(event.currentTarget);

  const message = [
    'Hello Veentext General Supplies, I would like a quotation.',
    `Name: ${data.get('name')}`,
    `Product: ${data.get('product')}`,
    `Location: ${data.get('location')}`,
    `Details: ${data.get('details') || 'Not specified'}`
  ].join('\n');

  window.open(
    `https://wa.me/254729850421?text=${encodeURIComponent(message)}`,
    '_blank'
  );
});
