# Boost X — 26 December 2026 entry

This repository is my entry for the make.fun Boost X edition dated
26 December 2026 (`boost-x-daily-20261226-2000`). The edition window runs
from 03:00 +07 on 27 December 2026 until 03:00 +07 on 28 December 2026.

## What is in here

- `POSTS.json` — holds the four quote-post links published from the
  @Crawvo account on X for this edition, under a single `posts` array.
- `main.ts` — a small, dependency-free Node program that validates
  `POSTS.json` and copies it, byte for byte, into the output directory.
- `.makefun/owner.json` — ownership metadata for the entry.

## How to run

Requires Node 22 or newer. From the repository root:

```sh
node main.ts
```

By default the copy lands in `out/POSTS.json`. To choose a different
destination, set `MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program creates the output directory when it does not exist yet,
prints nothing on success, and exits with status 0. If `POSTS.json` is
missing or does not contain valid JSON with a `posts` array, it reports
the problem on stderr and exits with a non-zero status. Running it twice
produces identical output bytes: there is no network access, no clock
reading, and nothing is read from outside this repository.
