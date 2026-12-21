# Unequal universal regular splits: exact regimes and new obstructions

## Definitions and result summary

A j-row binary block has constant row sum N, with arbitrary finite column multiplicities. A quota profile k_1,...,k_p, p>=2, consists of positive integers with sum N; it is **universal** if every such block can be partitioned into blocks with the given degrees. Discard zero columns and assign them anywhere at the end. Use E=E_j (least positive-basis denominators), P=lcm(E), h=max E, A=sum E, H=H_j (maximum absolute binary determinant through order j), and M=max(0,2^(j-1)-j). See the [dated literature gate](README.md) for what was already known. The finite computation below is not an unrestricted solution at j>=6.

## 1. Divisibility for arbitrarily many unequal quotas, and exact answers for j<=5

Every universal profile satisfies:
```
For every d in E, at most one quota is not divisible by d.        (D)
```
This is necessary at all sizes, not an asymptotic statement. Fix a positive basis C of denominator d and duplicate rows to j if needed. Let r_i=k_i mod d, in [0,d-1], and suppose at least two are positive. If sum r_i<d, isolate a quota with nonzero residue; its complement also has nonzero residue. The two-part impossibility is Prajapati [Proposition B.1](https://arxiv.org/html/2612.28495v1), valid without size restrictions. If sum r_i>=d, take floor(N/d) copies of the integral basis block with column counts d C^(-1)1, and r=N mod d universal columns. In any quota block the number of universal columns used must be congruent to r_i, by invertibility and the order d of 1 in the quotient by the basis lattice. Since only r<d universal columns exist, the total demand sum r_i>=d is impossible. A universal column is not among the columns of a positive basis with d>1. Row duplication preserves the obstruction.

For j=1,2 all positive profiles are universal. For j=3 exactly (D) is required (all but at most one quota even). For j=4 require (D) and every quota >=2. For j=5 require (D), every quota >=8, and no quota 11. Here E_j is respectively [1], [1], [1,2], [1,3], [1,5]. These are exact for any number of colours.

**Proof.** Necessity of the additional size checks comes from isolating that quota and using the [Choi–West two-part classification](https://intlpress.com/site/pub/files/_fulltext/journals/joc/2018/0009/0001/JOC-2018-0009-0001-a003.pdf). If a five-row quota is 11, (D) forces all other quotas to be multiples of 60; hence the smaller part of the resulting binary split is indeed 11. For sufficiency, any coarsening of a profile satisfying (D) still satisfies (D); in particular, among two grouped totals at least one is divisible by each d. With five rows a nontrivial group has total at least 16, so no coarsened quota becomes 11. The two-part classifications apply successively while peeling off one quota. For j=1,2 no constraints occur. This uses the published two-part results, not a new proof of them.

## 2. Improved general sufficient cutoffs

For j>=3 put
```
R = M h - 1
T = R + (h-1)h
U = M h + (h-2) A .
```
For two quotas, condition (D) is sufficient when min quota >=T and total >=U. For any number of quotas it is sufficient when the smallest quota is at least T and the sum of the **two largest** quotas is at least U. Keep those two to the end and peel the others. Necessity remains (D), so this is an exact criterion throughout the indicated region.

**Dimension reduction and the integer remainder.** Extract all universal columns and complementary column pairs as blocks of degree one. Consider the remaining types, of column rank r. Project onto r independent rows (on this support); projection is injective on the column span, which contains 1 if the remainder is positive regular. In the projection there are no zero or universal types and at most one representative from each complement pair: if two projections are complementary then the original types sum to 1. Thus there are at most 2^(r-1)-1 active types. The homogeneous equal-row-sum equations have rank r-1 on the support. The cone of regular nonnegative multiplicities therefore has dimension at most 2^(r-1)-r <= M; if empty, the remainder is zero. Conic Caratheodory gives at most M extreme rays. Normalizing to row sum one, each ray is a vertex of the normalized polytope; its positive support B consists of independent columns, so choosing independent rows gives a positive square basis with denominator d in E. Scale the ray to its primitive integral vector of degree d. Take the integer floors of the conical coefficients. Degrees of these whole blocks lie in E, along with the degree-one parts extracted first. Their unassigned integral remainder has degree <Mh, hence at most R.

**Packet argument.** If the total is >=U, the multiset of whole blocks contains at least h-1 copies of some degree d; otherwise their degree sum is at most (h-2)A. Reserve h-1 such copies. Among remaining blocks take zero-sum packets modulo d by looking at 0 and the first d partial sums, until fewer than d blocks remain. Every packet has degree at most dh. The discard (the integral remainder and fewer than d unpacketized blocks) has degree at most R+(h-1)h=T. After dividing by d, the reserved ones and packets of values at most h have all subset sums from zero to the retained total. By (D) one target is divisible by d; it is no larger than the retained total before division because the other target is at least T. This proves the binary claim. Preserving (D) under coarsening proves the multicolour claim.

For six rows E=[1,9] and H=9, so the two sufficient cutoffs (minimum part; total) improve from (657;1305) to **(305;549)**. For seven rows E=[1,18] and H=32, they improve from (5120;36864) to **(1331;3762)**. These are sufficient cutoffs, not minima or an exact classification below them.

**Asymptotic variant.** If desired, substitute the following sufficient cutoffs for the binary split and the same multicolour recursion: minimum part >= R+171 h² and total >= R+2000 h² L ceil(sqrt(L)), with L=ceil(log2(2h)). Hence both cutoffs can be O(2^j h+h² log^(3/2)(2h)), rather than a cubic total-degree dependence in H. If there are h-1 copies of some whole-block degree, the same packet proof works. Otherwise let X be the multiset of whole-block degrees, of size n, sum W, maximum at most h, multiplicity mu<=h-2. Then n<=h², and the total condition ensures n>=2000 h L^(3/2). It follows that n²/(mu h)>=4,000,000 L³ and so X meets the dense hypothesis of [Bringmann–Wellnitz, arXiv:2010.09096, Theorem 4.3](https://arxiv.org/pdf/2010.09096), whose density constant is at most 3,398,400 L³ here. Its retained divisor divides an element of X by Theorem 4.1 (a nonempty retained multiset). One requested quota is therefore divisible by that divisor by (D). Use that quota if it is at most W/2, and its complement in W otherwise. In the former case the required residue is represented by the empty selection, in the latter by the whole multiset. The chosen value is at least min quota minus R. The theorem's lower limit is at most (4+339840L) mu h W/n² <=171h², using W<=nh. Thus the split exists. This is purely a proof of existence in a bounded multiset regime, not a new theorem about general subset sum.

## 3. Exact finite catalogue for one dominant quota

**Theorem.** Fix j, p and the first p-1 quotas, of sum S. Let the last quota be K and N=S+K. Define V=H²(2jH+1)^(j-1). For
```
N >= S + M(S+V)
and N >= V,
```
universality is exactly the finite test below. In particular as K grows it is eventually periodic, with period dividing P_j, for every fixed unequal profile of small quotas. The bound is effective and coarse; no claim that its size or period is minimal.

**Catalogue.** For every j-by-a binary matrix B with independent columns and strictly positive solution b of B b=1, select any a independent rows, with square matrix C, and write r=j-a and Delta=|det C|. Let G=Z^j/B Z^a, and put
```
L_B = Delta*(2rH+1)^r - 1.
```
For every multiset T of at most L_B binary columns with sum class N[1] in G, test whether there are pairwise disjoint submultisets T_1,...,T_(p-1) of T such that each
```
k_i*1 - sum(T_i) belongs to B Z^a_{≥0}.
```
Every test must pass. Tests are finite and depend on K only through K mod P_j. A negative test gives an explicit block by padding those very columns with copies of B.

**Why the multiset bound is valid.** Put J=Delta C^(-1), and write a column v in the selected rows v_R and other rows v_F. Map it to
```
(Delta v_F - B_F J v_R , v_R mod C Z^a).
```
The kernel is exactly B Z^a, so this is a faithful representation of G into Z^r times a group of order Delta. Each coordinate of the first component on binary v is a signed bordered binary determinant, of magnitude at most H. It vanishes on 1. In a minimal submultiset representing N[1], the first components sum to zero. The [Steinitz lemma in dimension r](https://doi.org/10.1007/BF01086559) orders them with every partial sum of sup norm <=rH. (For r=0 this assertion is empty.) If two prefix sums coincide in both components, deleting the interval between them gives a shorter submultiset with the same class, impossible. Including the empty prefix gives the bound L_B. The order of [1] in G is exactly the denominator d of b, a member of E, so each test depends only on N mod P.

**Necessity for N>=V.** Given a failing T, solve B u=N1-sum T. The class assumption makes the unique u integral. For the selected rows, each coordinate of Jv_R has absolute value at most H by Cramer's rule. Also b_i>=1/d. Consequently u_i>=N/d - L_B H/Delta>=0, since d<=Delta and V>=H L_B. Therefore T plus those copies of B is a genuine degree-N block. Any universal split would solve the failed finite test. This argument also applies if T contains basis columns, by regarding its columns as individually labelled.

**Sufficiency.** Extract degree-one blocks as in Section 2; if their number is at least S they fill all small quotas. Otherwise regular degree remaining exceeds M(S+V) by the total assumption. Among the at most M rays in a conical decomposition, one contributes at least S+V in degree. For that ray's basis B this gives capacity at least (S+V)b_i of each basis column. Remove all copies of its column types from consideration; other columns have total class N[1]. Choose a minimal submultiset T among them of that class; the preceding Steinitz argument gives |T|<=L_B. The successful catalogue allocates disjoint T_i plus nonnegative basis counts u_i. Their total demand in basis coordinate t is
```
sum_i (u_i)_t <= S*b_t + L_B H/Delta <= (S+V)b_t .
```
Thus the capacities suffice. Fill the dominant quota with the complement. This works even if a basis spans a **proper** subspace: one must retain the free quotient component rather than test only on the chosen square rows. For j=1,2 universality is already exact by Section 1. This is not a classification of profiles lacking a large quota.

## 4. Six- and seven-row lower obstructions well inside the divisibility regime

For six rows, for **every** positive multiple K of 2520 the profile (K,k) is not universal for any k in
```
1 through 31, or 33,34,37,38,39,40,41,46,47,55.
```
Eight of these were already excluded by the five-row result (1–7 and 11). Thus 33 new sizes in this particular family are independently witnessed; all pass (D), and these 33 pass the full five-row test. No assertion is made for absent sizes. The exhaustive stage is over positive **square** bases through order six and bounded zero-sum-free correction banks, not over all blocks. For seven rows a small bank of nine published positive bases supplies 188 witnessed small quota sizes when K is any positive multiple of 12,252,240, including **223**. The seven-row bank is not an exhaustive basis census.

**Two short explicit witnesses.** Rows and columns of a matrix are encoded by bit masks (bit zero is first). For k=55, the six basis rows are (29,30,45,51,52,56). Use seven copies of column mask 14 and basis multiplicities
```
(6,-1,12,12,25,18) + t*(315,315,630,630,945,945),  t>=1.
```
All row degrees are 2520t+55 and all physical multiplicities are positive. The basis determinant magnitude is 8, and the remaining column has class of order 8. Any selection of degree 55 must use all seven copies, by the class equation and uniqueness among zero through seven copies. Its required second basis multiplicity is then -1. For k=223 the seven basis rows are (7,11,29,62,94,109,115). Use sixteen copies of column mask 105 and basis multiplicities
```
(89,74,44,60,30,-1,15) + t*(5045040,4324320,2882880,2882880,1441440,720720,720720).
```
Here every row degree is 12,252,240t+223. The correction column has order 17 and a degree-223 selection must use all sixteen copies; its sixth basis multiplicity would be -1. Both claims are independently replayed by exact literal Cramer's rule over every possible correction submultiset; the first two sides really are physical binary blocks for every t>=1.

**Finite methods.** For a square basis use the quotient residues of adjugate times the column. A zero-sum-free bank is extended by a residue g only if -g is absent from the current subset-remainder set. Store (subset-remainder set, total remainder) and for each basis coordinate maximize the associated adjugate-row weight. Every extension strictly increases the set. Within one residue retain a maximum-weight column, since the state updates depend only on the residue. When the total class is k[1], the entire bank is forced in any selection (otherwise the omitted complement is a forbidden zero-sum). Thus a weight exceeding k times the corresponding adjugate-one coordinate excludes that k. For the order-six census, sorted positive primitive numerator tuples suffice; each entry is bounded by H_(a-1), from the Cramer minor with one all-ones column. Enumerate all row groups with that numerator-dot-product and take independent row subsets. The 96,801 order-six combinations are counted before nonsingularity; they include 35,983 nonsingular tests across all denominators, with duplicate labels not asserted distinct. The independent replayer uses a different determinant implementation (exact permutation expansion), expands only multiplicity choices of the concrete corrections, and checks witnesses at t=1,2,7; the affine construction proves every t>=1. Smaller sizes, current baselines, and high-parameter formulas are kept separate from the computational witnesses.
