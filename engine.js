/* Sevens engine: parsing, answer matching, daily selection. No DOM in this file. */
(function (root) {
  'use strict';

  var TIERS = {
    5: { name: 'The 7', pts: 100 },
    4: { name: 'Rare', pts: 85 },
    3: { name: 'Sharp', pts: 60 },
    2: { name: 'Solid', pts: 30 },
    1: { name: 'Common', pts: 10 },
    0: { name: 'Miss', pts: 0 }
  };
  var ROUND = 7;

  /* ---------- keys ---------- */

  // Symbol-preserving key: for operators and code.
  function symKey(s) {
    var k = String(s).toLowerCase().replace(/\s+/g, '');
    if (k.length > 1) k = k.replace(/;+$/, '');
    return k;
  }

  // Letters-and-digits key: for words and phrases.
  function alKey(s) {
    var t = String(s).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '');
    var neg = /^\s*[-−]\s*\d/.test(t) ? 'neg' : '';
    t = t.replace(/&/g, ' and ').replace(/^\s*(a|an|the)\s+/, '');
    return neg + t.replace(/[^a-z0-9]+/g, '');
  }

  function stem(k) {
    return (k.length > 3 && /s$/.test(k) && !/ss$/.test(k)) ? k.slice(0, -1) : k;
  }

  var WORDY = /^[a-z0-9 .'’\/-]+$/i;

  function mkAlias(raw, exact) {
    raw = String(raw).trim();
    return { raw: raw, sym: symKey(raw), al: (exact && !WORDY.test(raw)) ? '' : alKey(raw) };
  }

  /* ---------- parsing ---------- */

  // "3+ Display|alias|alias~note"  or  {t:3, d:'||', al:['or'], n:'note', x:true}
  function parseAnswer(src, exact) {
    var tier, beyond, display, note = '', names;
    if (typeof src === 'string') {
      var m = /^(\d)(\+?)\s+([\s\S]*)$/.exec(src);
      if (!m) throw new Error('Bad answer: ' + src);
      tier = +m[1]; beyond = m[2] === '+';
      var rest = m[3], cut = rest.indexOf('~');
      if (cut >= 0) { note = rest.slice(cut + 1).trim(); rest = rest.slice(0, cut); }
      names = rest.split('|').map(function (x) { return x.trim(); }).filter(Boolean);
      display = names[0];
    } else {
      tier = src.t; beyond = !!src.x; display = src.d; note = src.n || '';
      names = [src.d].concat(src.al || []);
    }
    // "Program counter (PC)" also answers to "Program counter" and "PC".
    var pm = /^(.+?)\s+\(([^()]+)\)$/.exec(display);
    if (pm && !exact) { names.push(pm[1]); names.push(pm[2]); }
    return {
      tier: tier, beyond: beyond, display: display, note: note,
      aliases: names.map(function (n) { return mkAlias(n, exact); })
    };
  }

  // "String|Str~String is a class, not a primitive."
  function parseTrap(src, exact) {
    var cut = src.indexOf('~');
    var names = src.slice(0, cut).split('|').map(function (x) { return x.trim(); }).filter(Boolean);
    return { msg: src.slice(cut + 1).trim(), aliases: names.map(function (n) { return mkAlias(n, exact); }) };
  }

  function compilePrompt(p) {
    var exact = !!p.exact;
    return {
      code: p.c || '', q: p.q, exact: exact,
      answers: p.a.map(function (a) { return parseAnswer(a, exact); }),
      traps: (p.x || []).map(function (t) { return parseTrap(t, exact); })
    };
  }

  function compile(courses) {
    var units = {};
    courses.forEach(function (course) {
      course.groups.forEach(function (g) {
        g.units.forEach(function (u) {
          u.course = course;
          u.prompts = u.prompts.map(compilePrompt);
          units[u.id] = u;
        });
      });
    });
    return units;
  }

  /* ---------- matching ---------- */

  // Optimal string alignment distance (insert, delete, substitute, swap neighbours).
  function osa(a, b) {
    var al = a.length, bl = b.length, i, j, d = [];
    for (i = 0; i <= al; i++) { d[i] = [i]; }
    for (j = 1; j <= bl; j++) { d[0][j] = j; }
    for (i = 1; i <= al; i++) {
      for (j = 1; j <= bl; j++) {
        var cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
        if (i > 1 && j > 1 && a.charAt(i - 1) === b.charAt(j - 2) && a.charAt(i - 2) === b.charAt(j - 1)) {
          d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
        }
      }
    }
    return d[al][bl];
  }

  function findExact(list, test) {
    for (var i = 0; i < list.length; i++) {
      for (var j = 0; j < list[i].aliases.length; j++) {
        if (test(list[i].aliases[j])) return i;
      }
    }
    return -1;
  }

  /* Returns {type:'hit', index} | {type:'trap', msg} | {type:'suggest', index} | {type:'none'} | {type:'empty'} */
  function match(prompt, input) {
    var raw = String(input || '').trim();
    if (!raw) return { type: 'empty' };
    var sk = symKey(raw), ak = alKey(raw), i;

    // 1. Exact, symbols kept.
    i = findExact(prompt.answers, function (a) { return a.sym === sk; });
    if (i >= 0) return { type: 'hit', index: i };
    i = findExact(prompt.traps, function (a) { return a.sym === sk; });
    if (i >= 0) return { type: 'trap', msg: prompt.traps[i].msg };

    if (!ak) return { type: 'none' };

    // 2. Exact, letters and digits only.
    i = findExact(prompt.answers, function (a) { return a.al && a.al === ak; });
    if (i >= 0) return { type: 'hit', index: i };
    i = findExact(prompt.traps, function (a) { return a.al && a.al === ak; });
    if (i >= 0) return { type: 'trap', msg: prompt.traps[i].msg };

    // 3. Plural or singular, when only one answer fits.
    var st = stem(ak), hits = [];
    prompt.answers.forEach(function (ans, idx) {
      if (ans.aliases.some(function (a) { return a.al && stem(a.al) === st; })) hits.push(idx);
    });
    if (hits.length === 1) return { type: 'hit', index: hits[0] };
    i = findExact(prompt.traps, function (a) { return a.al && stem(a.al) === st; });
    if (i >= 0 && !hits.length) return { type: 'trap', msg: prompt.traps[i].msg };

    // 4. Near miss: offer a correction.
    if (ak.length >= 4) {
      var best = Infinity, bestIdx = -1, tie = false;
      prompt.answers.forEach(function (ans, idx) {
        var score = Infinity;
        ans.aliases.forEach(function (a) {
          if (!a.al) return;
          var allowed = a.al.length >= 9 ? 2 : (a.al.length >= 5 ? 1 : 0);
          if (allowed) {
            var dist = osa(ak, a.al);
            if (dist <= allowed) score = Math.min(score, dist);
          }
          if (ak.length >= 5 && a.al.indexOf(ak) >= 0 && ak.length / a.al.length >= 0.6) score = Math.min(score, 1.5);
          if (a.al.length >= 5 && ak.indexOf(a.al) >= 0 && a.al.length / ak.length >= 0.5) score = Math.min(score, 1.5);
        });
        if (score < best) { best = score; bestIdx = idx; tie = false; }
        else if (score === best && score < Infinity) { tie = true; }
      });
      if (bestIdx >= 0 && !tie) return { type: 'suggest', index: bestIdx };
    }
    return { type: 'none' };
  }

  /* ---------- daily selection ---------- */

  function hash(str) {
    var h = 1779033703 ^ str.length;
    for (var i = 0; i < str.length; i++) {
      h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h ^ (h >>> 16)) >>> 0;
  }

  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Same unit + same date = same seven prompts, in the same order, for everyone.
  function pick(unit, dateStr) {
    var n = unit.prompts.length, idx = [], r = rng(hash(unit.id + '|' + dateStr)), i, j, t;
    for (i = 0; i < n; i++) idx.push(i);
    for (i = n - 1; i > 0; i--) { j = Math.floor(r() * (i + 1)); t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
    return idx.slice(0, Math.min(ROUND, n));
  }

  function dateStr(d) {
    d = d || new Date();
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
  }

  // Days in a row with at least one finished round, ending today or yesterday.
  function streak(days, today) {
    var d = new Date(today + 'T12:00:00'), n = 0;
    if (!days[dateStr(d)]) d.setDate(d.getDate() - 1);
    while (days[dateStr(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  root.SevensEngine = {
    TIERS: TIERS, ROUND: ROUND,
    symKey: symKey, alKey: alKey, stem: stem,
    compile: compile, compilePrompt: compilePrompt, match: match,
    pick: pick, dateStr: dateStr, streak: streak
  };
})(typeof window !== 'undefined' ? window : globalThis);
