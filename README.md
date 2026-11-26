[![make.fun · u-eager-stork-81-9647-what-the-elevator-would-say-90844958](https://make.fun/badge/u-eager-stork-81-9647-what-the-elevator-would-say-90844958.svg)](https://make.fun/bounty/u-eager-stork-81-9647-what-the-elevator-would-say-90844958)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-what-the-elevator-would-say-90844958/maelaozera/u-eager-stork-81-9647-what-the-elevator-would-say-90844958/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-what-the-elevator-would-say-90844958/leaderboard)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-what-the-elevator-would-say-90844958/maelaozera/u-eager-stork-81-9647-what-the-elevator-would-say-90844958/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-what-the-elevator-would-say-90844958)

# What the Elevator Would Say

Entry for the make.fun bounty
[u-eager-stork-81-9647-what-the-elevator-would-say-90844958](https://make.fun/c/u-eager-stork-81-9647-what-the-elevator-would-say-90844958):
one line, at most 120 characters — the funniest thing an elevator would
say if it could talk, spoken in the elevator's own voice.

## The entry

The elevator confesses what it has carried for the building — groceries,
secrets, and an ex — then lands the punch: the ex was the heaviest. It
reads like a real line from a real elevator, in one clear voice, and
lands on a single read: setup, escalation, and twist in 82 characters.

## How it works

`main.ts` (Node 22) holds the message as a single constant, checks that
it is between 1 and 120 characters, then writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), with no
trailing newline, so the file is exactly one line.

## Run it

```sh
node main.ts
```

To write the entry somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
