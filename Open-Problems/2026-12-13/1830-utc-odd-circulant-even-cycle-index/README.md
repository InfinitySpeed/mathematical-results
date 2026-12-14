# Diko–Mazák Conjecture 5: a second all-orders degree-eight family

**Theorem.** For every odd integer n ≥ 11, the even-cycle-decomposition index of C_n(1,2,3,5) is 5. The general conjecture remains open. This is a fixed-generator infinite family, not a proof for all degree-eight circulants.

An even-cycle-decomposition (ECD) color class is a union of vertex-disjoint even simple cycles. On odd n its size is at most n−1. Since the graph has 4n edges, four classes cannot suffice. It remains to construct five.

## Certificates and a gluing proof

For a two-step graph C_n(a,b), a row indexed by i records the outgoing edge labels at steps +a and +b. Use pairs of labels (0,1), (2,3), (4,5): requiring every pair to appear either zero times or exactly once each at each vertex makes each class a union of disjoint even simple cycles, since the labels alternate around its components. A raw certificate uses `x` on exactly the four edges of the square (0,a,a+b,b); such occurrences receive label 4 on step a and label 5 on step b. Other edges use 0 through 3. Thus the third class is a single square.

At cut i before row i, record separately the outgoing labels at step d from rows i−d through i−1 for each d in {a,b}; read rows modulo the seed length. The state determines the arriving labels. A transition appends the two outgoing labels and shifts both windows. The local vertex condition is determined by this state and the transition labels. At two equal cut states i and i+p with a+b < i and i+p ≤ n, the intervening row block may be repeated any number of times, because it is a closed path in this finite transition system. The first a+b+1 rows are untouched, and the intervening block has no `x`. Hence the square remains exactly at its original positions, and all other labels still satisfy the local condition. Equivalently, the same periodic frontier session closes after inserting the repeated strip. The new n is still greater than 2 max(a,b), so actual edges are all distinct and the graph is simple.

* (1,2): seed lengths 11 and 13, each with a four-row closed block, cover all odd n≥11. These are certificates for the additional square-class requirement; Diko–Mazák already proved the unconstrained index of this two-step family.
* (3,5): the following triples (seed length, cut, closed block length) cover all ten odd residues modulo 20 because the listed closed length divides 20. The other n≥13 smaller than their residue's seed are covered directly by finite certificates for every odd n from 13 to 69.
* Pump triples: (35,12,10), (37,15,4), (39,19,20), (43,16,10), (47,17,20), (51,41,10), (53,32,4), (61,32,20), (65,9,20), (69,22,4).

For n≥13 put the (1,2)-square on vertices {0,1,2,3} and translate the (3,5)-square by 4, placing it on {4,7,9,12}. They are disjoint, so their two singleton classes may merge, while the other four keep distinct colors. The separate n=11 witness uses five classes directly. Alternatively multiplication by 3 modulo 11 identifies n=11 with Diko–Mazák's known (1,2,3,4) family.

## Arbitrary degree corollary

For r≥2, use the (3,5) pair and any r−1 pairs (t_i,2t_i) with all step directions distinct, 0<t_i<2t_i<n/2 and gcd(t_i,n)=1. Each latter step pair is isomorphic via multiplication to (1,2), and has a decomposition with one square. If n>16(r−1), place the r squares by successive translations: each earlier four-element set forbids at most 16 translations. Merge them into a common color. This gives exact index 2r+1 by the odd-order lower bound. E.g. t_i=4^i for i=0,...,r−2 and sufficiently large odd n gives connected examples at every degree 4r. The translation argument is a specialization of Diko–Mazák's prior pairing-and-rotation method; the new square-class input is (3,5).

## Reproducibility

Run `node verify.mjs` (no dependencies). It reads the literal seed labels, tests the cut-state identities, constructs the claimed classes and independently replays the actual modular edge lists, walking every component and checking edge uniqueness, cycle parity, and same-color vertex disjointness. It covers 193 full circulants (including all odd n from 11 to 389 and three larger cases 1001,2049,10001), 204,204 full-graph edges, 65 further pair-certificate controls and all 138 pairing/translation options for the Theorem 19 sufficient test across odd n=11,...,101. That test fails to establish this family at 31 of the 46 orders; this is a comparison with that test, not a count of previously unsolved instances.

## Sources and scope, gate checked 2026-12-13

* Alex Diko and Ján Mazák, [Even cycle decompositions of small regular graphs](https://arxiv.org/html/2611.41240v1#S8), 2026-11-30 v1, §8 Conjecture 5. Theorem 19 is the unit-step reciprocal-parity test; Theorem 20 proves (1,2) and (1,3); Theorem 22 covers (1,2,3,4); Corollary 24 gives the conditional general rotation argument.
* [TrureTuring #39947, Dec. 4 primary claim and construction](https://github.com/the-omega-institute/trureturing/issues/39947#issuecomment-7421186830) gives a complete paper proof for degree four, a 3r upper bound for higher degrees, exact Cartesian-product cases, and higher-degree computation through order 35. It gives a specific obstruction to selecting step squares in another n=13 example. It does not claim an all-order theorem for (1,2,3,5).
* [TrureTuring degree-six result](https://www.trureturing.org/research/diko-mazak-2026-question-2-six-regular/) concerns Question 2 and is not the conjecture here. Exact family/key phrase searches returned no directly equivalent all-order proof; no priority guarantee.
* This scheduled pass does not claim a new degree-four theorem, improvement over the finite census inside its range, or settlement of general Conjecture 5.

Four research passes: dated primary-source and competitor scope gate; exact small and seed CSP; frontier construction; independent graph-level and prior-criterion checks. The randomized seed search made 313 prescribed seed/base trials, then deterministic searches supplied 29 finite gap certificates with at most 141 recursion nodes each. The 138 separate finite parity tests concern a prior method, not 138 general conjectures.
