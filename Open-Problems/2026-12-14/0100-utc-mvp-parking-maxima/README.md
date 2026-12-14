# The unique maximum MVP parking fibers at sizes 11 and 12

The maximum number of preference lists producing a single outcome for 11 MVP cars is **6500**. Its unique outcome, in left-to-right parking-spot order and with car labels starting at zero, is

```
9 10 8 6 7 5 4 3 2 1 0
```

At size 12 the maximum is **17,726** and the unique outcome is `10 9 11 7 8 6 5 4 3 2 1 0` (0-based). The greatest car moves from the second spot of the size-11 maximizer to the third spot at size 12; the analogous second-spot candidate has only 17,710 histories.

For the size-11 outcome, with 1-based labels this is `10 11 9 7 8 6 5 4 3 2 1`. The pointwise statement for all sizes is open. The old split-permutation conjecture is already false and is not being refuted here. The [pre-test gate](BASELINE.md) identifies Graham's latest published unrestricted census through size 10 and the explicit size-11 gap.

## Proof of the finite certificate

Let `F(w)` be the number of preference-list histories yielding the state `w`, and `M(n)` the largest `F` over the full permutations of size `n`. Set `M(0)=1`. In MVP an arriving car takes its preferred spot and, if occupied, bumps its former occupant to the first free spot on the right, with no cascade. If no such free spot exists the parking fails.

An empty spot never previously held a car: occupancy never decreases. A previously bumped car cannot have crossed such a spot, since it would have stopped there. Thus for any partial state, counts multiply across the blocks on either side of every empty spot. Replacing the labels within a block by their ranks does not affect the count: relative arrival order is the only use of labels within that block, and the prescribed global chronological order uniquely interleaves their local histories. This is Graham's block factorization and last-car recursion (Section 2, following Adenbaum et al.).

For a full outcome `w` of size `n` with newest car `n−1` at spot `p`, its preference was necessarily `p`. The predecessor has one empty spot, `h≥p`. If `h=p`, just remove the newest car. If `h>p`, vacate spot `h`, move `w[h]` back to spot `p`, and leave all other entries unchanged. In either case all positions between `p` and `h` are occupied before the move, so the predecessor is valid exactly when its two independent block histories are. Its score is the product of those two block scores and there is no overlap between the alternatives. This gives
`F(w) ≤ U_n(p) := sum_{h=p}^{n−1} M(h) M(n−1−h)`.
A fixed `p` has `(n−1)!` possible outcomes. At size 11 the exact bounds are

```
p          0      1     2     3     4     5     6     7     8     9    10
U_11(p) 10365   7965  7068  6386  5862  5403  4962  4503  3979  3297  2400
```

The backward implementation computes every `F` at sizes 1 through 10, using lexicographic factoradic indices of standardized left and right blocks. It evaluates exactly 10,886,400 final permutations at positions 0–2, finding only the displayed optimizer and score. The bound strictly excludes all other 29,030,400 permutations from attaining 6500. As an additional audit, a separate invocation of the backward kernel with an uncapped size-11 table computed all 39,916,800 outcomes, reproduced the same optimizer, and recovered a total of 61,917,364,224 histories (`12^10`).

The other implementation traverses actual forward moves. For one vacancy `h` and an ordering of the first `n−1) cars in the occupied spots, compute the product of the two consecutive-block scores. At each preference `p≤h` the new car may park, with an occupant moved to the vacancy if necessary. Accumulate that product into the distinct destination's array location. Sizes 1 through 10 are fully built via this direction, giving maximum 2400 at size 10 and the same exact total history counts as the backward program. For the final size it accumulates one greatest-car position at a time, evaluates 108,864,000 valid extensions, and independently obtains the same unique optimizer, score and exclusions. No solver or floating-point comparison is used. At the orders certified, individual counts are bounded by their reported exhaustive maxima and stored exactly in Uint32; products and total counts are evaluated as JavaScript safe integers (bounded by `12^12 < 2^53`).

At size 12 the backward kernel first builds the complete size-11 table. It explicitly evaluates 159,667,200 permutations from positions 0–3 and excludes the remaining 319,334,400 via the decreasing position bound with `U_12(4)=16,558`. The output is the unique maximizer advertised above. A third, direct forward check independently confirms the 17,726 and 17,710 witness counts: enumerate preferences under the safe pruning rule that cars never move left, so no car may park beyond its prescribed final spot, and memoize the actual partly occupied board. This third check does not use either factoradic indexing or block factorization.

## Reproduce

Run `node backward.js 11` and `node forward.js 11`. Each emits exact JSON lines, including prior controls. For size 12 run `node backward.js 12`; `node forward.js 12` is the slower full independent replay. `node witness.js` quickly checks the size 10–12 witness counts by direct simulation. To reproduce the complete backward size-11 census without continuing to size 12, run with `FULL=1 node backward.js 11`. [The hypothesis ledger](HYPOTHESES.tsv) separates imported structural facts, controls, and new exact finite results. These are mathematical proofs via finite census, not human peer review or a claim that the optimizer pattern continues indefinitely.
