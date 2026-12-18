# Parallel cycle joining and a quadratic logarithmic dimension bound

Let T(m) be the least integer such that the Cartesian product of any t≥T(m) connected, regular finite simple graphs of orders in [2,m] is Hamiltonian. For m≥3 and r=⌈log₂m⌉, we prove
\[
 T(m)\le 7r^2+18r+11,\qquad
 T(m)\le(\log_2m)^2+O(\log m\log\log m).
\]
The bound does not assert optimality. T(2)=2, by the hypercube Gray cycle. A sharper integer recipe below gives T(100)≤123 and T(1000)≤211.

## 1. Parallel joining lemma

Let G be connected and let its spanning cycle factor be C₁,…,C_s, all of length at least Δ(U)+1, where U is a tree with at least two vertices. Contract the cycles as parts, keep an edge whenever there is a crossing edge, and form a spanning tree Q of this connected quotient. If U has a matching with at least Δ(Q) edges, then G □ U is Hamiltonian.

**Precolored tree.** An arbitrary precoloring of a matching of a tree U with a palette of at least Δ(U)+1 colors extends to a proper edge coloring. Root the tree. When assigning the outgoing uncolored edges at v, avoid colors already used at v and the one preassigned color at the other endpoint, if any. There are at most Δ(U) blocked colors (at most Δ(U)−1 at v). If the parent edge was precolored no conflict is possible with another preset edge because presets form a matching. Greedy root-to-leaf assignment works. The surplus color cannot generally be dropped for arbitrary matching precolors: on the three-edge path, precolor the first and third edges differently.

**Parallel switches.** Properly edge-color Q with Δ(Q) colors (greedy from the root), and associate its colors injectively with matching edges of U. For each edge of Q between parts i,j fix a crossing graph edge xy with x in C_i and y in C_j. In the part C_i, precolor the associated matching edge of U by an edge of C_i containing x; in C_j use an edge containing y. This assigns each designated edge only once per part because the coloring of Q is proper. For each part separately extend the precoloring using the cycle edges as a palette. Start with a copy of C_i over each vertex of U. For each edge uv of U colored by ab in C_i, delete the ab edge in each of layers u,v and insert the vertical edges over a,b. No deleted horizontal edge was touched previously, because incident tree edges have distinct colors. The switches always join different components: any processed edges of the tree form a forest, and each of its components inductively has one cycle. This gives a Hamilton cycle in C_i □ U preserving every designated vertical port. Now perform the analogous switches across the edges of Q: for xy and its associated uv, remove the vertical edges over x,y and insert xy in each of layers u,v. In each part incident Q edges were assigned distinct matching edges, so their ports are distinct and survive until used. The quotient-tree invariant again ensures that every switch merges two different cycles. The final cycle spans G □ U.

For s=1 the second stage is empty, and the first-stage argument alone works; it is the standard cycle–tree splice of [Batagelj–Pisanski, cited as [1] by Geisler](https://arxiv.org/html/2612.28690v1#S3.SS1). This extension uses many independently prescribed ports in the same part, unlike the single port in Geisler's Lemma 3.1 and the one-pair reduction in Lemma 3.3.

## 2. Seed factors and auxiliary capacity

Use [Xu–Yang's Cartesian edge-connectivity formula](https://doi.org/10.1016/j.disc.2005.11.010). For the product of regular factors F_i with degrees d_i and orders n_i, it gives the minimum of d=Σd_i and the cuts λ(F_i)∏_{j≠i}n_j. This is the multi-factor form of their formula (or follows by induction from the two-factor form and δ(prefix)|F_j|≥δ(prefix)+δ(F_j)). For p factors from [2,m], ∏_{j≠i}n_j−Σ_{j≠i}(n_j−1) is coordinatewise nondecreasing, and is at least 2^(p−1)−(p−1), its value when all other orders are two. Thus if
\[
 2^{p-1}-(p-1)\ge m-1,
\]
then the product is d-edge-connected. At even product order, Tutte's theorem gives a perfect matching: all odd components of a deletion by a nonempty set S have at least d outgoing edges, and each outgoing edge runs into S, so their count is at most |S|. The empty deletion is harmless by even order and connectivity. The condition on p holds for p=r+2.

* Even order seed: From 2pj_E even-order factors form 2j_E groups of p, each with a perfect matching. Products of the paired edges from two such groups give spanning 4-cycles. Taking j_E groups of these squares and using the classical Hamilton cycle in a product of two cycles gives a cycle factor **all** of whose cycles have length 4^(j_E).
* Odd order seed: Every connected odd-order regular graph in scope has positive even degree and therefore a spanning 2-factor. One elementary proof is an Euler orientation, then a perfect matching in the regular bipartite graph of incoming and outgoing copies, producing a directed cycle cover. No directed 2-cycle can occur because each edge was oriented only once. For j_O odd factors, taking products of their cycle factors yields cycle lengths between 3^(j_O) and m^(j_O), multiplying lengths as in [Geisler Lemma 2.4](https://arxiv.org/html/2612.28690v1#S2.SS2).

For k further factors, their product has maximum degree at most k(m−1). It contains a matching with at least 2^(k−1) edges, by taking the same single edge of its first factor over every tuple of the other factors. Extend this matching, a forest, to a spanning tree U without increasing the degree bound. If a seed uses a factors and its largest cycle has size B, its contracted quotient has maximum degree at most Ba(m−1) (each cycle vertex has at most a(m−1) neighbors). The same bound applies to any spanning tree Q of the quotient. Consequently the sufficient inequalities are
\[
 \text{minimum seed cycle length}\ge k(m-1)+1,\qquad
 2^{k-1}\ge Ba(m-1).
\]
The parallel lemma applies. Any unused factor can be appended by the first-stage cycle–tree splice with empty presets, because the Hamilton cycle already has length at least m, while a spanning tree in each additional factor has degree at most m−1.

## 3. Dimension bounds

**Short explicit bound:** for r≥2 use p=r+2, j_E=j_O=ell=2r+2, and k=3r²+4r+2. Since 4^ell≥3^ell≥k2^r+1, the minimum length inequality holds. At r=2 it is 729≥89; the left side grows by 9 per step and the positive polynomial factor on the right grows by less than 2, in addition to the factor 2. Here a≤2p ell≤8(r+1)²; also B≤2^(r ell), even for the square seed since r≥2. Finally
\[
 k-1-r\,ell=(r+1)^2,\qquad
 8(r+1)^2\,2^r\le2^{(r+1)^2}.
\]
The last inequality holds at r=2 and persists: its left side grows by at most 32/9 <4 and its right side by at least 128. With at least k+2p ell+ell−1 factors, either at least 2p ell factors are even-order or at least ell factors are odd-order. Reserve the correct seed plus k factors. This gives the displayed polynomial 7r²+18r+11.

**More precise bound:** let p be the least integer satisfying the condition in §2. Choose independent k_E,k_O satisfying the two inequalities above, taking j_E the least integer ≥1 with 4^(j_E)≥k_E(m−1)+1 and j_O analogously with 3. Put a_E=2pj_E, a_O=j_O. Then
\[
 T(m)\le \max(a_E+a_O-1,\ a_E+k_E,\ a_O+k_O).
\]
The first term ensures that one seed exists; the other two terms ensure it leaves enough arbitrary factors. All parameter calculations are integer comparisons.

**Leading coefficient:** one may use p=r+2, k_E=8r+8 and k_O=r² for sufficiently large r. Then j_E=r/2+O(log r) in the worst case, and j_O≤(r+O(log r))/log₂3. For the even seed, log₂(Ba(m−1))≤2r+O(log r), so the matching-capacity condition holds. For the odd seed, log₂(Ba(m−1))≤r²/log₂3+O(r log r), again below k_O−1 eventually. The maximum of the three sufficient dimensions is then at most r²+O(r log r). Since r=⌈log₂m⌉, this proves the claimed leading coefficient upper bound.

## 4. Comparison and replay

Geisler's displayed sufficient dimension grows like exp(Θ(log³m)). The **order** O(log²m) is not in itself new: combining the seed factors above with [Čada–Flandrin–Li's earlier two-2-factor theorem](https://doi.org/10.1016/j.disc.2008.11.024) already gives a two-seed bound (leading coefficient 2 in this direct derivation). Use even seed size E=2pj with 4^j≥E(m−1); choose odd seed size O with 3^O≥max(E,O)(m−1). With E≥O, t≥2E+O−1 ensures either two even seeds, one of each, or two odd seeds, and in all three cases the two-seed theorem applies. This is a baseline construction, not a lower bound or an optimality claim.

| Maximum factor order m | Parallel bound | Direct older two-seed bound | Geisler's displayed bound (approximate order) |
|---:|---:|---:|---:|
| 10 | 58 | 105 | 10^34.57 |
| 100 | 123 | 232 | 10^197.61 |
| 1000 | 211 | 407 | 10^584.66 |
| 10000 | 343 | 673 | 10^1435.71 |

The proof uses only the explicitly cited prior inputs, not the disputed transfer of numerical constants between versions of the matching paper. In particular [Diskin–Geisler v3, Theorem 1](https://arxiv.org/html/2404.14020v3#S1) uses 5m in its stated general threshold; the separate Xu–Yang/Tutte argument above is enough for our even seed.

Replay: run Node on [verification/splice.js](verification/splice.js) for 4,323 actual labeled-tree product cycles, 1,200 end-to-end quotient joins (600 branched auxiliary trees), a precoloring boundary obstruction and arithmetic checks in 4,095 size bands. All output cycles are independently checked for legal Cartesian edges, vertex degrees, edge count and connectedness. See [verification/parameters.js](verification/parameters.js) for the finite comparisons. These controls are checks of the construction, not the proof for arbitrary m.

No lower bound of order log²m is established here, and the minimum-degree-two random Hamiltonicity hitting-time question remains open.
