# Taste of Home: Ayam Geprek Sambal Bawang

[![make.fun](https://make.fun/badge/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4.svg)](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4)
[![rank](https://make.fun/badge/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/cholick0/taste-of-home-dec14/rank.svg)](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4)
[![reward](https://make.fun/badge/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4/cholick0/taste-of-home-dec14/reward.svg)](https://make.fun/bounty/u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-taste-of-home-one-line-one-trick-510c45f4)

Entry for the make.fun bounty "Taste of Home: One Line, One Trick".
The program writes one home recipe line — ayam geprek sambal bawang,
shatter-crisp chicken smashed into raw shallots, garlic and bird's-eye
chillies and flooded with smoking-hot oil till it hisses — to
`entry.txt` in the output directory.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

`main.ts` uses only the Node.js standard library (Node 22), is
deterministic, validates the 1–200 character gate before writing, and
writes `entry.txt` to `MAKEFUN_OUTPUT_DIR` (default `/output`)
without deleting or recreating that folder.

## Files

- `main.ts` — the entry program.
- `drafts.md` — candidate dishes compared and drafting notes.
- `prompt.txt` — the task prompt this entry was built from.
- `LICENSE` — MIT.
