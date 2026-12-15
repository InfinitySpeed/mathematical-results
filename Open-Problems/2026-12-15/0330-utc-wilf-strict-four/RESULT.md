# Strict Wilf inequality at depth at most eight, and at every depth for multiplicity five

Let S be a numerical semigroup of embedding dimension 4 and multiplicity m>4, with conductor c, L elements below c, and Wilf number W=4L−c. Write k=ceil(c/m). For **all m>4 and k≤8**, the minimum W at each nonempty depth k is **2 floor(k/2)**. For **m=5** this sharp minimum holds at **every** depth. Neither statement settles arbitrary depth and multiplicity. See [the dated literature baseline](README.md); the result concerns strict W>0, not the non-strict four-generator theorem already in the literature.

## Complete finite reduction and two exact replays

Let U=(K+1)m−1. For c≤Km, each residue minimum w_r is at most c+m−1≤U, and each minimal generator other than m is one of those minima. A nonzero summand is at least m+1, so a word representing an Apéry value has total degree at most K in the three other generators. Thus m≤binom(K+3,3), by counting these nonnegative triples including zero. For fixed m, enumerate sorted a<b<d from m+1 through U. Remove redundant generators: multiples of m, b∈<m,a>, and d∈<m,a,b>. Also remove repeated residues (then a smaller generator plus multiples of m represents the other). If fewer than m weighted triples ia+jb+hd fit under U, this triple and any coordinatewise larger triple cannot supply all residues. No pruning requires a conjectural bound.

Method A directly finds each residue minimum by enumerating the weighted triples. It obtains c=max(w)−m+1 and g=(Σw−m(m−1)/2)/m by counting missing numbers in each residue. Method B uses exact forward additive membership on every integer through U and stops upon m successive members; all following integers are then members by adding m. It obtains c from the last gap, and g by counting gaps directly. A separate raw check at K=3 used no weighted-triple pruning and tested primitiveness by membership of sums. Each counted tuple is one distinct semigroup because the minimal generator set is unique.

| k | Semigroups | Max m | Min W | Ties | Genus >100 |
|---:|---:|---:|---:|---:|---:|
| 2 | 26 | 9 | 2 | 5 | 0 |
| 3 | 256 | 16 | 2 | 2 | 0 |
| 4 | 1,366 | 27 | 4 | 5 | 0 |
| 5 | 5,562 | 38 | 4 | 2 | 23 |
| 6 | 17,980 | 53 | 6 | 5 | 1,932 |
| 7 | 51,516 | 76 | 6 | 2 | 19,705 |
| 8 | 129,234 | 93 | 8 | 5 | 85,815 |

Two methods agree on 205,940 qualifying minimal tuples out of 4,218,375 tested after safe pruning. Depth one is empty because a semigroup with c≤m has c=m and is ordinary, with e=m. Run `node verification/replay.js 8` or change the cap to 3–7.

## Every depth at m=5: a one-period analytic certificate

Let M=c+4, and G_r be the largest integer ≤M congruent to r modulo 5. There are four nonzero Apéry entries w_1,…,w_4, exactly one of which is not a minimal generator. That entry is a sum of two nonzero Apéry entries: if a summand could subtract 5, the sum could too, contradicting minimality in its residue. Neither summand can be in residue zero, since any positive multiple of 5 would also violate minimality. Write the two residues i,j and t=i+j mod 5 (nonzero), with i,j≠t. If i≠j, sum(w_r)≤2G_t+G_h for the remaining residue h. If i=j, let H_i be the largest integer ≤ floor(M/2) congruent to i modulo 5. Then sum(w_r)≤3H_i+G_h+G_l for the other two residues h,l. Both bounds follow by substituting the decomposition exactly. Since W=3c+8−(4/5)sum(w_r), these upper bounds give lower bounds separately in each of the ten possible conductor residue classes modulo 10. Taking the smallest valid bound over the residue pairs for c=6,…,15 gives (6,5,4,3,2,5,4,3,2,5). On increasing c by 10, each distinct-summand bound increases by 6 and each equal-summand bound by 2, whereas 2 floor(ceil(c/5)/2) increases by exactly 2. Thus W≥2 floor(ceil(c/5)/2) for every c at m=5. This argument uses no search over c.

For every j≥1, the even-depth family <5,5j+1,10j+3,10j+4> has residue minima a,2a,b,d for residues 1,2,3,4, hence c=10j and L=3j. The odd-depth family <5,5j+4,10j+6,10j+7> has minima b,d,2a,a, hence c=10j+4 and L=3j+1. In each family the next nontrivial sum (b+a or 3a, whichever is smaller) exceeds the largest of the four listed minima. None of a,b,d can be omitted. This proves W=2j exactly and supplies witnesses at every k≥2. Direct membership checked both families for the first 2,000 j values. The one-period residue calculations and witnesses are in [verification/period.js](verification/period.js).

The finite result does not imply the linear-in-depth bound for m≥6 and depth at least nine. Neither result identifies all minimizers, and neither claims first priority for individual low-depth cases.
