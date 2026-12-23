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
