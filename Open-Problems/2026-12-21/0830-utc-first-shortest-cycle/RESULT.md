# The first-cycle conjecture: sharp exponent four

**Theorem.** For every finite simple n-vertex graph and every specified shortest cycle C of length g, a uniform random ordering of the edges completes C first with probability at least **1/(32 n^4)**. Uniformly as n tends to infinity the lower bound is **(8−o(1))/n^4**. Complete balanced bipartite graphs give (64+o(1))/n^4 for a specified cycle, so the exponent cannot be improved. This answers the c/n^4 question posed by [Jim Geelen, arXiv:2612.30906v1, Introduction](https://arxiv.org/html/2612.30906v1#S1); the [sharp-constant addendum](SHARP-CONSTANT.md) determines the leading constant. It does not determine the finite-n optimum.

More generally, let C have length L in a graph of girth g, and put h=g−floor(L/2). If h>=3, the same method gives probability at least

    (1/2) (1/(4n²))^(L/h).

For shortest cycles with g>=5, set beta=g/ceil(g/2). Uniformly over these graphs the lower bound is (1−o(1))2^beta Gamma(1+beta) n^(−2beta). In particular the odd-girth exponent is strictly below four at every fixed odd g.

## 1. What needs to be excluded

Assign independent uniform [0,1] labels to edges and expose them in increasing order. Condition on C being entirely present at a deterministic time p, or on its last edge having label T=p; all labels outside C remain independent. It suffices to exclude two types of witnesses in the p-random edges outside E(C):
* a simple cycle using no edge of C (it may meet vertices of C);
* a simple path with different endpoints in C, all internal vertices outside C, and no edge of C (an ear).

A different cycle with at least one edge in C contains such an ear: split its off-cycle edges at every visit to a vertex of C. Conversely an ear plus either C arc gives a competing cycle, so the two obstructions form an exact test. An ear has length at least h, because its union with a shorter C arc is a cycle of length at most its length plus floor(L/2). C's last label has density L p^(L−1); ties have probability zero.

## 2. Sparse witness descriptions

Assume h>=3. Set r=h−1 and t=floor((h−1)/2). Since L>=g, we have g>=2h−1=2r+1. Between two specified vertices there is at most one simple path of length at most r, as two produce a cycle of length at most 2r.

There is also at most one path of length at most t from a given vertex outside C to C with no interior vertex on C. Two different such paths with the same endpoint yield a cycle of length at most 2t. Paths with different endpoints contain a connecting path of length at most 2t through the union (trim at a common vertex); joining its two endpoints by their shorter C arc produces a cycle of length <=2t+floor(L/2)<g.

An oriented ear of length ell in (2t+(j−1)r, 2t+jr], j>=1, is specified by j+1 vertices: those at distance t,t+r,...,t+(j−1)r from its start, and the vertex at distance t from its end. The first and last C attachments are uniquely recoverable, as are all intervening paths, including the final segment of unknown length <=r. Reversing the ear gives a different tuple. Thus the group contains at most n^(j+1)/2 undirected ears, simultaneously for all lengths in the group. In particular there is no extra factor for a sum over possible lengths.

A simple cycle of length in ((b−1)r,br] is described by b vertices: a chosen start, then marks r edges apart, with final closing segment of length <=r. Every oriented start gives a distinct valid tuple (including the reversal, since the total length exceeds 2r). Its group contains at most n^b/(2g) undirected cycles. The first possible group is b=3. This count upper bounds cycles avoiding E(C).

## 3. Explicit bound, all girths

Take p^h=1/(4n²) when h>=3, q=n p^r. Then r/h>=2/3, hence q<=n^(−1/3)<=5^(−1/3)<3/5. Also 4t>=h, so n p^(2t)<=1. By the preceding counts, the sum of ear survival probabilities is at most

    (n² p^h + n³ p^(h+2t)/(1−q))/2 < 7/16.

Indeed group 1 has minimum length h, and group 2 has minimum length 2t+r+1=h+2t. Later groups form the geometric progression of ratio q. The sum for other cycles is at most

    (n³ p^(2h−1) + n⁴ p^(3r+1)/(1−q))/(2g).

The first numerator term is <=(1/4)^(5/3)<1/8, since 3−2(2h−1)/h<=0. The second before division by 1−q is <=(1/4)^(7/3)<1/16, since 4−2(3h−2)/h<=0. With g>=5 this entire contribution is <9/320. These sums total less than 1/2. Independence of the pinned edges now proves the general L,h claim. For shortest C we have L=g and 1<=g/h<=2, so the resulting bound is at least 1/(32n^4).

If g=4 and L=4, take p=1/(2n). There are at most n ears of length two: each outside vertex can be adjacent to at most two C vertices, which must be antipodal because the graph has no triangle. Longer ears of length ell have at most 6 n^(ell−1) possibilities. Other cycles of length ell have at most n^ell/(2ell) possibilities. The sum of survival probabilities is at most 1/(4n)+6/(4n)+1/64<=29/64, using n>=4. Hence the same bound follows. If g=3, take p=1/(4n). The ear count is at most 3 n^(ell−1) for ell>=2 and the cycle count is as above starting at ell=3. The sums total less than 1/2, proving 1/(128 n³); this implies the stated n^-4 bound for n>=4, and at n=3 the claim is immediate.

## 4. A uniform asymptotic constant

### Girth at least five

Let C now be shortest, and set p^h=a/n² for a in any fixed bounded positive interval. Write q=n p^r=O(n^(−1/3)) uniformly in h. The group-1 ear contribution is at most a/2. The total cycle contribution is O(n^(−1/3)), by the exponents in §3. Ear groups j>=3 contribute O(n^(−1/3)). Indeed n p^(2t)=O(1) and the extra ratio q gives the estimate.

For h!=4, 4t/h>=4/3, so even group 2 is O(n^(−1/3)). For h=4 (g=7 or 8), group 2 ears of length >=7 contribute at most n³p^7/2=O(n^(−1/2)). An ear of length exactly six has three marks at indices 1,4,5, with the last two adjacent. There are at most n m such unoriented tuples when the graph has m edges. Since absence of a 4-cycle implies sum_v binom(deg(v),2)<=binom(n,2), convexity gives m=O(n^(3/2)). Hence these length-six ears also contribute O(n^(−1/2)). All errors are uniform in h and bounded a.

The events of absence of each witness are decreasing events in a product probability space. Harris's inequality bounds the probability that none survives by the product of their individual absence probabilities. Each witness probability is at most p^h=a/n², so the logarithm of this product is at least minus the sum of witness probabilities minus O(n^-2), uniformly on bounded a. Thus conditional on C's last label p we have probability at least exp(−a/2−o(1)) of no competing witness. Substitute a=n²p^h in the density g p^(g−1) and integrate on [0,A]. This gives

    (1−o(1)) n^(−2beta) integral_0^A beta a^(beta−1) exp(−a/2) da,

where beta=g/h is in [5/3,2]. The error is uniform and the omitted tail of the integral tends to zero uniformly as A tends to infinity. Thus the coefficient is 2^beta Gamma(1+beta). At beta=2 it is 8. If beta stays away from 2 along any subsequence, n^(4−2beta) diverges; if beta tends to 2, the coefficient tends to 8 and n^(4−2beta)>=1. This proves the claimed uniform (8−o(1))/n^4 lower bound for g>=5.

### Girth four

A triangle-free graph has m<=n²/4, e.g. every edge has endpoint degree sum <=n, so sum of squared degrees <=mn and Cauchy–Schwarz gives Mantel's inequality. Its adjacency matrix A has spectral radius <=sqrt(m)<=n/2, since the row sums of A² count the degree sum over an independent neighbourhood, at most m. For ell>=4 the number of cycles of length ell is at most

    trace(A^ell)/(2ell) <= 2m (n/2)^(ell−2)/(2ell) <= (n/2)^ell/ell.

For fixed endpoints, the number of length-ell walks is at most n(n/2)^(ell−2), by applying the spectral bound between the two neighbour vectors of Euclidean norms at most sqrt(n), so the total ear survival probability at p=a/n is O(1/n) uniformly for bounded a<2. With x=a/2, the other witness sum is at most sum_{ell>=4} x^ell/ell = −log(1−x)−x−x²/2−x³/3. Apply Harris and integrate, first ending at any fixed x<1 and then sending that endpoint to 1. The asymptotic coefficient in the n^-4 lower bound is at least

    64 integral_0^1 x³(1−x) exp(x+x²/2+x³/3) dx > 8.

The strict inequality follows already from integrating the quadratic lower bound 1+u+u²/2 for exp(u), producing a rational greater than 8 (approximately 8.368). Girth three was already settled with order n^-3. Consequently the constant 8 holds uniformly over all girths.

## 5. Sharpness in order and credit

For K_{a,b} with a,b>=2 there are binom(a,2) binom(b,2) four-cycles, and symmetry gives equal probabilities of winning for each. Their probabilities sum to at most 1, yielding at most (64+o(1))/n^4 in the balanced family. We do not assume the first cycle is necessarily a four-cycle. This supplies exponent sharpness and is the standard obstruction anticipated by Geelen.

Geelen credits Chandrasekaran–Chekuri–Zhu for an inverse-polynomial circuit isolation strategy. The improvement here comes from counting only the primitive obstructions after fixing C and, in that count, specifying the short boundary paths by their *outside* endpoints. Harris, the elementary spectral estimate, and the asymptotic integration are standard tools. Priority beyond the checked literature is not asserted. This is a mathematical proof with finite independent controls, not a numerically inferred exponent.
