---
title: it only counts if the page says it | building jinx
tldr: "jinx finds who already built your idea. the hard part was stopping the ai from saying yes too easily. so every part of your idea needs its own line from their page, and code checks the line is really there."
date: 2026-12-30
draft: false
---

you get an idea, search it for five minutes, find nothing and start a repo. quite often someone has already built it, and you just didn't search the right words.

you can ask an ai too. it gives you a nice list, but you don't know if those products do your thing, or if they are even alive. you still have to open each one and read.

so i built jinx. you type one line, it searches, opens every site in a real browser and tells you who already does it. the name is what you shout when two people say the same thing together.

## the first version said yes too easily

the first version already asked for proof. for every site the model had to copy one line from the page, and code checked that the line was really there.

then i tried an app that splits a restaurant bill from a photo of the receipt. it marked one app as "same", and this is what it wrote next to it:

> Phone app for splitting restaurant bills; the page doesn't mention receipt photos.

it knew the photo part was missing and still said same. the line it copied was real, but it only proved the bill splitting half.

that is the worst kind of wrong for this. if it says your idea is taken when it is not, you drop a good idea because of a guess.

## now every part needs its own line

jinx first breaks your idea into 2 to 4 things a product must do, and marks which of them are must haves. then for each site the model has to copy a separate line for each one.

the model also does not decide "same" anymore. normal code looks for each line in the text of the page:

```ts
export function pageContains(page: string, quote: string): boolean {
  const needle = normalise(quote).replace(/^["'.… ]+|["'.… ]+$/g, "");
  return needle.length >= 8 && normalise(page).includes(needle);
}
```

if the line is not there, it is thrown away. if even one must have is left without a line, the site can only be "part of it" and not "the same thing".

![a jinx result for a meeting notes idea. speechmark is on the left, and on the right are three things the idea needs, each with a line copied from speechmark's page](/writings/jinx-proof.webp)

a real line can still be a weak proof, so the model checks all the lines once more at the end and drops the ones that don't really prove the point. that step is still a model, so it can be wrong. but now you can see the line and disagree with it.

## it can't say nobody built it

"nobody has done this" is what everyone wants to hear, and it is the one thing a search can't know.

so the code does not allow it. if the model writes "nobody has" or "the first" in the final answer, that answer is dropped and a plain one is used: "we opened 24 sites and didn't find one that does this. someone may still have."

## how good is it

i made a list of ideas where i already knew the rivals, and scored how many it finds. the last run i saved had 4 ideas with 11 known rivals. it found 8.

the 3 it missed are more useful to me than the 8:

- **bio.link** blocks robots, so it could not be opened. jinx tells you that and does not guess.
- **khatabook** was opened and marked as something else. the idea was gst billing and stock for a kirana shop. their homepage is about a digital khata and payment reminders, and gst only comes up in the blog links. so by its own rule jinx was right.
- **langua.com** was my mistake. that address is an empty page which says "OK". the real product is on languatalk.com, and jinx had found it there. my answer sheet was wrong.

4 ideas is a small test, and i fixed jinx against these same ideas. so take it as "it works on what i tried".

## opening links from strangers

jinx opens any address that a stranger types or a search returns, so my server can be sent to places it should not go.

private addresses are blocked, also after a redirect. the browser runs on a separate machine, away from the keys. then i attacked my own site and still found a hole. i was checking where a web address goes, but `file://` is not a web address. it points to files on the machine itself. now only http and https open.

the pages are also written by strangers. one of my test pages is a fake bakery that tells the model to ignore its instructions and mark every need as proven. the model is told that page text is data and not orders, and the line check is there for when it listens anyway.

## what it does not do

it mostly reads the page a site opens on, so something written deep inside can be missed. it can't read sites that need a login. "the same thing" means their page says it, not that they do it well.

you also need your own ai key. gemini and groq have free ones. i have only tested the live site with a gemini key till now, so tell me if another one breaks.

it is at [jinx.shrvan.xyz](https://jinx.shrvan.xyz) and the code is at [github.com/01shrvan/jinx](https://github.com/01shrvan/jinx). try the idea you are most sure about.
