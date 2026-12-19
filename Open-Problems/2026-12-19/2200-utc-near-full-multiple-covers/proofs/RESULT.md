# Near-full multiple covers: exact support and counting threshold

Let `F` be a finite k-uniform family with ordinary transversal number i+1, i≥1. Put s=k−p≥1 and P(s)=floor((s+1)^2/4). A cover here is a (p+i)-set meeting every member of F at least p times. Since τ(F)=i+1, all these covers are inclusion-minimal.

**Theorem.** If p≥P(s)+1, all covers together use at most k+i points. Consequently the exact maximum is

    φ_{i+1}(k,p,i) = binom(k+i,s).

Equality is attained only by the complete k-uniform family on k+i points, ignoring isolated ground-set points. The support cutoff is sharp: for every s≥1 and i≥1 there is a family at p=P(s) with τ=i+1 whose covers together use more than k+i points. This last assertion is about support, not a claim that the counting formula fails at that boundary.

## Proof of support

Write m=p+i. If C is a cover and D is an i-subset of C, some edge E avoids D by τ(F)>i. It meets C in exactly C\D, a set of p points, and has exactly s points outside C. For another cover C′ write a=|C\C′|. Choose D so that the number of these a points left in C\D is min(a,p). The requirement |E∩C′|≥p gives min(a,p)≤s. In the claimed range p>s, so a≤s. Every pair of covers therefore has union of size at most m+s.

Suppose the union of all covers exceeds m+s. Take an inclusion-minimal collection C₁,…,C_t with union U of size m+b, b≥s+1. The preceding pair bound gives t≥3. Every cover C_j has at least b−s points private to it: deleting it leaves a union of size at most m+s. Each of the t complements U\C_j has b points. The private points belonging to other covers force (t−1)(b−s)≤b, hence t≤s+2 as b−s≥1.

Each private point is counted t−1 times in the sum of complement sizes but only once in the union of the complements. Private points from distinct sets are disjoint, so
```
|intersection C_j| ≥ m+b − tb + t(t−2)(b−s)
                   = m − [(t−1)b − t(t−2)(b−s)].
```
For t≥3, the bracket decreases as b increases. Its value at b=s+1 is (t−1)s−t²+3t−1, at most
`floor((s+3)^2/4)−s−1 = P(s)+1`.
Thus the common intersection contains at least i points. Take an i-set D in it. The edge E avoiding D must contain every C_j\D, each of size p: hence it contains U\D, of size p+b>k. Contradiction.

## Counting and equality

A support of size at most k+i allows at most binom(k+i,m)=binom(k+i,s) covers. For equality they must be all m-subsets of a set U of size k+i. An edge not entirely in U would miss the p threshold on at least one such cover: minimize its intersection by omitting up to s of its U-points. Thus F⊆binom(U,k). Every i-subset D of U is avoided by an edge, whose only possibility is U\D. This forces F=binom(U,k). Conversely that family has τ=i+1 and all the specified covers.

## Sharpness of the support threshold

For s≥2, take t=ceil((s+3)/2) and a=s−t+2. Set p=P(s), m=p+i and take a universe U of size m+s+1. Choose distinct private points z₁,…,z_t and disjoint sets A₁,…,A_t each of size a, disjoint also from the private points. Take C_j to be the complement of A_j and of all z_l with l≠j. These C_j have size m and union U. Their common intersection has size exactly i−1, since t(a+1)−(s+1)=P(s)+1. Every proper subfamily of the C_j misses a private point.

Make F consist of U\Y for all (i+1)-subsets Y not contained in any C_j. These are k-sets, and each C_j meets them in at least m−i=p points. Given any i-subset D, the C_j containing D are a proper subfamily. If it is nonempty, append a private point absent from their union, hence not in D. If it is empty, append any point outside D. Neither extension lies in a C_j, so some edge avoids D. Conversely an (i+1)-subset of any C_j meets every edge by definition. Thus τ(F)=i+1 and its cover support exceeds k+i. For s=1, p=1, use i+1 disjoint 2-edges and pick one point from each. The proof does not claim that these examples maximize the count.

## Consequence for cross-intersecting families

Apply Theorem 1.6 of [Bai et al., arXiv:2612.27071v1](https://arxiv.org/html/2612.27071v1#S5), with q=i+1. For fixed k,p,i,ℓ in this range with ℓ≥k+p+i+1 and sufficiently large ambient n, the maximum sum of sizes of cross-p-intersecting families `F⊆binom([n],ℓ)`, `G⊆binom([n],k)`, τ(G)≥i+1, is
```
binom(k+i,k) +
Σ_{j=p+i}^{min(ℓ,k+i)} binom(k+i,j) binom(n−k−i,ℓ−j).
```
Indeed the unique extremizing inner construction supplied by the counting theorem is the complete k-uniform family on a (k+i)-set U. Intersecting every one of its members in p points is equivalent to taking at least p+i points of U. This is a new application of their transfer theorem, not a new proof of that theorem.

For example, at k=8,p=5,i=20 the exact count is 3,276 versus the general Proposition 1.1 upper bound floor(56(8/5)^20)=676,998. For fixed k,p<k in this range, the exact expression is polynomial in i, whereas that general upper bound is exponential in i. This neither resolves the fixed-p asymptotic Conjecture 2.1 as k→∞ nor establishes the count below the support cutoff. The literature check is not a priority guarantee.
