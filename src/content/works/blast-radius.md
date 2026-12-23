---
title: blast radius
description: "famous internet outages rebuilt as small machines you can run. each one is replayed from the company's own postmortem, then you change one decision and run it again."
role: built the replay engine
href: https://blast-radius-kappa.vercel.app
repo: https://github.com/01shrvan/blast-radius
date: 2026-10-25
featured: true
order: 3
stack: [Astro, JavaScript, SVG, Node.js]
verify:
  - command: "pnpm test"
    result: "34 passed"
  - command: "pnpm run verify"
    result: "4 of 4 outages ok, every quote found in its source"
numbers:
  - label: outages
    value: "4"
    note: "cloudflare twice, crowdstrike, fastly"
  - label: worst loss
    value: "80% to 6%"
    note: "cloudflare 2019, global rollout against staged, modelled"
  - label: tests
    value: "34 passed"
counter:
  claim: "it is a model, not a recording. the postmortems do not publish enough to replay an outage exactly."
  detail: "for cloudflare 2019 there is no cpu curve in the postmortem, so i fitted one until traffic came back when they said it did. staged steps wait 10 minutes because they never gave a number. every guess like this is listed on the outage page under assumptions."
---

![the cloudflare 2019 replay paused at 13:45 utc, all 8 machines have the bad rule and the dial shows 20% of traffic served](/works/blast-radius-replay.png)

this is cloudflare on 2 july 2019, paused at 13:45 utc. one firewall rule reached every machine in about 2 seconds and traffic served fell to 20%. each block is one edge location, the dial is traffic served and the lever on the left is the kill switch they pulled.

postmortems are public but hardly anyone reads them till the end. i wanted you to see the change spread first and then read why it happened.

you can only change things the company itself listed as a fix. switch the rollout to staged and the same bad rule reaches 5 of 8 machines, and the worst loss is 6% in place of 80%. nothing about the rule got better, it just did not go everywhere at once.

the tests replay each outage as it happened and compare it with the times and losses in the postmortem. there is also a check that every quote on a page really exists in the source it links to.

the isometric drawing kit is [anatomy](https://github.com/wheresryan22/anatomy), which is open source and not mine. the engine, the outages and the machines built with it are.
