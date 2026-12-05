/* Caversen category dots
   Three small coloured dots in the white strip at the bottom-left of every poster card.
   The Caversen Selecter app reads them from a customer's screenshot to know the category.
   IMPORTANT: the ORDER below is permanent. The app uses the same order. */
(function () {
  'use strict';
  var ORDER = ['anime', 'cars', 'girls', 'wanted', 'sport', 'gaming',
               'islam', 'movies', 'manga', 'quotes', 'music', 'others'];
  var ALIAS = { barber: 'manga' };
  var COLORS = ['#d62828', '#f08c00', '#2f9e44', '#1971c2']; // red, orange, green, blue

  function categoryIndex() {
    var parts = location.pathname.toLowerCase().split('/').filter(Boolean);
    while (parts.length && /\.html?$/.test(parts[parts.length - 1])) parts.pop();
    var name = parts.length ? parts[parts.length - 1] : '';
    name = ALIAS[name] || name;
    var i = ORDER.indexOf(name);
    if (i < 0) { // fall back to the page heading
      var h = document.querySelector('.page-title');
      if (h) { name = h.textContent.trim().toLowerCase(); name = ALIAS[name] || name; i = ORDER.indexOf(name); }
    }
    return i;
  }

  var idx = categoryIndex();
  if (idx < 0) return;
  var digits = [Math.floor(idx / 16) % 4, Math.floor(idx / 4) % 4, idx % 4];

  var style = document.createElement('style');
  style.textContent =
    '.gallery-item{position:relative}' +
    '.cv-dots{position:absolute;display:flex;transform:translateY(-50%);pointer-events:none;z-index:4;' +
      'gap:calc(var(--cv-w,300px)*.018)}' +
    '.cv-dots i{display:block;border-radius:50%;width:calc(var(--cv-w,300px)*.022);' +
      'height:calc(var(--cv-w,300px)*.022);box-shadow:0 0 0 calc(var(--cv-w,300px)*.002) rgba(0,0,0,.35)}';
  document.head.appendChild(style);

  function makeDots() {
    var d = document.createElement('span');
    d.className = 'cv-dots';
    d.setAttribute('aria-hidden', 'true');
    digits.forEach(function (n) {
      var i = document.createElement('i');
      i.style.background = COLORS[n];
      d.appendChild(i);
    });
    return d;
  }

  function attach(img) {
    if (img.__cv) return;
    var dots = makeDots();
    img.__cv = dots;
    function place() {
      var host = img.offsetParent, w = img.offsetWidth, h = img.offsetHeight;
      if (!host || !w) { dots.style.display = 'none'; return; }
      if (dots.parentNode !== host) host.appendChild(dots);
      dots.style.display = 'flex';
      dots.style.setProperty('--cv-w', w + 'px');
      dots.style.left = (img.offsetLeft + w * 0.08) + 'px';
      dots.style.top = (img.offsetTop + h * 0.951) + 'px';
    }
    img.addEventListener('load', place);
    if (window.ResizeObserver) new ResizeObserver(place).observe(img);
    window.addEventListener('resize', place);
    place();
  }

  function scan() {
    var list = document.querySelectorAll('.gallery-item img, #lightbox-img');
    for (var k = 0; k < list.length; k++) attach(list[k]);
  }

  var queued = false;
  new MutationObserver(function () {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; scan(); });
  }).observe(document.body, { childList: true, subtree: true });
  scan();
})();
