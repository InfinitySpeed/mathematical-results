# A witness budget for excluding 114 grids without splitting cases

12 December 2026 · InfinitySpeed · Unrefereed

Let $G$ be a hypothetical SRG(99,14,1,2), with $g$ induced rook grids and no core grid. Retain the [crossing-witness count](../BOUND-114.md), the [zero-red residual](README.md), and the [zero-red packing lemma](ZERO-RED-PACKING.md). Let $Z$ count zero-red vertices, and let $u,v,w$ count the mixed grid types 11, 12, 13. Let $F$ be the number of grid pairs meeting at a single point for which the matching between the two far squares carries all four square edges to edges. Finally, let $\mathcal P$ be the set of triangular prisms outside grids. The two triangular faces of a prism $\pi$ have grid-incidence degrees $j_\pi,k_\pi$.

Then
\[
63g+4Z+6u+7v+3w+F+
\frac34\sum_{\pi\in\mathcal P}\big[\min(2,j_\pi)+\min(2,k_\pi)\big]\le7227.
\]

Thus a direct proof that the extra terms at $g=114$ sum to more than 45 would give $g\le113$, without splitting the endpoint by red counts. This note does **not** prove that lower bound. Graphs with a core already have at most 112 grids by the earlier argument.

## Proof

Write $b=2079-9g$ for the number of squares outside grids, and let a slot be one pair of opposite sides of such a square. Let $W$ count crossing witnesses with their slot and center. Each pair of grids meeting at one point gives at least two witnesses, and gives four when included in $F$. Thus $W\ge2M+2F$ with the notation of the 114 proof.

For each slot, let $j,k$ be the degrees of the triangles on its two sides. The previous witness analysis bounds its capacity above by $2-\tfrac12[(2-j)_++(2-k)_+]$. If the two triangle tips are adjacent, those triangles form a prism. (An exterior vertex sees at most one point of a triangle.) This slot capacity is actually zero, since the tips of a crossing witness are nonadjacent. Such a prism has three square sides, all outside grids: if a side were in a grid, both tips would belong to it by uniqueness of the triangles on its edges, so the prism would be inside. Each corresponding opposite-side slot specifies the prism uniquely. Its three losses from the previous capacity are therefore exactly three copies of $\tfrac12[\min(2,j)+\min(2,k)]$. The original low-degree side loss summed over all slots is $12H_0+5H_1$. Combining and dividing by two gives
\[
 M+F+6H_0+\tfrac52H_1+
 \tfrac34\sum_{\pi\in\mathcal P}[\min(2,j_\pi)+\min(2,k_\pi)]
 \le 2b.
\]

In the earlier local charge inequality, keep the residual four at every zero-red point. Each type-11 grid uses four covering slots at 5/2 units each, and costs four units at red/red intersections, giving a net gain of six. Types 12 and 13 each use six such slots, and cost eight and twelve units respectively, giving net gains seven and three. These covering slots cannot be used twice, since a local axis pair determines its grid. The pointwise charge therefore sums to
\[
 M+6H_0+\tfrac52H_1\ge 45g-3069+4Z+6u+7v+3w.
\]
Substitution yields the stated inequality.

For example, the remaining slice with nine zero-red points and no mixed grids would have at most nine units available for the extra witness and prism terms. Four prisms whose two triangular faces each have degree at least two would by themselves exceed that allowance; their existence is not established by this argument.
