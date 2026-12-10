// Visitor stats via GoatCounter (free, no cookies, no consent banner needed).
// Dashboard: https://<CODE>.goatcounter.com — sign up there with the same code.
// Only counts visits on the live domain, so local previews and tests don't.
(function () {
  var CODE = 'thomasfitzgerald';
  var LIVE_HOST = 'thomasfitzgerald.dev';

  var host = location.hostname.replace(/^www\./, '');
  if (host !== LIVE_HOST) return;
  // Lets you exclude your own visits: open the site once with #toggle-goatcounter.
  if (location.hash === '#toggle-goatcounter') {
    if (localStorage.getItem('skipgc') === 't') localStorage.removeItem('skipgc');
    else localStorage.setItem('skipgc', 't');
    alert('GoatCounter tracking is now ' + (localStorage.getItem('skipgc') === 't' ? 'OFF' : 'ON') + ' for this browser.');
  }
  if (localStorage.getItem('skipgc') === 't') return;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://' + CODE + '.goatcounter.com/count');
  document.head.appendChild(s);
})();
