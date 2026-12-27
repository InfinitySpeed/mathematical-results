# The sixth and seventh upper matching coefficients

Let G be a finite simple d-regular graph of order n=2dr, and let H be r copies of K_{d,d}. Write m_j(G) for the number of j-edge matchings.

**Theorem A.** If G is triangle-free, m_6(G) <= m_6(H). If G is bipartite, m_7(G) <= m_7(H). The latter also holds for triangle-free G if nd/2 >= 22(d-1)+1. These statements have no additional lower bound on n in their stated classes.

**Theorem B.** For cubic graphs whose connected components all have at most 20 vertices, the upper matching conjecture holds at every order divisible by six, for all coefficients. Equality in any coefficient from 4 through n/2 forces components all isomorphic to K_{3,3}. The same census provides exact finite menus for both other even residues (below). In particular all simple cubic graphs of orders 6, 12 and 18 are covered, without assuming bipartiteness.

Literature: [Friedland–Krop–Markström §7.2](https://arxiv.org/abs/0801.2256) includes cubic **bipartite** computations, and [Davies–Jenssen–Perkins Theorem 3](https://arxiv.org/html/2004.06695v2) proves all coefficients for fixed d and sufficiently large n. The degree-two case and the needed low-degree moment identities are prior results. [Mani–Mittal §6](https://hexagonmath.org/pdf/2612.02552v1#page=8) records the remaining finite-order gap. No claim is made for all finite regular graphs, or for priority of checked cases already in the cited literature.

## 1. Local counts

Use M=nd/2 and a=d-1. Let C_j denote unoriented simple cycle counts, T the count of theta(2,2,2) (equivalently uninduced K_{2,3} edge sets) and V the count of theta(3,3,1) (two internally disjoint 3-paths parallel to a common edge). Set S=C_4(H)-C_4(G), U=C_6(H)-C_6(G), J=T(H)-T(G), W=V(H)-V(G) and
```
B=(4a^2+16(a-1))/3.
```
For a fixed edge uv in a triangle-free graph, A=N(v), D=N(u) are disjoint independent sets. The number of missing A–D edges is s_uv=a^2 minus the number of 4-cycles containing uv: every possible missing pair is outside the row for u and the column for v. Thus S=sum(s_uv)/4. If s_uv=0, A union D is a K_{d,d} component, by regularity. In particular S>0 unless G=H.

A 6-cycle using uv is uniquely a five-edge simple path u,x,y,z,w,v that avoids uv. If y is in A and z in D, there are at most a^2(a-1)^2 choices, exactly the value for K_{d,d}. Otherwise x–y or z–w is a boundary edge leaving A union D. For each of these two orientations there are at most s_uv choices for that boundary edge: the degree deficit inside A–D counts every exterior edge of its relevant side once. The next two positions have at most a choices each, giving at most 2a^2 s_uv additional paths. Sum over uv and divide by six to get U >= -4a^2 S/3.

For each unordered vertex pair let c be its common-neighbour count. The sum of c is fixed by regularity; in H each c is 0 or d. Hence S=sum c(d-c)/4, because each square counts twice in sum binom(c,2). Also J=sum c(d-c)(d+c-3)/6. At each nonzero summand c<=d-1, so 0<=4J<=16(a-1)S/3. Together U-4J>=-B S. Finally, through the common edge uv a theta(3,3,1) has at most a^2(a-1)^2/2 unordered pairs of 3-paths: their two vertices on each side must differ. H attains this bound at every edge, so W>=0.

## 2. Moment conversion and the six-matching formula

Let p_(2i) be the sum of the (2i)th powers of the zeros of the usual signed matching polynomial. If F_G(x)=sum m_j(G) x^j, then
```
[x^i] log F_G = (-1)^(i+1) p_(2i)/(2i).
```
Use the path-tree identity (Godsil; see [Wanless](https://doi.org/10.1017/S0963548309990678)): p_(2i) counts closed walks of length 2i from roots of the trees of simple paths in G. The baseline p*_(2i) is the corresponding count in n copies of the rooted d-regular tree. Wanless's bipartite moment deficits, reproduced in [Federbush, Appendix B, equation (46)](https://arxiv.org/html/1607.00885v8), are
```
i=4: 8 C4
i=5: 80 a C4
i=6: 528 a^2 C4 +12 C6 -48 T
i=7: 2912 a^3 C4 +168 a C6 -672 a T -56 V .
```
Here every motif is counted as a subgraph, not as an induced subgraph. Deficits through i=3 vanish for triangle-free graphs.

For a triangle-free G not necessarily bipartite, apply the bipartite formulas to its canonical bipartite double cover and divide by two. A path in the cover fails to be a simple path after projection only if it repeats an ancestor at an odd distance; through length six this can only be a 5-cycle. Counts of C4, C6, T in the cover are twice those in G: for these bipartite motifs projections are injective in each shore; identifying opposite-shore vertices would produce an odd closed walk of length at most three (the bipartite diameters are at most three). Thus one gets the same even defects.

Here is the complete odd correction through i=6. An upward step in a path tree adds a vertex, a downward step pops it. Each closed walk yields a Dyck word with i upward steps, equivalently an ordered rooted tree T with i edges; labels along an ancestor chain give a nonbacktracking walk, and sibling labels need not be distinct. For i=5 an odd repeat requires the only height-five tree, a chain, and contributes 10 C5. For i=6 the height-six chain has two length-five windows, each contributing 10 a C5, with common contribution 10 C5 (one continuous turn around the pentagon). The height-five trees are five-edge chains with one extra side leaf at depth 0,1,2,3,4, before or after the continuation. Distinguished-window counts add up to 10 C5*(2d+8a), with 10 C5 counted twice when the two last leaves both close the pentagon. The total is 10 C5*(2a-1+2d+8a-1)=120 a C5. No odd event counted here overlaps an even failure: a length-four repeat would share at least three consecutive edges of the oriented pentagon (the tree has only six edges), forcing a triangle or violating simplicity. A length-six repeat could occur only on the height-six chain, and having both a length-five and a length-six repeat there forces two adjacent vertices to coincide. This proves the claimed double-cover correction without assuming that G has no pentagons.

Coefficients of log F_H-log F_G first differ at degree four, so through degree seven there is no square of that difference. Multiplying its truncation by F_G yields
```
m5(H)-m5(G) = (M-8a) S + C5(G)
m6(H)-m6(G) = (m2-8a M+44a^2) S + (M-10a) C5(G) + U-4J.
```
Here m2 = binom(M,2)-Ma. Thus a lower bound for the latter difference is
```
(m2-8a M+44a^2-B) S + (M-10a) C5(G).
```
For d=3, r>=3 and d>=4, r>=2, the first coefficient is strictly positive and the second nonnegative. One exact verification is to substitute (d,r)=(3,3+y) and (4+x,2+y), multiply the first coefficient by 3, and expand: all nonzero coefficients are positive, with constants 91 and 16. The replay does this with rational arithmetic. The r=1 case follows because for any edge its disjoint neighbourhoods cover all 2d vertices and hence G is K_{d,d}: two independent parts each of size d and degree d. Degree at most two follows from [Friedland–Krop–Markström, Theorem 2.2](https://arxiv.org/abs/0801.2256), or is trivial for degree one. The remaining d=3,r=2 case is proved by the cubic census (connected maximum 20, and other component partitions give 27,27,36; only the last, 6+6, reaches 36).

## 3. Seven matchings

For bipartite G, the degree-seven moment gives
```
m7(H)-m7(G) =
 (m3-8a*m2+44a^2*M-208a^3) S
 + (M-12a)(U-4J) + 4W .
```
Here m3 = binom(M,3)-aM(M-2)+(5a^2-2a)M/3. This follows by inclusion-exclusion on pairs of intersecting edges: the line graph has M vertices, regular degree 2a, and exactly n binom(d,3) triangles (the original graph is triangle-free).
When M>=12a the lower bound is
```
(m3-8a*m2+44a^2*M-208a^3-(M-12a)B) S .
```
For (d,r)=(3,3+y), (4,3+y), (5+x,2+y) with x,y>=0, the factor of S multiplied by six has nonnegative coefficients and positive constants 138,4800,1280, respectively. Thus all cases are solved except d=4,r=2, plus cases trivial by the preceding arguments (if n<14 both counts are zero).

For d=4,r=2 count 8-by-8 zero-one matrices with each margin four. Generate the rows in increasing mask order. Among columns with identical previous prefixes, require each next row to select the lowest bit positions. Every row/column orbit is represented: take the lexicographically least list of rows over row/column relabellings. Its rows are sorted; at each step column swaps fixing previous rows and moving a selected higher bit to a lower available bit would make the list smaller, a contradiction. Prune only when a column exceeds four or cannot reach four in the remaining rows. All 7,776 completed representatives were evaluated by two independent exact enumerators, with m7 maximum 4,608 attained by 2 K_{4,4}. This gives a finite exact boundary calculation, not an asymptotic assumption.

For a triangle-free G the normalised double-cover log series differs from its log series, at degrees five and six, by +C5(G) and -10a C5(G), respectively. At degree seven the difference is nonnegative: it is the additional number of rooted closed walks admitted by the cover, divided by 14 and by the number of sheets when counting on the full cover. Therefore the difference of the seventh coefficients relative to the normalised-cover series is at least (m2-10a M)C5(G). This is nonnegative when M>=22a+1. The bipartite proof for the normalised cover is applicable with the *original* n because all motif counts there are per sheet and the same local inequalities, linear in the counts, hold after division by two.

## 4. Cubic component assembly and exact menus

Let F=F(K_{3,3}), A=F(K_4), and Q=F(Q_3). The two connected 10-vertex polynomials P and R below are the G_1 and Möbius ladder from Friedland–Krop–Markström.
```
F = [1,9,18,6]
A = [1,6,3]
Q = [1,12,42,44,9]
P = [1,15,75,145,96,12]
R = [1,15,75,145,95,13]
```
The census gives a coefficientwise envelope for each connected order 4..20. A graph may fail to attain that envelope simultaneously; we use it only as an upper bound. Multiply envelopes for groupings of component orders: 32 zero-residue profiles (singleton 0; one 2 and one 4; or triples of 2 or triples of 4) are dominated by the power of F for that total. The domination is strict at every coefficient from 4 through half the group order, unless the group is a single 6; for order 6, the triangular prism is smaller only at coefficient 3. At a total divisible by six, partition all components into such groups by repeatedly pairing opposite residues or taking a triple of the remaining residue. If any nontrivial group is strict in degrees 4 through half its order, multiplication by F for the other groups preserves strictness at every degree from 4 through n/2: its constant and all coefficients up to its degree are positive. If all the groups are single sixes, a prism loses at coefficient 3; at k>=4 some term with that coefficient and other groups' coefficients is strictly smaller. This proves the equality statement.

At residue 2, the residual group is one 2 or two 4s and is dominated by Q times a power of F. At residue 4, the residual group is one 4 or two 2s. Each is dominated by an attainable same-order expression from the menu, using individual (rather than envelope) comparisons for the 19 connected graphs of order 10. Consequently the following is an exact per-coefficient maximum, with terms of negative exponent omitted:
```
n mod 6 = 0: F^(n/6)
n mod 6 = 2: Q F^((n-8)/6)
n mod 6 = 4: coefficientwise maximum of
    A F^((n-4)/6),   P F^((n-10)/6),   R F^((n-10)/6),   Q^2 F^((n-16)/6).
```
Each listed polynomial is realised by a graph with all components at most 20 vertices. At n=10 no one graph simultaneously maximises all parameters: the maximum of the fourth coefficient is 96 while the fifth coefficient can reach 18, but no graph attains both. This is why the non-divisible case should not be stated as a single universal optimiser in the nonbipartite setting.

## 5. Reproducibility

The primary [House of Graphs](https://houseofgraphs.org/Cubic) catalogue contains one graph from each connected cubic isomorphism class for the orders used. The recorded total through order 20 is 556,471 graphs. The two independent matching enumerators agree on every polynomial: vertex deletion versus splitting at a vertex bipartition, directly enumerating matching supports within each side, zeta-transforming the support histograms, then summing over disjoint cross-edge sets. The catalogue itself is an input, not an independently generated second catalogue. The boundary bipartite enumeration and the formula validation are separate from that census.
