const toggle = document.querySelector('.menu-toggle');
const header = document.querySelector('.site-header');
toggle.addEventListener('click', () => {
  const open = header.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
document.querySelectorAll('.main-nav a').forEach(a =>
  a.addEventListener('click', () => {
    header.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);
document.getElementById('year').textContent = new Date().getFullYear();

// Contact page: preselect the inquiry type from ?type=
const params = new URLSearchParams(location.search);
const inquiry = document.getElementById('inquiry-type');
if (inquiry && params.get('type')) {
  const opt = inquiry.querySelector(`option[data-key="${params.get('type')}"]`);
  if (opt) opt.selected = true;
}

// Thank-you page: message for House of Brammer signups
const thanks = document.getElementById('thanks-msg');
if (thanks && params.get('form') === 'society') {
  thanks.textContent = 'Welcome to House of Brammer. You will be the first to hear our news.';
}

// Media page: fit the Instagram feed to the height Instagram reports, so new rows of posts are not cut off
const igFeed = document.getElementById('ig-feed');
if (igFeed) {
  window.addEventListener('message', e => {
    if (e.origin !== 'https://www.instagram.com' || e.source !== igFeed.contentWindow) return;
    let msg;
    try { msg = JSON.parse(e.data); } catch { return; }
    const height = msg && msg.type === 'MEASURE' && msg.details && Number(msg.details.height);
    if (height > 0) igFeed.style.height = `${height + 2}px`; // + top and bottom border
  });
}
