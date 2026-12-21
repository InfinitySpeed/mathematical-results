# Subcubic trees in the isolation game

[Pre-test literature gate](STATE-OF-THE-ART.md). The general 3/7 conjectures are already refuted. This folder does not propose a new unrestricted bound.

## Exact finite census

For every order 3 through **19**, the following are exact maxima across all unlabeled trees of maximum degree at most three. Dominator-start (D) and Staller-start (S) may have different maximizing trees.

| Order | Trees | D | S |
|---:|---:|---:|---:|
| 3 | 1 | 1 | 1 |
| 4 | 2 | 1 | 2 |
| 5 | 2 | 1 | 2 |
| 6 | 4 | 2 | 2 |
| 7 | 6 | 3 | 3 |
| 8 | 11 | 3 | 4 |
| 9 | 18 | 3 | 4 |
| 10 | 37 | 4 | 4 |
| 11 | 66 | 4 | 5 |
| 12 | 135 | 5 | 5 |
| 13 | 265 | 5 | 6 |
| 14 | 552 | 6 | 6 |
| 15 | 1132 | 6 | 7 |
| 16 | 2410 | 6 | 7 |
| 17 | 5098 | 7 | 7 |
| 18 | 11020 | 7 | 8 |
| 19 | 23846 | 8 | 8 |

Over 44,605 trees the numbers of exceptions to D ≤ floor(3n/7), D ≤ ceil(3n/7), S ≤ ceil(3n/7) are **0, 0, 0**. These are finite statements only. The first-player values never differed by more than one, as already known in general. No case of S < D was found in the census; this is not a general assertion.

Deleting a leaf from a subcubic tree always leaves a subcubic tree. Inductively attach a new leaf at each vertex of degree at most two and deduplicate by the lexicographically least rooted AHU parentheses form at its tree centers. The resulting counts match the published [unlabeled maximum-degree-three sequence A000672](https://oeis.org/A000672). Minimax enumerates every legal move; in one recurrence a state is the set of surviving edges, and in the other it is the set of their endpoints with the induced graph, removing isolated vertices at every step. Both recurrences agree on all 1099 nontrivial census trees of orders 3–14. The witness list includes a maximizing tree for both conventions at every order.

## Tests beyond the census

Comb, alternating comb, spider and double-spider tests (parameter choices, not necessarily different isomorphism types): comb 32, spider 164, alternating-comb 82, double-spider 372. These tests are not exhaustive outside the stated census, and none violated the unrounded D bound or the rounded S bound.

For each eligible automorphism orbit of attachment vertices of degree 1 or 2 in a subcubic base tree of order 3–11, append k new vertices in a pendant path. Finite changes are listed separately by who starts.

| k | Rooted attachments | D difference | S difference |
|---:|---:|---:|---:|
| 1 | 847 | 0–1 | 0–1 |
| 2 | 847 | 0–2 | 0–2 |
| 3 | 847 | 0–2 | 0–2 |
| 4 | 847 | 1–2 | 1–2 |
| 5 | 847 | 1–2 | 1–2 |
| 6 | 847 | 2–3 | 2–3 |
| 7 | 847 | 2–4 | 2–4 |

The tempting upper estimate “a five-vertex pendant path always costs at most two moves” survives this test only. Its direct seven-vertex analogue with cost at most three is false for both starters; [the recorded witnesses](witnesses.json) give an increase of four. In contrast, [nondecrease under arbitrary bridge attachment](BRIDGE-ATTACHMENT.md) is a direct all-order consequence of continuation and dominated moves.

Run `node replay.js`. For the full census, allow a few minutes. The primary numerical conclusion is the exact finite table, not a global closure. No priority claim is made.
