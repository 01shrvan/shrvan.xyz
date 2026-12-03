---
title: a dependency bump should prove itself | replaying a next.js app with whirligig
tldr: "a green build only tells me the app compiled. whirligig records responses from a known-good next.js checkout and replays the same requests against the upgrade, with a failing gate when configured behavior changes."
date: 2026-12-03
---

i wanted a dependency upgrade to have to show its work.

the usual evidence is thin. the install completed, the type checker passed, the app built. that is useful, but it says very little about whether an endpoint still returns the same contract after a package changed underneath it.

so i built whirligig: a small command-line tool that records HTTP behavior from a known-good checkout and replays those requests against the upgraded one.

![flow diagram showing the known-good checkout being recorded, the upgraded checkout replayed, and the comparison producing a CI gate result](/writings/whirligig-replay-flow.svg)

## make the comparison reproducible

the tool takes two app checkouts. one is the baseline, the other has the dependency upgrade. each gets installed from its own lockfile. a JSON config lists the important requests: method, path, headers, body, expected status, and any response fields that are part of the contract.

record the old behavior:

```sh
node src/cli.mjs record --target ../my-next-app-before
```

then replay it against the upgraded checkout:

```sh
node src/cli.mjs check --target ../my-next-app-after --recording .whirligig/baseline.json
```

when given a target, whirligig starts the app with a free local port, waits for its readiness route, runs the requests, and shuts the process tree down. the same scenarios can also run against an already-started server.

## compare the parts that matter

status is always compared. headers are included only when selected, and JSON object key order does not affect the result. a scenario can assert expected status, headers, and JSON Pointer values on both the baseline and candidate runs.

if a value changes, the mismatch names the scenario and points to the field. a price changing from `12` to `15` should be a useful failure, not a wall of serialized JSON that someone has to diff by eye.

volatile values can be omitted with JSON pointers. sensitive response fields can be redacted before the recording is written. request headers and request bodies are not copied into recordings. the recording is written atomically and carries a configuration hash and integrity checksum, so a partial write or changed config is detectable.

the command has three outcomes: `0` when configured behavior matches, `1` when it changed, and `2` when setup, configuration, or recording validation failed. that gives CI a real gate instead of a report that looks informative but cannot stop a risky merge.

## a small fixture that can fail

the repo includes a deterministic Next.js App Router fixture with a health endpoint and a catalog response. record it, check it, then change a catalog value and check again. the report identifies the changed JSON field.

that little loop matters more than a screenshot of a successful run. it shows that the baseline is read, the candidate is actually queried, and a behavior change reaches the exit code.

## what this proves

only what was configured. if a route is missing from the scenarios, it is not covered. if a response field is ignored or redacted, the comparison deliberately cannot tell you whether it changed. HTTP replay does not prove that a browser renders correctly, a database write had the right side effect, or a user journey still works end to end.

that boundary is the point. a dependency upgrade can pass this gate and still have bugs outside the recorded surface. the result is a repeatable check of specific behavior, not a claim that the whole application is safe.

whirligig is at [github.com/01shrvan/whirligig](https://github.com/01shrvan/whirligig). the README has the full setup, config shape, and Next.js fixture commands.
