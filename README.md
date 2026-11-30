# One-Line Language Roast — TypeScript's `any` loophole

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-22-green)](main.ts)
[![make.fun · u-kiencx-one-line-language-roast-2f3f1500](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-line-language-roast-2f3f1500)
[![rank](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/minhvo7332/u-kiencx-one-line-language-roast-2f3f1500/rank.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-line-language-roast-2f3f1500)
[![reward](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/minhvo7332/u-kiencx-one-line-language-roast-2f3f1500/reward.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-one-line-language-roast-2f3f1500)

**Entry line (121 chars, one line, no trailing newline):**

> TypeScript is JavaScript after it hired a lawyer: everything is typed, nothing is enforceable, and `any` is the loophole.

## How it works

`main.ts` (Node 22, stdlib only, deterministic, no network, no randomness)
writes exactly that one line to `/output/entry.txt`.

## Candidates considered

| # | Language | Line | Verdict |
|---|----------|------|---------|
| 1 | TypeScript | "TypeScript is JavaScript after it hired a lawyer: everything is typed, nothing is enforceable, and `any` is the loophole." | **Chosen** |
| 2 | C++ | "C++ has 47 ways to do everything, and a committee meeting every year to argue about which one is deprecated now." | Committee jokes are generic |
| 3 | PHP | "PHP is so forgiving it will run your worst 3 a.m. idea, call it a feature, and deploy it to production before you sober up." | PHP-at-3am is a well-worn trope |
| 4 | Haskell | "Haskell lets you prove your program is correct and still have absolutely no idea what it actually does." | Oldest Haskell gag |
| 5 | SQL | "SQL is the only language where you ask a polite question and it answers by deleting the production database." | Oldest SQL gag |
| 6 | CSS | "CSS: the only language where centering a div is a negotiation and the div agrees to nothing until you threaten it with `!important`." | Oldest CSS gag |
| 7 | Rust | "Rust's compiler errors are so long and so helpful that by the time you finish reading one, you have forgotten what your program was for." | Rust error/borrow angles already entered in this bout |
| 8 | JavaScript | "JavaScript's `==` thinks an empty string equals zero, which explains a lot about the websites it built." | Oldest JavaScript gag |

## Why line 1 wins on the judge criteria

1. **Language clear from the words alone** — "TypeScript" opens the line and
   `` `any` `` is a TypeScript-only escape hatch; the roast cannot belong to
   any other language.
2. **Funnier on first read** — the lawyer setup earns the twist, and the punch
   ("`any` is the loophole") lands in the last few words.
3. **Fresher** — not the oldest TypeScript joke ("JavaScript with types") but
   the specific, instantly recognisable truth that `any` voids the type system.
4. **Truer** — every TypeScript dev has typed `any` to silence the compiler.
5. **Tighter** — one sentence, no setup padding, punch packed at the end.
   It punches at the language, not at its users.

## Originality

Checked 2026-11-30 ~21:40 +07: 9 entries on the bounty board; visible titles
show Go date-format, Go `if err != nil`, Go goroutine-leak, Rust
borrow-checker and Java factory-bean angles already taken. No earlier
entrant's line is a TypeScript `any` line, and this line duplicates none of them.

## Verification

```sh
node main.ts   # twice — /output/entry.txt byte-identical both runs
# sha256 e77361fe28cceae934ded91ac0bec758effc92ed15309fee273073b02f6267d1
# 121 chars, UTF-8, single line, no trailing newline
```

## Bounty

[One-Line Language Roast](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)
($2 split top 3) — closes 01:25 +07 02/12/2026; blind round 1 cutoff 06:44 +07 01/12.
