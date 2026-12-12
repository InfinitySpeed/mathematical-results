# Distinct subset sums: rigidity near the eleven-element Conway–Guy set

**Result.** Keep at least six entries of the standard eleven-element Conway–Guy set
`{285,433,510,550,570,581,587,590,592,593,594}`. Among sum-distinct eleven-element sets in this neighborhood with maximum at most 594, the seed is the only one. Consequently any global improvement must replace **at least six** entries. This advances the published three-replacement exclusion to five in this scoped neighborhood; it does not change the global interval 526–594.

With **exactly seven** seed entries retained, the smallest possible maximum of a nonseed set is **595**, attained uniquely by
`{285,433,511,550,570,581,588,589,590,592,595}`.
Up to maximum 718 there are exactly three such sets. The other two have maximum exactly 718 and are the live companion repository's known height-718 controls. The new witness below 718 does not contradict its exact-height theorem. See [the dated literature gate](STATE-OF-THE-ART.md) for precise comparisons. Priority was not established.

## Finite proof method

For a fixed core P of retained seed entries, define D(P) as the set of all signed sums with coefficients in {−1,0,1}; it is symmetric and includes zero. If P is sum-distinct, adjoining positive x preserves that property exactly when x is absent from D(P). Also D(P∪{x}) = D(P) ∪ (D(P)+x) ∪ (D(P)−x). Thus if x<y are individually allowed, the pair is allowed exactly when neither y−x nor y+x was already in D(P). Start from each choice of seed core and extend in increasing order with entries strictly outside the seed. Every set at that exact overlap occurs once. The seed itself has 2,048 distinct sums by direct enumeration.

- Exactly four replacements, cap 718: all 330 cores, 3 completions. No completion at cap 594. The three witnesses are independently verified by explicit subset-sum lists.
- Exactly five replacements, cap 594: all 462 cores, 0 completions.
- A separate cap-717 exploratory search with five replacements found valid higher witnesses. An incomplete exploratory scan cannot be used to claim the exact threshold at this overlap. The certified exclusion stops at 594.

The C++ programs pack signed differences in two different layouts: only nonnegative differences with reflected shifts, versus the full signed band with an explicit origin. [Replay](verification/replay.sh) compares all per-core totals and verifies each displayed witness. No randomized pruning or floating point enters the proof.

## Fifty adaptive hypotheses

Each row asks whether a **particular primitive ratio pattern of four replacements**, with arbitrary positive integer dilation and one further free replacement, has any completion up to 717 when exactly six seed entries are retained. The 50 ratios are distinct structural templates, not 50 unrelated proof strategies. They do not exhaust all five-replacement models. [Full test ledger](hypotheses.csv) records the filter survival and proof outcome for each.

| Round | Change following the previous result | Exact core/scale pairs | Four-block survivors | Completions |
| --- | --- | ---: | ---: | ---: |
| 1 | Start with small signed-difference sets and small maximum coefficient | 389004 | 6198 | 0 |
| 2 | Change coordinates closest to previous highest-survival shapes | 299838 | 2048 | 0 |
| 3 | Prefer the widest shapes around the surviving motifs | 161700 | 194 | 0 |
| 4 | Prefer motifs without a unit coefficient after wide shapes collapsed | 271194 | 1204 | 0 |
| 5 | Balance closeness to the best survivors with fewer forbidden differences | 309078 | 1109 | 0 |

For a template R disjoint from the core, the union is sum-distinct iff R is internally sum-distinct and every nonzero signed sum of R avoids D(P). The experiment checks these relations with a direct signed-sum set, checks the same unions by explicit subset-sum bitsets, and compares again when testing each free entry. All 50 scoped hypotheses were refuted, and partial survival was not counted as a solution. The 1,430,814 core/scale pairs are configurations, not hypotheses.

The global f(11) remains open in the consulted sources. Beyond this pass, unconditional work should target candidates containing at most five seed entries rather than repeating the closed overlaps.
