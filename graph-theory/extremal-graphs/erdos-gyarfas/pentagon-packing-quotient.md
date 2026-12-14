# A pentagon reduction in the Erdős–Gyárfás problem

Let $G$ be finite, simple, and have no cycle whose length is a power of two. Take any packing of $t$ vertex-disjoint 5-cycles whose vertices all have degree exactly three in $G$. Form $Q$ by discarding vertices outside the packing and contracting each pentagon to a vertex. The graph $G$ need not be triangle-free. This is a structural theorem for the unrestricted problem, not a proof of the conjecture.

## 1. Every dyadic cycle of the quotient lifts to a dyadic cycle

Each selected pentagon is chordless because a chord would give a 4-cycle. Thus each pentagon vertex has exactly one exterior edge. Between two distinct pentagons there cannot be two edges. Their endpoint ports in each pentagon would be distinct; the two arcs between ports have lengths $\{1,4\}$ or $\{2,3\}$. Summing one arc from each and the two joining edges yields 4 if both pairs are adjacent, and 8 otherwise. Hence $Q$ is simple.

Fix a cycle of length $r$ in $Q$, with $r$ a power of two. Let $q$ denote the number of visited pentagons whose two ports are nonadjacent in their pentagon, and $s=r-q$ the adjacent-port count. Its possible lift lengths are exactly
\[
2r+q+3i+j,\qquad 0\le i\le s,\quad 0\le j\le q.
\]
At adjacent ports use lengths 1 or 4, and at nonadjacent ports use lengths 2 or 3. The choices use distinct pentagons, so the resulting cycles are simple.

- For $q=0$, take all short arcs to get $2r$.
- For $q\ge2$, the integer intervals $[3i,3i+q]$ leave no gaps. The lift interval $[2r+q,5r-q]$ contains $4r$.
- For $q=1$, to get $4r$ one needs $3i+j=2r-1$. Since $r$ is a power of two, $2r-1\bmod3$ is 0 or 1. Take $j$ to be that residue. The resulting integer $i$ lies in $[0,r-1]$.

Thus $Q$ is power-free.

## 2. A linear obstruction for cubic pentagon packings

If $G$ is a minimum-order counterexample to the unrestricted Erdős–Gyárfás conjecture, $Q$, and each of its subgraphs, is smaller and power-free, so $Q$ is 2-degenerate. The same applies to *any* power-free graph with $t\le40$, by [Ducoffe–Dumitru's order-40 verification](https://arxiv.org/abs/2609.28594). When $t\ge19$ in either setting, the [dense 2-degenerate bound](order-41-certified-slices/dense-degenerate-edge-cap/README.md) gives $|E(Q)|\le2t-10$.

Each selected pentagon supplies five exterior incidences. At most $2|E(Q)|$ of those incidences stay inside the packing. Consequently, writing $W$ for the vertices outside the packing,
\[
|E_G(W,V(G)\setminus W)|=5t-2|E(Q)|\ \ge\ t+20.
\]
If $G$ is cubic of order $n$, then $3(n-5t)\ge t+20$, equivalently $16t\le3n-20$. Thus in a smallest unrestricted counterexample which happens to be cubic, at most $15/16$ of its vertices can belong to such a packing once it has at least 19 blocks. This is a linear loss, not an additive correction; it does not assert that a smallest unrestricted counterexample is cubic.

In particular, a smallest unrestricted counterexample cannot have a spanning pentagon factor of cubic vertices (for any packing size, $Q$ would be 5-regular). Independently of minimality, **every cubic graph on at most 200 vertices with a spanning pentagon factor satisfies Erdős–Gyárfás**: if it were power-free then its 5-regular quotient on at most 40 vertices would be power-free, contradicting the verified baseline. This is not a general order-200 verification.

## Relation to previous work and checks

[Fang, Section 9](https://hexagonmath.org/pdf/2612.01080v1#page=20) gives the classification of cubic pentagon components and uses the same local $\{1,4\}$, $\{2,3\}$ port spectra for truncations with appropriately meeting facial cycles. [Garcia's vertex-replacement calculus](https://arxiv.org/abs/2609.04686) is prior general context. The argument here differs in requiring no embedding or special face pair: any dyadic cycle in the packed quotient suffices, and the density lemma gives the packing obstruction. No priority claim is made. In independent literal checks, all 400 choices of two pairs of cross-edge ports produced the required 4- or 8-cycle; exact addition of the internal length sets matched the lifting conclusion in all 518 cases with $r=2,4,\dots,256$ and $0\le q\le r$. The general proof is analytic.
