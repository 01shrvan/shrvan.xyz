---
title: writing an http/2 server in rust
tldr: "i wrote an HTTP/2 server in rust with zero dependencies. it passed all 146 tests of h2spec and then node refused to connect to it."
date: 2026-08-31
---

i wanted to build something where i'm not the one deciding if it works. every other project i had, i scoped and graded myself.

HTTP/2 was a good pick because the test suite already exists. it's called h2spec, it has 146 cases and i had no hand in writing it. so i spent a couple of days writing an HTTP/2 server in rust from raw TCP sockets. no h2 crate, no hyper, no hpack library. framing, huffman coding and the dynamic table are all written by me, with zero dependencies.

## the baseline

| Stage | Passed |
| --- | --- |
| first run | 41 of 146 |
| after hpack and streams | 136 of 146 |
| after flow control | 146 of 146 |

the first run took 209 seconds, mostly h2spec waiting for responses that never came. the last one took 12 seconds since nothing was timing out anymore. so i thought i was done.

## node wouldn't connect

i wrote a small node script, about ten lines, just to watch one request go end to end. it printed this:

```
connection error: Protocol error
```

so i had 146 out of 146 and a real client couldn't even open a connection.

the problem was a setting called SETTINGS_ENABLE_PUSH. when a connection opens, both sides tell each other their settings. a client is allowed to send this one as 1, a server is not (RFC 7540, section 6.5.2). my encoder was sending every setting it knew about, this one too, so node hung up on me.

h2spec never caught it because it checks how a server answers. it sends you a broken frame and sees if you reject it with the right error code. it doesn't look at what you send on your own. the fix was one line.

## making it faster

every frame was doing a `write_all` and then a `flush`, with TCP_NODELAY on. so one response was four syscalls and went out as two separate TCP segments. node batches them and i wasn't.

i started buffering the frames and flushing once per read cycle. it went from around 8,800 requests a second to 11,800, and p99 latency roughly halved.

## which broke the score

h2spec went from 146 to 145.

in the case that failed, the client overflows the flow control window and expects a GOAWAY frame with FLOW_CONTROL_ERROR. it got "connection closed" instead. this one confused me because the GOAWAY was in my buffer, i flushed it, and i could see the bytes leave.

it turned out to be how TCP closes a socket. if you close it while there is still unread data in your receive queue, the other side gets an RST and not a FIN. and when a client gets an RST it's allowed to throw away whatever it had buffered from you, so my GOAWAY went with it. before the buffering, the frames were going out early enough that it never showed up.

the fix was to shut down the write side first, drain the socket and then drop it. back to 146.

![the same goaway frame, written and flushed both times. on the left the socket closes with unread data and the kernel sends RST, so the client discards it](/writings/weft-rst-vs-fin.png)

## the benchmark

i compared it with node's built-in http2 server. same response, same load, same machine. the first numbers said node was 2.8x faster.

then i ran two load generators instead of one and weft went from 11,800 to 16,978 requests a second. the load generator was maxing out before the server was, so i had been measuring the wrong thing.

| Server | Requests/s | p99 |
| --- | --- | --- |
| weft | 16,978 | 38.5 ms |
| node http2 | 30,461 | 13.5 ms |

so node is 1.8x faster, not 2.8x. node's http2 is nghttp2 underneath, a C library with about a decade of work in it, and this is my first rust program, so i'm fine with that. the p99 is what i'd fix next. it's almost certainly allocation, i'm building a new vec for every frame in both directions.

## the huffman table

hpack compresses headers with 257 huffman codes, all listed in appendix B of RFC 7541. if you type those by hand and get one wrong, it will only show up on some byte nobody tests.

so i downloaded the RFC as plain text, parsed the table out of it and generated the rust from that. to check it, symbol 48 came out as 0x0 in 5 bits and EOS as 0x3fffffff in 30 bits, same as the spec. all three test vectors from appendix C matched on the first run.

## the code

it's at [github.com/01shrvan/weft](https://github.com/01shrvan/weft) with 39 unit tests, if you want to run h2spec on it yourself.
