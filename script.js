const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.textContent = isOpen ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = '☰';
  }));
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Replace this with your Facebook Messenger page link before publishing.
const messengerUrl = '';
document.querySelectorAll('[data-messenger]').forEach(link => {
  if (messengerUrl) link.href = messengerUrl;
  else link.addEventListener('click', event => {
    event.preventDefault();
    alert('Add your Facebook Messenger link in script.js to activate ordering.');
  });
});
