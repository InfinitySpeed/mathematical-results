# Structure of the support of a pentagon–heptagon factor

Let G be a finite simple cubic graph whose vertices are partitioned into induced cycles of lengths 5 and 7 (cells). Each vertex is incident to exactly one external edge. Let S be the simple graph on the cells, where adjacency means that at least one external edge joins the cells; its multiplicity is the number of such edges. Say a graph is dyadic-free if it has no simple cycle of length 4, 8, 16, and so on. The conclusions below hold for such a G, with no bound on its order and no symmetry condition.

1. There are no doubled pentagon–pentagon links and no links of multiplicity 4 or more. Tripled links form a matching.
2. Every cell has degree at least 3 in S. In particular a 5-cell incident to a tripled link has its other two external edges on separate single links.
3. At a 7-cell tripled to a heptagon, every doubled neighbor is a pentagon. Thus in a pure heptagon factor, the support has minimum degree at least 4, and every endpoint of a tripled link has degree exactly 5.
4. **If S itself is cubic, the numbers P and H of pentagons and heptagons satisfy H ≤ P ≤ 2H.** The detailed incidence structure and the exact equality condition are below.

## Local verification and proof

Each external-edge endpoint is a different vertex of its cell, so a link of multiplicity k is a bijection between two k-subsets of ports. To rule out k or higher it is enough to rule out exactly k: discard extra connectors. The pair checks rule out k=2 for (5,5) and k=4 for both (5,7) and (7,7). A cycle using two connectors has length 2 plus one of the two arc lengths on either cell. With four connectors it can also use all four. In that case the four chosen ports on each circle can be paired by either of the two disjoint arc matchings along successive gaps; the two matchings on the four connector labels must be different to obtain one cycle. This resolves the 70 labeled (5,7) assignments surviving the two-connector test: each gives an 8-cycle.

For a three-cell star with at most three connectors per link, any simple cycle meeting both leaves crosses each link an even positive number of times, hence exactly twice. Choose those two connectors at each leaf. In the center the four chosen ports must be matched by two disjoint arcs from different leaves. Thus the exact lengths are 4, plus the sum of the two central arc lengths, plus one arc length from each leaf. The two central arc matchings to test are again the successive gap matchings, keeping only matchings that pair across leaves. Edges not in the local star need not be absent. Distinct ports ensure every cycle counted this way is simple. The forbidden size and multiplicity triples below, apart from the explicitly noted negative control, all force one of the indicated lengths once configurations having a dyadic cycle already within a pair are discarded.

| Center, first leaf, second leaf | Link multiplicities | Labeled assignments left after pair test | 8 only | 16 only | Both |
|---|---:|---:|---:|---:|---:|
| 5,7,7 | 3,2 | 6,860 | 0 | 4,900 | 1,960 |
| 7,5,5 | 3,3 | 9,800 | 4,200 | 1,400 | 4,200 |
| 7,5,7 | 3,3 | 5,880 | 0 | 1,960 | 3,920 |
| 7,7,7 | 3,3 | 2,744 | 0 | 2,744 | 0 |
| 7,5,5 | 3,2 | 16,800 | 2,800 | 2,100 | 1,400 |
| 7,7,7 | 3,2 | 16,464 | 0 | 13,720 | 2,744 |

The fifth row has 10,500 further assignments with no dyadic cross-star cycle. It is included as a negative control: a triple and double to two pentagons cannot be ruled out by this argument.

## Cubic-support structure

In a cubic support every heptagon has incident multiplicities 3,2,2, since two triples cannot share a center. A heptagon of type B, tripled to a heptagon, has both double links to pentagons. A heptagon of type A, tripled to a pentagon, may have each double link to a heptagon of type A or a pentagon of type D. All pentagons are type T (3,1,1) or D (2,2,1); all their single links have pentagon endpoints and all double links from type D go to heptagons. The double links form disjoint cycles on A, B and D. If their counts are a,b,d, then b is even and d=b+a-e_A, where e_A is the number of double links between two A heptagons. In particular the number P of pentagons satisfies H <= P <= 2H, where H=a+b is the number of heptagons, since P=a+d=H+(a-e_A) and e_A<=a. Equality P=H holds exactly when no A double edge leaves A. In the absence of tripled pentagon–heptagon links, a=0, so P=H and equality holds. B double neighbors are both type D. Unlike an assumption of equality in all cases this conclusion survives the explicit mixed controls.

For the other global deductions, each pentagon has five external ports. With at most two neighbors the multiplicities must be 3 and 2, and both neighbors would be heptagons; the first star row rules this out. If a pentagon has a triple, the other two connections cannot be a double, by the same row. Each heptagon has seven external ports, so its support degree is at least three. In a pure heptagon factor a triple leaves four connectors. The last star row prohibits even one further double at such a center, so they go to four separate neighbors. A vertex without triple has link multiplicities at most two and hence support degree at least four. Two triple links can share only a heptagon center; the three 3,3 rows prohibit that.

## Replay and scope

Run `node verify-arcs.js` for the port-gap formulas and `node verify-literal.js` for a separate graph walk that constructs the edges and searches actual simple cycles. The complete permitted stars, including controls that survive, are checked by both. These are local exact certificates that imply the structural claims at all graph orders. They are not a lifting theorem for every dyadic cycle in S, a theorem about factors with any other lengths, or a proof that a general counterexample has such a factor.

The background finite baseline is [Ducoffe–Dumitru, Theorem 5.1](https://arxiv.org/html/2609.28594v1#S5). Related distinct approaches are [Fang's short-block analysis](https://hexagonmath.org/2612.01080v1) and [Davis's mixed triangle blow-ups](https://itsdavis.com/solved-conjectures/results/erdos-gyarfas-mixed-cycle-double-covers/). The earlier [tripled-link lift](../mixed-triple-link-transfer/) requires a dyadic cycle of the support using the marked link; the restrictions here need no such support cycle. No change to the unrestricted order-40 bound or the status of order 41.
