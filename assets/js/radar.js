// DeployReady: Deployment Radar feed (reads /public/data/feed.json)
(function () {
  var C = window.DR_CONFIG || {};
  var CATS = ['Governance & Risk', 'Architecture', 'Agents in Production', 'ROI & Strategy'];
  var PAGE = 12;
  var state = { cat: 'All', q: '', shown: PAGE, items: [] };

  var feedEl = document.getElementById('feed');
  var pillsEl = document.getElementById('pills');
  var searchEl = document.getElementById('search');
  var moreEl = document.getElementById('more');
  var metaEl = document.getElementById('feedMeta');

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function safeUrl(u) { return /^https?:\/\//i.test(u || '') ? u : '#'; }
  function fmtDate(iso) {
    var d = new Date(iso);
    return isNaN(d) ? '' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  // Featured banner (config-driven, so it can carry a sponsor later)
  var F = C.featured;
  var featEl = document.getElementById('featured');
  if (F && featEl) {
    featEl.innerHTML =
      '<div><span class="featured-label">' + esc(F.sponsored ? 'Sponsored' : (F.label || 'Featured Resource')) + '</span>' +
      '<h2>' + esc(F.title) + '</h2><p>' + esc(F.body) + '</p></div>' +
      '<a class="btn-primary" href="' + esc(F.url) + '"' + (F.sponsored ? ' rel="sponsored noopener" target="_blank"' : '') + '>' + esc(F.cta || 'Learn more') + ' →</a>';
    featEl.hidden = false;
  }

  function renderPills() {
    var counts = { All: state.items.length };
    CATS.forEach(function (c) { counts[c] = 0; });
    state.items.forEach(function (it) { if (counts[it.category] != null) counts[it.category]++; });
    pillsEl.innerHTML = ['All'].concat(CATS).map(function (c) {
      return '<button class="pill" type="button" aria-pressed="' + (c === state.cat) + '" data-cat="' + esc(c) + '">' +
        esc(c) + '<span class="count">' + counts[c] + '</span></button>';
    }).join('');
  }

  function matches(it) {
    if (state.cat !== 'All' && it.category !== state.cat) return false;
    if (!state.q) return true;
    var hay = [it.title, it.source, it.category].concat(it.takeaways || [it.deployready_take]).join(' ').toLowerCase();
    return state.q.split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
  }

  function card(it) {
    var takes = (it.takeaways && it.takeaways.length ? it.takeaways : [it.deployready_take]).filter(Boolean);
    var url = safeUrl(it.url);
    return '<article class="card">' +
      '<div class="card-meta"><span class="tag" data-cat="' + esc(it.category) + '">' + esc(it.category) + '</span>' +
      '<span class="card-source">' + esc(it.source) + '</span><span>·</span><time datetime="' + esc(it.published) + '">' + fmtDate(it.published) + '</time></div>' +
      '<h3><a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(it.title) + '</a></h3>' +
      '<div class="take"><span class="take-label">DeployReady Take</span><ul>' +
      takes.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="card-foot"><a href="' + esc(url) + '" target="_blank" rel="noopener">Read at ' + esc(it.source) + ' ↗</a>' +
      (it.score ? '<span class="score" title="Enterprise deployment relevance, scored 1–10">Relevance ' + esc(it.score) + '/10</span>' : '') +
      '</div></article>';
  }

  function render() {
    var list = state.items.filter(matches);
    if (!state.items.length) {
      feedEl.innerHTML = '<div class="empty"><h3>The first edition is on its way.</h3><p>The Radar refreshes every morning. Subscribe to the Weekly Deployment Brief to get the highlights in your inbox.</p></div>';
    } else if (!list.length) {
      feedEl.innerHTML = '<div class="empty"><h3>No matching items.</h3><p>Try another category or a broader search.</p></div>';
    } else {
      feedEl.innerHTML = list.slice(0, state.shown).map(card).join('');
    }
    moreEl.hidden = list.length <= state.shown;
  }

  pillsEl.addEventListener('click', function (e) {
    var b = e.target.closest('.pill'); if (!b) return;
    state.cat = b.dataset.cat; state.shown = PAGE;
    pillsEl.querySelectorAll('.pill').forEach(function (p) { p.setAttribute('aria-pressed', p === b); });
    render();
  });
  var t;
  searchEl.addEventListener('input', function () {
    clearTimeout(t);
    t = setTimeout(function () { state.q = searchEl.value.trim().toLowerCase(); state.shown = PAGE; render(); }, 120);
  });
  moreEl.querySelector('button').addEventListener('click', function () { state.shown += PAGE; render(); });

  fetch(C.feedUrl || '/public/data/feed.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) {
      state.items = (data.items || []).slice().sort(function (a, b) { return (b.published || '').localeCompare(a.published || ''); });
      if (data.updated && metaEl) metaEl.textContent = 'Last updated ' + fmtDate(data.updated) + ' · ' + state.items.length + ' items · refreshed daily';
    })
    .catch(function () { state.items = []; })
    .then(function () { renderPills(); render(); });
})();
