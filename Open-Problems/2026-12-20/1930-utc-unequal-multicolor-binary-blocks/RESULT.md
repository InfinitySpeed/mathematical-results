# The simultaneous criterion for unequal quotas

Let j>=1 and p>=2. Write E_j for the set of least denominators of the strictly positive solutions C^(-1)1 for invertible binary matrices C of orders at most j. Put H=floor((j+1)^((j+1)/2)/2^j), m=2^j, R=max(1,(p-1)(H-1)). Let k_1,...,k_p be positive integers of total N. Consider the condition

**For every d in E_j, at most one k_i is not divisible by d.**

* Necessity: if N>=H^2, every j-row binary block with row sum N splits into the prescribed degrees only if the condition holds.
* Sufficiency: if N>=mH+H^2 R and min_i k_i>=(m+H)H, the condition guarantees that every such block splits. Alternatively, the sufficient bounds min_i k_i>=(m+H)H and 2 min_i k_i>=mH+H^3 follow directly by repeated use of the known two-part theorem.
* For j<=3 the criterion is exact without size restrictions. For j=3 it means at most one odd quota.

The binary and equal-colour cases belong to [Prajapati, arXiv:2612.28495v1](https://arxiv.org/abs/2612.28495). The additional conclusion concerns all jointly unequal quotas. It does not assert sharp size bounds, compute E_j for arbitrary j, or classify small quotas for j>=4. Compare the earlier formulation of universal two-part decomposition in [Choi–West (2018)](https://dwest.web.illinois.edu/pubs/listspl.pdf).

## Necessity: the obstruction missed by merging colours

Fix d for which at least two quotas are not divisible by d. If some k_i and N-k_i are both nonmultiples of d, [Theorem 3.1 of Prajapati](https://arxiv.org/html/2612.28495v1#S3) directly supplies a block with no such two-part split (N>=H^2). A p-part split would give that two-part split.

In the remaining case every nonzero k_i mod d equals N mod d, which is itself nonzero. Let C of order a<=j realize d, put B=|det C|<=H, and write G=Z^a/CZ^a. In G, the class T of N1 is nonzero and is also the class of every k_i 1 with nonzero residue. The order of [1] is d, by the definition of least denominator. Choose a shortest positive-length list of nonzero binary columns representing T in G. Such a list exists because the basis columns generate G also as a monoid (G is finite). Its length L is at most B-1: the partial sums along a shortest word do not repeat, including the initial zero. Let b be the sum of those columns in Z^a. Adjoin to the list the columns of C with multiplicities C^(-1)(N1-b). These multiplicities are integers because [b]=[N1]. They are nonnegative: by Cramer's rule every coordinate of C^(-1)1 is at least 1/B, and every coordinate of C^(-1)b is at most LH/B since replacing a column of C by an individual binary column gives an absolute determinant <=H. Thus N>=H^2>=LH is sufficient. The resulting block has degree N (repeat a row to reach j if needed). Every part with target class T would require at least L special columns, because ordinary columns of C have class zero. Two disjoint such parts cannot exist. This is a joint obstruction even when every merged two-way criterion passes.

## Sufficiency: reserve small packets for all colours

Apply the cone decomposition of Prajapati, Lemma 2.1: after collecting nonzero column types, write the multiplicity vector as a combination of at most m-1 primitive regular block vectors of degrees in E_j with nonnegative real coefficients. For completeness, normalize by row sum, use the bounded polytope Az=1, z>=0, and note that positive support columns at a vertex are independent; choose independent rows to get an invertible binary matrix. A vertex multiplied by its denominator gives the primitive block. Taking the floors of coefficients discards a residual integral block of degree less than mH. Handle all-zero columns arbitrarily.

Among the whole blocks left, some degree d occurs at least R times: otherwise their total degree is at most H^2(R-1), whereas it is at least H^2R by the hypotheses. Set aside R copies of degree d. Regroup all remaining whole blocks into packets of degree a multiple of d, each using at most d blocks. Whenever d blocks are available, two of their d+1 modular prefix sums agree; take the corresponding nonempty packet. At most d-1 blocks are left ungrouped. Place those and the earlier residual block in the exceptional quota (the sole quota possibly not divisible by d, or any of the quotas if all are divisible). The discarded total is less than (m+H)H and therefore fits.

After division by d, all usable packet sizes lie in [1,H], and the reserve consists of R unit packets. The p-1 nonexceptional integer targets have total at most the available packet mass. Fill them one at a time: take fitting ordinary packets until none fits, then pay the remainder in units. When ordinary packets still remain, the shortfall is at most H-1. Thus the stock covers this situation at every step, by R>=(p-1)(H-1). If ordinary packets ever run out, total remaining mass bounds all remaining demand and the rest can be filled from units alone. All unused packets go to the exceptional quota. This produces the full simultaneous partition.

For the alternate sufficient regime, every two-part split of a quota from any remaining set has the divisor criterion (if the singled quota is the exception, all others are multiples). The lower bounds let Theorem 3.1 be applied even to the last two quotas. Repeat on the selected remainder.

## Unrestricted exactness for three rows and a strict separation

For j=1,2, E_j={1}; for two rows the nonzero columns are full columns and complementary singleton pairs. For j=3, E_3={1,2}: the Hadamard bound is 2 and the three doubletons give denominator 2. If c is the number of full columns, and x_i,y_i count singleton i and the doubleton missing i, regularity means x_i-y_i=b independent of i. Remove c full columns and min(x_i,y_i) disjoint singleton/complement pairs for each i, all degree one. If b>=0, the remainder is b triple-singleton groups of degree one; if b<0, the remainder is -b groups of the three doubletons, of degree two. Write the resulting supply as a units and b' double units, so a+2b'=N. Any quota list with o odd entries can be achieved by this packing when o<=a: give each odd part one unit, then pair the remaining units and distribute all degree-two packets. Parity guarantees a-o is even. When at most one quota is odd, o<=a holds automatically.

If two or more quotas are odd, choose the block consisting exclusively of copies of the three doubletons and, only if N is odd, one full column. Every regular subblock uses equal multiplicities of the three doubletons (solve the row-sum equations), so at most one part can be odd. In fact for an arbitrary block the condition o<=a above is necessary as well: when b<0, each odd subblock must have a full column or a singleton, because any regular subblock built solely from doubletons has even degree. At most c+sum_i x_i=a odd subblocks can occur. When b>=0, a=N and necessity is automatic.

In particular, arbitrarily large triples of odd quotas pass every binary coarsening for three rows: the sum of two is even. They still fail simultaneously, via the block just described. This is an exact infinite separation, not a threshold effect.

## Checks and limits

[verify.mjs](verify.mjs) verifies 9,747 direct three-row block/quota cases from 547 blocks and 56 ordered quota lists; the oracle enumerates potential subblocks, rather than calling the formula. It also checks 2,000 reserve allocations and 57,277 residue packets. Deterministic generated controls supplement, but do not replace, the mathematical proof. See [hypotheses.md](hypotheses.md). We have not proved the smallest size required for general j, or claimed exhaustive priority search.
