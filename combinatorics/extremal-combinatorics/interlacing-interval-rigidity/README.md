# Which bottom orders are rigid under interval containment?

This dossier addresses an obstruction to the alternation program in [Newman's December 9 preprint](https://hexagonmath.org/2612.00914v1), Conjecture 1.1 and Proposition 3.1. In an interlacing triangle or strip, each entry above the bottom is strictly between its two children. Reordering the bottom labels and enlarging all the corresponding intervals preserves every upper filling; the published local comparisons use this transformation.

## Exact all-size theorem

Fix any ascent–descent word of length at least two. The following are equivalent:

1. There is an order of its bottom labels such that no distinct permutation of the same labels enlarges or keeps **all** adjacent intervals at their original positions.
2. The first two symbols differ, the last two symbols differ, and the word has no three equal consecutive symbols.

Thus the surviving words of the published local comparisons are exactly the words at which a universal bottom-permutation argument based on pointwise interval containment can stop. This is stronger than exhibiting an obstruction for one word. It does not rule out transformations of the upper rows, integrated comparisons, or discrete reorderings tailored to a given upper filling. It does not prove or disprove the alternation conjecture.

### Proof

Write the original bottom row as `a=(a_1,...,a_n)` and the reordered row as `b`. For every real threshold not equal to a label, an adjacent pair that straddles it in `a` must still straddle it in `b`.

Suppose the word satisfies condition 2. Assign the lowest labels to all strict interior minima, the highest labels to all strict interior maxima, and the remaining labels to the two endpoints and all other interior positions. Any such assignment is compatible with the word: the only interior positions that are not extrema occur singly between two extrema, and each endpoint is next to an extremum.

Read the assigned minima upward by rank. At the threshold just after the next minimum is included, the two incident edges in the old order cross the threshold. None of the previously fixed lower labels is at any of those three positions: the old center is this new minimum and its old two neighbors lie above it. The only new lower label must therefore occupy the unique position incident to both edges, its original position. Induction pins every minimum. Reading the maxima downward by rank gives the same conclusion for all maxima.

A remaining nonextremal interior position is between its two fixed extremal neighbors and its old value lies strictly between them. Containment for its left and right intervals then gives opposite weak inequalities on its new value, pinning it too.

Only the endpoints remain. Each endpoint has one bound from containment: the new value is at most the old one if the old endpoint is below its neighbor and at least the old one if above. If both bounds point the same way, swapping distinct endpoints cannot satisfy both. If they point in opposite directions, choose the two endpoint labels before the construction so that the endpoint with an upper bound gets the smaller of the two. Swapping again fails. The row is rigid.

Conversely, a repeated pair at the left end means that the first three entries increase or decrease. Swap the first two. The first interval stays the same, the second strictly enlarges and all others are unchanged. At the right end use the reflected move. An internal run of three equal signs gives four monotone entries; swapping the two central entries fixes the central interval and strictly enlarges the two surrounding intervals. These are the local moves of Newman’s Proposition 3.1, and they show that no arrangement with a non-survivor word is rigid.

If there are l interior minima, u interior maxima, and q other interior positions, the construction supplies at least `l! u! (q+2)!/2` distinct rigid permutations, with the division by two unnecessary when both endpoint bounds point the same way. Continuous bottom rows realizing these orders admit upper fillings at every allowable height by recursively choosing entries in open intervals avoiding all previously used values, and ranking then gives discrete labelled strips.

### Why the scope matters

The obstruction applies to any composition of bottom-interval enlargements, even if it involves arbitrary nonlocal permutations. For continuously variable upper entries, any `b` chosen from the bottom row alone that must work for **every** old upper filling must indeed contain all the intervals: otherwise put the offending second-row entry in an open part of the lost interval, then complete the strip. This does not prohibit injections that inspect and change an upper row, nor does it say that every particular integer-labelled completion with this bottom order is individually immovable.

Finite controls separately enumerate **13,528** constructed rigid orders through width 20 and **142,548,918** visits in an exact subset/permutation comparison search. A separate bipartite-matching pilot found no new universal source-to-target substitutions beyond compositions of the known moves in the tested window lengths (23,624 ordered pairs after complement and known-move pruning). The analytic theorem is not merely an extrapolation from these checks.

## Verified strip counts and a stricter limitation

[Exact strip counts](STRIP-COUNTS.md) establish alternation at height five through width ten and show that the published width-nine suffix-repair failure is already present with only eight rows. Neither result resolves the full conjecture. See the [dated literature gate](STATE-OF-THE-ART.md) and [hypothesis ledger](HYPOTHESES.md).
