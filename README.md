# Sevens

Short quizzes for the start of class. Each prompt has many right answers. A less common answer scores more points. The site serves two courses at Newark Academy:

- **Computer Science (Java)**: 13 topics, in teaching order
- **IB Computer Science SL**: 15 units, by syllabus code

Live site: https://lxd262.github.io/sevens/

## Using it in class

- Each unit or topic has two or three quizzes. Each quiz has four prompts and takes about two minutes.
- A quiz always has the same four prompts, so every student who plays "Loops, Quiz 2" sees the same prompts.
- Link to a unit with `https://lxd262.github.io/sevens/#/u/cs-loops`. Link to one quiz with `https://lxd262.github.io/sevens/#/u/cs-loops/2`.
- The **Random quiz** button on the home page gives a quiz from the selected course. It gives quizzes that the student has not played first.
- At the end, **Copy result** copies the score so that a student can paste it into myNA.
- Scores and streaks are saved in each student's browser only. The site collects nothing.
- The timer is 30 seconds for each prompt. A student can change it to 60 seconds or turn it off on the unit page.

## How scoring works

| Level | Points |
| --- | ---: |
| The 7 (one for each prompt) | 100 |
| Rare | 85 |
| Sharp | 60 |
| Solid | 30 |
| Common | 10 |
| Miss | 0 |

The highest score for one quiz is 400. The first accepted answer is final. If an answer is not on the list, the student can try again until the time ends. If the spelling is close, the site asks "Did you mean ...?" and the student presses Enter to accept.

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
- A unit needs 8 prompts (two quizzes) or 12 prompts (three quizzes). The site deals the prompts into quizzes in turn: with 12 prompts, Quiz 1 gets prompts 1, 4, 7 and 10. To add a quiz to a unit, add four prompts.

After editing, run the checks:

```
node tools/check.mjs
```

It confirms that every prompt has one 7, that no two answers share an alias, that each answer matches itself, and that every unit has 8 or 12 prompts.

## Files

| File | What it is |
| --- | --- |
| `index.html`, `styles.css` | Page shell and the NA Computer Science design system, set for the web |
| `engine.js` | Answer matching, quizzes, streaks |
| `app.js` | Screens, timer, saved progress |
| `data-cs.js`, `data-ib.js` | The prompts |
| `tools/check.mjs` | Checks for the prompts and the matching |

The game idea follows [Daily Asymptote](https://dailyasymptote.co.uk). The code and the prompts here are original.
