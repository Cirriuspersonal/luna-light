// Menu: close when clicking away or pressing Escape. Offer card: once per visitor per 30 days, after half the page or 25 seconds.
(function () {
  var menus = document.querySelectorAll('.menu details, .menu-m');
  function close(except) { menus.forEach(function (m) { if (m !== except) m.open = false; }); }
  document.addEventListener('click', function (e) { close(e.target.closest('.menu details, .menu-m')); if (e.target.closest('.drop a')) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  var card = document.querySelector('.offer'), book = document.getElementById('book'), done = false;
  if (!card) return;
  function seen() { try { return Date.now() - Number(localStorage.getItem('llOffer') || 0) < 30 * 864e5; } catch (e) { return false; } }
  function finish() { done = true; card.hidden = true; try { localStorage.setItem('llOffer', Date.now()); } catch (e) {} }
  function show() {
    if (done || !card.hidden || seen()) return;
    if (book) { var r = book.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) return; }
    card.hidden = false;
    if (window.llTrack) llTrack('offer_view', {});
  }
  addEventListener('scroll', function () { if (scrollY + innerHeight > document.documentElement.scrollHeight * 0.5) show(); }, { passive: true });
  // Step aside while the contact form is on screen.
  var contact = document.getElementById('contact');
  if (contact && 'IntersectionObserver' in window) new IntersectionObserver(function (e) { card.style.visibility = e[e.length - 1].isIntersecting ? 'hidden' : ''; }).observe(contact);
  setTimeout(show, 25000);
  card.querySelector('button').addEventListener('click', finish);
  card.querySelector('a').addEventListener('click', function () { if (window.llTrack) llTrack('offer_click', {}); finish(); });
})();

// Home hero: load the other photos after the page is ready, then cycle. Stays still for visitors who ask for less motion or data.
(function () {
  var box = document.querySelector('.hero-slides'), btn = document.querySelector('.hero-pause');
  if (!box || !btn || matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData)) return;
  var all = [].slice.call(box.children), i = 0, timer;
  function next() {
    var n = (i + 1) % all.length;
    all.forEach(function (s) { s.classList.remove('out'); });
    all[i].classList.replace('on', 'out'); all[n].classList.add('on'); i = n;
  }
  function play() { clearInterval(timer); timer = setInterval(next, 7000); }
  function start() {
    Promise.all(all.map(function (s) {
      if (s.dataset.src) s.src = s.dataset.src;
      return s.decode().then(function () { return s; }, function () { s.remove(); });
    })).then(function (ok) {
      all = ok.filter(Boolean); if (all.length < 2) return;
      box.classList.add('go'); btn.hidden = false; play();
    });
  }
  btn.addEventListener('click', function () {
    var p = box.classList.toggle('paused'); btn.classList.toggle('is-paused', p);
    btn.setAttribute('aria-label', p ? 'Play the moving photos' : 'Pause the moving photos');
    if (p) clearInterval(timer); else play();
  });
  if (document.readyState === 'complete') start(); else addEventListener('load', start);
})();

// Jump links: the booking calendar loads late and pushes the page down, so hold the target in place until things settle or the visitor moves.
(function () {
  if (!('ResizeObserver' in window)) return;
  var ro, timer, locked = false;
  function release() { if (ro) ro.disconnect(); ro = null; clearTimeout(timer); }
  function hold() {
    release();
    var id = location.hash.slice(1), el = id && document.getElementById(id);
    if (!el) return;
    var first = true;
    ro = new ResizeObserver(function () { if (first) { first = false; return; } el.scrollIntoView({ behavior: 'instant', block: 'start' }); });
    ro.observe(document.body);
    timer = setTimeout(release, 12000);
  }
  ['touchstart', 'pointerdown', 'keydown'].forEach(function (e) { addEventListener(e, function () { locked = false; release(); }, { passive: true }); });
  addEventListener('wheel', function () { if (!locked) release(); }, { passive: true });
  // Arriving from another page: a trackpad may still be coasting, so ignore the wheel and stay on the target for a moment.
  function arrive() {
    var el = location.hash.length > 1 && document.getElementById(location.hash.slice(1)), nav = performance.getEntriesByType('navigation')[0];
    if (!el || (nav && nav.type !== 'navigate')) return;
    var end = Date.now() + 1800;
    locked = true; hold();
    (function tick() {
      if (locked && Date.now() < end) { el.scrollIntoView({ behavior: 'instant', block: 'start' }); requestAnimationFrame(tick); } else locked = false;
    })();
  }
  document.addEventListener('click', function (e) { if (e.target.closest('a[href*="#"]')) setTimeout(hold, 0); });
  addEventListener('hashchange', hold);
  arrive();
})();
