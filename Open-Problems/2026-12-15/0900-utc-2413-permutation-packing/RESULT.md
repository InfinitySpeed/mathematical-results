# Six exact finite maxima for the permutation pattern 2413

**Computer-assisted result.** With the definition in the [dated baseline](README.md), the first six lengths after the public catalogue's order 15 are:

| Length | Exact maximum | Maximizers up to rotation of the permutation plot |
|---:|---:|---:|
| 16 | 283 | 6 |
| 17 | 355 | 40 |
| 18 | 451 | 10 |
| 19 | 558 | 48 |
| 20 | 691 | 6 |
| 21 | 835 | 288 |

Explicit maximizers, and the complete lists of rotation representatives, are in [frontiers.json](verification/frontiers.json) (zero-based ranks). Upper bounds come from a complete threshold search, not an optimization run. Two independent exact scoring replays cover all six endpoints; the literal bit-mask scorer was completed at orders 16–20 and the one-role rotational scorer independently completed order 21. There is no claim of an improved asymptotic packing density, priority, or a peer-reviewed proof.

**Non-nesting.** Every one-point extension of every length-20 maximizer has at most 832 occurrences (sharp), although the length-21 optimum is 835. Every one-point extension of a length-21 maximizer has at most 1007 (sharp), beaten by the explicit length-22 witness with 1009 in the fixture. Even allowing *two* insertions into any length-20 maximizer gives only 1006 at length 22 (sharp; 1,574 intermediate rotation classes, 761,816 tested second insertions). Thus neither the 20- nor the 21-point optimal class can be the starting subpermutation of a 22-point optimum. Averaging one deletion gives M(22) ≤ 1020; attaining 1020 would force a 21-point parent with at least ceil(18×1020/22)=835, contradicting the extension bound. The present finite interval is **1009 ≤ M(22) ≤ 1019**, not an exact result.

## Proof of search coverage

1. Any four-point occurrence survives all but four of the single deletions, so among the m deletions of a permutation of length m and score at least L there is one with score at least ceil((m-4)L/m). Start at the target (n,L=the witness score), and recursively compute the thresholds backward to length 4. The only possible length-4 seed of positive score is 2413.
2. Run the recursion forward. For each survivor, insert a point in every position and every gap of the ordered values (independent choices, with normalization of the other values). Keep every permutation meeting the next threshold. Inductively every permutation above the final target is represented: its high-scoring parent is represented, and its location and rank are among the tested insertions.
3. For efficiency we identify geometric quarter-turns of the plot. A quarter-turn preserves order type 2413, and commutes with deletion and insertion up to the corresponding choice of position and value. Therefore every child orbit with a retained parent orbit is represented. Canonicalization uses the least of the four normalized permutations.
4. The fast scorer adds the number of copies using an inserted point to the parent's score. For any fixed triple of old points, compare its relative order to the four possibilities obtained by deleting one role from 2413. The possible old order types are 312, 213, 132, 231, distinct. Each describes a rectangle of allowed position and value gaps; sum the rectangle indicator arrays by two-dimensional differences. The independent scorer does **not** use triples plus gap rectangles: it computes every child's total, using the literal condition p[k] < p[i] < p[l] < p[j] for i<j<k<l, with value and position bit masks only to batch the last point. For the largest order an additional independent scorer computes only copies where the inserted point is first in position by cumulative suffix scans of old 312 triples, then uses the four quarter-turns to count each inserted-point role once. Its complete frontier agrees at every level with the four-case rectangle search. Complete frontiers include counts before and after canonicalization at every layer.
5. The nesting results exhaust all insertions into the complete optimal parent lists, so they are not dependent on a favorable witness. Extremal-orbit scores and independent literal insertion controls are in the fixture and verification scripts. All these witnesses are permutations of the full appropriate rank set.

## Reproduction

In the pattern folder run `bash verification/replay.sh` (C++20 and Node.js). Orders 19–21 are resource-intensive; order 21 alone explores 4,634,554,065 insertion slots per full replay, and the largest layer has over four million canonical states. No timeout or cap exit was used as a proof. Results are based only on deterministic integer computations.

For scope, see the [baseline](README.md), the [hypothesis ledger](hypotheses.md) and [adaptive iteration summary](iterations/README.md).
