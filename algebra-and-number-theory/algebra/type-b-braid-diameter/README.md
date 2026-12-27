# The Reiner–Roichman upper bound in type B through rank four

Write `G(w)` for the graph on reduced words of a signed permutation, edges all elementary braid moves (including generator commutations). Let `L(w)` count codimension-two flats all of whose containing reflection hyperplanes separate the fundamental chamber and its image under `w`. We certify `diam G(w) ≤ L(w)` for **every** element of type B4 and the lower ranks. The [literature review](BASELINE.md) distinguishes this small-rank upper bound from the already published sharp lower bound. No claim is made for unrestricted rank or of absolute priority.

| system | elements | words across all elements | equality diam=L | strict | largest gap |
|---|---:|---:|---:|---:|---:|
| B2 | 8 | 9 | 8 | 0 | 0 |
| B3 | 48 | 209 | 40 | 8 | 3 |
| B4 | 384 | 103484 | 218 | 166 | 14 |
| A4 control | 120 | 3061 | 103 | 17 | 3 |

In B4 the largest graph is the longest element `[-1,-2,-3,-4]`: 24024 words, diameter 58, L=58 (this is not the novelty). For `[1,-4,-3,-2]` the value is 13 with L=27; this is the unique largest gap 14 at rank four. For the machine-readable full table use the verifier's JSON output.

## Exact verifier

1. Any path of right-generator steps strictly increasing Coxeter length encodes a reduced word, and conversely every reduced word is formed this way. For signed permutations we compute length as the sum of ordinary inversions `i<j,w_i>w_j`, negative entries, and pairs `i<j,w_i+w_j<0`. Right multiplication toggles the first sign (generator 0) or swaps consecutive positions; type A uses only consecutive swaps and ordinary inversion length. Iterate layer by layer (first insertion order of the weak-order breadth-first search). Store words as base-n integers of known fixed length for each element. The B4 graph has no overflow or floating ambiguity: 16 digits in base 4 is <2^32, and all arithmetic uses exact integer-valued Number operations. Forward traversal regards omitted leading zeros as genuine generators by using the known length.
2. A move reverses an alternating pair of adjacent generator labels of length `m_{ab}`, where `m_{ab}=2` for nonconsecutive labels, 3 for consecutive labels away from the exceptional pair, and 4 for the type-B pair {0,1}. The archived kernel scans the numeric words. The verifier then obtains exact diameters by BFS. Each examined pivot gives exact eccentricity `e(v)`. For every other vertex `x`, its eccentricity is at most `e(v)+d(v,x)` by triangle inequality. Keep the minimum of these upper bounds for each vertex, and the maximum examined eccentricity as a lower bound. Terminate once all upper bounds are at most the lower bound. Each chosen pivot is therefore a certifying path search, and termination is guaranteed even in the worst case by choosing every vertex (the pivot's own bound is exact). An independently constructed audit is separate from the archived core verifier.
3. For hyperplanes use the positives `e_i` and `e_j±e_i` for `j>i`, with chamber point `c=(1,2,...,n)`. The endpoint has coordinate `sign(w_i)(i+1)` at position `abs(w_i)-1`. Count roots of negative evaluation as separated, and check this equals Coxeter length. For each unordered independent root pair `a,b`, the auxiliary root `z` is in their plane iff `det(Gram(a,b,z))=0`; in the verifier this is the integer-arithmetic 2×2 Schur complement identity without division. Deduplicate planes by their contained root masks, and count masks included in the separating mask. The root-span normals are exactly the hyperplanes containing the corresponding codimension-two flat. A second description, useful for auditing the count, classifies rank-two normals as: a B2 coordinate plane, a signed A2 on three coordinates, or a disjoint-support orthogonal pair not comprising two coordinate roots. This exhausts the possibilities by inspecting whether root coordinate supports meet in 0, 1 or 2 positions; type A omits short roots and positive-sum roots.

## Additivity for disconnected support

For a direct product and elements of lengths `l_i`, the exact word-graph diameter is
`sum_i diam G(w_i) + sum_{i<j} l_i l_j`.
A projected reduced word is a reduced word in each factor and the original word is a shuffle. Internal braids cost a move in one factor; external moves only swap different-factor letters. For the lower bound take pairs of words with maximally distant factor projections, and opposite factor-block orders. Every one of the `sum_{i<j}l_i l_j` cross pairs changes order, and the prescribed internal distances must also be paid. For the upper bound on any two given words choose one fixed factor-block order or its reverse; the sums of cross-commutation distances of both words to these two normal forms add to twice the number of cross pairs, so one choice costs at most that number. Perform each factor's shortest internal path in the contiguous blocks and undo the second word's chosen sorting to finish. The corresponding `L(w)` is additive with the same cross term: mixed rank-two flats have exactly two independent normals, one separated root per factor.

In a standard parabolic, reduced words use only the support generators, and all positive roots separating the endpoints lie in the parabolic subsystem, by the usual inversion-set property. A rank-two flat counted here corresponds to the entire span of two separating roots, so any other root in that span also belongs to the parabolic subsystem. In type B this also follows directly from the coordinate block realization. Thus the finite checks and product identity establish the upper bound whenever every connected component of the standard support has rank at most four, even within type B of arbitrarily high rank. This is a scoped consequence of standard parabolic reasoning, not a proof of the connected high-rank conjecture.

## Replay

Run `node verify.js`. This source replays the B2–B4 census; add `--table` for the first exact B4 data. See [attempt ledger](HYPOTHESES.tsv).
