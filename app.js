/* Sevens app: screens, timer, saved progress. Logic lives in engine.js; prompts in data-*.js. */
(function () {
  'use strict';

  var E = window.SevensEngine;
  var COURSES = window.SEVENS_COURSES || [];
  var UNITS = E.compile(COURSES);
  var TIERS = E.TIERS;
  var MAX = E.ROUND * 100;
  var app = document.getElementById('app');
  var KEY = 'sevens.v1';
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  /* ---------- saved progress (this browser only) ---------- */

  var mem = null;
  function load() {
    if (mem) return mem;
    try { mem = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { mem = {}; }
    mem.units = mem.units || {}; mem.days = mem.days || {};
    if (mem.timer === undefined) mem.timer = 30;
    return mem;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { /* private mode: keep in memory */ } }

  /* ---------- helpers ---------- */

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  // Prompt text: `code` between backticks.
  function fmt(s) { return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>'); }
  function niceDate(str) {
    var d = new Date(str + 'T12:00:00');
    return DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()];
  }
  function tierPill(t) { return '<span class="tp t' + t + '">' + TIERS[t].name + '</span>'; }
  function courseById(id) { for (var i = 0; i < COURSES.length; i++) if (COURSES[i].id === id) return COURSES[i]; return null; }
  function streakText(n) { return 'Streak · ' + n + (n === 1 ? ' day' : ' days'); }
  function today() { return E.dateStr(new Date()); }

  function bar(note) {
    return '<header class="bar"><div class="wrap"><a class="brand" href="#/">Sevens</a>' +
      '<span class="bar-note">' + esc(note || '') + '</span></div></header>';
  }
  function footer() {
    return '<footer class="site"><div class="wrap">' +
      '<p>Made for Helio Dong’s computer science classes at Newark Academy. Your scores and your streak are saved in this browser only. Nothing is sent anywhere.</p>' +
      '<p>The game idea follows <a href="https://dailyasymptote.co.uk" rel="noopener">Daily Asymptote</a>. The prompts are written for these two courses.</p>' +
      '</div></footer>';
  }

  /* ---------- timer ---------- */

  var round = null;      // the round being played
  var tick = null;
  function stopTimer() { if (tick) { clearInterval(tick); tick = null; } }

  /* ---------- screens ---------- */

  function renderHome(courseId) {
    stopTimer(); round = null;
    var st = load();
    var course = courseById(courseId) || courseById(st.course) || COURSES[0];
    st.course = course.id; save();
    var t = today(), n = E.streak(st.days, t);

    var tabs = COURSES.map(function (c) {
      return '<a class="tab' + (c.id === course.id ? ' is-on' : '') + '" href="#/' + c.id + '"' +
        (c.id === course.id ? ' aria-current="page"' : '') + '>' + esc(c.title) + '</a>';
    }).join('');

    var groups = course.groups.map(function (g) {
      var cards = g.units.map(function (u) {
        var rec = st.units[u.id] || {};
        var foot = [];
        if (rec.best !== undefined) foot.push('Best ' + rec.best);
        if (rec.days && rec.days[t] !== undefined) foot.push('<span class="dot" aria-hidden="true"></span>Played today');
        return '<a class="card" href="#/u/' + u.id + '">' +
          '<span class="card-code">' + esc(u.code) + '</span>' +
          '<h3>' + esc(u.title) + '</h3><p>' + esc(u.covers) + '</p>' +
          '<span class="card-foot">' + (foot.join(' · ') || '&nbsp;') + '</span></a>';
      }).join('');
      return '<h2 class="group-title">' + esc(g.title) + '</h2><div class="grid">' + cards + '</div>';
    }).join('');

    var tiers = [5, 4, 3, 2, 1, 0].map(function (k) {
      return '<span class="pair">' + tierPill(k) + ' ' + TIERS[k].pts + '</span>';
    }).join('');

    app.innerHTML =
      '<header class="hero"><div class="wrap">' +
        '<p class="hero-kicker">Newark Academy · Computer Science</p>' +
        '<h1 class="hero-title">Sevens</h1>' +
        '<p class="hero-sub">Seven prompts for the start of class. Each prompt has many right answers. A less common answer scores more points.</p>' +
      '</div></header>' +
      '<main class="wrap">' +
        '<div class="toolbar"><nav class="tabs" aria-label="Course">' + tabs + '</nav>' +
          '<span class="pill quiet">' + streakText(n) + '</span></div>' +
        '<div class="callout lucky"><div class="q-disc" aria-hidden="true">?</div>' +
          '<div class="lucky-text"><p class="callout-text">Not sure which ' + esc(course.unitWord) + ' to do?</p>' +
            '<p>Get a random ' + esc(course.unitWord) + ' from ' + esc(course.title) + '.</p></div>' +
          '<button class="btn" type="button" data-act="random" data-c="' + course.id + '">Random ' + esc(course.unitWord) + '</button></div>' +
        '<p class="course-intro">' + esc(course.intro) + '</p>' +
        groups +
        '<section class="how" aria-labelledby="how-h">' +
          '<h2 class="group-title" id="how-h">How it works</h2>' +
          '<div class="steps">' +
            '<div class="step"><h3>1. Pick your ' + esc(course.unitWord) + '</h3><p>All students who pick the same ' + esc(course.unitWord) + ' on the same day get the same seven prompts.</p></div>' +
            '<div class="step"><h3>2. Type one answer</h3><p>You have 30 seconds for each prompt. Your first accepted answer is final, so think before you press Enter.</p></div>' +
            '<div class="step"><h3>3. Look for the 7</h3><p>Each prompt has one answer that scores 100 points. That answer is called the 7. After each prompt you see every answer.</p></div>' +
          '</div>' +
          '<div class="tier-row">' + tiers + '<span class="pair">The highest score is ' + MAX + '.</span></div>' +
        '</section>' +
      '</main>' + footer();
    document.title = 'Sevens · ' + course.title;
  }

  function renderIntro(unit) {
    stopTimer(); round = null;
    var st = load(), t = today();
    var rec = st.units[unit.id] || {};
    var played = rec.days && rec.days[t] !== undefined;
    var opts = [[30, '30 seconds'], [60, '60 seconds'], [0, 'No timer']].map(function (o) {
      return '<button type="button" data-act="timer" data-v="' + o[0] + '" aria-pressed="' + (st.timer === o[0]) + '">' + o[1] + '</button>';
    }).join('');
    var n = Math.min(E.ROUND, unit.prompts.length);

    app.innerHTML = bar(unit.course.title) +
      '<main class="wrap">' +
        '<p class="kicker">' + esc(unit.course.title) + ' · ' + esc(unit.code) + '</p>' +
        '<h1 class="title">' + esc(unit.title) + '</h1>' +
        '<p class="lead">' + esc(unit.covers) + '.</p>' +
        '<ul class="rules">' +
          '<li>There are ' + n + ' prompts. Type one answer for each prompt and press Enter.</li>' +
          '<li>A common answer scores 10 points. The best answer scores 100 points.</li>' +
          '<li>If your answer is not on the list, you can try again until the time ends.</li>' +
        '</ul>' +
        '<div class="setting"><p class="setting-label" id="tl">Time for each prompt</p>' +
          '<div class="seg" role="group" aria-labelledby="tl">' + opts + '</div></div>' +
        (played ? '<p class="note">Your first score today: <strong>' + rec.days[t] + '</strong>. You can play again for practice. The prompts stay the same until tomorrow.</p>' : '') +
        '<div class="btn-row">' +
          '<button class="btn" type="button" data-act="start" data-u="' + unit.id + '">' + (played ? 'Play again' : 'Start') + '</button>' +
          '<a class="btn plain" href="#/' + unit.course.id + '">All ' + esc(unit.course.unitWord) + 's</a>' +
          '<span class="pill quiet" style="align-self:center">Prompts for ' + niceDate(t) + '</span>' +
        '</div>' +
      '</main>' + footer();
    document.title = unit.title + ' · Sevens';
    var b = app.querySelector('[data-act="start"]'); if (b) b.focus();
  }

  function startRound(unit) {
    var t = today();
    round = {
      unit: unit, date: t, order: E.pick(unit, t), i: 0, results: [], total: 0,
      secs: load().timer, suggestion: null, lastInput: ''
    };
    renderAsk();
  }

  function progressHtml() {
    var out = '';
    for (var k = 0; k < round.order.length; k++) {
      var r = round.results[k];
      out += '<span class="sq' + (r ? ' t' + r.tier : (k === round.i ? ' now' : '')) + '"></span>';
    }
    return '<div class="progress" aria-hidden="true">' + out + '</div>';
  }

  function renderAsk() {
    stopTimer();
    var p = round.unit.prompts[round.order[round.i]];
    round.suggestion = null; round.lastInput = '';
    var timed = round.secs > 0;

    app.innerHTML = bar(round.unit.title) +
      '<main class="wrap">' +
        '<div class="play-head">' +
          '<p class="kicker">Prompt ' + (round.i + 1) + ' of ' + round.order.length + (p.code ? ' · ' + esc(p.code) : '') + '</p>' +
          '<span class="pill' + (timed ? '' : ' quiet') + '" id="clock" aria-hidden="true">' + (timed ? round.secs + ' s' : 'No timer') + '</span>' +
        '</div>' +
        '<div class="callout"><div class="q-disc" aria-hidden="true">?</div><h1 class="callout-text" id="q">' + fmt(p.q) + '</h1></div>' +
        '<div class="timebar' + (timed ? '' : ' off') + '"><div id="bar"></div></div>' +
        '<form class="answer-form" id="f" autocomplete="off">' +
          '<input id="in" type="text" aria-labelledby="q" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="80"' + (p.exact ? ' class="mono"' : '') + ' placeholder="Type one answer">' +
          '<button class="btn" type="submit">Enter</button>' +
        '</form>' +
        '<div class="feedback" id="fb" role="status" aria-live="polite"></div>' +
        '<div class="play-foot">' + progressHtml() +
          '<span class="total">Score: ' + round.total + '</span>' +
          '<button class="btn plain" type="button" data-act="pass">Skip this prompt</button>' +
        '</div>' +
      '</main>';
    document.title = 'Prompt ' + (round.i + 1) + ' · ' + round.unit.title + ' · Sevens';

    var input = document.getElementById('in');
    input.focus();
    input.addEventListener('input', function () {
      if (round && round.suggestion !== null && input.value !== round.lastInput) {
        round.suggestion = null; document.getElementById('fb').innerHTML = '';
      }
    });

    if (timed) {
      var end = Date.now() + round.secs * 1000, total = round.secs * 1000;
      var clock = document.getElementById('clock'), barEl = document.getElementById('bar');
      tick = setInterval(function () {
        var left = end - Date.now();
        if (left <= 0) { finishPrompt(-1, input.value.trim(), 'time'); return; }
        clock.textContent = Math.ceil(left / 1000) + ' s';
        barEl.style.transform = 'scaleX(' + (left / total) + ')';
      }, 100);
    }
  }

  function submitAnswer() {
    if (!round) return;
    var p = round.unit.prompts[round.order[round.i]];
    var input = document.getElementById('in'), fb = document.getElementById('fb');
    var typed = input.value;

    // Enter again on an unchanged near miss accepts the correction.
    if (round.suggestion !== null && typed === round.lastInput) { finishPrompt(round.suggestion, typed.trim(), 'hit'); return; }

    var r = E.match(p, typed);
    round.lastInput = typed; round.suggestion = null;
    if (r.type === 'hit') { finishPrompt(r.index, typed.trim(), 'hit'); return; }
    if (r.type === 'empty') { fb.innerHTML = ''; return; }
    if (r.type === 'trap') {
      fb.innerHTML = '<span class="fb">' + esc(r.msg) + ' Try again.</span>';
    } else if (r.type === 'suggest') {
      round.suggestion = r.index;
      fb.innerHTML = '<span class="fb suggest">Did you mean <strong>' + esc(p.answers[r.index].display) + '</strong>? Press Enter to accept it, or type a different answer.</span>';
    } else {
      fb.innerHTML = '<span class="fb">“' + esc(typed.trim()) + '” is not on the list. Try again.</span>';
    }
    input.select();
  }

  function finishPrompt(index, typed, how) {
    stopTimer();
    var p = round.unit.prompts[round.order[round.i]];
    var tier = index >= 0 ? p.answers[index].tier : 0;
    round.results[round.i] = { index: index, tier: tier, pts: TIERS[tier].pts, typed: typed, how: how };
    round.total += TIERS[tier].pts;
    renderReveal();
  }

  function answerRows(p, mine) {
    var order = p.answers.map(function (a, i) { return i; }).sort(function (x, y) {
      return p.answers[y].tier - p.answers[x].tier || x - y;
    });
    return order.map(function (i) {
      var a = p.answers[i];
      return '<tr' + (i === mine ? ' class="mine"' : '') + '>' +
        '<td><span class="ans' + (p.exact ? ' mono' : '') + '">' + esc(a.display) + '</span>' +
          (a.beyond ? '<span class="tag">' + esc(round.unit.course.beyond) + '</span>' : '') +
          (i === mine ? '<span class="you">Your answer</span>' : '') +
          (a.note ? '<span class="why">' + esc(a.note) + '</span>' : '') + '</td>' +
        '<td class="tier">' + tierPill(a.tier) + '</td>' +
        '<td class="num">' + TIERS[a.tier].pts + '</td></tr>';
    }).join('');
  }

  function renderReveal() {
    var p = round.unit.prompts[round.order[round.i]];
    var r = round.results[round.i];
    var last = round.i === round.order.length - 1;
    var line;
    if (r.index >= 0) {
      line = tierPill(r.tier) + '<span><strong>' + esc(p.answers[r.index].display) + '</strong> scores</span><span class="pts">' + r.pts + '</span>';
    } else if (r.how === 'time') {
      line = tierPill(0) + '<span>The time ended.' + (r.typed ? ' You did not enter “' + esc(r.typed) + '”.' : '') + '</span><span class="pts">0</span>';
    } else {
      line = tierPill(0) + '<span>You skipped this prompt.</span><span class="pts">0</span>';
    }

    app.innerHTML = bar(round.unit.title) +
      '<main class="wrap">' +
        '<div class="play-head"><p class="kicker">Prompt ' + (round.i + 1) + ' of ' + round.order.length + (p.code ? ' · ' + esc(p.code) : '') + '</p>' +
          '<span class="total">Score: ' + round.total + '</span></div>' +
        '<div class="callout"><div class="q-disc" aria-hidden="true">?</div><h1 class="callout-text">' + fmt(p.q) + '</h1></div>' +
        '<div class="outcome" role="status">' + line + '</div>' +
        '<table class="data"><thead><tr><th>All accepted answers</th><th>Level</th><th class="num">Points</th></tr></thead>' +
          '<tbody>' + answerRows(p, r.index) + '</tbody></table>' +
        '<div class="btn-row"><button class="btn" type="button" data-act="next">' + (last ? 'See your result' : 'Next prompt') + '</button>' +
          '<span style="align-self:center">' + progressHtml() + '</span></div>' +
      '</main>';
    window.scrollTo(0, 0);
    app.querySelector('[data-act="next"]').focus();
  }

  function renderResults() {
    stopTimer();
    var st = load(), u = round.unit, t = round.date;
    var rec = st.units[u.id] = st.units[u.id] || { days: {} };
    rec.days = rec.days || {};
    var first = rec.days[t] === undefined;
    if (first) rec.days[t] = round.total;
    var newBest = rec.best === undefined || round.total > rec.best;
    if (newBest) rec.best = round.total;
    rec.plays = (rec.plays || 0) + 1;
    st.days[t] = 1; save();
    var n = E.streak(st.days, t);
    round.done = true;

    var rows = round.order.map(function (pi, k) {
      var p = u.prompts[pi], r = round.results[k];
      var seven = p.answers.filter(function (a) { return a.tier === 5; })[0];
      var mine = r.index >= 0 ? p.answers[r.index].display : (r.how === 'time' ? 'No answer in time' : 'Skipped');
      return '<tr><td>' + fmt(p.q) + '</td>' +
        '<td><span class="ans' + (p.exact && r.index >= 0 ? ' mono' : '') + '">' + esc(mine) + '</span></td>' +
        '<td class="tier hide-sm">' + tierPill(r.tier) + '</td><td class="num">' + r.pts + '</td>' +
        '<td class="hide-sm"><span class="' + (p.exact ? 'mono' : '') + '">' + esc(seven.display) + '</span></td></tr>';
    }).join('');

    app.innerHTML = bar(u.course.title) +
      '<main class="wrap">' +
        '<p class="kicker">' + esc(u.title) + ' · ' + niceDate(t) + (first ? '' : ' · practice') + '</p>' +
        '<h1 class="title">Your result</h1>' +
        '<div class="score"><span class="score-num">' + round.total + '</span><span class="score-of">out of ' + MAX + '</span></div>' +
        '<div class="chips"><span class="pill quiet">' + streakText(n) + '</span>' +
          '<span class="pill ' + (newBest ? 'tint' : 'quiet') + '">' + (newBest ? 'New best score' : 'Your best score is ' + rec.best) + '</span>' +
          (first ? '' : '<span class="pill quiet">Your first score today was ' + rec.days[t] + '</span>') + '</div>' +
        '<table class="data"><thead><tr><th>Prompt</th><th>Your answer</th><th class="hide-sm">Level</th><th class="num">Points</th><th class="hide-sm">The 7 was</th></tr></thead>' +
          '<tbody>' + rows + '</tbody></table>' +
        '<div class="btn-row">' +
          '<button class="btn" type="button" data-act="copy">Copy result</button>' +
          '<a class="btn ghost" href="#/' + u.course.id + '">Choose another ' + esc(u.course.unitWord) + '</a>' +
          '<button class="btn plain" type="button" data-act="start" data-u="' + u.id + '">Play again</button>' +
          '<span class="copied" id="copied" role="status"></span>' +
        '</div>' +
      '</main>' + footer();
    document.title = round.total + ' · ' + u.title + ' · Sevens';
    window.scrollTo(0, 0);
  }

  function resultText() {
    var u = round.unit;
    var link = location.href.split('#')[0] + '#/u/' + u.id;
    return 'Sevens · ' + u.course.title + '\n' +
      u.title + ' (' + u.code + ') · ' + niceDate(round.date) + '\n' +
      round.total + ' / ' + MAX + ' · ' + round.results.map(function (r) { return r.pts; }).join(' · ') + '\n' + link;
  }

  function copyResult() {
    var text = resultText(), out = document.getElementById('copied');
    function ok() { out.textContent = 'Your result is copied. Paste it where your teacher asks for it.'; }
    function manual() {
      var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); ok(); } catch (e) { out.textContent = text; }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, manual);
    else manual();
  }

  /* ---------- events and routing ---------- */

  app.addEventListener('submit', function (ev) {
    if (ev.target.id === 'f') { ev.preventDefault(); submitAnswer(); }
  });

  app.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act');
    if (act === 'timer') {
      load().timer = +el.getAttribute('data-v'); save();
      var all = app.querySelectorAll('[data-act="timer"]');
      for (var i = 0; i < all.length; i++) all[i].setAttribute('aria-pressed', String(all[i] === el));
    } else if (act === 'start') {
      var u = UNITS[el.getAttribute('data-u')]; if (u) startRound(u);
    } else if (act === 'random') {
      // A random unit from the course. Units that are not played today come first.
      var c = courseById(el.getAttribute('data-c')), st = load(), t = today(), list = [];
      if (!c) return;
      c.groups.forEach(function (g) { list = list.concat(g.units); });
      var fresh = list.filter(function (x) { var r = st.units[x.id]; return !(r && r.days && r.days[t] !== undefined); });
      var pool = fresh.length ? fresh : list;
      location.hash = '#/u/' + pool[Math.floor(Math.random() * pool.length)].id;
    } else if (act === 'pass') {
      if (round) finishPrompt(-1, '', 'pass');
    } else if (act === 'next') {
      if (!round) return;
      if (round.i < round.order.length - 1) { round.i++; renderAsk(); } else renderResults();
    } else if (act === 'copy') {
      copyResult();
    }
  });

  function route() {
    var h = (location.hash || '').replace(/^#\/?/, '');
    var m = /^u\/([\w-]+)$/.exec(h);
    if (m && UNITS[m[1]]) { renderIntro(UNITS[m[1]]); }
    else { renderHome(courseById(h) ? h : null); }
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', route);
  route();
})();
