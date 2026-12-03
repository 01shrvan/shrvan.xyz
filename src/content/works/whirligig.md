---
title: whirligig
description: "a replay gate for dependency upgrades in next.js apps. record known-good http behavior, replay it against the upgraded checkout, and get a field-level report when a response changes."
role: built the replay gate
href: https://github.com/01shrvan/whirligig
writeup: /writings/a-dependency-bump-should-prove-itself
date: 2026-12-03
featured: true
order: 2
stack: [Node.js, Next.js, TypeScript, HTTP, CLI]
verify:
  - command: "pnpm test"
    result: "10 tests passed"
  - command: "node src/cli.mjs record --config examples/next-app/whirligig.config.json --target examples/next-app --out .whirligig/next-baseline.json"
    result: "recorded deterministic Next.js responses"
  - command: "node src/cli.mjs check --config examples/next-app/whirligig.config.json --target examples/next-app --recording .whirligig/next-baseline.json"
    result: "all configured scenarios matched"
numbers:
  - label: gate outcomes
    value: "3"
    note: "match, behavior change, or setup error"
  - label: compared surface
    value: HTTP
    note: "configured requests and response fields"
counter:
  claim: "a passing build says the app compiled. a passing replay says these recorded requests still got the expected responses."
  detail: "the gate only covers configured scenarios and response fields. it does not prove browser rendering, database side effects, or journeys that were never recorded."
---

the useful part is that the comparison has something concrete to disagree with: a saved response from the known-good checkout. a candidate can return a different status, selected header, or JSON value and the report points to the changed field. expected values can also be asserted on both runs, so a broken baseline does not get treated as truth just because it was recorded first.

scenarios are explicit and local. whirligig starts the selected app checkout, waits for a readiness route, sends the configured requests, and shuts the process tree down. recordings are written atomically with a config hash and integrity checksum. JSON pointers can be ignored for volatile values or redacted before response bodies are saved.

the repository includes a small Next.js App Router fixture to make the record, replay, and failure path reproducible. change a catalog field between the record and check commands and the gate shows which value moved. exit code `0` means the configured behavior matches, `1` means it changed, and `2` means setup or recording validation failed.
