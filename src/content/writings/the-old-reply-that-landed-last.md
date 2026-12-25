---
title: the old reply that landed last | building queuejump
tldr: "you search mumbai, change it to pune, and the page still shows mumbai. the reply came late and nobody checked. queuejump holds one reply back in a real browser and sees if the page breaks."
date: 2026-12-24
draft: false
---

type "mumbai" in a search box. change your mind and type "pune".

the page has now asked the server two questions. most of the time the answers come back in the same order and all is fine. but if the mumbai answer is slow, it lands after the pune one and replaces it. now the box says pune and the results are for mumbai.

![two timelines. in the usual order the mumbai reply lands first and the page shows pune. when the mumbai reply is late it lands last and the page shows mumbai under the word pune](/writings/queuejump-late-reply.png)

there is no error. the tests pass. on my laptop it never happens because the server is on the same laptop.

so i built queuejump. you give it the steps, it runs them in a real browser with playwright, holds one reply back until a later step is done, then lets it go and looks at the page.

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

## holding the reply is the easy part

playwright can already delay a reply. the hard part is deciding if the page is wrong.

a page can be different for normal reasons. a clock moved, a counter went up. so queuejump first runs the steps three times in the normal order and ignores whatever changes by itself.

then it tries the late order. if the page went back to data from an earlier step, and it happens 3 out of 3 times, it calls it a bug. if the page is only different, it says unsure and does not fail the build. you can also write your own rule for what correct means, and then only your rule decides.

## the tool was wrong first

i made small apps with a bug planted in each one, and the same apps with the bug fixed.

it missed three of them. a list in the wrong sort order, a pay button left in the wrong state, and the wrong product picture. all three had the same cause. it was only reading which text was on the page. the order of the text, the buttons and the pictures were invisible to it.

another miss came from a real site. its search cancels a slow request and sends it again, so i was holding a request nobody was waiting for. now the retry is held as well.

after the fixes it finds 20 of 20 planted bugs with 0 false alarms on the 20 correct apps. i fixed the tool against some of those same apps, so that number says it works on what i thought of. it does not say how it does on your app.

## real sites

then i tried it on public sites of open source projects, without knowing if any had this bug.

i checked 10. 7 were clean, and a few of those cancel the old request, which is the right thing to do. 1 came back unsure. 2 broke, 3 out of 3 times. one shows results for the previous search. the other has two filters selected and shows the wrong products.

i am not naming them here because the maintainers should hear it first. and i forced the late reply, so i can't say how often a real user sees it.

## it is not a new idea

[ajaxracer](https://github.com/cs-au-dk/ajaxracer) did this in 2018. it is a research tool, and it even finds the pairs of actions by itself, which queuejump does not. in their paper it found harmful bugs in 12 of 20 web pages.

what i wanted was the version you can put next to the playwright tests you already have.

## what it does not do

it holds one reply at a time, so a bug that needs two late replies can be missed. websockets, streamed replies and service workers are not covered. and if it finds nothing, that only means nothing broke in the orders it tried.

it blocks writes by default, because repeating your steps repeats whatever they do.

```sh
pnpm add -D queuejump
```

the code is at [github.com/01shrvan/queuejump](https://github.com/01shrvan/queuejump). if you have a search box, try that first.
