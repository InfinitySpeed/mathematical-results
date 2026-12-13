# A Lucas-number criterion for the absence of an asymptotic integrality gap

Let G(h,k,n) be the minimum weight of an integer demand-k dominating function on the open h-by-n Cartesian grid. Write N=h+1 and let L_j be the Lucas numbers L_0=2, L_1=1, L_{j+2}=L_{j+1}+L_j. Put D=L_N. Define P as the least common multiple of the following applicable factors (the empty least common multiple is 1):
```
3 if 2 divides N;     4 if 3 divides N;     5 if 5 divides N.
```
Set q=D/gcd(D,P). Define w as the positive solution of (3I+A(P_h))w=1. Here P_h denotes the path on h vertices; out-of-range vertical entries are zero.

**Theorem.** For every positive integer height h and demand k, the asymptotic integer strip weight per column equals the continuous bound k sum_i w_i if and only if q divides k. In the equality case the least possible horizontal period of a bi-infinite integer labeling with every neighbourhood exactly k is D/gcd(D,k). Every such labeling is periodic with period dividing P. If q does not divide k there is a strictly positive asymptotic integrality gap; no formula for that positive gap is claimed here.

## 1. Continuous bound and finite-state mean

The map w_i ↦ (1−w_{i−1}−w_{i+1})/3 is a contraction in sup norm and preserves [1/9,1/3]^h, settling existence and positivity. Multiply the neighbourhood inequalities by w_i in row i and sum. Each vertex receives coefficient one except for missing horizontal neighbours on the boundary, where its coefficient is smaller, so G(h,k,n)≥kn sum(w). The constant column law kw attains this after only bounded end repairs in the continuous problem.

For integer labels, columns belong to {0,...,k}^h. For a column b let H_i(b)=max(0,k−b_{i−1}−b_i−b_{i+1}), the residual if there were no neighbouring columns. After a column b has been read with predecessor a, store d=max(0,H(b)−a) coordinatewise. Appending c is allowed exactly when c≥d; the new residual is max(0,H(c)−b), at transition cost sum(c). The left boundary is a zero predecessor, and the right terminal residual is zero. Every state (b,d) with 0≤d≤H(b) can be reached from every other in exactly three moves: append the all-k column, then a=H(b)−d, then b. The all-k column clears both previous requirements and the preceding contribution of a. This also supplies an exit at constant cost.

The minimum mean directed cycle cost equals the limiting minimum weight per column. For the lower bound erase repeated-vertex cycles from a walk (the remaining walk has bounded length); for the upper bound traverse a cheapest cycle repeatedly and use bounded initial and terminal paths, inserting at most one period of all-k padding to cover arbitrary lengths. A directed cycle is exactly a periodic labeling of the infinite strip (periods one and two count the two horizontal neighbours separately, as on the infinite line). In the period sum, every coefficient is one. Since all w_i>0, the cycle attains the continuous bound if and only if every neighbourhood is exactly k. In the strict-gap case the gap is at least min_i(w_i)/S, where S is the number of compressed states: a cheapest simple cycle has length at most S and at least one unit of integral neighbourhood slack. Thus it suffices to classify integer perfect periodic labelings. An arbitrary perfect bi-infinite labeling is automatically periodic: its consecutive column pairs take only finitely many values (entries are in [0,k]), and the exact recurrence determines the next and previous columns uniquely. A repeated pair therefore repeats the entire labeling.

## 2. All possible frequencies

For a perfect periodic labeling x subtract the constant column kw. Expand the deviation in horizontal Fourier modes of the given period and in the vertical sine eigenbasis for the path. Write z=exp(i*pi*l/N), 1≤l<N, for a vertical mode and u for a horizontal root of unity. A nonzero homogeneous coefficient requires
```
1+z+z^(-1)+u+u^(-1)=0.
```
Use [Lam and Leung, On vanishing sums of roots of unity, Theorem 4.8](https://arxiv.org/abs/math/9511209) (J. Algebra 224 (2000), 91–109). A vanishing sum of length five is either a rotated regular pentagon or decomposes into an opposite pair and a triangle. Indeed a minimal asymmetric sum has length at least six by their bound; for a nonminimal sum the only partition of five into lengths at least two is 2+3.

In the pentagon case, one term is 1, so the five roots are precisely the fifth roots and N is divisible by 5. In the pair-plus-triangle case:
- If u+u^(-1)=0, then u has order 4 and z+z^(-1)=−1, requiring 3|N.
- If z+z^(-1)=0, then u has order 3 and 2|N.
- If 1 pairs with −1, that term must be u or u^(-1) (the sine modes exclude z=−1). The other horizontal term is also −1, so z+z^(-1)=1 and 3|N. Its horizontal frequency has order 2, already allowed by the factor 4.
- An opposite pair drawn from one vertical and one horizontal term would also cancel their conjugates and leave 1, impossible.

Thus every horizontal period divides P, in the sense that P is a period of every perfect labeling. Averaging over a period T gives x's row average kw_i, by uniqueness of the same vertical system. Hence Tkw_i is integral for each i.

## 3. Exact denominator

With signed Lucas values L_{-j}=(-1)^j L_j, define
```
W_i = (L_N - (-1)^i L_{N-2i})/5,     0≤i≤N.
```
These are integers because the Lucas sequence modulo 5 repeats (2,1,3,4). The values W_0=W_N=0 and the step-two Lucas recurrence give 3W_i+W_{i-1}+W_{i+1}=D. Thus w_i=W_i/D. Summing the row equations, and using w_1=w_h, gives the explicit coefficient sum(w)=(h+2W_1/D)/5. The first numerator is coprime to D: any common divisor divides D and 5W_1−D=L_{N-2}; the step-two recurrence reduces the gcd of these two Lucas values to gcd(L_0,L_2)=1 or gcd(L_1,L_3)=1. Consequently a perfect labeling has every period divisible by d=D/gcd(D,k), and existence implies d|P, equivalently q|k.

For clarity, the possible common factor has no prime 5 as Lucas numbers are never zero mod 5. Modulo 4 the Lucas sequence has period six (2,1,3,0,3,3); modulo 3 it has period eight (2,1,0,1,1,2,0,2). Thus g=gcd(D,P) is the product of:
- 1 when 3 does not divide N, 2 when 6 divides N, and 4 when N is an odd multiple of 3;
- 3 when N is 2 modulo 4, and 1 otherwise.
This gives a direct formula with no factorization of D. The two factors cannot be 4 and 3 simultaneously because the former requires odd N. Thus g is always one of 1,2,3,4,6, and the smallest realizable period is always in this same list.

## 4. Constructive sufficiency and the least period

Suppose d|P. Let R_0=0, R_1=1, R_{i+1}=−3R_i−R_{i-1}. Modulo each divisor s of D, the identity for W shows W_i≡W_1 R_i (mod s). The following homogeneous real templates have vertical zero boundary at i=0,N when their denominators are needed, and have the indicated residue at every column:
- Denominator 2 (3|N): the period-two column signs (-1)^j times half the repeated row pattern (0,1,1,0,−1,−1). This solves the exact homogeneous neighbourhood equation and is congruent to −R_i/2 modulo one.
- Denominator 4 (3|N): set F1=(3,−1,−1,−1)/4 and F2=(−1,−1,3,−1)/4 as period-four row patterns. Repeat rows (0,F1,F2,0,−F2,−F1). For horizontal operator 1+shift+inverse-shift, F1 is sent to −F2 and conversely. The homogeneous equation follows and the residue is −R_i/4, using R_i mod 4=(0,1,1,0,3,3) periodically.
- Denominator 3 (2|N): set V=(2,−1,−1)/3 and repeat rows (0,V,0,−V) with period-three columns. The horizontal operator annihilates V. This is congruent to −R_i/3 since R_i mod 3 repeats (0,1,0,2).

Factor d as s_2 s_3, where s_2 is 1,2,4 and s_3 is 1 or 3. Write k/D=a/d in lowest terms. Choose m_2/s_2+m_3/s_3≡a W_1/d modulo 1 by the Chinese remainder theorem, using signed representatives (m_2=1 for s_2=2, m_2=±1 for s_2=4, and m_3=±1 for s_3=3). An absent term has coefficient zero. Add the corresponding linear combination of templates to kw. Each entry is integral by the residue identity, and every neighbourhood totals k. The horizontal period divides d; the necessity that d divide any period makes its least period exactly d.

For h≥6 the minimum possible positive k under the threshold is at least 19: check h=6 through 10 directly from (L_7,...,L_11)=(29,47,76,123,199) and the displayed g; for h≥11 use L_12=322 and g≤12. Therefore kw_i≥19/9>3/4+2/3, giving nonnegativity. At heights 3 and 4, g=1 and no correction is needed. At height 1 the templates are the usual period-three single-row code or its complement, added to an integer constant. At height 2 the constant column mean is k/4. The period-four code for demand 1 is F+1/4; its complement gives demand 3, and for demand 2 use both rows alternating 1,0. Subtracting a multiple of 4 from k reduces to these nonnegative cases. At height 5, g=6 and the only small exceptional k is 3. Its row means are (5/6,1/2,2/3,1/2,5/6); choose m_2=m_3=1. Rows 1,5 get a combined correction at least −1/2−1/3, rows 2,4 at least −1/2, and row 3 at least −2/3. For k=6 the denominator is 3 and the row means are ≥1; for k≥9 the smallest mean is ≥3/2>1/2+2/3. This proves nonnegativity in all cases. The exact neighbourhood equality makes every nonnegative individual entry at most k.

## 5. Scope and a finite-dimensional description

The unrestricted exact rectangle problem remains open. The result above fully decides equality with its continuous asymptotic coefficient for all h,k, and the possible least period of a zero-slack optimum, not the finite end corrections or the exact positive gap in all other cases. All perfect periodic laws lie in a real affine family with at most nine parameters: two real Fourier parameters if 2|N, three if 3|N, and four if 5|N. The small-period constructive description is independent of the fixed-height dynamic-programming certificates.

## 6. Cylinders and the number of equality patterns

For an actual simple cylinder P_h square C_n, n≥3, the continuous optimum is exactly nk sum(w): no horizontal end is missing, and the constant kw is feasible. An integer labeling has this same value if and only if all its inequalities are equalities. By the theorem above, the cylinder has zero integrality gap if and only if d=L_N/gcd(L_N,k) divides BOTH n and P. This includes all heights, demands, and circumferences, rather than only fixed-height cylinder cases. When the divisibility fails it does not calculate the integer optimum.

Let r=2*[2|N]+3*[3|N]+4*[5|N]. The spectral list is complete, and every listed mode really occurs on the period-P cylinder (or on its degree-counted periodic word if P≤2). The homogeneous real solution space therefore has dimension exactly r. For each fixed h, let C_h be the compact rational polytope of period-P nonnegative real labels with exact demand one. It has a positive point and relative dimension r. Labelled bi-infinite perfect laws of demand k are exactly the integer points of k C_h. If k is an admissible multiple of q, choose an integer point z in q C_h from the templates. All integer labels at k=m q correspond to points of the rank-r lattice ker(A) intersect Z^(hP) in m(q C_h−z), where A is the integer closed-neighbourhood operator on the period word. This rational polytope contains a relative ball and is bounded, so the count is Theta_h(m^r), by comparing balls and boxes in a lattice basis (and is one if r=0). Counting the laws modulo translation changes these bounds by at most the constant factor P. For inadmissible demands the number is zero.

## 7. A universal eventual period for the finite open optimum in the zero-gap regime

Suppose q|k. Write m=k sum(w) and let d be the minimum period in the theorem. Let S be the number of compressed states in §1. Then
```
G(h,k,n+P)=G(h,k,n)+P m
```
for every sufficiently large n, with an explicit sufficient cutoff
```
B=9(d+1)hk,    n ≥ (B+1)(S+P+2)+B.
```
This is an upper period bound for the optimum sequence, not a statement that its least period equals d or P.

To prove it, restrict a period-d perfect labeling to n columns and replace each end column by k's. This adds at most 2hk and the incomplete period contributes at most (d−1)hk above the bulk mean. For an optimal open labeling x, write its integral slack at (i,j) as the closed-neighbourhood sum minus k. The exact weighted identity is
```
G(h,k,n)−n m = sum_{i,j} w_i slack_{i,j}
               + sum_i w_i(x_{i,1}+x_{i,n}).
```
Even for n=1 both missing horizontal copies are counted. Each column having positive slack somewhere contributes at least min(w)≥1/9. There are therefore at most B columns not wholly exact. The displayed length bound forces a consecutive exact run of at least S+P+2 columns.

At a wholly exact column, the actual next column is precisely the stored residual d of its compressed state. In the first S+1 states of an exact run, two states repeat. The intervening columns form a perfect periodic word: its recurrence is deterministic while the columns are wholly exact, and the repeated endpoint is itself exact, so its actual predecessor also certifies equality across the new join. A perfect word has period P by §2. While there is exact run left, its continuation agrees with the same deterministic successor. There is enough room to delete a full period P, and a period may also be inserted at the join, preserving all constraints and all other columns. The cost of the inserted/deleted word is exactly P m. Insert it into an optimum of length n for one inequality and delete it from an optimum of length n+P for the other.

For fixed height the positive gap Delta(k)=lim_n G(h,k,n)/n−k sum(w) is nonincreasing under k↦k+q: add an optimal labeling at demand k to one at demand q, pass to limits, and use Delta(q)=0. It is always less than h, by rounding each entry of the constant column kw upwards. This monotonicity does not settle the gap at the other residue classes or its limiting value there.
