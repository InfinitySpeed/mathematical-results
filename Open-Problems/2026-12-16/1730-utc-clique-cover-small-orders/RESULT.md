# Numerical and equality result through n=3t+4

Let P(n,t) be the product of the t balanced part sizes, and C_t(G) the minimum size of a clique cover of its t-cliques. We prove C_t(G)≤P(n,t), with equality only at T(n,t), for t≥5 and t≤n≤3t+4. The proof uses finite arithmetic, not finite bounds on t.

Work in H=complement(G), so the demand sets are independent t-sets and permitted covering sets are independent sets. M(H) counts inclusion-maximal independent sets, not just maximum ones. These give a cover, so C_t(G)≤M(H); M multiplies over components.

## Two cover savings
1. **Binary transversal parity.** Suppose H has r>t clique blocks, each with two vertices having no cross-block neighbors. Mark one free vertex of each pair with bit 0 and the other with bit 1; other vertices may receive either bit. Every independent t-set meets t blocks, so extend it to one representative per block, always using free vertices in vacant blocks. The last unused block can choose either parity without conflicts. Each of the two parity classes of valid full transversals therefore covers every demand. Use the smaller class, of size at most M(H)/2 because the transversals are maximal. This also applies to a union of K2/K3/K4 and clique blocks joined by bridges when each block has only one marked bridge endpoint (the endpoint may serve several bridges).
2. **Ternary phases with arbitrary core.** If H=H0 disjoint union kK3, k≥1, t=k+s, s≥1, number the three choices per triangle by 0,1,2. For triangle tuples whose sum mod 3 is zero, take all M(H0) maximal independent sets of H0; for the two other phases take a minimum cover by independent sets of the core's s-sets, of size C_s(complement H0). All three phases cover a demand using all k triangles. If at least one triangle is unused, extend to a tuple in phase zero by freely setting a missing coordinate, and use a maximal core extension. Thus the global cover has size at most 3^(k−1)[M(H0)+2C_s(complement H0)]. No requirement that the core be multipartite.

## The baseline and n=3t+2
Byskov, Theorem 4, covers the maximal-list count and equality for t≤n≤3t, giving the conjecture there. At n=3t+1, the Moon–Moser maximal-list extremals are K4+(t−1)K3 (the correct Turán complement), and 2K2+(t−1)K3. The second has t+1 blocks and binary parity gives strictness. Graphs with smaller maximal counts need no saving.

At n=3t+2 the [Moon–Moser extremal](https://doi.org/10.1007/BF02760024) is K2+tK3 and has 2·3^t maximal sets. The next level [Jin–Li, Theorem 3.1](https://doi.org/10.1016/j.disc.2007.10.032) is precisely 16·3^(t−2)=P(n,t). Its four types, after suppressing (t−2) isolated triangle components, are K2+(K3*K3), 4K2, K4+2K2, and 2K4, where * joins marked vertices by a single bridge. All except 2K4 have more than t blocks and satisfy the binary parity lemma. So does the top type, and its half-count is below P. In 2K4 the returned graph is Turán; exactly t parts force every t-clique to be used separately. Counts below second level are strict.

## Core arithmetic
Use the connected maxima c(m) of [Griggs–Grinstead–Guichard, Theorem 3](https://doi.org/10.1016/0012-365X(88)90114-8), also displayed in [Sagan–Vatter, Theorem 1.2](https://users.math.msu.edu/users/bsagan/Papers/Old/mmi-pub.pdf). For m≤5, c(m)=m (direct for m=1, with Moon–Moser for the others). For m≥6 and m=3j,3j+1,3j+2 respectively, the values are 2·3^(j−1)+2^(j−1), 3^j+2^(j−1), and 4·3^(j−1)+3·2^(j−2). The equality graphs at m=6,7,9 are K3*K3, K4*K3 and K3*(K3+K3), the latter with the same central marked vertex for both bridges. For m=4 equality is K4 by Moon–Moser within connected graphs.

Remove all triangle components. If the remaining component sizes are a₁,…,a_h, write m=Σ a_i and U=∏c(a_i). At n=3t+d the necessary condition to reach P(n,t) is U³·3^(4d)≥4^(3d)·3^m, equivalently U/3^(m/3)≥4^d/3^(4d/3). Each normalized factor is ≤1, decreases along its residue class for orders ≥6, and for all nontriangle sizes is at most 2/3^(2/3). For d=3 the bases m=11,12,13 rule out all m_i≥11, and seven nontriangle factors would fail. For d=4 bases m=17,18,19 rule out all m_i≥17, and nine factors fail. The two replays use branch pruning and independent complete bounded partition enumeration. Their lists below include upper-bound ties; they are not claims of realizability for every nonextremal component.

### n=3t+3
Exactly 13 profiles qualify. The table gives core product U and all profiles; in rows m=6 and 9 reducing any component by one already makes the bound strict. At m=12 equality of every component bound is necessary. For m=0 there is no core.

| m | U | core size multisets |
|---|---:|---|
|0|1| empty |
|6|8| 6; 2+4; 2+2+2 |
|9|22| 9; 2+7 |
|12|64| 6+6; 2+4+6; 2+2+2+6; 4+4+4; 2+2+4+4; 2+2+2+2+4; 2+2+2+2+2+2 |

Expand the extremal components 6,7,9 into the blocks given above. All except 4+4+4 give r>t and satisfy binary parity; half the Moon–Moser bound is strictly below P. The sole exception gives T(n,t).

### n=3t+4
There are 28 profiles, grouped below. Full exact dictionary is emitted by the replay.

| m | profiles | upper U across profiles |
|---|---:|---:|
|4|2|4|
|7|2|11|
|10|7|32|
|13|6|89|
|16|11|259|

At m=4 only two edges or a K4 at equality of the core count need attention, because U≤3 is already strict. Binary parity applies. At m=7,10,13, apply ternary phases with s=(m−4)/3=1,2,3 respectively. The core cover bounds are 7,25,80 (singletons, Erdős–Goodman–Pósa, and Dau–Milenkovic–Puleo). The resulting coefficients after factoring out 3^(t−4) are at most 225,246,249 respectively, each strictly below 256.

At m=16 all disconnected survivor profiles use only sizes 2,4,6, with U=256. Only their connected extrema can qualify, so replace 6 by the two linked triangles. Every profile other than four K4 has more than t blocks after restoring the triangles, and parity applies. Four K4 is Turán.

The remaining case is one connected core H0 of order 16. If its maximum degree is at most 2 it is P16 or C16, whose maximal-set counts are 86 and 90 (see direct replay), too few. If a core vertex has degree≥4, delete it in G0=complement(H0); C4(G0)≤C4(G0−v)+C3(G0[N(v)])≤192+48=240. This holds because all 4-cliques through v are covered by adding v to a triangle-cover clique of its neighborhood, whose order is at most 11. If the maximum degree of H0 is exactly 3, choose a degree-3 vertex. The connected subcubic H0 on 16 vertices contains no K4, since any K4 would be a whole component. Therefore neither the 15-vertex deleted-core complement nor the 12-vertex neighborhood complement can be one of the equality graphs for C4 and C3 respectively: their complements would have K4 components. The same split bounds C4(G0)≤191+63=254. In all cases reaching this stage we have M(H0)≤259 and C4(G0)≤254. Ternary phases give strictly fewer than 256·3^(t−4) since 259+2·254=767<768. The hypothesis k=t−4≥1 holds. This completes the three new diagonals.

## Scope and reproducibility
The next n=3t+5 band is not certified. Classical maximal-set theorems are cited inputs. The novel step in this work is converting their near-extremal profiles into strict cover bounds using cover redundancy and the ternary lifting argument; no absolute priority claim is made. The arithmetic checkers separately enumerate 19,905 and 490,314 candidate partitions. The first checker also replays 40 full test graphs at t=5,6 (43,020 transversals, 122,991 independent t-sets, 235,326 parity-coverage obligations, and 30,948 direct core subsets). The ternary construction has an additional finite audit described in the ledger. These controls are not substitutes for the all-t proof.
