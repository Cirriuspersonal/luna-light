/* Luna Light analytics. GA4 property: set GA_ID below (G-XXXXXXX). Empty = analytics off, no requests made. */
(function () {
  var GA_ID = 'G-CYCN994154';
  window.llTrack = function () {};
  if (!GA_ID) return;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', GA_ID, { linker: { domains: ['booking.hospitable.com'] } });
  window.llTrack = function (name, params) {
    var p = { transport_type: 'beacon' };
    for (var k in params || {}) p[k] = params[k];
    gtag('event', name, p);
  };
  // Hospitable Direct widget: posts {hospitable_widget_redirect} to this page when the guest clicks Reserve.
  window.addEventListener('message', function (e) {
    if (e.origin === 'https://booking.hospitable.com' && e.data && typeof e.data.hospitable_widget_redirect === 'string') {
      window.llTrack('begin_checkout', { method: 'hospitable_widget' });
    }
  });
})();
