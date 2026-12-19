# Exact unavoidability for directed-spine brooms and the first four-leaf orders

**Scope.** We determine the exact tournament order for every two-ended directed broom defined below, and for all orientations of every four-leaf tree on five through eight vertices. Neither claim settles the unrestricted finite-size Havet–Thomassé conjecture. The one-ended case is the dual of the Benford–Montgomery sharp construction reproduced in [Liu–Gao §1, after Theorem 1.1](https://arxiv.org/html/2612.28847v1#S1); we credit it rather than claim originality. The median-order feedback property is standard; see [Havet–Thomassé](https://www.math.ru.nl/OpenGraphProblems/TimV/%5BHavet%20and%20Thomass%C3%A9%5D%20Median%20Orders%20of%20Tournaments.pdf). The comparison with older results is in the dated [baseline](STATE-OF-THE-ART.md); priority of elementary specializations is not asserted.

## 1. An exact formula for two independent branched ends

Let B(r,s,L) have a directed spine x_0 -> ... -> x_L, with r additional leaves pointing **into** x_0 and s additional leaves pointing **out of** x_L. Here r,s,L are arbitrary nonnegative integers. Put b(t)=max(0,2t-1). Its unavoidability is exactly

    u(B(r,s,L)) = L + 1 + b(r) + b(s).

When r,s,L>=1, the tree has n=L+1+r+s vertices and k=r+s leaves, so this is n+k-2 even though no single vertex is incident to all but one leaf if r,s>=2. In particular every four-leaf (r=s=2) double broom with an arbitrary length directed spine needs exactly n+2 vertices. Its maximum degree is three. This extends the setting of the one-ended example, not the general Liu–Gao theorem. The formula includes both one-ended brooms and mixed stars (L=0).

**Upper bound.** Order the vertices of a tournament of the displayed order to maximize forward arcs. For any interval in the order, moving its last vertex to the front cannot increase forward arcs. It follows that its last vertex has at least half the other interval vertices as in-neighbors. The dual statement holds for the first vertex and out-neighbors. Each consecutive pair is forward by the same argument. Use the middle L+1 vertices as the directed spine. The preceding b(r) vertices have at least r arcs into x_0 if r>0, by the last-vertex property; the following b(s) vertices analogously supply s arcs out of x_L. The three groups are disjoint.

**Lower bound.** Concatenate three blocks A,M,Z of orders b(r),L,b(s), with every interblock arc pointing right. For r>0 choose a regular tournament on A, so each A-vertex has only r-1 incoming arcs in the whole tournament. Thus x_0 cannot lie in A; if r=0 that block is empty. Dually x_L cannot lie in Z, or Z is empty. The block index along the directed spine is nondecreasing. All its L+1 vertices must lie in the middle block of size L, a contradiction. This includes L=0: with two mixed sets of leaves neither outside block can contain the single center.

## 2. First exact four-leaf catalogues

| Target order n | Oriented types | Counts by exact u |
|---|---:|---|
| 5 | 5 | 3 at 7; 2 at 8 |
| 6 | 25 | 5 at 6; 12 at 7; 8 at 8 |
| 7 | 131 | 85 at 7; 43 at 8; 3 at 9 |
| 8 | 552 | 517 at 8; 30 at 9; 5 at 10 |

The maximum at orders 6 through 8 is n+2, versus the 2n−2 all-size four-leaf bound (n=5 is the already-known star control). At order 7, **the only three** orientations requiring 9 are:
- B(3,0,3) and its arc reversal B(0,3,3);
- B(2,2,2), the two-ended example.

Up to isomorphism, the first is omitted at order 8 by exactly the ordered joins R5 -> C3 and R5 -> T3 (R5 regular and T3 transitive); for the dual, reverse all arcs. The two-ended case is omitted by exactly C3 -> T2 -> C3. No other four-leaf pair (target of order 7, host of order 8) fails. The formula in §1 explains every one of these five ordered target–host isomorphism pairs.

At order 8, the only five orientations requiring 10 are B(3,0,4), its dual, B(2,2,3), and an extra dual pair. In the extra pair the target is a 4-star with one short arm pointing into the center and three long arms whose middle vertices point both to the center and to their outer leaves, or all arcs reversed. Each extra orientation is omitted by the same unique nine-vertex tournament (up to isomorphism), the cyclic lexicographic product C3[C3]. The five exceptional targets account for exactly 12 avoiding target–host isomorphism pairs at host order 9.

**A parametric explanation of the extra pair.** Let p be odd, and let three p-vertex regular tournaments be oriented cyclically toward one another. Put k=(3p-1)/2. Consider k arms pointing into the center; some may have a second arc from the center's neighbor toward a new outer leaf. In any embedding, the root must use all k of its in-neighbors. Let A be the root block and B the block pointing to A. These neighbors are every vertex in B and (p-1)/2 vertices in A. A long arm whose middle lies in B can finish only at a still unused vertex in A, since B is exhausted and B sends no arcs to the third block. There are exactly (p-1)/2 unused vertices in A. The local middle neighbors in A can all finish in the third block, toward which A sends all arcs. Therefore exactly 0 through p-1 long arms are possible, using distinct choices in each destination. This proves nonembedding for the order-8 exception (p=3, three long arms required), and embedding of all lower long-arm counts in that host family. The p-generalization is only an obstruction in the specified regular host, not a general tournament upper bound.

**Certificate of exhaustiveness.** Suppressing degree-two vertices of any four-leaf tree leaves one of just two skeletons by the tree degree-sum identity: a 4-star or two adjacent 3-valent vertices each incident to two leaves. We allocate positive subdivision lengths summing to n−1 and assign both directions to each edge. To deduplicate oriented trees we encode each as a rooted tree at every possible vertex by recursively sorting child encodings prefixed with the incident arc direction, then choose the least encoding. A separate Prüfer enumeration regenerates the same oriented lists, using 1, 2, 4 and 8 independent undirected types on orders 5, 6, 7 and 8.

For hosts start at one vertex and extend every isomorphism representative by all incidence patterns. Deduplicate using an exact canonical adjacency key: refine colors invariantly using the current color and multiset of colors of out-neighbors; then minimize the adjacency word over every permutation within the final color blocks. Distinct nonisomorphic tournaments cannot share the same encoded adjacency word; isomorphic hosts have corresponding color blocks. The full census through order eight is 1,1,2,4,12,56,456,6880. For a fixed target, any tournament omitting it has *every* vertex deletion omitting it, so it suffices to extend its previously found avoiders rather than extend all hosts above the target order. If different parent representatives produce the same host, union their remaining target sets. The replay uses two insertion orders for the exact embedding search, checks each lower witness directly, and independently tests the three order-7 exceptions against all 6,880 eight-vertex hosts and all 1,280 raw one-vertex extensions of their avoiders using a plain exhaustive injection predicate. The analogous independent order-8 check for its five exceptions uses 53,600 plain injections/search decisions across the full order-8 host list and raw order-9/10 extensions, confirming the 12 order-9 pairs. The cyclic-product threshold is also replayed by 23,574 literal bipartite matching checks.

**Controls.** The formula's median-order construction was checked using exact forward-arc subset DP on 7,412 nonisomorphic hosts, giving 109,820 explicit parameter-host embeddings and 616,755 checked target arcs. The three-block lower construction was checked at 274 parameter sets; 98 small nontrivial lower cases also used literal embedding search. These checks are independent of the analytic median-order argument.
