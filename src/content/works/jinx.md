---
title: jinx
description: "type an idea and see who already built it. it opens every site in a real browser and shows the exact line on their page that proves it."
role: built the whole product
href: https://jinx.shrvan.xyz
repo: https://github.com/01shrvan/jinx
writeup: /writings/it-only-counts-if-the-page-says-it
date: 2026-12-28
featured: true
order: 0
stack: [TypeScript, Next.js, Postgres, Drizzle, Playwright]
verify:
  - command: "pnpm test"
    result: "131 passed"
numbers:
  - label: known rivals found
    value: "8 / 11"
    note: "4 test ideas, one of the 3 misses was a wrong answer in my own list"
  - label: sites opened
    value: "100 of 110"
    note: "same 4 ideas"
  - label: time for one check
    value: "145 to 200 sec"
    note: "on my laptop"
counter:
  claim: "if jinx finds nobody, it only means jinx found nobody."
  detail: "some sites block robots, and it mostly reads the page a site opens on, so a feature mentioned deep inside can be missed. i also fixed it against the same 4 ideas i am scoring it on. and on the live site i have only tested real checks with a gemini key."
---

![the jinx homepage. a black cat sits next to the logo, screenshots of meeting note apps are around it, and a badge says 12 already made this](/works/jinx-home.webp)

five cats do the work and you can watch them. scout searches the web, digger goes through old launches on hacker news and github, opener visits each site, judge compares it with your idea, and listener reads what people complain about.

a site is called the same thing only when every must have of your idea has a line on their page. the line is copied by the model, and then plain code checks that it is really there. if it is not, the match does not count.

you can save an idea and share a check with a link. it can also keep watching and mail you when someone new builds the same thing.

you need your own ai key to run a check. gemini and groq have free ones. every check opens around 25 sites and asks a model many questions, and i can't pay for that for everyone.
