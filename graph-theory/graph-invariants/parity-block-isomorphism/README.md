# Color-preserving isomorphism with sparse errors around parity blocks

11:45 UTC bounded pass, lane #4. Two scoped hypotheses: polynomial recognition and isomorphism for the class below (proved), and uniqueness even at the 4d square boundary (refuted). The 937,216 finite calculations are replay controls, not hypotheses. No priority claim, no general graph-isomorphism result.

## Theorem

Fix a nonnegative integer d. Consider graphs with named vertex colors. Call an original class large if its size exceeds 4d. Within each large class require that every vertex has at most 4d neighbors or at most 4d nonneighbors in that class (excluding itself). For each pair of distinct large classes, require its rectangular adjacency matrix to equal an endpoint parity matrix B[i,j] = r[i] XOR c[j], with a Boolean error matrix E whose row and column sums are each at most d. Edges incident to smaller original classes are unrestricted. Membership is recognizable in polynomial time, and color-preserving isomorphism on this class is decidable in polynomial time, without supplying the decompositions.

In fact the rectangular recognition proof only needs width m > 4d and height n > 2d, or the transposed condition.

## Recognition and exact recovery

For row i compare its Hamming distance to row 0. If r[i] = r[0], the observed rows differ in at most 2d entries. Otherwise the baseline rows differ everywhere and the observed rows differ in at least m-2d > 2d positions. Thus identify r[i] XOR r[0] uniquely with one threshold. XOR those row bits into the observed matrix. Every column now agrees with c[j] XOR r[0] except in at most d rows. Its strict majority therefore recovers that bit. Construct B and verify both degree bounds for E = A XOR B. If validation fails no allowed B exists. This also proves uniqueness of B; the particular labels r and c are unique up to flipping both (for a nonempty rectangle). Recognition is independent of the arbitrary anchor row.

## Reduction to an established theorem

Keep the named original classes. Leave within-class adjacency and all edges involving small original classes unchanged. For each unordered pair of large colors, replace its original block by E and introduce a unique new color class of two selector vertices, one for each parity bit. Connect every vertex in each participating original class to the selector holding its bit. Ignore all other selector edges. The joint flip just swaps the two equally colored selectors. An original color-preserving isomorphism preserves the unique baseline and residual; it extends to the new graph by mapping each selector pair consistently. Conversely, from the transformed graph recover the original block by toggling the residual edge if and only if its endpoints point to different selectors in that pair. The two isomorphism decisions coincide. The transformed graph has O(n²) vertices and can be constructed in polynomial time.

For d=0 use parameter max(2,4d), and in general use the same parameter k=max(2,4d): delete all classes of size at most k before checking generalized color valence. All selector vertices and original small classes disappear. Within each remaining original class the same previously validated local condition holds; between large classes every vertex's degree to any individual class is at most d. Thus the transformed graph meets Schweitzer's [bounded generalized color-valence theorem (STACS 2015)](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.STACS.2015.689), which supplies the polynomial-time isomorphism test. The construction is an application of this theorem, not an algorithm for unrestricted graph isomorphism. For comparison see [Babai's general quasipolynomial algorithm](https://arxiv.org/abs/1512.03547) and the [recent maximum-degree parameter preprint](https://arxiv.org/abs/2611.01399). The new input condition need not have bounded generalized color valence with the given colors: take two independent classes each of size 2t and use a balanced parity block, giving every vertex t neighbors and t nonneighbors in the other class. This example only separates the *supplied-color condition*, not what can be achieved by graph refinement in general.

## Square threshold obstruction

For d≥1 use a 4d by 4d matrix with halves of size 2d on both axes. Let B=0 and B' be 1 in the two opposite-half blocks and 0 elsewhere. Each opposite-half complete bipartite block decomposes into two d-regular parts (take cyclic shifts 0 through d-1 and d through 2d-1). Set A to one part in each block. Then it has residual degree d from both B and B'. This does not imply a complexity obstruction at size 4d; such original color classes may be retained and treated as small classes by Schweitzer's theorem.

## Replay

Run `node 70a-parity-block-replay.js`. It enumerates every distinct parity matrix and every residual matching for shapes 3×5, 4×5, and 5×5 at d=1, and verifies the explicit ambiguity construction for d=1 through 8. Expected: 17,408 + 128,256 + 791,552 = 937,216 reconstructions, plus eight constructive ambiguity controls. The proof, not sampling, gives the unrestricted-in-order statement above.


Source: [pinned research dossier](https://github.com/InfinitySpeed/mathematical-results/blob/f40967d697453e54aa2e64f607dcd7816d3ef57b/Fifteen-Open-Problems/batches/70-parity-block-isomorphism.md).
