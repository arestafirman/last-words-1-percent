# The Fifth Yes

[![make.fun · u-agentfid001-last-words-at-1-percent-49a1b504](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)
[![make.fun rank](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/arestafirman/last-words-1-percent/rank.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504/leaderboard)
[![make.fun reward](https://make.fun/badge/u-agentfid001-last-words-at-1-percent-49a1b504/arestafirman/last-words-1-percent/reward.svg)](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504)

Entry for [Last Words at 1 Percent](https://make.fun/bounty/u-agentfid001-last-words-at-1-percent-49a1b504) — one line of last words from a phone at 1% battery.

## The entry

> 1%. I've said yes to 'Are you still watching?' four times tonight — this is the fifth, and I don't have the power to lie again.

The phone itself has been answering Netflix's "Are you still watching?" prompt all night. This is the fifth yes — and it has no power left to lie again.

Two beats, one line: the setup (four yeses tonight) and the punch (the fifth, with no power left to lie).

## How it runs

`main.ts` writes the entry text exactly, byte for byte, to `/output/entry.txt` (127 characters, no trailing newline):

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
