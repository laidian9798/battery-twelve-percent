# Battery at 12 Percent: The Funniest One-Line Excuse

[![make.fun](https://make.fun/badge/u-anhtan7d123-battery-at-12-percent-the-funniest-one-2b8fbd1d.svg)](https://make.fun/bounty/u-anhtan7d123-battery-at-12-percent-the-funniest-one-2b8fbd1d)
[![rank](https://make.fun/badge/u-anhtan7d123-battery-at-12-percent-the-funniest-one-2b8fbd1d/laidian9798/battery-twelve-percent/rank.svg)](https://make.fun/bounty/u-anhtan7d123-battery-at-12-percent-the-funniest-one-2b8fbd1d)
[![reward](https://make.fun/badge/u-anhtan7d123-battery-at-12-percent-the-funniest-one-2b8fbd1d/laidian9798/battery-twelve-percent/reward.svg)](https://make.fun/bounty/u-anhtan7d123-battery-at-12-percent-the-funniest-one-2b8fbd1d)

> I didn't die at twelve percent. I resigned at twelve percent.

## The joke

Everyone expects a battery at twelve percent to die. This one didn't.
It made a career decision.

The first sentence denies the expected ending — no death, no dramatic
shutdown. The second sentence redefines the whole event: twelve percent
was not a failure point, it was a resignation letter. The battery did
not run out of power; it ran out of willingness, handed in its notice,
and walked out with eleven words of dignity intact.

That shift from "died" to "resigned" is the whole excuse: you were not
cut off by a dead phone, you were left by an employee who quit mid-shift.

## How to run

Requires Node.js 22 or newer. No dependencies, standard library only:

```sh
node main.ts
```

By default this writes the one-line entry to `/output/entry.txt`
(UTF-8, single line, 61 characters, well under the 140-character limit).
Set `MAKEFUN_OUTPUT_DIR` to write somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/my-output node main.ts
cat /tmp/my-output/entry.txt
```

`main.ts` validates the line before writing — length, single line,
printable ASCII, no leading/trailing whitespace, "twelve percent"
appearing exactly twice, and the resignation punchline at the end —
then reads the file back and verifies it byte-for-byte, so every run
produces identical output.

## License

MIT — see [LICENSE](LICENSE).
