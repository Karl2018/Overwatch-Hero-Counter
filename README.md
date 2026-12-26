# Overwatch Hero Counter

[![Tests](https://github.com/Karl2018/Overwatch-Hero-Counter/actions/workflows/tests.yml/badge.svg)](https://github.com/Karl2018/Overwatch-Hero-Counter/actions/workflows/tests.yml)

Tap the heroes on the enemy team, and see who to play against them.

**[Open the app](https://karl2018.github.io/Overwatch-Hero-Counter/)** (no install, works on phones)

![The app with five enemy heroes chosen, and a ranked list of heroes to play](docs/screenshot.png)

## What it does

- Covers all **55 heroes**, up to Hudson (December 2026)
- Takes up to six enemies and **ranks your picks** against the whole team
- Shows who each pick is strong against, and who to watch out for
- Filters by your role: tank, damage or support
- Keeps the line-up in the web address, so you can share it

## How picks are ranked

A hero gets **one point for each enemy they counter**, and **loses one for each enemy that counters them**. Pairs listed as countering each other count as even.

It's a starting point, not a rule. Skill, map and teamwork matter more.

## Where the counters come from

Compiled in December 2026 from [esports.gg](https://esports.gg/news/overwatch/overwatch-2-hero-counters/), [Dot Esports](https://dotesports.com/overwatch/news/the-best-counters-for-each-overwatch-2-hero) and [Counterwatch](https://www.counterwatch.gg/stats/overwatch/counters). They change with balance patches.

To update them, edit [`heroes.js`](heroes.js) and run the tests, which catch misspelt or missing heroes.

## Run it yourself

It's plain HTML, CSS and JavaScript, with nothing to install or build. With Python and Node.js 22:

```bash
python3 -m http.server
```

Then open <http://localhost:8000>. To run the tests:

```bash
npm test
```

## Background

I started this in 2018 as a [Java desktop app](https://github.com/Karl2018/Overwatch-Hero-Counter/tree/b601cc9) that covered 27 heroes, one at a time. In 2026 I rebuilt it for the web, so anyone can use it from a link.

---

By **Karl McKay-Ritchie** · [karlmckay-ritchie.com](https://karlmckay-ritchie.com). A fan project, not affiliated with Blizzard Entertainment. Overwatch is a trademark of Blizzard Entertainment, Inc.
