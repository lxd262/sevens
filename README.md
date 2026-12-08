# Sevens

Seven prompts before class. Every prompt has many right answers, and the rarer the answer, the more it scores. Built for two courses at Newark Academy:

- **Computer Science (Java)**: 13 topics, in teaching order
- **IB Computer Science SL**: 15 units, by syllabus code

Live site: https://lxd262.github.io/sevens/

## Using it in class

- Name a unit or topic. Students open the site, pick it and play. Everyone who picks the same one on the same day gets the same seven prompts, in the same order.
- Link straight to one: `https://lxd262.github.io/sevens/#/u/ib-a3-sql` (the id is in the address bar after you open a unit).
- The **Random topic** (or **Random unit**) button on the home page opens one at random from the selected course.
- At the end, **Copy result** puts the score on the clipboard so a student can paste it into myNA.
- Scores, bests and streaks are saved in each student's browser only. Nothing is collected.
- The timer is 30 seconds for each prompt. A student who needs more time can choose 60 seconds or no timer on the start screen.

## How scoring works

| Tier | Points |
| --- | ---: |
| The 7 (one hidden per prompt) | 100 |
| Rare | 85 |
| Sharp | 60 |
| Solid | 30 |
| Common | 10 |
| Miss | 0 |

The first accepted answer is locked in. An answer that is not on the list can be retried until the time runs out. A near miss in spelling gets a "Did you mean" that the student accepts with Enter.

## Editing the prompts

Prompts live in `data-cs.js` and `data-ib.js`. One prompt looks like this:

```js
{ c: 'B2.1.3', q: 'State one keyword used in Java exception handling.', a: [
  '1 try', '1 catch', '2 finally', '3 throw',
  '5 throws~Goes in a method header to pass a checked exception to the caller.'],
  x: ['String~String is a class, not a primitive type.'] }
```

- Each answer is `"<tier> Display|alias|alias~note"`. Tier 1 is Common and tier 5 is the 7. Exactly one answer per prompt is tier 5.
- `3+` marks an answer that is beyond the course. It still scores, and it is labelled.
- `x` lists tempting wrong answers with a one-line reason. They score nothing and the student can try again.
- `exact: true` keeps symbols when matching. Use it for operators and code.
- `Program counter (PC)` also accepts "Program counter" and "PC" without extra aliases.
- A unit needs at least seven prompts. Every unit now has 8 or 12, and each day the site picks seven of them.

After editing, run the checks:

```
node tools/check.mjs
```

It confirms that every prompt has one 7, that no two answers share an alias, and that each answer matches itself.

## Files

| File | What it is |
| --- | --- |
| `index.html`, `styles.css` | Page shell and the NA Computer Science design system, set for the web |
| `engine.js` | Answer matching, daily selection, streaks |
| `app.js` | Screens, timer, saved progress |
| `data-cs.js`, `data-ib.js` | The prompts |
| `tools/check.mjs` | Checks for the prompts and the matching |

The game idea follows [Daily Asymptote](https://dailyasymptote.co.uk). The code and the prompts here are original.
