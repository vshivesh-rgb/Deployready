// DeployReady: "Ask DeployReady" free question intake.
// 1. Validates the form and the 300-word limit.
// 2. Sends the question to config.askIntakeEndpoint, or to the Web3Forms inbox.
// 3. If the visitor ticked the opt-in, also subscribes them to the Weekly Deployment Brief.
(function () {
  var C = window.DR_CONFIG || {};
  var MAX_WORDS = 300;
  var form = document.getElementById('askForm');
  if (!form) return;
  var msg = document.getElementById('askMsg');
  var counter = document.getElementById('wordCount');
  var question = form.elements.question;
  var params = new URLSearchParams(location.search);

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // Context from the Readiness Meter (?score=2.09) or a blueprint page (?blueprint=slug)
  var score = parseFloat(params.get('score'));
  var bp = params.get('blueprint');
  var titles = window.DR_BLUEPRINT_TITLES || {};
  var ctx = document.getElementById('askContext');
  var lines = [];
  if (!isNaN(score) && score >= 0 && score <= 4) {
    form.elements.score.value = score.toFixed(2);
    lines.push('<strong>Your Readiness Meter composite: ' + score.toFixed(2) + ' / 4.0.</strong> ' +
      (score < 2.8
        ? 'Below 2.8 usually means the foundations (data, governance, use-case selection) are what’s holding production back. Tell us which pillar scored lowest.'
        : 'Above 2.8 you’re usually ready to build. Tell us which use case you’re taking to production.'));
  }
  if (bp && titles[bp]) {
    form.elements.blueprint.value = bp;
    lines.push('<strong>Regarding:</strong> ' + esc(titles[bp]) + ' blueprint.');
  }
  if (lines.length) { ctx.innerHTML = lines.join('<br>'); ctx.hidden = false; }
  form.elements.source.value = params.get('source') || (bp ? 'blueprint' : (!isNaN(score) ? 'readiness-meter' : 'direct'));

  function words(s) { return (s.trim().match(/\S+/g) || []).length; }
  function updateCount() {
    var n = words(question.value);
    counter.textContent = n + ' / ' + MAX_WORDS + ' words';
    counter.classList.toggle('over', n > MAX_WORDS);
    return n;
  }
  question.addEventListener('input', updateCount);
  updateCount();

  function sendQuestion(data) {
    if (C.askIntakeEndpoint) {
      return fetch(C.askIntakeEndpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
      }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); });
    }
    return fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(Object.assign({
        access_key: C.web3formsKey,
        subject: 'Ask DeployReady: ' + data.bottleneck + (data.subscribe ? ' (+ newsletter)' : ''),
        from_name: 'DeployReady Ask'
      }, data))
    }).then(function (r) { return r.json(); }).then(function (d) { if (!d.success) throw new Error(d.message); });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    msg.textContent = '';
    if (form.elements.botcheck.checked) return;

    var invalid = null;
    ['use_case', 'stack', 'bottleneck', 'question', 'email'].forEach(function (name) {
      var el = form.elements[name];
      var bad = !el.value.trim() || !el.checkValidity();
      el.classList.toggle('invalid', bad);
      if (bad && !invalid) invalid = el;
    });
    if (invalid) { msg.textContent = 'Please complete the highlighted fields.'; invalid.focus(); return; }
    if (updateCount() > MAX_WORDS) {
      question.classList.add('invalid');
      msg.textContent = 'Please keep your question to ' + MAX_WORDS + ' words or fewer.';
      question.focus();
      return;
    }

    var data = {
      email: form.elements.email.value.trim(),
      use_case: form.elements.use_case.value.trim(),
      stack: form.elements.stack.value.trim(),
      bottleneck: form.elements.bottleneck.value,
      question: question.value.trim(),
      subscribe: form.elements.subscribe.checked,
      readiness_score: form.elements.score.value || '',
      blueprint: form.elements.blueprint.value || '',
      source: form.elements.source.value,
      submitted_at: new Date().toISOString()
    };

    var btn = form.querySelector('.ask-submit');
    var label = btn.innerHTML;
    btn.disabled = true; btn.textContent = 'Sending…';

    sendQuestion(data).then(function () {
      if (window.gtag) window.gtag('event', 'ask_question_submitted', { bottleneck: data.bottleneck, source: data.source, subscribe: data.subscribe });
      // Newsletter opt-in: best effort. The question is already saved, so a failure here isn't shown.
      if (data.subscribe && window.DR_subscribe) {
        window.DR_subscribe(data.email, 'ask').catch(function () {});
      }
      form.hidden = true;
      document.getElementById('askDoneText').innerHTML =
        'Thanks. We read every question and answer the most useful ones, anonymised, in the Weekly Deployment Brief. ' +
        (data.subscribe
          ? 'You’re subscribed at <strong>' + esc(data.email) + '</strong>, so you’ll see it if yours is picked.'
          : 'If we need to clarify anything, we’ll email <strong>' + esc(data.email) + '</strong>.') +
        ' We can’t reply to every question individually.';
      document.getElementById('askDone').hidden = false;
    }).catch(function () {
      btn.disabled = false; btn.innerHTML = label;
      msg.textContent = 'Something went wrong sending your question. Please try again, or email info@deployready.ai.';
    });
  });
})();
