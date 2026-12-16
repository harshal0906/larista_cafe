'use strict';
/* ===== Editable content ===== */
// Add photos with: img:'assets/images/your-photo.jpg'
const MENU = [
  { cat: 'Coffee', name: 'Signature Cappuccino', desc: 'Rich espresso, velvety steamed milk.', price: 180, icon: 'mug-hot' },
  { cat: 'Coffee', name: 'Cold Coffee', desc: 'Chilled, creamy and slightly sweet.', price: 200, icon: 'glass-water' },
  { cat: 'Coffee', name: 'Hazelnut Latte', desc: 'Smooth latte with a nutty finish.', price: 220, icon: 'mug-saucer' },
  { cat: 'Tea', name: 'Masala Chai', desc: 'Slow-brewed with fresh spices.', price: 120, icon: 'mug-saucer' },
  { cat: 'Tea', name: 'Iced Peach Tea', desc: 'Light, fruity and refreshing.', price: 170, icon: 'glass-water' },
  { cat: 'Desserts', name: 'Chocolate Brownie', desc: 'Warm brownie with a molten centre.', price: 190, icon: 'cookie-bite' },
  { cat: 'Desserts', name: 'Tiramisu Cup', desc: 'Coffee-soaked layers, mascarpone cream.', price: 230, icon: 'ice-cream' },
  { cat: 'Quick Bites', name: 'Veg Club Sandwich', desc: 'Grilled, layered and crisp.', price: 210, icon: 'bread-slice' },
  { cat: 'Quick Bites', name: 'Cheese Garlic Bread', desc: 'Toasted with herbs and melted cheese.', price: 180, icon: 'bread-slice' },
  { cat: 'Small Plates', name: 'Peri Peri Fries', desc: 'Crisp fries tossed in peri peri spice.', price: 160, icon: 'plate-wheat' },
  { cat: 'Small Plates', name: 'Nachos with Salsa', desc: 'Corn chips, cheese and fresh salsa.', price: 230, icon: 'plate-wheat' },
  { cat: 'Vegetarian Specialties', name: 'Paneer Tikka Wrap', desc: 'Smoky paneer, mint chutney, crunchy veg.', price: 250, icon: 'pepper-hot' },
  { cat: 'Vegetarian Specialties', name: 'Pesto Veg Pasta', desc: 'Penne in basil pesto with seasonal veg.', price: 290, icon: 'bowl-food' }
];
const EXP = [['mug-hot', 'Great Coffee', 'Beans roasted and brewed with care.'], ['cake-candles', 'Delicious Desserts', 'Sweet endings, made to share.'], ['music', 'Live Music', 'Evenings set to a live soundtrack.'], ['microphone-lines', 'Live Performances', 'Open stages and special nights.'], ['tv', 'Sports Viewing', 'Catch the big match with friends.'], ['laptop', 'Laptop-Friendly Workspace', 'Power, Wi-Fi and a quiet corner.'], ['couch', 'Cozy Seating', 'Sofas, booths and tables for every group.']];
const GAL = [['Café interior', 'couch', 300], ['Coffee', 'mug-hot', 220], ['Desserts', 'cake-candles', 260], ['Ambience', 'lightbulb', 340], ['Food', 'plate-wheat', 230], ['Latte art', 'mug-saucer', 290], ['Live music', 'music', 240], ['Friends & conversation', 'people-group', 310]];
const WHY = [['wifi', 'Free Wi-Fi'], ['leaf', 'Vegetarian Options'], ['utensils', 'Dine-in'], ['bag-shopping', 'Takeaway'], ['motorcycle', 'Delivery'], ['square-parking', 'Free Parking'], ['bell-concierge', 'Table Service'], ['children', 'Family-Friendly'], ['calendar-check', 'Reservations Accepted']];

/* ===== Helpers ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const photo = o => o.img ? `style="--img:url('${o.img}')"` : '';

/* ===== Render ===== */
const cats = ['All', ...new Set(MENU.map(m => m.cat))];
$('#filters').innerHTML = cats.map((c, i) => `<button role="tab" aria-selected="${!i}" class="${i ? '' : 'on'}" data-cat="${c}">${c}</button>`).join('');
function renderMenu(cat) {
  $('#menuGrid').innerHTML = MENU.filter(m => cat === 'All' || m.cat === cat).map((m, i) =>
    `<article class="item" style="animation-delay:${i * 60}ms"><div class="ph-w"><div class="ph" data-photo ${photo(m)}><i class="fa-solid fa-${m.icon}"></i></div></div><div class="tx"><h3>${m.name}<b>₹${m.price}</b></h3><p>${m.desc}</p></div></article>`).join('');
}
renderMenu('All');
$('#filters').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('#filters button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
  renderMenu(b.dataset.cat);
});
$('#expGrid').innerHTML = EXP.map(([i, t, d]) => `<div class="card reveal"><i class="fa-solid fa-${i}"></i><h3>${t}</h3><p>${d}</p></div>`).join('');
$('#whyGrid').innerHTML = WHY.map(([i, t]) => `<li class="reveal"><i class="fa-solid fa-${i}"></i>${t}</li>`).join('');
$('#galGrid').innerHTML = GAL.map(([t, i, h]) => `<button class="tile" data-photo style="height:${h}px" aria-label="View ${t}"><i class="fa-solid fa-${i}"></i></button>`).join('');
$('#yr').textContent = new Date().getFullYear();

/* ===== Nav ===== */
const nav = $('#nav'), burger = $('#burger'), links = $('#links'), topBtn = $('#top');
const setMenu = open => { links.classList.toggle('open', open); burger.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.addEventListener('click', e => e.target.closest('a') && setMenu(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape') { setMenu(false); closeLb(); } });
addEventListener('scroll', () => { nav.classList.toggle('stuck', scrollY > 60); topBtn.classList.toggle('show', scrollY > 700); }, { passive: true });
topBtn.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

/* ===== Active link + reveal ===== */
const secs = $$('main section[id]');
secs.forEach(s => new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$('.links a:not(.btn)').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + s.id));
}), { rootMargin: '-45% 0px -50% 0px' }).observe(s));
const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }), { threshold: .15 });
$$('.reveal').forEach(el => rv.observe(el));

/* ===== Lightbox ===== */
const lb = $('#lb'), lbBody = $('#lbBody');
let lastFocus;
$('#galGrid').addEventListener('click', e => {
  const t = e.target.closest('.tile'); if (!t) return;
  lastFocus = t; lbBody.innerHTML = t.innerHTML; lbBody.setAttribute('data-photo', '');
  lbBody.style.cssText = t.style.cssText.replace(/height:[^;]+;?/, ''); lb.hidden = false; $('#lbClose').focus();
});
function closeLb() { if (!lb.hidden) { lb.hidden = true; lastFocus && lastFocus.focus(); } }
$('#lbClose').addEventListener('click', closeLb);
lb.addEventListener('click', e => e.target === lb && closeLb());

/* ===== Loader ===== */
addEventListener('load', () => setTimeout(() => $('#loader').classList.add('done'), 700));
