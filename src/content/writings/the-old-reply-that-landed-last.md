---
title: catching replies that come late
tldr: "you search mumbai, change it to pune, and the page still shows mumbai because the first reply came late. i built queuejump to find this bug."
date: 2026-12-24
draft: false
---

type "mumbai" in a search box, then change your mind and type "pune". the page has now sent two requests. most of the time the replies come back in the same order and everything is fine. but if the mumbai reply is slow, it lands after the pune one and replaces it. now the box says pune and the results are for mumbai.

![two timelines. in the usual order the mumbai reply lands first and the page shows pune. when the mumbai reply is late it lands last and the page shows mumbai under the word pune](/writings/queuejump-late-reply.png)

this is a race condition. there's no error and the tests pass. i never see it on my laptop either, because the server is on the same laptop.

so i built queuejump. you give it the steps and it runs them in a real browser with playwright. it holds one reply back until a later step is done, lets it go, and then looks at the page.

```ts
export default defineFlow({
  name: "search",
  start: (page) => page.goto("http://localhost:3000/search"),
  steps: [
    (page) => page.getByRole("searchbox").fill("mumbai"),
    (page) => page.getByRole("searchbox").fill("pune"),
  ],
})
```

## knowing when it's a bug

playwright can already delay a reply, so that part was easy. the hard part is knowing if the page is wrong, because a page also changes for normal reasons. a clock moves, a counter goes up.

so queuejump first runs the steps three times in the normal order and ignores whatever changes on its own. then it tries the late order. if the page goes back to data from an earlier step, 3 out of 3 times, it's a bug. if the page is only different, it says unsure and doesn't fail your build. you can also write your own rule for what's correct, and then only that rule decides.

## testing the tool

i made 20 small apps with one bug planted in each, and the same 20 with the bug fixed.

at first it missed three: a list in the wrong sort order, a pay button left in the wrong state and a wrong product picture. it was the same reason for all three. it was only reading which text was on the page, so the order, the buttons and the pictures were invisible to it.

it missed one more on a real site. the search there cancels a slow request and sends it again, so i was holding a request nobody was waiting for. now the retry is held too.

| Apps | Result |
| --- | --- |
| 20 with a bug | found all 20 |
| 20 without | 0 false alarms, 1 unsure |

i fixed the tool using some of these same apps, so this only says it works on the bugs i could think of.

## real sites

then i tried it on 10 public sites of open source projects, without knowing if any of them had this bug.

| Result | Sites |
| --- | --- |
| clean | 7 |
| unsure | 1 |
| broke, 3 out of 3 times | 2 |

one is the [nixos package search](https://github.com/NixOS/nixos-search/issues/1770). search firefox, then ripgrep, and the page can end up listing firefox under the word ripgrep. the other is a [react shopping cart](https://github.com/jeffersonRibeiro/react-shopping-cart/issues/171), where you pick two sizes and get products for one. a few of the clean ones cancel the old request, which is the right way to do it.

i reported both on 2 january and nobody has confirmed them yet. i also forced the late reply, so i can't say how often a real user sees it.

## it's been done before

[ajaxracer](https://github.com/cs-au-dk/ajaxracer) did this in 2018. it's a research tool and it even finds the pairs of actions by itself, which queuejump doesn't. in their paper it found harmful bugs in 12 of 20 web pages. i wanted a version you can put next to the playwright tests you already have.

## what it misses

it holds one reply at a time, so a bug that needs two late replies can get past it. websockets, streamed replies and service workers aren't covered. if it finds nothing, it only means nothing broke in the orders it tried.

it also blocks writes by default, because running your steps again and again would repeat them.

```sh
pnpm add -D queuejump
```

the code is at [github.com/01shrvan/queuejump](https://github.com/01shrvan/queuejump). if your site has a search box, try that first.
