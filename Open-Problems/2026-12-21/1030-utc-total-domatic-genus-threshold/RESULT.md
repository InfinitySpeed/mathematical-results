# Completing surface obstructions without wasting genus

Let \(d(\Sigma)\) be the minimum-degree threshold for a 2-total-domatic colouring on a fixed closed surface. The two sides of the following equivalence concern existence, not an algorithm for finding a minimum-genus embedding.

**Theorem 1 (same-surface equivalence).** For \(k=4,5,6\), \(d(\Sigma)\ge k+1\) if and only if a non-2-colourable \(k\)-uniform hypergraph has an incidence graph embeddable in \(\Sigma\). Every such embedded hypergraph gives a min-degree-\(k\) no-2-TDC witness **on the same surface** after critical reduction and adding edges only on the point side. The original hyperedge-side neighbourhoods of the retained subhypergraph are preserved. No orientability assumption is needed.

**Proof.** The contrapositive of Kwon–Park–Sano Theorem 4.4 gives the necessary bipartite witness with edge-side degree at least \(k\). Reduce each of those degrees to \(k\) by discarding incidence edges: any colouring that would be proper on a larger neighbourhood necessarily fails if a subset already forces monochromaticity, or equivalently any colouring proper on the smaller neighbourhoods extends as a proper colouring of the original neighbourhood system. The trimmed system remains non-2-colourable. Then take an edge-critical subhypergraph with no isolated points.

For the converse apply the same trimming and critical reduction if needed. If \(v\in e\), there is another edge \(f\) with \(e\cap f=\{v\}\): start with an edge-critical colouring with only \(e\) monochromatic and flip \(v\). A newly monochromatic edge exists, contains \(v\), and cannot contain any other point of \(e\). In particular every point originally has incidence degree at least two.

At each edge vertex of the incidence embedding, connect its consecutive point-neighbours by a local rim cycle. More explicitly, use a small disk around the edge vertex and two parallel tracks along each incident ribbon, and join the two facing tracks in each intervening sector of that disk. At the point end, all arcs terminate at the original point in their incident wedges. The rims of different edge vertices do not cross, also on a nonorientable surface because the disks and the individual strips are local. Keep all original incidence edges. Finally discard duplicate point-side edges, retaining one copy of each. Each \(v\) has at least four distinct rim neighbours: two from \(e\) and two from \(f\), and the pairs are disjoint by \(e\cap f=\{v\}\). Thus the point side has degree at least six and the edge side still has degree exactly \(k\). A total-domatic colouring would colour the point neighbourhood of each retained edge with both colours, impossible. This proves the equivalence.
 
In particular the least orientable genus and least nonorientable genus, separately, of degree-\(k\) obstructions equal those of incidence graphs of non-2-colourable \(k\)-uniform hypergraphs for \(k=4,5,6\). The theorem does not determine the minimum incidence genus at \(k=4\), so the explicit unknown surfaces in §6.1 are not asserted solved.

## A uniform quantitative improvement for large degree

Let \(m=m_2(k)\), and let \(b_s=2\lceil(s-3)(s-4)/12\rceil\) denote the Euler genus of a minimum-genus orientable embedding of \(K_s\), for the sizes \(s\ge3\) used below. Define
$$
 L(k,m)=
 \begin{cases}
 (k-1)m-k+1,&4\le k\le6,\\
 km-1+\left\lfloor m/(k-1)\right\rfloor(b_{k-1}-2)+b_{k+1},&k\ge7.
 \end{cases}
$$
**Theorem 2.** On every closed surface of Euler genus \(g\ge 2\lfloor L(k,m)/2\rfloor+1\) there is a graph of minimum degree \(k\) without a 2-total-domatic colouring. On orientable surfaces the sufficient Euler genus is \(2\lfloor L(k,m)/2\rfloor\). For \(k\ge7\), the displayed general bound is strictly smaller than the sufficient value \(2(k-1)m-1\) from Kwon–Park–Sano Proposition 5.1(ii). The ratio of sufficient bounds tends to \(7/12\) as \(k\to\infty\); this is not a claim about the ratio of exact thresholds. At \(k=4\) the separately published explicit genus-18 embedding is stronger than our general formula.

**Proof.** Choose a critical \(k\)-uniform hypergraph with \(m\) edges and \(n\) (non-isolated) points. Standard criticality gives \(k\le n\le m\). The incidence graph is connected and any orientable rotation embedding has Euler genus at most \(km-(m+n)+1=(k-1)m-n+1\) since it has at least one face. For \(k\le6\) use the rims above, without additional genus.

For \(k\ge7\) start again from the incidence graph **without** rims. Set \(s=k-1\). Partition its points into \(\lfloor n/s\rfloor\) full groups of size \(s\) and one possible remainder of size \(r<s\). Put a \(K_s\) on each full group of existing points. If \(r>0\), attach a \(K_{k+1}\) on the remainder and \(k+1-r\) new points. No two patches share points and there were no pre-existing point-side edges. Each point in a full group gains \(k-2\) neighbours on top of its at least two incidence neighbours; all new points in the padded patch have \(k\) neighbours. Hyperedge vertices are unchanged.

Gluing a patch of orientable Euler genus \(b\) along \(t\) distinct vertices costs at most \(b+2(t-1)\) in orientable Euler genus. Identify the first vertices by a connected sum at vertex disks; for each other identification, insert one edge through a new handle from the chosen vertices and contract it. This produces the required embedding and gives the asserted cost. Applied to the clique patches, writing \(q=\lfloor n/(k-1)\rfloor\), the resulting orientable Euler genus is at most
$$
 (k-1)m+n+1+q(b_{k-1}-2)
      +\mathbf{1}_{r>0}(b_{k+1}-2)
 \le L(k,m).
$$
Here \(b_{k-1}\ge2\) and \(n\le m\). The actual orientable Euler genus is even. Extra handles are available on larger orientable surfaces; adding a crosscap away from the embedding gives the claimed nonorientable upper threshold as well. This is only an upper bound on the least surface admitting an obstruction.

For comparison, \(L+1\le [k+(k-4)(k-5)/(6(k-1))]m+b_{k+1}\le(7k/6)m+k^2/6+2\). For \(k\ge7\), \(m\ge2^{k-1}\ge k\) gives the strict comparison with \(2(k-1)m-1\). The exact clique-genus coefficient is \(k+(k-1)/6+O(1)\), and the additive \(O(k^2)\) overhead is negligible since \(m\ge2^{k-1}\). This yields the limit \(7/12\).

## Controls and literature

The elementary local rim construction is an embedded-star operation, not a novelty claim about graph embeddings in itself. Here its role is preserving all constrained neighbourhoods and avoiding the universal-vertex penalty. [Kwon–Park–Sano](https://arxiv.org/html/2612.30278v1#S5) supply the reduction in the other direction and the comparison bound; the critical singleton-intersection observation is Seymour's lemma already quoted in their §2. Standard complete graph genus is due to [Ringel and Youngs](https://doi.org/10.1073/pnas.60.2.438).
 
Run [replay.js](replay.js) with Node: it independently traces darts before and after the local rim operation on 200 orientable rotation fixtures, checks point-side degrees and directly checks the Fano and Seymour–Toft obstructions, and exhausts 169,452 numerical completion profiles. The proof for nonorientable surfaces uses the same local disks and ribbons, not an extrapolation from orientable fixtures.
