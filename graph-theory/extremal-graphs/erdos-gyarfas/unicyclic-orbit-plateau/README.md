# Erdős–Gyárfás: a maximal orbit component with at most one cycle suffices

**Theorem.** Let a finite 2-group act by automorphisms on a finite simple graph G of minimum degree at least 3. In the simple orbit quotient, restrict to edges joining orbits of equal size. If some connected component Q of this restriction has no neighbor of strictly greater orbit size and contains at most one cycle, then G contains a simple cycle whose length is a power of two. There is no bound on the number of orbits, the orbit sizes, or the sizes or shapes of trees hanging from the unique cycle. Other components of the quotient are unrestricted.

The tree case was proved in [the acyclic plateau note](../acyclic-orbit-plateau/README.md). The new case here is **unicyclic**. Its proof halves the cycle length while retaining the path obstructions. It uses a small exact finite phase check, independently replayed twice, but no finite bound on the cycle length.

## 1. Decorated cycles forced by a counterexample

Assume G has no dyadic cycle. Use the same orbit labels as in the tree proof. Label M indicates an internal matching and D indicates a downward exit. The original degree is d_Q+1_M+1_D. Two distinct M labels cannot be joined by a simple quotient path of length 2^k−1 (k>=1), and two distinct D labels cannot be joined by such a path of length 2^k−2 (k>=2). These are the [local matching lemma](../orbit-local-structure.md) and [downward path lemma](../unequal-orbit-paths.md). A simple dyadic cycle in Q lifts through the equal-size orbit matchings, as in the [orbit lifting theorem](../orbit-cycle-lifting.md); hence the length of Q's unique cycle is not a power of two.

Let its cycle have length n, and regard it as oriented just to index sites. At a cycle site with no hanging tree, the quotient degree is two; choose one of its labels, giving a bare M or bare D site. At a site with one or more hanging trees, keep one rooted hanging tree and forget any other labels there. The all-order [tree profile induction](../acyclic-orbit-plateau/README.md) applies to that tree: its root has the cycle site as a parent, and every simple path in the tree is a simple path in Q. If it has height h, the two types of label depths measured **from the cycle site** necessarily include 1+M_h and 1+D_h. Here M_h contains the integers from 0 to h of parity h; D_h contains h and h−j whenever j>0 has odd part 1 mod 4 and j+lowbit(j)−1<=h. Write A_h for this abstract site. Bare M has just M-depth 0 and bare D has just D-depth 0.

For sites i,j that are different and for either arc length l between them on the cycle, a depth a in the decoration at i and depth b in the decoration at j have a simple connecting path of length a+l+b in Q. Thus these abstract decorated cycles must avoid the forbidden lengths for matching label types on both arcs. Additional constraints within a hanging tree are not needed below. We prove that **no such decorated cycle of non-power-of-two length exists**.

## 2. Phase rigidity from a finite local test

For a site with any M depths, define its local M parity to be their parity: 0 for bare M, h+1 mod 2 for A_h. Bare D has no M parity. In a consecutive word of sites, the phase at position i is i plus the local M parity, modulo 2. The following finite claim is enough: every decorated cycle of length at least 7 satisfying the constraints through path length 7 has constant M phase on its periodic unfolding. In particular its length is even.

For the check, truncate each profile at depth K=7. For h>=K and depth i<=K in A_h, the test for an M label is the parity of j=h−i+1, and for D it is the conjunction: j has odd part 1 mod 4, and lowbit(j)<=i. The latter is determined by h modulo P=4*2^floor(log2(K+1)), since the lowbit is either already too large or its two relevant bits are in that modulus. Thus representatives h<K+P include every truncated profile, including arbitrarily tall trees. For comparisons one may replace a profile by a componentwise subset, which can only relax its constraints. This preserves the local M parity: an A_h has an M point at depth 1 or 2 and no point at depth 0, and a bare site cannot dominate or be dominated by a different kind of site. Any nonempty subset of its M points has the same parity.

Use words of length six as states and append a symbol exactly when every site pair in the resulting word of length seven passes the label test for forward separations 1 through 6 and prohibited *total* distances through 7. These separations correspond to simple arcs whenever n>=7. A valid cyclic word gives a closed directed walk in this finite graph. Remove vertices with no incoming or no outgoing edge in the remaining graph until stable: every vertex of a closed walk survives. In the minimized alphabet this leaves 2,706 states (13 symbols, 4,638 states including transient start states, 12,678 transitions); none contains two different M phases. A second verifier uses recursive literal depth sets, retains all 21 distinct symbols, and tests periodic SCCs directly: 21,593 full six-site words, 85,615 transitions, 17,948 periodic words in one SCC, no phase defect.

Every three-site word in a valid cycle contains an M-bearing symbol: three bare D sites would have two D points at distance 2. Consecutive six-site windows have a common M-bearing site in their five-site overlap. Therefore their phases agree when interpreted with absolute indices in the unfolded word. Periodicity by n now forces n even. This proves phase rigidity without assuming an a priori alternating pattern of bare M sites.

Short lengths 3, 5, and 6 are checked using both arcs in every pair constraint, with K=15 and the same finite-height reduction. Both independent enumerations reject them; they also reject length 7. Length 4 is not claimed impossible as a decoration, but is already excluded by the dyadic quotient cycle lifting. The proofs of finiteness of the alphabets work for both cutoffs.

## 3. Exact halving by the D labels

Take a valid decorated cycle of even length n>=8. Use the sites on the parity **opposite** the coherent M phase, preserving their cyclic order. Each such site is bare D or A_h with h even; the other symbols would contribute an M label of the wrong phase. Replace the cycle by the cycle on these n/2 sites. Project the depths in the original **D profile** at a kept site as follows:
- an even depth 2d gives an M depth d;
- an odd depth 2d+1 gives a D depth d.

An old arc between kept sites has length 2l if its new length is l. If two projected M points give length 2^k−1, their original D points give 2^(k+1)−2. If two projected D points give length 2^k−2, their original D points likewise give 2^(k+1)−2 (the two odd depths add a further 2). Both are prohibited. The sites are distinct, so the two-arc tests have the same valid interpretation on the old and new cycles.

The projected site always contains an allowable decoration. Bare D projects to bare M. A_0 projects to bare D. For A_(2r), r>=1, use the even-index D recurrence from the tree proof:
D_(2r) is the union of {2r−1−4i>=0} and 2(D_(r−1)+1).
After adding one to these depths, the first part gives projected M depths {r,r−2,...} (through zero or one), which contain 1+M_(r−1). The second gives exactly the projected D depths 1+D_(r−1). Thus use A_(r−1). Dropping any surplus points only relaxes the constraints.

Consequently any decorated cycle of even non-power-of-two length at least 8 yields a smaller decorated cycle of non-power-of-two length. Iteration terminates at an odd cycle, forbidden by the phase check if long and the finite short checks otherwise, or at length 6, also forbidden. This completes the proof.

## 4. A deletion corollary

The reduction uses only necessary label counts and connecting paths. It consequently also rules out any Q with a spanning pseudoforest H (each connected component at most one cycle) satisfying d_H(v)+1_M(v)+1_D(v)>=3 at every vertex, using the original Q labels. All paths in H remain paths in Q, and any dyadic cycle in H lifts using the same orbit matchings. In particular, if Q is bicyclic (|E(Q)|=|V(Q)|+1), every edge on a cycle must touch an orbit whose actual vertex degree in G is 3 in a hypothetical counterexample: an edge joining two degrees at least four could be removed without violating the requirement and would leave a unicyclic connected graph.

## Verification and public scope

Run `node phase-check.js` and `node independent-replay.js`. The two programs use different depth generation, alphabet treatment and graph pruning. Their exact checks concern only the bounded phase lemma and short cycles; the unbounded conclusion follows from the halving proof. The public unrestricted verification remains order 40, [Ducoffe–Dumitru, Theorem 5.1](https://arxiv.org/abs/2609.28594). No priority claim or order-41 certificate is asserted. The existence of such a low-cycle locally maximal component in an arbitrary graph is not known.