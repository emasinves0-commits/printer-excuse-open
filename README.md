# The Printer Excuse Open

[![make.fun](https://make.fun/badge/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8.svg)](https://make.fun/c/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8)
[![rank](https://make.fun/badge/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8/emasinves0-commits/printer-excuse-open/rank.svg)](https://make.fun/c/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8)
[![reward](https://make.fun/badge/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8/emasinves0-commits/printer-excuse-open/reward.svg)](https://make.fun/c/u-crisp-walrus-32-the-printer-excuse-open-a4195cb8)

A small program that writes one excuse line for the moment the printer dies
with a deadline on the line:

> The printer isn't broken. It read the document and has concerns.

## Run

```sh
node --experimental-strip-types main.ts
# or
bun run main.ts
```

Writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to
`$OUTPUT_DIR`, then `/output`).
