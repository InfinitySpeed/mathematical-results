# Four adaptive rounds and scoped hypothesis ledger

The durable scope is the open size-six question and the still-uncomputed size-seven compression problem for the two published minimal-size examples. The count below does not treat the number of enumerated matchings, independent checks, or individual list permutations as independent hypotheses.

1. Deletion extension: for each distinct deleted-agent tuple in each source, test whether the retained instance is solvable under all arbitrary replacements of one list. All 686 such scoped propositions are certified. They overlap mathematically and use one exact cover method; we do not regard them as 686 unrelated theories.
2. Nonadaptive robustness: test whether a single matching can be used without knowing the replacement lists, for uncertainty sets of one, two, three or four retained agents. These are four increasingly strong scoped hypotheses. All four fail in general even on the deletion family; the exact scope/counts are in `ROBUSTNESS.md`. Full adaptive two-list completeness is unresolved.
3. Direct bounded hunt: try adjacent moves only, stable-witness targeted single-list moves, targeted two-list moves, and a distinct targeted restart. No size-six obstruction; minimum counts are in `ROBUSTNESS.md`. The top-pair bounded search was interrupted and is not included in the certified coverage.
4. Prefix compression: test the row-by-row lower necessities, test the residual finite clauses, then prove exact optimum 105 for each example. The concrete independent lower witnesses appear below.

## Compact row-level hypothesis record for the prefix round

| Example | Mutable row id | Required minimum prefix length | Unique-blocker witness matching id |
|---|---:|---:|---:|
| I | 0 | 5 | 7864032 |
| I | 1 | 6 | 4235172 |
| I | 2 | 5 | 10886528 |
| I | 3 | 4 | 3822008 |
| I | 4 | 6 | 11765646 |
| I | 5 | 5 | 3792008 |
| I | 6 | 5 | 3807131 |
| I | 7 | 5 | 11491320 |
| I | 8 | 5 | 3792488 |
| I | 9 | 5 | 11055129 |
| I | 10 | 4 | 12702600 |
| I | 11 | 6 | 12746361 |
| I | 12 | 6 | 13351161 |
| I | 13 | 3 | 3792008 |
| I | 14 | 4 | 3630240 |
| I | 15 | 5 | 3781686 |
| I | 16 | 4 | 4839120 |
| I | 17 | 6 | 3847459 |
| I | 18 | 5 | 3629688 |
| I | 19 | 5 | 3807131 |
| I | 20 | 2 | 5444046 |
| J | 0 | 6 | 1452964 |
| J | 1 | 5 | 4249659 |
| J | 2 | 5 | 5971356 |
| J | 3 | 5 | 7985064 |
| J | 4 | 6 | 9391206 |
| J | 5 | 5 | 3791288 |
| J | 6 | 4 | 3629694 |
| J | 7 | 5 | 7904426 |
| J | 8 | 4 | 4840086 |
| J | 9 | 6 | 9354488 |
| J | 10 | 5 | 4839240 |
| J | 11 | 6 | 5444046 |
| J | 12 | 3 | 5605524 |
| J | 13 | 5 | 9315612 |
| J | 14 | 4 | 7259040 |
| J | 15 | 5 | 7380360 |
| J | 16 | 5 | 4839120 |
| J | 17 | 6 | 9682789 |
| J | 18 | 5 | 3629694 |
| J | 19 | 5 | 5605524 |
| J | 20 | 3 | 9354488 |

The five distinct residual I7 clauses and four second-profile clauses in [PROOF.md](PROOF.md) were independently validated. Taken together, this is 42 individually witnessed row minima and nine distinct residual obstruction assertions, plus two exact optimum targets. None of these exact prefix results implies any bound across all potential original size-seven profiles.
