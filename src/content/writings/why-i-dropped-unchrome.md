---
title: why i dropped unchrome
tldr: "unchrome was going to be a tool that takes an electron app and removes the browser inside it. by hand it worked. as a tool for any app it didn't, so i dropped it."
date: 2027-01-01
---

every electron app comes with its own copy of chromium, the browser chrome is built on. gitify is a small app that shows your github notifications, and on my PC it takes 111 MB of memory and 317 MB on disk.

unchrome was supposed to fix that. you give it an electron app and it gives you the same app without the browser inside. i worked on it on 31 december and 1 january, with gitify as the test app, and then i dropped it.

## the limit

i wrote the rules down before the real tests. the finished screen had to use less than half of gitify's memory, so 55 MB. if an empty window was already over that, i'd stop.

## keeping react

gitify is written in react, so i first tried GPUIX. it draws react components without a browser. an empty window took 216 MB, about twice the whole of gitify.

GPUIX is built on GPUI, the rust toolkit behind the zed editor. i wrote in my report that plain rust with GPUI would be over the limit too. then i measured it with a few others:

| Empty window | Memory |
| --- | --- |
| Slint, software renderer | 4 MB |
| GPUI, plain rust | 17 MB |
| Slint, OpenGL | 57 MB |
| Tauri | 82 MB |
| GPUIX | 218 MB |

so i was wrong about that one, and GPUI is what i went with.

## rebuilding it by hand

i rebuilt gitify's notifications screen in rust, with the filters and settings. open, mark as read, mark as done, unsubscribe, search and the shortcuts all work.

![gitify's notifications screen rebuilt in rust, with sample notifications grouped by repository](/writings/unchrome-gitify-in-rust.png)

| | Gitify | In rust |
| --- | --- | --- |
| Memory | 111 MB | 36 MB |
| Size on disk | 317 MB | 16 MB |
| Time to open | about 0.65 s | 0.24 s |

with 500 notifications it took 35 MB, about the same as with 9, because only the rows on the screen are drawn.

it's not a fully fair fight. gitify was on its login page since nobody was signed in. mine shows sample data and has no sign-in, no network and no tray icon, so a finished version would use more. and all of this is from one windows 11 PC.

## the converter

doing it by hand works for one app, but unchrome had to do it for any app. so i wrote a converter that reads a react screen and the app's stylesheet and writes rust. it did the notification row and the 23 components inside it, and that rust runs without any hand edits.

![three notification rows written by the converter](/writings/unchrome-converter.png)

## why i dropped it

then i counted what was left. gitify has 90 screen files and 47 of them call react hooks for more than translated text, so about half the screens have app logic mixed into them. the converter leaves that logic out. one notification row alone needs more than 80 values that somebody has to fill in by hand.

so it could convert the screens but not the app, and the app is the harder half.

i had one more idea: leave the app's javascript alone, run it in a very small engine with a pretend web page, and draw only that page with rust. the engine would have to fit in about 19 MB. it could have gone either way and it would have been the third change of plan, so i stopped there. i never tested it.

the code and every run are still at [github.com/01shrvan/unchrome](https://github.com/01shrvan/unchrome). it was my own experiment and not made by the gitify team.
