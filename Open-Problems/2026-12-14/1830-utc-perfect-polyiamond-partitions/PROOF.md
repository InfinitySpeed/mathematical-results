# A necessary arithmetic condition for full chords

A **full chord** is a whole segment of a lattice line across the hexagon, lying in the union of interfaces. It need not bound a single piece. Each side is a union of whole pieces: a convex piece that had interior on both sides would meet the chord in its interior.

For side length n, the side nearer the boundary has m strips, 1 ≤ m ≤ n, and area C=2mn+m² unit triangles by Roldán’s Lemma 2.2. If a perfect k-piece partition has a full chord, the cap contains an integer j of its pieces, with j/k = (2mn+m²)/(6n²). Write m/n=a/b in lowest terms. Then
```
j/k = a(2b+a)/(6b²),
denominator = 6b² / gcd(6,a(2b+a)).
```
The latter identity uses gcd(b,a(2b+a))=1. In particular b² divides k. This is necessary, not a geometric sufficiency claim.

For a noncentral chord b≥2. If b=2 the only denominator is 24. If b=3 the denominators are 54 and 27, and if b=4 each is 32. For b≥5 the denominator is at least b²≥25. Consequently **a noncentral full chord requires at least 24 pieces**, and at k=24 only m=n/2 and j=5 are possible (the rest of the hexagon contains 19 pieces). At a central chord j=k/2, requiring even k. In particular any perfect partition into five pieces, or into any odd k≤23, has **no full chord**. For squarefree k, central chords are the only possible full chords at every k.

There is never a full chord peeling off exactly one piece in a perfect partition into k≥3 pieces. If the chord caps the smaller side, 1+6/k must be a rational square; thus k(k+6)=s² for an integer s. The factorization (k+3−s)(k+3+s)=9 has only positive factor pairs (1,9) and (3,3), giving k=2,0. A single piece cannot be on the larger side for k≥3, as it would have area less than half. A partition formed entirely from parallel full chords cannot be perfect with pairwise non-congruent pieces for any k≥2: equal areas uniquely determine the cut lines within that direction because cap area is strictly monotone, so central inversion takes one outermost piece to the other, making them congruent.

Quantitative check. With k pieces, a cap containing j (1≤j<k), total area A=6n², and defect D, the two side means differ by |kC−jA|/(j(k−j)), so D is at least that quantity rounded up. This applies to every full chord, not just perfect partitions. The remaining unrestricted questions, including five-piece layouts without a full chord and the existence of a perfect partition, are open.

Attribution: Érika Roldán, [arXiv:2612.12915](https://arxiv.org/abs/2612.12915), Lemma 2.2 is the geometric area input; Question 10.1 is the motivating open question. The statements above do not replace Roldán’s classification of three- and four-piece partitions. No priority claim is made beyond the scoped comparison in README.
