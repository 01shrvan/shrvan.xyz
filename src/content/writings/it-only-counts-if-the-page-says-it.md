---
title: finding who already built your idea
tldr: "you give jinx an idea and it finds who already built it. it opens every site and shows you the exact line that proves it."
date: 2026-12-30
draft: false
---

you get an idea, search it for five minutes, find nothing and start a repo. quite often someone has already built it and you just didn't search the right words.

you can ask an AI too. it gives you a nice list, but you don't know if those products really do your thing or if they're even alive. you still have to open each one and read.

so i built jinx. you type one line, it searches, opens every site in a real browser and tells you who already does it. the name is what you shout when two people say the same thing together.

## the first version

the first version already asked for proof. for every site the model had to copy one line from the page, and the code checked that the line was really there.

then i tried an app that splits a restaurant bill from a photo of the receipt. it marked one app as "same" and wrote this next to it:

> Phone app for splitting restaurant bills; the page doesn't mention receipt photos.

so it knew the photo part was missing and still said same. the line it copied was real, but it only proved the bill splitting half. this is the worst mistake jinx can make, because you'd drop a good idea over a guess.

## one line for every part

now jinx first breaks your idea into 2 to 4 things a product must do and marks which ones are must haves. then for each site the model has to copy a separate line for each of them.

the model doesn't decide "same" anymore. normal code looks for each line in the text of the page:

```ts
export function pageContains(page: string, quote: string): boolean {
  const needle = normalise(quote).replace(/^["'.… ]+|["'.… ]+$/g, "");
  return needle.length >= 8 && normalise(page).includes(needle);
}
```

if the line isn't there, it's thrown away. if even one must have is left without a line, the site can only be "part of it" and not "the same thing".

![a jinx result for a meeting notes idea. speechmark is on the left, and on the right are three things the idea needs, each with a line copied from speechmark's page](/writings/jinx-proof.webp)

a real line can still be weak proof, so the model goes over all the lines once more at the end and drops the ones that don't prove the point. that step is still a model so it can be wrong, but you can see the line and disagree with it.

## "nobody has built this"

everyone wants to hear this one, and a search can't know it. so the code doesn't allow it. if the model writes "nobody has" or "the first" in the final answer, that answer is dropped and a plain one is used: "we opened 24 sites and didn't find one that does this. someone may still have."

## how many it finds

i made a list of ideas where i already knew the rivals and counted how many it finds. the last run i saved had 4 ideas with 11 known rivals, and it found 8. the 3 it missed:

- **bio.link** blocks robots, so it couldn't be opened. jinx tells you that and doesn't guess
- **khatabook** was opened and marked as something else. the idea was GST billing and stock for a kirana shop, but their homepage is about a digital khata and payment reminders, and GST only comes up in the blog links
- **langua.com** was my mistake. that address is an empty page that says "OK". the real product is on languatalk.com and jinx had found it there

4 ideas is a small test and i fixed jinx using these same 4, so don't read too much into it.

## opening links from strangers

jinx opens any address that a stranger types or a search returns, so someone can try to send my server to a place it shouldn't go. this kind of attack is called SSRF.

private addresses are blocked, also after a redirect, and the browser runs on a separate machine away from the keys. then i attacked my own site and still found a hole. i was checking where a web address goes, but `file://` isn't a web address, it points to files on the machine itself. now only http and https open.

the pages are written by strangers too. one of my test pages is a fake bakery that tells the model to ignore its instructions and mark every need as proven. the model is told that page text is data and not orders, and the line check is there for when it listens anyway.

## what it can't do

it mostly reads the page a site opens on, so something written deep inside can be missed. it can't read sites that need a login. and "the same thing" means their page says it, not that they do it well.

you also need your own AI key. gemini and groq have free ones. i've only tested the live site with a gemini key till now, so tell me if another one breaks.

it's at [jinx.shrvan.xyz](https://jinx.shrvan.xyz) and the code is at [github.com/01shrvan/jinx](https://github.com/01shrvan/jinx).
