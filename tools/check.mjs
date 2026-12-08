// Run with: node tools/check.mjs
// Checks every prompt (one 7, no clashing aliases, each answer matches itself) and a set of matching cases.
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const require = createRequire(import.meta.url);
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
require(path.join(root, 'engine.js'));
require(path.join(root, 'data-cs.js'));
require(path.join(root, 'data-ib.js'));

const E = globalThis.SevensEngine;
const courses = globalThis.SEVENS_COURSES;
const units = E.compile(courses);

let errors = 0, warnings = 0, nPrompts = 0, nAnswers = 0;
const err = (m) => { errors++; console.log('ERROR  ' + m); };
const warn = (m) => { warnings++; console.log('warn   ' + m); };

const ids = new Set();
for (const course of courses) {
  for (const g of course.groups) {
    for (const u of g.units) {
      if (ids.has(u.id)) err(`duplicate unit id ${u.id}`);
      ids.add(u.id);
      if (u.prompts.length < 2 * E.QUIZ || u.prompts.length % E.QUIZ) err(`${u.id}: ${u.prompts.length} prompts (need 8 or 12: quizzes of ${E.QUIZ})`);
      u.prompts.forEach((p, pi) => {
        nPrompts++;
        const where = `${u.id} #${pi + 1} "${p.q.slice(0, 48)}"`;
        const sevens = p.answers.filter((a) => a.tier === 5);
        if (sevens.length !== 1) err(`${where}: ${sevens.length} answers at tier 5`);
        if (sevens.length === 1 && sevens[0].beyond) err(`${where}: the 7 is marked beyond the course`);
        if (sevens.length === 1 && !sevens[0].note) warn(`${where}: the 7 has no note`);
        if (p.answers.length < 3) err(`${where}: fewer than 3 answers`);
        if (!/[.?]$/.test(p.q)) warn(`${where}: prompt does not end with a full stop`);
        const seenSym = new Map(), seenAl = new Map();
        const all = p.answers.map((a, i) => ({ a, key: 'A' + i })).concat(p.traps.map((a, i) => ({ a, key: 'T' + i })));
        for (const { a, key } of all) {
          if (key[0] === 'A') {
            nAnswers++;
            if (!(a.tier >= 1 && a.tier <= 5)) err(`${where}: bad tier on ${a.display}`);
          }
          for (const al of a.aliases) {
            if (seenSym.has(al.sym) && seenSym.get(al.sym) !== key) err(`${where}: "${al.raw}" clashes (symbols) with another answer`);
            seenSym.set(al.sym, key);
            if (al.al) {
              if (seenAl.has(al.al) && seenAl.get(al.al) !== key) err(`${where}: "${al.raw}" clashes (letters) with another answer`);
              seenAl.set(al.al, key);
            }
          }
        }
        p.answers.forEach((a, i) => {
          const r = E.match(p, a.display);
          if (r.type !== 'hit' || r.index !== i) err(`${where}: display "${a.display}" does not match itself (${r.type})`);
          for (const al of a.aliases) {
            const r2 = E.match(p, al.raw);
            if (r2.type !== 'hit' || r2.index !== i) err(`${where}: alias "${al.raw}" of "${a.display}" gives ${r2.type}${r2.index !== undefined ? ' → ' + p.answers[r2.index].display : ''}`);
          }
        });
        p.traps.forEach((t) => {
          for (const al of t.aliases) {
            const r = E.match(p, al.raw);
            if (r.type !== 'trap') err(`${where}: trap "${al.raw}" gives ${r.type}`);
          }
        });
      });
    }
  }
}

// Matching cases: [unit, prompt starts with, input, expected type, expected display]
const cases = [
  ['ib-b2-java', 'State one primitive', 'Int', 'hit', 'int'],
  ['ib-b2-java', 'State one primitive', 'string', 'trap'],
  ['ib-b2-java', 'State one primitive', 'bolean', 'suggest', 'boolean'],
  ['ib-b2-java', 'State one Java operator', '||', 'hit', '||'],
  ['ib-b2-java', 'State one Java operator', '!', 'hit', '!'],
  ['ib-b2-java', 'State one Java operator', '!=', 'hit', '!='],
  ['ib-b2-java', 'State one Java operator', '=', 'trap'],
  ['ib-b2-java', 'State one compound', ' += ', 'hit', '+='],
  ['ib-b2-algo', 'State one Big O', 'O(n)', 'hit', 'O(n)'],
  ['ib-b2-algo', 'State one Big O', 'o(n!)', 'hit', 'O(n!)'],
  ['ib-b2-algo', 'State one Big O', 'O(N^2)', 'hit', 'O(n^2)'],
  ['ib-b2-algo', 'State one Big O', 'O(log n)', 'hit', 'O(log n)'],
  ['ib-b2-algo', 'State one Big O', 'O( n log n )', 'hit', 'O(n log n)'],
  ['ib-b2-algo', 'State one Big O', 'exponential', 'hit', 'O(2^n)'],
  ['ib-b2-files', 'State one keyword', 'throw', 'hit', 'throw'],
  ['ib-b2-files', 'State one keyword', 'throws', 'hit', 'throws'],
  ['ib-b2-files', 'State one keyword', 'trys', 'hit', 'try'],
  ['ib-b2-files', 'Identify one character', '|', 'hit', 'Pipe'],
  ['ib-b2-files', 'Identify one character', ',', 'hit', 'Comma'],
  ['ib-a1-arch', 'State one CPU register', 'pc', 'hit', 'Program counter (PC)'],
  ['ib-a1-arch', 'State one CPU register', 'the program counter', 'hit', 'Program counter (PC)'],
  ['ib-a1-arch', 'State one CPU register', 'program countr', 'suggest', 'Program counter (PC)'],
  ['ib-a1-arch', 'State one CPU register', 'banana', 'none'],
  ['ib-a3-design', 'State one normal form', '2nf', 'hit', '2NF'],
  ['ib-a3-design', 'State one cardinality', '1:1', 'hit', 'One-to-one'],
  ['ib-a3-sql', 'State one operator', 'is null', 'hit', 'IS NULL'],
  ['ib-a3-sql', 'State one operator', '<>', 'hit', '<>'],
  ['cs-loops', 'State one way to write', 'count++;', 'hit', 'count++'],
  ['cs-loops', 'State one way to write', '++count', 'hit', '++count'],
  ['cs-loops', 'State one way to write', 'count', 'none'],
  ['cs-loops', 'State one way to write', 'count+1', 'trap'],
  ['cs-loops', 'State one way to write', 'count=count+1', 'hit', 'count = count + 1'],
  ['cs-arrays', 'State one valid index', '4', 'hit', '4'],
  ['cs-arrays', 'State one valid index', '5', 'trap'],
  ['cs-arrays', 'State one valid index', '-1', 'trap'],
  ['cs-arrays', 'State one valid index', '1', 'hit', '1'],
  ['cs-decisions', 'State one value worth', '-1', 'hit', 'A negative score'],
  ['cs-decisions', 'State one value worth', '1', 'none'],
  ['cs-decisions', 'State one logical', 'not', 'hit', '!'],
  ['cs-output', 'State one escape', '\\n', 'hit', '\\n'],
  ['cs-output', 'State one escape', '\\\\', 'hit', '\\\\'],
  ['cs-output', 'State one escape', '%n', 'trap'],
  ['cs-output', 'State one printf', '%.2f', 'hit', '%.2f'],
  ['cs-variables', 'State one punctuation', '.', 'hit', '.'],
  ['cs-variables', 'State one punctuation', ';', 'hit', ';'],
  ['cs-variables', 'State one punctuation', '{}', 'hit', '{ }'],
  ['cs-variables', 'State one arithmetic', '%', 'hit', '%'],
  ['cs-computers', 'State one power of 2', '1', 'hit', '1'],
  ['cs-computers', 'State one power of 2', '1024', 'trap'],
  ['cs-classes', 'State one default value', '0.0', 'hit', '0.0'],
  ['cs-classes', 'State one default value', '0', 'hit', '0'],
  ['cs-objects', 'State one method that compares', '==', 'trap'],
  ['cs-objects', 'State one method that compares', 'equals()', 'hit', 'equals'],
];
for (const [uid, start, input, type, display] of cases) {
  const u = units[uid];
  const p = u && u.prompts.find((x) => x.q.startsWith(start));
  if (!p) { err(`case: no prompt "${start}" in ${uid}`); continue; }
  const r = E.match(p, input);
  const got = r.index !== undefined ? p.answers[r.index].display : '';
  if (r.type !== type || (display !== undefined && got !== display)) {
    err(`case ${uid} "${input}": expected ${type} ${display || ''}, got ${r.type} ${got}`);
  }
}

// Quizzes: every prompt is used exactly once, in quizzes of equal size.
let nQuizzes = 0;
for (const id of ids) {
  const qs = E.quizzes(units[id]);
  nQuizzes += qs.length;
  const flat = qs.flat();
  if (qs.some((q) => q.length !== E.QUIZ)) err(`${id}: a quiz is not ${E.QUIZ} prompts`);
  if (new Set(flat).size !== units[id].prompts.length) err(`${id}: quizzes do not cover every prompt once`);
}
// Streak arithmetic.
if (E.streak({ '2026-12-08': 1, '2026-12-07': 1, '2026-12-05': 1 }, '2026-12-08') !== 2) err('streak: expected 2');
if (E.streak({ '2026-12-07': 1 }, '2026-12-08') !== 1) err('streak: yesterday should count');
if (E.streak({ '2026-12-06': 1 }, '2026-12-08') !== 0) err('streak: two days ago should not count');

console.log(`\n${ids.size} units · ${nQuizzes} quizzes · ${nPrompts} prompts · ${nAnswers} answers · ${cases.length} matching cases`);
console.log(errors ? `${errors} error(s), ${warnings} warning(s)` : `All checks passed (${warnings} warning(s))`);
process.exit(errors ? 1 : 0);
