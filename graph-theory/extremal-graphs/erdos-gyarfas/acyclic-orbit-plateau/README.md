# No locally maximal orbit tree in an Erdős–Gyárfás counterexample

**Theorem.** Let a finite 2-group P act by automorphisms on a finite simple graph G of minimum degree at least three. In the simple orbit quotient, form the subgraph of edges between equal-sized orbits. A connected component Q of this subgraph is locally maximal if none of its vertices has a neighbor of strictly greater orbit size. If Q is a tree (including a singleton), then G has a simple cycle of length 4, 8, 16, and so on. There is no order cutoff, and other components of the quotient need not be trees. In particular a forest orbit quotient suffices. The unrestricted conjecture and the public order-40 bound are unchanged.

## 1. Reduction to a labelled tree

Assume G has no such cycle. In Q, mark a vertex M if its orbit contains an internal perfect matching; give it label D if it has a neighbor of strictly smaller orbit size. Use the [local orbit lemma](../orbit-local-structure.md) and [downward path lemma](../unequal-orbit-paths.md). The degree in G of a vertex in the corresponding orbit is d_Q+1_M+1_D. Two distinct M vertices cannot be joined by a simple quotient path of length 2^k−1 for k≥1; two distinct D vertices cannot be joined by such a path of length 2^k−2 for k≥2. In a tree this applies to their unique connecting path. Thus each leaf carries both labels, each degree-two vertex must have at least one, and vertices of degree at least three need neither. Delete extra labels on degree-two vertices and all labels above degree two. A singleton cannot meet the degree requirement. It remains to prove no nontrivial finite labelled tree satisfies the two distance restrictions.

## 2. Two distance profiles

For a rooted subtree attached to a parent, let h be its height (maximum distance to a descendant leaf). Write M_h for all distances 0≤i≤h with i≡h mod 2. Define D_h to contain h and the distances h−j for positive j satisfying
- the odd part of j is 1 mod 4;
- j+lowbit(j)−1≤h, where lowbit(j) is the largest power of 2 dividing j.

We will prove that the sets of distances to vertices labelled M and D in this rooted subtree contain M_h and D_h, respectively. All claims concern presence, not multiplicity or exact labels in an actual tree. For the arithmetic, use
S={0,2,6,14,…}={2^k−2:k≥1}, U={1,5,13,…}={2^k−3:k≥2}.
The distance profiles obey, with r≥1 in the first identity and r≥0 in the second,
$$
 D_{2r}={2r-1-4i:ige0, 2r-1-4ige0} cup 2(D_{r-1}+1),
$$
$$
 D_{2r+1}={2r-4i:ige0, 2r-4ige0} cup (2D_r+1).
$$
Indeed, odd j contribute the displayed arithmetic progressions; the terms j=0 and positive even j give the second summands by division by two.

Every D_h meets S: for odd h it contains 0 or 2, for h=0 it contains 0, and for positive even h use the map s→2(s+1) on an S-element of D_(h/2−1). Also D_h meets U exactly when h is not divisible by four. For h divisible by four its odd elements are 3 mod 4, whereas U is 1 mod 4. For h≡2 mod 4 it contains 1. For h odd use the map s→2s+1 from the S-intersection at index (h−1)/2.

One more identity in the form of an existence statement: if r is even and s is odd, then D_r+D_s meets U. For r=0 this is the preceding odd-index claim. For r>0 and r+s≡3 mod 4, take an odd element from D_r and an even element from D_s, the least in their arithmetic progressions. They sum to 1 if r≡2 and s≡1, or 5 if r≡0 and s≡3. If r+s≡1 mod 4, take the even part of D_r and odd part of D_s. The reduced indices r/2−1 and (s−1)/2 have opposite parity and smaller sum; their certified U-element u yields 2u+3 in U in the original sum. This proves the claim by induction including the swapped order of the reduced indices.

## 3. Which child heights can coexist?

Suppose two subtrees of heights a≤b already contain their profiles. The contributions to mutual distances are a choice of one distance from each profile plus 2 (one edge from the common parent to each child).
- If heights have opposite parity, an M vertex at depth 0 and one at depth 1 give distance 3.
- If heights are both odd, write a=2r+1 and b=2s+1. If r,s are both even, pick D depth 0 in each for distance 2; if both odd, pick depth 2 in each for distance 6. If their parity differs, choose x in D_r and y in D_s with x+y=2^k−3, by section 2. Then depths 2x+1 and 2y+1 sum to 2^(k+1)−4, giving a forbidden D distance after adding 2.
- For even positive a,b, the odd depth progressions in D_a and D_b forbid opposite classes modulo four, because they contain depths 1 and 3. For equal classes modulo four, odd+odd depth sums are 2 mod 4 and mixed sums are odd, so only even+even matters for a D conflict. By the formula for D at even heights, this is precisely the same D conflict test at child heights a/2−1 and b/2−1: a depth sum 2^k−4 becomes 2^(k−1)−4. If the reduced indices are both odd they fail by the preceding argument; otherwise both are even and we can continue reducing.
- If a=0, b=0 fails by two D depths 0. For b=2s>0, only even depths matter in D_b; the conflict is equivalent to D_(s−1) meeting U. It does not exactly when s−1 is divisible by four, i.e. b≡2 mod 8.

Together these cases give the **exact compatibility test for the profiles**:
$$
 a=2^j-2,qquad v_2(b+2)=j+1,qquad jge1.
$$
Indeed the positive even reduction divides both a+2 and b+2 by two; the successful base is a+2=2 and v_2(b+2)=2. The M distances after this even-even test are all even, so there is no further M conflict. In particular compatible child heights have consecutive valuations v_2(h+2); the compatibility graph has neither a loop nor a triangle.

## 4. Induction and contradiction at the root

An attached leaf of height zero has both labels, as required. A nonroot vertex with one child is degree two and has one label. Let h be the child's height. If h is even, M at child depth zero forbids M at the parent. When h≡2 mod 4, D at child depth one also forbids D at the parent, so that extension is impossible. When h≡0 mod 4, the required new D point of D_(h+1) is depth zero, supplied by the parent's D. If h is odd, D_h meets U, so a D parent is forbidden (distance goes up by one); the parent must be M, adding depth zero to the shifted M-profile. In these allowed one-child cases the other required D distances are exactly inherited by shifting the child distances. To see the claim about a new point, let the birth time of a positive j in the definition be j+lowbit(j)−1: odd eligible j has birth time j≡1 mod 4, and even eligible j has birth time 3 mod 4.

A nonroot with at least two children can have only two, because three profiles cannot be pairwise compatible. Let their heights be a=2^j−2 and b, with v_2(b+2)=j+1. The height of the parent is h=b+1. The shifted larger subtree supplies all M_h and all of D_h except its single possible new point. To verify the latter precisely, set B=b+2. The only eligible j' born at h=B−1 solves j'+lowbit(j')=B. It is j'=B−2^j, having odd part 1 mod 4 because B/2^(j+1) is odd. The new distance h−j'=2^j−1 is provided by the smaller child's D at depth a, shifted one edge. This completes the profile induction.

At the root of the entire nontrivial tree:
- One child: the root is both M and D. If the child height is even, an M child at depth zero forbids it; if odd, the U-intersection of the child's D distances forbids its D label.
- Two children: they must satisfy the compatibility test, so both heights are even. A shifted M-profile forbids the root's M label. The larger height b has b≡2 mod 4, so D_b contains 1 and the shifted profile forbids the root's D label. A degree-two root needs one of them.
- Three or more children: compatibility would require a triangle among their valuations, which is impossible.

Thus the labelled tree cannot exist. This proves the theorem without enumeration. The [arithmetic audit](formula-audit.cpp) tests the two profile recurrences, the auxiliary sum rule and all 524,800 pairs of heights up to 1023, and [the canonical-profile audit](finite-audit.cpp) separately verifies the rooted transitions and root obstruction through height 8190; both are checks, not bounds on the proof. Public baseline: [Ducoffe–Dumitru, Theorem 5.1](https://arxiv.org/abs/2609.28594). The theorem assumes a useful 2-group action and an acyclic locally maximal equal-size component; neither is forced in general. No first-priority claim is made.

[Independent truncated-mask replay](truncation-control.js): building the relaxed labelled-tree states from scratch and literally checking their witnesses gives radius 7, 15, 31, 63, 127, 255, 511 at the first feasibility level in each respective truncated test. In the 511 test the generated witness has 4,059 vertices and fails the full constraints at precisely one D-pair distance, 1022 (corresponding to a power of two 1024). This is a witness about the restricted label test only, not a graph counterexample. It also explains why checking only a fixed menu of short paths would miss the proved obstruction.