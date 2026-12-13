# Exact affine Ruzsa windows and frozen-core extension rigidity

Sidon–Ramsey SR(k) is the smallest positive N that cannot be partitioned into k Sidon sets. A Sidon set has distinct unordered pair sums, including repeated elements. We use the cyclic Ruzsa seed for p colors, p prime, of period v=p(p−1), and distinguish exact results for this construction from the unrestricted extremal number.

## Normalization and exact computation

Put q=p−1. For a fixed primitive root g, the cyclic label of x is x−g^x (mod p), with exponent reduced modulo q. The modular Sidon property comes from equality of exponents' sums (equal products) and equality of residues' sums, forcing the same unordered roots of a monic quadratic; this is Ruzsa's original construction. Under the general affine read x=u i+a with u a unit modulo v, subtract a and divide by u in the color labels. The resulting label is

    c(i) = i − C h^i (mod p),
    h = g^(u modulo q), C = g^a / (u modulo p).

All primitive roots h and all nonzero C occur (choose u modulo q and p independently). For fixed h, write C=h^t and discard an additive color shift t. This gives exactly the window of c(i)=i−h^i starting at t, where 0<=t<q. As c(i+q)=c(i)−1, equality patterns are q-periodic even though the full cyclic seed has period v. A rainbow window has length at most p; a last-occurrence sliding window over 2p−1 labels finds the exact maximum for each h.

Thus the exact maximization over all affine Ruzsa seeds takes O(p phi(p−1)) color visits after root enumeration and modular powering, versus O(v phi(v)) visits in the direct affine enumeration of the authors' verification repository, a factor on the order of p². This is a per-family exact reduction, not a heuristic. A separate checker for each h obtains the first bad endpoint for every C from the equation C=(j−i)/(h^j−h^i) for indices i<j<p with nonzero denominator. It does not use a sliding window.

By Lemma 3.7 in the baseline paper, reading v+m consecutive labels works exactly when the repeated m residues have distinct colors. Indeed any repeated integer difference reduces modulo v to a repeated modular difference; either the residue-level ordered pair is the same, forcing the placement uniquely for nonzero residue difference if at most one residue per class was duplicated, or the difference is v, which requires two duplicated residues in the same class. The exact window maximum m yields SR(p)>=v+m+1. The witness is recorded as (h,t) giving color i−h^t h^i for i=0,...,v+m−1. Verification checks actual integer differences and unordered sums of these labeled partitions, not just the residue formula.

## Boundary rigidity for fixed core

For each p, h and phase C, fix the entire first v labels. A point x=v+i can always be put individually into its original color when all other new points are ignored. To test an alternative color b, its core point of exponent e is at the unique index

    P_b(e) = e + q ((e−b−C h^e) modulo p), 0<=e<q.

For any such point y=P_b(e), set D=x−y>0 and d=D modulo q. If d and D mod p are nonzero, the only ordered modular pair in color b of difference D is obtained from

    h^f = (D mod p) / (C (h^d−1))  (mod p).

Its actual integer difference is P_b(f+d modulo q)−P_b(f). If equal to D, the proposed color b is impossible since adding x repeats a positive difference already in the core. This produces a color exclusion with three core positions, or two if the equality is a three-term progression. If d or D mod p is zero, no distinct ordered pair in the core has both those difference coordinates. The test is exact; it examines all possible y in color b.

For the primes from 17 through 79, inclusive, every noncanonical color at each of the first m+1 extra positions is excluded for every affine seed. Thus for those primes the exact longest extension with the full core frozen is m, even if the suffix may be arbitrarily recolored. The direct independent implementation at p=17 and p=19 recomputes positive differences of the literal base classes for all 37,872 alternative placements, matching the modular exclusion. This does not rule out editing some part of the core or unrelated partitions.

The conjecture that such rigidity holds for every odd prime is false. At p=3,5,7 an exact branching search over all affine seeds gives longest frozen-core extension lengths 8, 11, 6, beyond rainbow maxima 2, 3, 5 respectively. At p=11,13 some individual alternative colors survive, but the joint exact search still gives max extensions 7 and 7 respectively. Small successful examples don't improve the unrestricted public bounds (e.g. p=7 has a much better unrestricted partition).

## Baselines, exact artifacts and limits

See [LITERATURE.md](LITERATURE.md). Appendix B in the 10 December source gives exact Ruzsa affine maxima only through p=67; we reproduce all 18 rows, then extend the exact table through p=349. The source's general theorem already gives improvements above the bare period by about sqrt(2p); we give explicit numerical refinements within the construction. Comparisons with unrestricted global records are not asserted, notably p=257 may have a stronger Singer-family window from q=256. This case is included in the exact Ruzsa table but omitted from the listed lower-bound refinement targets to avoid confusion.

Run `node verify.js`. It regenerates roots and windows, tests the independent forbidden-coefficient identity, checks literal interval partitions, and replays both boundary checks. The main open questions are better partitions after changes to the first period, global SR maxima, and whether the observed large-prime boundary rigidity generalizes to all sufficiently large primes.

The exact scan tests 4,073 primitive-root rows and 3,689,073 independent coefficient pairs. The 50 listed targets use 306,735,244 exact unordered-sum visits in a literal verifier, which also checks every positive difference. The frozen-core test excludes 21,901,040 alternative placements over primes 17–79; primes 3–13 were treated separately by 141 exact partial-coloring searches. Illustrative lower bounds: SR(71)>=5003, SR(101)>=10136, SR(251)>=62822, SR(349)>=121531. Each listed window is at least 15 and at most 53 points longer than the theorem's guaranteed window for the same prime.
