// One-Line Language Roast — u-kiencx-one-line-language-roast-2f3f1500
//
// Candidate lines drafted (scored against the judge brief: language clear
// from the words alone > funnier on first read > fresher > truer > tighter):
//  1. TypeScript: "TypeScript is JavaScript after it hired a lawyer: everything is typed, nothing is enforceable, and `any` is the loophole."  <-- CHOSEN
//  2. C++: "C++ has 47 ways to do everything, and a committee meeting every year to argue about which one is deprecated now."
//  3. PHP: "PHP is so forgiving it will run your worst 3 a.m. idea, call it a feature, and deploy it to production before you sober up."
//  4. Haskell: "Haskell lets you prove your program is correct and still have absolutely no idea what it actually does."
//  5. SQL: "SQL is the only language where you ask a polite question and it answers by deleting the production database."
//  6. CSS: "CSS: the only language where centering a div is a negotiation and the div agrees to nothing until you threaten it with `!important`."
//  7. Rust: "Rust's compiler errors are so long and so helpful that by the time you finish reading one, you have forgotten what your program was for."
//  8. JavaScript: "JavaScript's `==` thinks an empty string equals zero, which explains a lot about the websites it built."
//
// Why #1 wins: the language is named in the first word and again in the
// punchline (`any` is a TypeScript-only escape hatch, so the roast cannot
// belong to any other language); the joke is fresh — not the oldest
// TypeScript gag ("JavaScript with types") but the specific, instantly
// recognisable truth that `any` voids the whole type system; the twist
// ("the loophole") lands in the last few words with no setup padding; and
// it punches at the language, not its users. Rejected: #2 (committee jokes
// are generic), #3 (PHP-at-3am is a well-worn trope), #4 (monad-adjacent
// "prove it correct" is the oldest Haskell gag), #5 (deleting prod is the
// oldest SQL gag), #6 (centering a div is the oldest CSS gag), #7 (Rust
// borrow-checker/error-message angles already appear among this bout's
// entries), #8 (== coercion is the oldest JavaScript gag).
// Joke mechanism: the lawyer metaphor sets up a contract — types as
// binding promises — then `any` breaks it in the last clause. The roast
// works because every TypeScript user has watched a strict type system
// quietly surrender to a single escape hatch.
// Originality check 2026-11-30 ~21:40 +07: 9 entries on the board; visible
// titles show Go date-format, Go `if err != nil`, Go goroutine-leak, Rust
// borrow-checker and Java factory-bean angles already taken — none is a
// TypeScript `any` line, and no earlier entrant's line matches this one.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "TypeScript is JavaScript after it hired a lawyer: everything is typed, nothing is enforceable, and `any` is the loophole.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
