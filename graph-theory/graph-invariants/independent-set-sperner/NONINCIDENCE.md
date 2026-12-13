# Bipartite nonincidence graphs: an infinite exact-width family

Let \(R\) be a simple \(d\)-regular bipartite graph with two parts of cardinality \(m\), no 4-cycle, and \(d\ge3\). Write \(G=K_{m,m}-E(R)\) for its bipartite nonincidence graph. Set \(B_h=\binom h{\lfloor h/2\rfloor}\). Then the exact width of the independence poset of \(G\) is
\[
                        2 B_m+2m B_d.
\]
At positive ranks, the layer sizes are \(2\binom mr\), plus an additional \(md\) at \(r=2\), and plus \(2m\binom d{r-1}\) for \(3\le r\le d+1\). These assertions do not require transitivity.

**Proof.** Pure independent sets, lying on one side, form two Boolean lattices, each of width \(B_m\). A mixed independent set is a complete bipartite subgraph of \(R\) across its two sides of selection. Since \(R\) has no 4-cycle, at least one of the chosen sides consists of one vertex. Thus the mixed sets are covered by \(2m\) star families, one for each possible center. Each such family is the nonempty part of a Boolean lattice on \(d\) leaves after adjoining its center. Restricting an antichain to each family and adding gives the upper bound \(2mB_d\) on its mixed part. For \(r\ge3\), a mixed set has a unique center and therefore the stated number in rank \(r\); at \(r=2\) it has two possible centers, giving \(md\).

Take all mixed sets with exactly \(\lceil d/2\rceil\) leaves. This leaf number is at least 2, so there is no duplication; these mixed sets make an antichain of cardinality \(2mB_d\). Also take both pure layers at rank \(\lceil m/2\rceil\). Any two distinct vertices of one side of \(R\) share at most one neighbor. Counting pairs in the neighbors of all vertices on the other side gives \(m\binom d2\le\binom m2\), hence \(m\ge d(d-1)+1\). Consequently \(\lceil m/2\rceil>\lceil d/2\rceil\). A pure set of this cardinality cannot lie inside a chosen mixed set; nor can a mixed set lie in a pure set. Their union attains the upper bound. ∎

In particular, for \(d\ge4\), the graph fails the Sperner property: the pure component of rank cardinality reaches \(2B_m\) only in the central ranks, whereas the mixed component reaches \(2mB_d\) only at \(1+\lfloor d/2\rfloor\) or \(1+\lceil d/2\rceil\) (retaining only those ranks at least 3). The inequality \(m\ge d(d-1)+1\) makes these rank sets disjoint. Thus the largest layer falls strictly below the exact width.

For a prime power \(q\ge3\), take \(R\) to be the incidence graph of the Desarguesian projective plane over \(\mathbb F_q\): \(m=q^2+q+1\), \(d=q+1\), and any two points determine one line, so no 4-cycle occurs. Projective linear transformations act transitively on the points and separately on the lines; the nondegenerate standard bilinear form induces a point–line duality. Hence \(G\) is vertex-transitive. For \(q=3\) this gives a 26-vertex graph of exact width \(2\binom{13}6+26\binom42=3588\); its largest layer is 3432 (substitute the displayed rank formula). This supplies a broader mechanism than the matching-deletion crowns and does not apply to a path or a cycle.

For \(d=3\), the same width proof is valid: the mixed contribution is maximized at rank 3, the rank attaining the total in the boundary case \(m=7\) and not for \(m\ge8\). The duality construction for \(q=2\) therefore does not yield a counterexample; this is a useful control.

