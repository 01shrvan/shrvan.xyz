---
title: my lock tests passed without the lock
tldr: "i wrote six tests for a lock and all of them passed. then i deleted the lock and they still passed."
date: 2026-08-14
---

i built doctask for an engineering round. the repo is private but i can talk about what's in it.

it reads a pile of procurement documents: a purchase order, a supplier acknowledgement, an MSA, a few amendments. they all describe the same deal and none of them agree with each other. doctask works out where they disagree and puts that in one table, and every claim points to the exact line it came from.

![the doctask pipeline, from watched folder and api through the langgraph stage machine to a human review gate and postgres](/writings/doctask-architecture.png)

what does what:

- FastAPI: serves the API and the UI
- MCP server: gives the same operations as tools
- LangGraph: runs the stages and saves checkpoints, so a run that gets killed can resume
- Postgres: holds the table, i call it the register

## the lock

the register is shared. many documents can land at once and each one rewrites some part of it, so there's a lock around it. i wrote six tests for that lock, sixteen threads hitting the same pile and things like that. all six passed.

then i deleted the lock and ran them again. all six still passed.

## why they passed

python switches threads between bytecodes, not in the middle of one. reading a value and then writing it back is more than one bytecode, so another thread can get in between. but that gap is tiny and the scheduler mostly doesn't land in it.

sixteen threads sounds like a lot, but they spend almost no time in that gap. so the tests were passing on luck.

![sixteen threads racing a read-then-write window, with and without the lock](/writings/doctask-race.png)

## the fix

adding more threads doesn't help here. the test that works holds the gap between the read and the write open on purpose, so the other threads get in.

```
with the lock:     7 passed
without the lock:  FAILED - assert 16 == 1
```

that's sixteen copies of one document where there should be one.

i kept the other six because they still check that nothing deadlocks under load. i just don't call them concurrency tests anymore. if you have tests like these, delete the code they're testing and run them once. it takes ten seconds.

## when a document says nothing

two documents can agree, they can conflict, or one of them just doesn't mention the thing. "the supplier accepted our liability cap" and "the supplier never mentioned liability" are not the same, and if a tool shows them the same way you'll think that part is covered when it isn't.

so silence is its own result. no model gets asked about it, the code decides it, and one test puts in a judge that throws an error if it ever gets called. every row also saves what judged it. for silence that field is null, so you can query for it.

the same rule is a check constraint in the database, so even if the app is wrong postgres will refuse the row.

## two test piles

"limitation of liability" and "maximum recoverable amount" are the same clause, so clauses are matched by meaning and not by heading.

pile A has the usual headings and is full of conflicts. pile B uses none of those headings and mostly agrees. i made pile B because a system that always finds conflicts would look great on pile A.

## new documents

new documents land in a watched folder. redoing the whole register every time is fine for seven clause areas and terrible for seven hundred. so only the areas the new document touches are done again, and the rest is carried over and hashed to prove it didn't change.

| What arrived | Areas redone | Judge calls |
| --- | --- | --- |
| revised acknowledgement, new payment term | 3 | 3 |
| the same file again | 0 | 0 |

i count the model calls and not the time, since a count is something a test can check.

if a new document goes against something already saved, it gets flagged as a conflict. the old value stays until a person approves the change.

## prompt injection

these documents come from the other side of the deal, so some of them could be written to trick the model. the reviewer sees the text exactly as it was written, but what the model reads goes through a wrapper first. one of the tests hides an instruction in the middle of a real clause, because at the end it would be too easy to spot.

the wrapper has a denylist, and you can get past it by rephrasing. it makes the attack harder and the attempt shows up in the logs, but that's all it does.

## what's missing

the offline judge is only a keyword check. it labels itself `heuristic` so you know which results came from it. it also compares only the newest document from each side, so merging a PO with its amendments is next.
