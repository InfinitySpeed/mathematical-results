# Four more necessary deletions in the nine-cube

**Theorem (computer-assisted).** Every feedback vertex set of the nine-dimensional cube Q9 has at least **230** vertices. The documented interval **226–236** therefore becomes **230–236**. Splitting Q10 into two copies of Q9 gives the unconditional lower bound **460**, versus the 457 lower bound attributed to Pike by Zou. Neither exact value is proved. The proof consists of a general parity argument, an exact finite check for small minority sides, and a short case analysis for the rest. The appendix verifies the known-size upper construction too.

## 1. Parity and edge budgets

For a target cardinality k choose a feedback vertex set S of that size with its smaller parity class B as small as possible; ties can be resolved arbitrarily. Write b=|B|, A=S minus B, and d=e(A,B). The 9-regular cube has 2304 edges and 512 vertices, so its retained forest has 2304−9k+d edges. At k=229 this gives d≤39. If no set of cardinality 229 exists, no smaller set exists either, because every superset of a deletion set is again a deletion set.

When b=0, every pair of retained vertices of the deleted parity has distance at least four, since a pair at distance two has two retained common neighbors. Thus k≥256−A(9,4)=236 by the cited coding result.

For w in B let r(w) count its retained neighbors. Then d=Σ(9−r(w)). A minimum-minority choice has r(w)≥3: restoring w, after deleting at most one of its neighbors, leaves it with degree at most one; delete any additional vertex of the opposite parity if necessary to keep k fixed. For any w the r(w) neighbors can be indexed by coordinate flips. For every unordered pair there is exactly one *other* common neighbor of w's parity. When retained it subdivides the corresponding pair edge. Among the r(w) neighbors these subdivided edges form a forest, so at least C(r(w),2)−(r(w)−1) other vertices of B are represented by distinct missing edges. In particular w has at least (r(w)−1)(r(w)−2)/2 neighbors in the distance-two graph on B.

## 2. A parity-switching rule, and the finite small cases

In any dimension, build a conflict graph on retained vertices adjacent to B by inserting a clique on the neighbors of each hole w∈B. A vertex cover of size at most b allows all of B to be restored after deleting the cover: each restored vertex now has degree at most one. The same argument applies separately to any component of the distance-two graph on B, since distinct components have disjoint neighbor unions.

If all r in a component are at most three, every triangle clique must share an edge with another clique, by the subdivided-forest obstruction. Group the cliques by edge overlap. A nontrivial group containing a triangle starts with that triangle and a neighboring clique, both covered by the two common endpoints. Add each further clique along an already covered edge, requiring at most one new vertex. Isolated cliques have size at most two and cost at most one. This proves that a component with all r≤3 can be switched at no cost. In a minimum-minority set each component must contain an r≥4 hole. Moreover, on any four of its retained neighbors at least three out of the six pair edges must have a missing intermediate vertex. Any three different edges of K4 have at least two incidences with each other, so the three corresponding holes together with their center form a diamond (possibly with the sixth edge) in the distance-two graph. Thus every minority component contains a diamond, in every dimension.

Consequently b≤3 is impossible in the chosen minimum-minority representative. For b=4,…,7 the following exact checks cover each possible maximum r≥4; for b=8,9 use d≤39 to require maximum r≥5. The missing-edge inequality bounds the maximum at five in these last two cases. It suffices to check connected components; for b≤9 disconnected cases are impossible once all components of size at most four are excluded, except a 5+4 split which likewise contains one of those excluded components.

| b | Maximum r | Anchored hole shapes | Viable local forests enumerated | No-cover obstruction |
|---:|---:|---:|---:|---:|
|4|4|3|1|0|
|5|4|23|7|0|
|6|4|286|109|0|
|7|4|5165|1248|0|
|7|5|6|11|0|
|8|5|86|6|0|
|9|5|1888|0|0|

Fix the root at 0 and its r retained neighbors at the first r coordinate units. The root needs at least (r−1)(r−2)/2 missing intermediate vertices. Choose an arbitrary subset of that minimum size from its pair positions and add all other holes successively at distance two from some previously placed hole. This is exhaustive for connected components; intermediate deduplication uses translations only to place the chosen root, then coordinate permutations separately inside/outside its selected coordinates. The normalizer enumerates orders of the exterior-using holes; for each order sorts the outside coordinates by their column of memberships, and independently permutes the first r coordinates. Equal canonical encodings only identify coordinate-permutation equivalents.

Enumerate every actual selected vertex adjacent to any hole, forcing precisely the designated neighbors at the root and between 3 and r at each other hole. Include every undeleted opposite-parity neighbor of every selected vertex. Reject a cycle in this literal induced bipartite graph. This is a necessary test; nothing is assumed about vertices further from the holes. The small-budget rows also check that the sum of retained neighbor counts can reach 9b−39. For every surviving selection the exact recursive vertex-cover test branches on the two ends of an uncovered edge. The two replays use rollback union-find versus literal connected component edge counts, opposite branching order, and agree on every row; a separate unsymmetrized size-five check agrees on feasibility.

## 3. Exclude all remaining minority sizes at k=229

Delete one coordinate when labelling both parity classes by Q8. The open neighborhood of B in Q9 becomes the closed neighborhood of its labels in Q8. By [Harper's vertex-isoperimetric theorem](https://doi.org/10.1016/S0021-9800(66)80059-5), its size is at least the closed neighborhood size of the first b vertices in simplicial order (weight, then lexicographic increasing lists of coordinates). At most 27+b of its vertices lie outside A, so d≥h(b)−(27+b). Together with r(w)'s maximum from Section 1 and d≤39, exact integer arithmetic leaves only
**1–9, 11–13, 16–19, and 22–43.**
Two independently constructed simplicial orders agree. The first interval has been excluded.

Two distinct same-parity cube vertices have respectively 14, 6, or 0 common distance-two neighbors when their distances are 2, 4, or at least 6. This is obtained by counting a pair flip that remains a pair flip after translation by their difference. Any clique in the distance-two graph has at most nine vertices, and any clique of size five or more consists of neighbors of a common opposite-parity vertex: translate a member to zero and observe that an intersecting family of at least four 2-subsets is a star. An outside vertex has at most three neighbors in such a clique (it has distance at least three from the common center; at distance three precisely three of the full nine qualify).

* **b=11–13.** Maximum r≤6. There are h≥4b−39 vertices of r=6, each having at least ten distance-two neighbors in B. Two such sites must be adjacent because their nonadjacent neighborhoods would have union at least 20−6=14. The clique has 5≤h≤9, but degree sum 10h is larger than h(h−1)+3(b−h) for every eligible b and h.
* **b=16–19.** Maximum r≤7. At least 3b−39 sites have r=7. They form a clique (a nonadjacent pair has union at least 30−6=24); thus only b=16 and h=9 can survive the clique-size test. But 15h exceeds h(h−1)+3(b−h) there.
* **b=22–27.** No r=9; at least 2b−39 sites have r=8 and each has distance-two degree at least 21. Even two such neighborhoods have union at least 42−14=28, impossible.
* **b=28–35.** At most one r=9 site, and before b=35 it cannot coexist with an r=8 site, since the union of those neighborhoods has size at least 28+21−14=35. One r=9 site alone cannot save enough edges from 2b. In general let h count r≥8 and l count r=9; the edge budget forces h≥2b−39−l. These high sites form a clique as long as b<36, so h≤9, contradicting the lower bound (even allowing l=1).
* **b=36–41.** Still l≤1. Any two high sites have distance at most four (otherwise their neighborhoods are disjoint and of combined size at least 42), and h≥2b−40≥32. Project to Q8; diameter cannot increase. [Frankl's diameter stability theorem](https://www.cambridge.org/core/journals/combinatorics-probability-and-computing/article/abs/stability-result-for-families-with-fixed-diameter/D090AB65516766E67F1488A47945006D), as explicitly quoted in [Theorem 1.8 here](https://arxiv.org/html/2411.08325v3#Thmtheorem1), bounds a diameter-four family not contained in a radius-two ball by 37−C(5,2)+1=28. Thus the high sites in Q9 lie in the same-parity radius-two ball around the parity lift of its center. Every site other than the center has at most 15 distance-two neighbors in this ball (14 pairs sharing one endpoint, and the center), and at most b−h≤40−b≤4 outside. This violates degree at least 21.
* **b=42–43.** Three r=9 sites would be a distance-two clique (a nonadjacent pair forces b≥56−6=50). Their three distance-two neighborhoods have pairwise intersection 14 and triple intersection 7 (translate the sites to 0,{i,j},{i,k}). The difference between the sum of multiplicities and the number of covered vertices is at most 3·14−7=35. Hence three degrees at least 28 require at least 84−35=49 sites. So l≤2 and d≥b−l≥40, impossible.

This closes every size-229 case. Both slicing for Q10 and the known size-236 construction are elementary: the provided 20 even words are distance-four separated, so their neighbor sets are disjoint; their union with all 256 odd vertices is a disjoint union of stars and isolated vertices. The verification checks all edges and component counts directly.

## 4. Starting points for the next endpoint

At k=230 the edge budget is 47. For any j≤b, apply Harper to the j holes with smallest deleted degree. With total at most D, the sum of the j smallest is at most j·floor(D/b)+max(0,j−(b−(D mod b))), by integer balancing. Thus b≤59, improving the single neighborhood screen's b≤94. An exact branching ledger of additional degree-count relaxations leaves several families; it is **not** a proof for cardinality 230. A heuristic parity-only construction reproduced the known upper witness; no mixed construction with fewer deletions was established.

Run `node verification/replay.mjs`, `node verification/local.mjs` and `node verification/local.mjs --literal`. The latter two repeat the small-hole elimination with independent forest tests. The main global lower bound is computer-assisted, not a fully analytic solution or a priority claim.
