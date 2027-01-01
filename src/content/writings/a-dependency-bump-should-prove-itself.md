---
title: checking a next.js upgrade with whirligig
tldr: "a green build only tells you the app compiled. whirligig records your app's responses before an upgrade and checks them again after it."
date: 2026-12-03
---

when you upgrade a package, the install finishes, the types pass and the app builds. that's usually all you check before merging. none of it tells you if an endpoint still returns the same thing.

so i built whirligig. it's a small CLI that records the HTTP responses of a next.js app before the upgrade, sends the same requests after it, and fails if something changed.

![flow diagram showing the known-good checkout being recorded, the upgraded checkout replayed, and the comparison producing a CI gate result](/writings/whirligig-replay-flow.svg)

## recording

you need two copies of your app, one before the upgrade and one after, each installed from its own lockfile. then a JSON config with the requests you care about: method, path, headers, body, the status you expect and any response fields that must not change.

first record the old one:

```sh
node src/cli.mjs record --target ../my-next-app-before
```

then check the new one against it:

```sh
node src/cli.mjs check --target ../my-next-app-after --recording .whirligig/baseline.json
```

whirligig starts the app on a free port, waits till it's ready, runs the requests and shuts down the whole process tree. if your server is already running you can use that too.

## comparing

the status is always compared. headers are compared only if you pick them, and the order of keys in the JSON doesn't matter. you can also write down the exact status, header or field value you expect, and it's checked on both copies.

if a price goes from `12` to `15`, it tells you which request it was and which field changed, so you don't have to read through a wall of JSON.

some fields change every time, so you can skip those with a JSON pointer. a JSON pointer is just a path to one field. sensitive fields can be redacted before the recording is saved, and request headers and bodies are never saved at all. the recording also carries a hash of the config and a checksum, so a half-written file or a changed config gets caught.

## exit codes

| Code | Meaning |
| --- | --- |
| 0 | everything matched |
| 1 | something changed |
| 2 | the setup, config or recording is broken |

this is what lets CI block the merge.

## trying it out

the repo has a small next.js app with a health endpoint and a catalog. record it, check it, then change one value in the catalog and check again. it should fail and name the field you changed.

## what it can't catch

it only knows the requests you put in the config. if a route isn't there, it isn't tested. if you skip a field, it can't tell you that field changed.

it also can't tell you if the page renders properly in a browser, if a database write did the right thing, or if a full user journey still works. so an upgrade can pass this and still have bugs somewhere else.

the code is at [github.com/01shrvan/whirligig](https://github.com/01shrvan/whirligig), and the README has the full setup and config.
