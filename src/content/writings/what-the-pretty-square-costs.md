---
title: measuring the javascript on my site
tldr: "i moved this site to astro to ship almost no javascript. then i measured it and one 92px square was loading 217 KB of react."
date: 2026-08-19
---

*update, december 2026: the square is gone. the homepage now has a dithered band across the top, made with the same shader library but without react. the javascript files on the homepage are now about 15 KB gzipped, against 68 KB for the square alone when i wrote this. everything below is how the site was in august.*

i rebuilt this site on astro. it gives you static HTML and no javascript unless you ask for it, and that was the whole reason i moved. i kept telling myself the site was "basically static". then i measured it.

## the numbers

there was one react component on the homepage, a small square next to my name. it was about 92 pixels wide, it had a dithering shader in it and it did nothing except look good. this is what it loaded:

| File | Raw | Gzipped |
| --- | --- | --- |
| react | 179.8 KB | 55.8 KB |
| the shader | 29.9 KB | 9.4 KB |
| astro's react glue | 7.9 KB | 3.0 KB |
| total | 217.5 KB | 68.3 KB |

then i measured the things on that page that actually did something: the theme toggle, the clock and the quote that changes every day. all three were plain inline scripts, 6 blocks and 9,655 bytes in total, and that's before compression.

so 9.6 KB for everything useful and 217 KB for one square. that's about 22x.

## why it happened

the square was marked `client:visible`, so nothing loaded until you scrolled to it and no other page paid for it. that part of astro worked exactly like it says.

but a small component is not a small download. react comes with it, and you load all of react even if you use it once. the HTML of the page was 66 KB (19 KB gzipped) with everything you can read in it, and the javascript was three times that.

## the cheaper version

i already had one. earlier the same square was drawn on a plain canvas, 170 lines and no dependencies, and it looked good. i replaced it with the shader library because it looked slightly better and i wanted to use it. i never checked the size.

i had three options:

- go back to the canvas, lose a little quality and save all of react
- keep the shader but save it as a PNG, a couple of KB and most people would never know
- keep it as it is and stop calling the site lightweight

i kept it at that time. 68 KB gzipped isn't going to hurt anyone on a normal connection, and now i at least knew what it cost.

## check yours

```sh
find dist -name "*.js"
```

run this in your project after a build. it takes two seconds.
