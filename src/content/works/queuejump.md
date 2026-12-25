---
title: queuejump
description: "finds web app bugs that only show up when a server reply arrives late. it holds one reply back in a real browser and checks if the page went back to old data."
role: built the engine, cli and playwright plugin
href: https://github.com/01shrvan/queuejump
writeup: /writings/the-old-reply-that-landed-last
date: 2026-12-24
featured: true
order: 2
stack: [TypeScript, Node.js, Playwright, CLI]
verify:
  - command: "pnpm add -D queuejump"
    result: "0.1.0 on npm"
  - command: "pnpm test"
    result: "17 tests passed"
  - command: "pnpm fixtures"
    result: "found 20 of 20 planted bugs, 0 false alarms on 20 correct apps"
numbers:
  - label: planted bugs found
    value: "20 / 20"
    note: "1 correct app marked unsure"
  - label: false alarms
    value: "0 / 20"
  - label: real sites
    value: "2 bugs in 10"
    note: "1 more unsure, none confirmed by the maintainers yet"
counter:
  claim: "20 out of 20 is on apps i wrote myself, and i fixed the tool against some of them."
  detail: "it missed three at first. the late reply is also forced every time, so it shows that a page can break and not how often it does. the idea is from research, ajaxracer did it in 2018."
---

a user searches for one thing, then quickly searches for another. if the first reply is slow it lands last, and some apps show the old results under the new search. nothing errors and most tests still pass.

queuejump runs your steps in the normal order first and learns what changes by itself. then it holds one reply until a later step is done, releases it and compares the page. old data on the page 3 out of 3 times is a bug. a page that is only different is marked unsure.

every bug comes with a report page and a replay file, so after a fix you can run the same order again and see if it is gone. it holds one reply at a time, so a bug that needs two late replies can be missed.
