/*
 * Draws testimonials from testimonials/data.js into any page.
 *
 * On a page, load the list and this script once, near </body>:
 *
 *   <script src="testimonials/data.js"></script>
 *   <script src="testimonials/testimonials.js"></script>
 *
 * Then put a placeholder wherever quotes should appear:
 *
 *   <div data-testimonials data-tag="nmp"></div>          every live quote tagged nmp
 *   <div data-testimonials data-ids="ryan,josefine"></div> exactly these, in this order
 *   <div data-testimonials data-tag="wall" data-layout="wall"></div>
 *
 * Options on the placeholder:
 *   data-tag      show live quotes carrying this tag
 *   data-ids      comma-separated ids, shown in that order (overrides data-tag)
 *   data-limit    show at most this many
 *   data-layout   "stack" (default): one column, the NMP card look
 *                 "wall": two columns with photos, for the homepage
 *   data-align    "center" to centre the text in each card
 *
 * Off-site pages (the landers) can use the same list with absolute URLs:
 *   https://madbananamedia.com/testimonials/data.js
 *   https://madbananamedia.com/testimonials/testimonials.js
 * Photos then resolve against madbananamedia.com automatically.
 *
 * Cards reuse the site's existing .nmp-testimonial-card styles, so they look
 * the same as the hand-written cards they replace. The few extra rules for
 * the wall layout are injected below, so styles.css does not change.
 */
(function () {
  'use strict';

  var list = window.MBM_TESTIMONIALS || [];
  var scriptEl = document.currentScript;
  // Photos are stored as site-relative paths. Resolve them against wherever
  // this script was loaded from, so they work on the landers too.
  var base = scriptEl ? scriptEl.src.replace(/testimonials\/testimonials\.js.*$/, '') : '';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // **bold** -> <b>bold</b>, after escaping, so the list can't inject markup.
  function format(quote) {
    return esc(quote).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  }

  function photoUrl(p) {
    if (!p) return '';
    if (/^(https?:)?\/\//.test(p) || p.charAt(0) === '/') return p;
    return base + p;
  }

  function styles() {
    if (document.getElementById('mbm-testimonial-styles')) return;
    var css =
      '.mbm-t-wall{display:block;column-count:2;column-gap:2rem;width:100%}' +
      '@media(max-width:760px){.mbm-t-wall{column-count:1}}' +
      '.mbm-t-wall .nmp-testimonial-card{break-inside:avoid;display:inline-block;margin:0 0 2rem}' +
      '.mbm-t-head{display:flex;align-items:center;gap:.75rem;margin-bottom:.6rem}' +
      '.mbm-t-photo{width:44px;height:44px;border-radius:50%;object-fit:cover;border:2px solid #f7b40d;flex-shrink:0}' +
      '.mbm-t-name{font-weight:700;color:#1c1f26;line-height:1.2}' +
      '.mbm-t-role{font-size:.85rem;color:#1c1f26;opacity:.7;line-height:1.3}' +
      '.mbm-t-center{text-align:center}';
    var el = document.createElement('style');
    el.id = 'mbm-testimonial-styles';
    el.textContent = css;
    document.head.appendChild(el);
  }

  // The stack card: identical markup to the hand-written NMP cards.
  function stackCard(t, center) {
    var role = t.role ? ', <span class="nmp-byline-role">' + esc(t.role) + '</span>' : '';
    return '<div class="nmp-testimonial-card' + (center ? ' mbm-t-center' : '') + '">' +
      '<p class="nmp-quote-text">"' + format(t.quote) + '" ' +
      '<span class="nmp-byline"><br>~ ' + esc(t.name) + role + '</span></p>' +
      '</div>';
  }

  // The wall card: who first, with a photo when there is one.
  function wallCard(t) {
    var photo = t.photo
      ? '<img class="mbm-t-photo" src="' + esc(photoUrl(t.photo)) + '" alt="' + esc(t.name) + '" loading="lazy">'
      : '';
    return '<div class="nmp-testimonial-card">' +
      '<div class="mbm-t-head">' + photo +
        '<div><div class="mbm-t-name">' + esc(t.name) + '</div>' +
        (t.role ? '<div class="mbm-t-role">' + esc(t.role) + '</div>' : '') +
      '</div></div>' +
      '<p class="nmp-quote-text">"' + format(t.quote) + '"</p>' +
      '</div>';
  }

  function pick(el) {
    var live = list.filter(function (t) { return t.status === 'live'; });
    var ids = el.getAttribute('data-ids');
    var tag = el.getAttribute('data-tag');
    var out;

    if (ids) {
      out = ids.split(',').map(function (id) {
        id = id.trim();
        for (var i = 0; i < live.length; i++) if (live[i].id === id) return live[i];
        if (window.console) console.warn('[testimonials] no live quote with id "' + id + '"');
        return null;
      }).filter(Boolean);
    } else if (tag) {
      out = live.filter(function (t) { return (t.tags || []).indexOf(tag) !== -1; });
    } else {
      out = live;
    }

    var limit = parseInt(el.getAttribute('data-limit'), 10);
    if (limit > 0) out = out.slice(0, limit);
    return out;
  }

  function render(el) {
    var items = pick(el);
    if (!items.length) return; // leave whatever is there untouched

    var wall = el.getAttribute('data-layout') === 'wall';
    var center = el.getAttribute('data-align') === 'center';
    styles();

    el.innerHTML = items.map(function (t) {
      return wall ? wallCard(t) : stackCard(t, center);
    }).join('');
    el.classList.add(wall ? 'mbm-t-wall' : 'nmp-testimonials-grid');
  }

  [].forEach.call(document.querySelectorAll('[data-testimonials]'), render);
})();
