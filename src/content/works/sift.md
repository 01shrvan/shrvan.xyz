---
title: sift
description: "a resume parser over http. send a pdf or a word file and get json back, with no model call. it also tells you which fields it could not find."
role: wrote the parser
href: https://github.com/01shrvan/sift
date: 2026-09-07
featured: true
order: 3
stack: [TypeScript, Hono, Deno, Zod]
verify:
  - command: "curl -s https://sift.astra.deno.net/v1/health"
    result: "{\"status\":\"ok\"}"
  - command: "pnpm test"
    result: "165 passed"
numbers:
  - label: tests
    value: "165 passed"
  - label: accuracy
    value: "76 / 76 fields"
    note: "only 3 resumes"
  - label: parse time
    value: "62 ms p50"
    note: "489 ms p99, on my laptop"
  - label: model calls
    value: "0"
counter:
  claim: "76 out of 76 is from 3 resumes, and i fixed the parser against those same 3."
  detail: "so it only tells you nothing obvious is broken. it needs 20 or more resumes from different templates before the number means much. the parse is fast but the network is not, a small text request to the live api took around 0.8 seconds from my laptop."
---

most resume parsers send the whole file to a language model. sift does not. it reads the text out of the pdf, rebuilds the lines and columns, finds the sections and then reads each field with plain code.

the hard part is layout. a two column resume comes out of a pdf as mixed up lines, so the columns have to be found again before anything else can work.

every response has a coverage block which lists what was found and what is missing. if a phone number is not there it says so and does not guess one. for a parser a silent gap is worse than a visible one.
