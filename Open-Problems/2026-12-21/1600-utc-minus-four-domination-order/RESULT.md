# Domination root −4: a stronger global exclusion criterion and a finite sieve

**Status, 2026-12-21.** The minimum order is still in **[12,15]**. No smaller witness and no unrestricted exclusion at order 12 were found. There is an all-order improvement to a degree-based sufficient exclusion, and several complete restricted exclusions below 15. See the [dated frontier](STATE-OF-THE-ART.md) and [test ledger](hypotheses.md).

## 1. Negative and complex root exclusions

Let G have n vertices. Write B_v=V\N[v], d_v=|B_v|, and d=max d_v=n−1−δ(G). A subset fails to dominate exactly when it belongs to at least one family F_v of all subsets of B_v. This is the union-of-neighborhood-complements description underlying [arXiv:2601.14494, Propositions 9 and 14](https://arxiv.org/html/2601.14494v1#S4); the overlapping-family accounting below uses its spanning-tree correction with parity-specific nonnegative weights, rather than claiming that correction itself is new.

For real r>1, let s=(−1)^n and w(k)=((1+r)^k+s(1−r)^k)/2. This is the total weight r^|S| of subsets of a k-element set whose cardinality has the parity of n. For any spanning tree T on the family indices,
$$
sD(G,-r)\ \ge\ (r-1)^n-\sum_v w(d_v)+\sum_{uv\in E(T)}w(|B_u\cap B_v|).
$$
Indeed, the unrestricted signed sum is (1−r)^n. Subtract the sum over nondominating sets and discard the opposite-parity terms, which can only increase the stated lower bound. For a fixed subset S of the retained parity, let I(S) be the indices of its containing families. The vertex sum minus the tree-edge sum counts that subset exactly c(T[I(S)]) times, where c is the number of connected components; this is at least one if I(S) is nonempty. Maximizing the tree contribution is an ordinary maximum spanning tree. One can also cap each unsigned coefficient of the retained parity by binom(n,k), or retain a lower bound for the discarded parity; neither refinement is needed for the degree theorem.

A sound sufficient condition for no real domination root on (−∞,−4] is
$$
n\bigl(5^d+(-1)^{n+d}3^d\bigr)<2\,3^n.
$$
This is the no-tree condition at r=4 with each d_v replaced by d; parity weights are nonnegative and monotone in d. It remains sufficient for all r≥4: each term r^k/(r−1)^n, 0≤k≤d<n, decreases strictly with r. For n=12,13,14 the certified sufficient minimum degrees are 4,5,5 respectively. At −4, the general modulus bound of [Oboudi (2016)](https://doi.org/10.1016/j.dam.2015.12.010) gives 7,8,8, respectively.

There is also a simple complex result. The triangle inequality applied to nondominating subsets yields
$$
\big|D(G,z)-(1+z)^n\big|\le \sum_v(1+|z|)^{d_v}.
$$
Hence n5^d<3^n suffices to exclude **every complex root of modulus at least 4**, since |1+z|≥|z|−1 and (r+1)^d/(r−1)^n decreases for r≥4. In particular a sufficient minimum degree is
$$
\delta> \left(1-\log_5 3\right)n+\log_5 n-1.
$$
The asymptotic coefficient is 0.317394, compared with log_3(2)=0.630930 from Oboudi's general modulus disk used to exclude the specific value −4. These are sufficient conditions, not sharp thresholds. The argument also applies verbatim to the generating polynomial of hitting sets of an arbitrary hypergraph, with its number of edges in place of the leading factor n and its largest edge complement in place of d. No complexity-theoretic or hardness claim is made.

A separate finite consequence: for n≤14, a graph with a universal vertex cannot have root −4. If there are t universal vertices, the linear coefficient is t, so reduction modulo 16 forces 4|t. For a noncomplete graph, all nondominating sets are proper subsets of the h=n−t nonuniversal vertices. For a fixed n and t≥4, their relevant parity mass is bounded by the mass for h=n−4, at most (5^h+3^h)/2−4^h, strictly below 3^(h+4) for 1≤h≤10. Complete graphs have polynomial (1+x)^n−1. This argument and the degree-profile inequalities exclude different candidates.

## 2. Distributed leaves and a modular obstruction

Let H be obtained by deleting all original leaves in a connected graph of order at least 3. Let ell_v be the number of deleted leaves at v and U={v:ell_v>0}. For a selected subset S of H the admissibility criterion is V(H)\N_H[S]⊆U. Each leaf at a selected vertex contributes 1+x; every leaf at an unselected vertex is forced to be selected (contribution x). Thus, with L=sum ell and L_S=sum_{v in S}ell_v,
$$
D(G,x)=\sum_{S:\,V(H)\setminus N_H[S]\subseteq U}
  x^{|S|+L-L_S}(1+x)^{L_S}.
$$
This distributes the private-leaf argument of the MathArena baseline across any number of support vertices. If U is nonempty, isolate the terms S disjoint from U and put m=min_{v in U} ell_v:
$$
D(G,-r)\equiv (-r)^L D(H-U,-r)\pmod{(r-1)^m}.
$$
The coefficient multiplying D(H−U,−r) is a unit modulo this modulus. Thus an integer root −r, r≥3, requires the residual value to vanish modulo (r−1)^m; in particular D(H−U,−1) is divisible by r−1. This condition is necessary only. As a useful structural case, if H−U can be reduced to the empty graph by repeatedly deleting the closed neighborhood of a simplicial vertex, its value at −1 is ±1, so it cannot occur as the residual of such a root. The simplicial identity is the known alternating-domination recurrence, not a new identity: see [Alikhani and Reyhani, On the values of independence and domination polynomials at specific points, Theorem 3.2](https://www.researchgate.net/publication/264921759_On_the_values_of_independence_and_domination_polynomials_at_specific_points). In particular this excludes chordal residuals. For a direct proof of the recurrence, among dominating sets meeting the open neighborhood of a simplicial vertex v, toggling v pairs the opposite signs at x=−1. Every remaining dominating set contains v, contains no neighbor of v, and restricts to a dominating set of G−N[v]. The small residual catalogue is checked by literal subsets.

## 3. What the finite search actually ruled out

All statements refer to connected simple graphs at orders 12, 13 and 14. These families may overlap; witnesses and masks below are not counts of distinct original graphs.

| Family | Scope and outcome |
|---|---|
| Many leaves | All graphs with at most nine vertices after deleting original leaves were checked; equivalently at least n−9 leaves. No root. 61,022,601 decorations passed the initial mod-3 support filter and 55,656,626 survived the finer valuation test; none vanished. |
| Additional core-ten region | All graphs with exactly ten non-leaves and at most 14 edges inside their induced core. The catalogue has 88,802 connected core representatives before the leaf constraint. No root among 1,745,987 decorations reaching the finer test stage. |
| Bipartite small side | All connected bipartite graphs that admit a part of size at most four. The opposite-side neighborhoods were enumerated as multisets of nonempty subsets of the small part. 2,975,933 connected presentations; none vanished. |
| Twin blowups | All connected quotients on at most seven vertices with at least two expanded vertices, each replaced by a clique or an independent set, with complete joins between adjacent modules. 44,048,940 presentations, no roots. |
| Center with private leaves | Independent block sum transform over the explicitly completed sparse order-10–12 catalogues: 67,132,197 attachment tests after divisibility filtering; none vanished. A further 12,600 randomly generated connected blocks gave no witness; the latter is not exhaustive. |
| Sparse order 12 | All 164,850 connected graphs of order 12 and with at most 14 edges (cycle rank at most three). Exact feedback-vertex evaluator, 660 cross-checks with literal evaluations at −4 and −6. No root. No claim is made here for all tricyclic graphs of order 13 or 14. |

The core generator starts with the public [NetworkX graph atlas](https://github.com/networkx/networkx/blob/main/networkx/generators/atlas.dat.gz), adds one vertex with each possible nonempty neighborhood, and canonicalizes by exact individualization/refinement. Completeness follows because a connected graph with at least two vertices has a vertex whose removal leaves it connected. Restricting the number of edges preserves this argument because deletion decreases the edge count. The graphical counts at orders 8 and 9 are 11,117 and 261,080, matching [McKay's independent table](https://users.cecs.anu.edu.au/~bdm/data/graphs.html). The order-eight decoration pass uses all generated augmentations, so duplicates are retained safely.

For the bipartite evaluator, a chosen set on the small side forces every disjoint neighborhood vertex on the other side into the dominating set. Inclusion–exclusion over the remaining unmet small-side vertices gives a weighted sum over allowed optional neighbors. For twin expansions, a selected module contributes (1+x)^w−1 unless it is independent and has no selected neighbor module, in which case every one of its w vertices must be selected. An empty module requires a selected neighbor module. Both evaluators were cross-checked against literal enumeration (180 bipartite and 120 twin cases).

**Validation.** The parity/MST inequalities were checked on 6,260 atlas graph/weight combinations; the overlap term strictly reduced the bound in 6,210 and produced 81 additional sign certificates. A separate literal leaf count confirmed the distributed formula and modular identity in 873 atlas-derived cases. Two independent implementations also agree on the degree-sequence sieve at orders 12 and 13. At order 14 the C++ scan leaves 1,351,551 connected-realizable graphical degree sequences under these necessary conditions; this counts sequences, not graphs. The scope of the exact negative results is just the unions of the families listed above. Remaining graphs at orders 12–14 can have few leaves, larger sparse cores, larger bipartite parts, or more diverse twin classes; the open minimum-order problem is not closed.

## Reproduction

The directory [verification](verification/) contains the exact calculations. Obtain the public graph atlas archive as atlas.dat.gz; the checked input SHA-256 was 73fc416df0164923607751cb759f4ae81deb5f6550bf25be59c86de3b747e41d. Run prep.py to produce atlas.txt. Build C++ sources with g++ -O3 -std=c++17. For the all-core pass:
```
./gen14 7 <atlas.txt >graph8.txt
./gen14 8 <graph8.txt >graph9.txt
./gen14 9 14 <graph9.txt >graph10-edge14.txt
./leaf 12 14 0 <atlas.txt
./leaf 12 14 1 <atlas.txt
./leaf 12 14 0 <graph9.txt
./leaf 12 14 0 <graph10-edge14.txt
./bip 12 14 4
./twins 12 14 7 2 <atlas.txt
python3 verify.py
python3 extras.py
```
Generate the sparse catalogues by ./gen14 9 12, ./gen14 10 13, ./gen14 11 14 on each preceding catalogue, respectively. Use ./feedback 501 on the resulting graph12.txt. Run ./central 12 14 0 on each sparse graph10.txt, graph11.txt and graph12.txt; the recorded random complement uses ./central 12 14 1 k e 1400 with k=10,11,12 and e=4,6,8. The search did not exhaust connected orders 13–14 at cycle rank three.

**Positive control and nearby order-14 check.** The correctly signed center identity is `P=(-D)*(-4)^(ell−1)/(-3)^ell` for one block. The early comparison used the opposite sign; it was rejected by the positive control and rerun. The published 15-vertex polynomial was reproduced coefficient-by-coefficient from the recovered edges, with block values −19,440 and −20,480. Completed central search counts and the absence of an order-12–14 hit were unchanged. In a separate exact search, delete one vertex of that comparator and toggle up to two remaining edges. Testing one representative of the five private leaves gives eleven deletion representatives. Of 46,057 edit sets, 24,382 connected cases outside the already-excluded at-least-five-leaf family were explicitly evaluated and were nonzero. The rest were disconnected or already excluded. This is a local exclusion around one comparator, not a global order-14 bound. See verification/near.cpp and verification/run-results.txt.
