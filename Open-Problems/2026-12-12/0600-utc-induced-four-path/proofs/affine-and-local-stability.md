# Exact upper bound in a family of 32-step graphons, and local optimality

The unrestricted inducibility of P4 is not determined here. We prove that the known lower witness cannot be improved in two structured directions.

## 1. Optimality among all affine joins of two cube squares

Use two copies of the 16 points of F2^4. Within each layer, the graph is a square of the four-dimensional cube (distances one or two), independently aligned by an invertible affine map. Across the layers, choose an arbitrary set A of differences after alignment. Give each layer any mass, distributed uniformly among its sixteen points. Recursively use the same graphon inside each of the 32 parts. The exact largest density in this entire family is 6600/32767. All maximizing joins are equivalent to Kielak's under the stated affine changes, and use equal layer masses.

To prove this, fix the second cube-square difference mask V=6014. Absorb the translation in the affine relation into A. The 20,160 invertible maps send its mask to 168 possibilities. The stabilizer of V has 120 elements and acts on these possibilities with six orbits, represented by 6014, 7102, 11758, 27388, 32488 and 60376, with sizes 1, 30, 60, 60, 5 and 12 respectively. These are exact basis and orbit enumerations in F2^4.

For each representative and each 16-bit cross mask, determine all five counts N_i of induced P4s with i vertices in the first layer. Method one groups all sorted four-tuples of distinct host vertices by their six adjacency type indices. For each type tuple, it computes the 0/1 path predicate for all assignments to the participating cross bits, then expands the predicate by Möbius inversion into multilinear monomials. Subset zeta transform evaluates the resulting polynomial at every cross mask. Independent method two groups quadruples into the 2,360 orbits of simultaneous translation, evaluates the path predicate directly from degree sequences, and uses signed Walsh transforms instead. The full 1,966,080 counts agree. The largest unweighted base counts per orbit are 8,064, 8,192, 8,352, 8,288, 8,576 and 8,800. In the last orbit, the 16 maximizing offset sets are all translates of one another, and a stabilizer map verifies that Kielak's is among them.

Let the first layer have mass a, the second b=1−a. P4 has no nontrivial module: two or three vertices cannot have identical external adjacency to the rest of the path. Since all cross-part adjacencies are uniform deterministic in this section, an induced path must have all vertices in a single part, or one vertex per part. Hence the density of the iterated construction equals

    24 sum_i N_i a^i b^(4−i) / (16^4 − (a^4+b^4)).

After clearing the denominator, the sign of the desired upper bound is the sign of the homogeneous quartic

    6600 [16^4(a+b)^4 − (a^4+b^4)] − 786408 sum_i N_i a^i b^(4−i).

Its scaled Bernstein coefficient with index i is the coefficient of a^i b^(4−i) times 12/binomial(4,i). All arithmetic is integer. Across the six alignment orbits there are 4,501 distinct count patterns (counted separately per orbit). Of these, 3,412 have nonnegative Bernstein coefficients on the entire interval, and 1,089 have nonnegative coefficients after one split at 1/2. Positivity of the original endpoint coefficients makes the polynomial strictly positive away from the possible central zero. At a=b=1/2, equality is precisely the 8,800 base cases. Each repeating node has masses a/16 or b/16; the recurrence has a unique solution since the probability of choosing all four vertices in one part is <1.

## 2. Local stability under arbitrary individual masses and probability perturbations

Fix Kielak's 32-graph. Give the parts unnormalized masses w_j=1+u_j with sum u_j=0. Write E(w) for the weighted sum of its 8,800 induced P4 quartets. The sign of 6600/32767 minus the recursive density has the sign of

    D(w) = 275(32^4 − sum_j w_j^4) − 32767 E(w).

Every vertex is on 1,100 quartets, so the first variation vanishes on the balanced-mass subspace. Write H_ij for the number of quartets through distinct i,j, diagonal zero. The quadratic term of E is u^T H u/2. In normalized F2^4 coordinates, H is block convolution. Its exact two-dimensional character matrices are in the replay: the constant character has layer-difference eigenvalue −180; each of the other 15 matrices is at most −36 times the identity (two principal diagonals and determinant suffice). Thus the quadratic term of D is at least (18·32767−1650) sum u_j².

With eta=max|u_j|, the absolute cubic and quartic contributions of E are at most 1100 eta sum u_j² and 275 eta² sum u_j² respectively. Indeed, each triple product absolute value is at most eta/3 times the sum of its three squares, and each quadruple product at most eta²/4 times its four squares. Count appearances per vertex. The corresponding remainder from −275 sum_j w_j^4 is bounded by 275(4 eta+eta²) sum u_j². At eta=1/64 these bounds leave the positive coefficient 93,208,576/4,096. Therefore the balanced point is the unique maximizer when every relative mass differs by at most 1/64 and the deterministic joins are held fixed.

For a separate stronger *local* assertion, let every one of the 496 random cross-part edge probabilities move independently away from its original 0/1 entry, and allow arbitrary nearby masses simultaneously, using one recurring graphon for the 32 part interiors. We account for repeated part labels, which can create P4s once edges are no longer deterministic. At the reference graphon the two-sample edge density is 16/31. The three-sample edge-count probabilities for 0,1,2,3 edges have numerators [110880,380160,380160,143616] over 1014816. These follow by counting distinct classes directly (480,1920,1920,640 triples), two equal classes via 16/31, and three equal classes by the self-similar recurrence. For a triple, exchangeability divides each count probability by the number of patterns with that edge count.

Now enumerate each four-draw part multiset except the all-equal case. For each, the internal edges have the exact preceding size-two or size-three laws, independently for disjoint parts. For each cross occurrence flip just that occurrence and count the change in the P4 predicate. The 496 resulting one-sided derivative values (scaled by 31 and by 32^4 before dividing by the positive recursion denominator) are:

| Original | Scaled first variation toward flipping | Multiplicity |
| --- | ---: | ---: |
| edge | −6336 | 80 |
| edge | −9312 | 80 |
| edge | −12288 | 80 |
| edge | −18240 | 16 |
| nonedge | −14496 | 160 |
| nonedge | −20448 | 80 |

In the self-similar density recurrence, internal two-/three-sample probabilities change smoothly with masses and edge probabilities: solve the lower-order recurrences in sequence with denominators 1−sum w_normalized^k. Their derivative contributions to the top coefficient vanish at the reference graphon, because uniform deterministic joins cannot produce a P4 for mixed part repetitions. All first variations toward an edge change are therefore strictly negative, and by continuity remain so in some joint neighborhood. In this neighborhood moving edge probabilities back to their reference entries strictly increases the density if any entry changed. Section 2's mass result then shows strict local optimality in this finite-dimensional class, even with simultaneous arbitrary changes of the 32 masses and 496 probabilities. It does not claim optimality under adding a new part or arbitrary graphon perturbations.

Run [the integer replay](../verification/check.js) with Node. The concentration bounds are mathematical, not fitted to random weight samples. Graph and bound 6600/32767 are due to Kielak; the claim here is about the restricted optimization and local stability tests, not priority or a global lower or upper improvement.
