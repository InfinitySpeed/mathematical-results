# Two weighted specializations of the Behrend ASM–AST conjecture

We prove equality of the **joint** zero-boundary and inversion data at zero minus signs, for all boundary sizes, with a product. We also prove equality **with both bulk weights** when either zero boundary has size at least n−2, by a bijection and a binomial coefficient formula. The full four-statistic conjecture with unrestricted minus signs and interior boundaries is not resolved.

Use q for the inversion weight and x for the number of −1 entries. Let P_ASM(n,l,r;x,q) and P_AST(n,l,r;x,q) be the polynomials on the triangular cuts in the dated [baseline](README.md), so l,r are **lower bounds** on the respective maximal zero margins. Equality of lower-bound enumerators implies equality of exact-margin coefficients by finite differences. For n≥1 write k=n−l−1. If r>k both families are empty: the first matrix row is forced to zero, and the triangle has <n available columns, each of sum at most one. Henceforth 0≤r≤k.

Inversions are defined as in [Ayyer–Behrend–Fischer, §5.4](https://arxiv.org/html/1611.03823#S5.SS4), extending the triangular array by zeros. For a build order, reversing either the columns or the rows has exactly the same effect on this statistic: in both cases the condition on original top/bottom columns becomes “top column ≤ bottom column.” This is valid for signed entries, not only permutations. Thus we can compare a matrix built top-down after column reflection with a triangle built bottom-up after shifting column indices: the score in each build is the inversion number **after applying that column reflection**, interpreted in the triangle case as reversing its build rows.

## 1. No minus signs at arbitrary boundaries

Let a=k+1, b=n−r, and [s]_q=1+q+…+q^(s−1). The common q-polynomial at x=0 is
```
q^binom(n-k,2) × product_{i=1}^{n} [i − max(0,i−a) − max(0,i−b)]_q.
```
This also yields the exact joint distribution of the maximal boundary sizes and the inversion number via differences.

A sign-free array chooses one column per row, all distinct. For the reflected square the eligible columns at build step i form the expanding interval from max(1,r+2−i) to min(n,i+k). Exactly c_i=width−(i−1) eligible slots are unchosen. At that step, the chosen column contributes to the non-inversion count 0,…,c_i−1 by its rank from the right among unchosen eligible slots, plus the number of columns born strictly to its right at later steps. All columns will be used. The rank choices give product [c_i]_q. The future right births occur at steps 2,…,n−k, each contributing its step number minus 1. This gives q^binom(n−k,2); reversing the list c_i gives the displayed factors.

For the triangle built bottom-up, let B denote the n columns eventually used. A column in B is “born” at its first eligible row (for the region before deleting unused columns). The same rank argument is valid conditionally on B: account for each future right birth by multiplying weight q^(i−1) for every right column in B born at step i. There is one central birth at step 1, left births at steps 2,…,a, and right births at steps 2,…,b. Track the number h of eligible still-unselected slots in B by z^h. An optional left birth multiplies by (1+z); an optional right birth at step i multiplies by (1+q^(i−1)z). Selecting a column acts by D_q z^h=[h]_q z^(h−1) (and D_q 1=0). Taking the constant term at the end selects exactly n used columns. This computes the sum over all B without fixing their positions.

For a consecutive block of linear factors the operator has the elementary identity
```
D_q product_{j=s}^{s+d-1}(1+q^j z)
 = q^s [d]_q product_{j=s+1}^{s+d-1}(1+q^j z).
```
It follows by taking (f(qz)−f(z))/((q−1)z), or by polynomial expansion. After step 1 the polynomial is 1. After each ensuing stage its nonconstant factor is such a consecutive block. Until min(a,b), both births add the missing extreme factors and the derivative produces [i]_q. If only left births continue, the consecutive block is restored unchanged on each step. If only right births continue, its starting exponent shifts up by one on each step. With no births, the block loses its first factor. Hence the q-integer factors increase from 1 to min(a,b), stay there until max(a,b), and then drop by one per step; these are exactly i−max(0,i−a)−max(0,i−b). Let h=max(0,b−a) be the number of right-only steps and R=n−max(a,b) the number with no births. The derivative exponents sum to binom(h+1,2)+R(h+1)+binom(R,2)=binom(n−k,2), since h+R=n−a. Every remaining factor has constant term one, proving the product.

## 2. Saturated margins: direct bijection for all minus counts

With r=k (l+r=n−1), the shifted triangle uses exactly n available columns, each necessarily of sum one. Read its rows bottom-up: all columns still alternate and start with +, and each row is unchanged. At step i its allowed interval is from max(1,k+2−i) to min(n,i+k), exactly that of the reflected square under this cut. Reverse the columns to obtain a square matrix with the original margins. The two reversals preserve the comparison of inversion scores above, and the number of minus entries is unchanged. This covers the full weights on the saturated boundary, including the extreme unique cases.

## 3. One vacant position: both bulk weights

Now let l=n−2, so k=1 and r=0 or 1. A reflected square can be built with a single vacant position in columns 1,…,i before row i, starting with a virtual vacant column 1. Let h be that hole and d=i−h its gap from the right; before the first row d=0. When row i can use the new column i+1, the three types of row are forced by alternation:

| Holes and row | New gap | Weight after factoring q^(i−1) |
| --- | ---: | --- |
| keep h, put + in new column | d+1 | 1 |
| fill h and leave new column vacant | 0 | q^(−d) |
| move hole to a position h<j≤i, with row + at h and i+1, − at j | e=i+1−j, 1≤e≤d | x q^(e−d−1) |

For the last square row there is no new real column: its sole move fills h and is represented by the second transition into a virtual hole at i+1. If r=1, top row column 1 in the reflected square is forbidden, so the first move is forced to be up. Otherwise both first moves 0→0 and 0→1 are available. For the weight computations, the prior row-fill set is all columns 1,…,i except h. The reflected-column inversion increment is the number of elements of that set at positions where the current row's right-hand signed sum is one. This gives i−1 for staying, h−1 for filling, and h−1+i−j for the signed jump. The x factor is the unique minus in this last case.

For the shifted triangle, bottom-up active width at step i is i+1 (use virtual column 1 beside the actual central column at step 1), except that with r=1 the last width is n. The bottom partial sums of final-one columns lie in {0,1}; for any final-zero column they lie in {−1,0}. At each expanding step the total sum is i, exactly one below the width, so every partial sum is 0/1 and there is exactly one hole. The bottom row is forced to fill its central column (position 2), giving the up step first. If r=1, the last row fills the unique hole as in the square, giving the same paths. If r=0, there is a unique final-zero column. It is the hole at **each** step after its birth: it cannot be occupied, and cannot have partial sum −1 because the total deficit is only one. Hence the paths are either all-up (zero column 1), or a prefix of some length j≥2 starting up and returning to zero by the birth of zero column j+1, followed only by up steps. Other columns remain final-one and yield legitimate alternating columns when read top-down. This gives the inverse construction too.

The r=0 bijection is now explicit: in a square return path of length n, remove its initial 0→0 loops and append the same number of up steps after the remaining path. Send the all-loop path to the all-up path. Both types of moved steps have normalized weight 1. Decode by the final-zero column or by the all-up case. Both sides have the same total factor q^binom(n,2), so this is a genuine bijection preserving the two bulk statistics.

## 4. Closed coefficients on the one-hole boundary

Write N=binom(n,2). For 1≤j<n and 0≤m<j, the common coefficient of x^m q^(N−j) for r=0 is
```
(n−j)/j × binom(j,m) × binom(n−1,j−1−m).
```
For r=1 it is
```
binom(j,m)/j × [binom(n−2,j−1−m) + (n−j) binom(n−2,j−2−m)].
```
Outside those ranges the coefficients vanish, except for one copy of q^N at r=0. Binomial coefficients outside the usual index range are zero.

**Derivation.** On return paths, multiply the transition from d to e by q^(d−e), which telescopes. Then each up step has weight a0=1/q, each non-up to a positive height weight b0=x/q, and each step to zero weight one. Reverse the positive portion of a primitive excursion and shift its heights down by one. The reversed walks have steps −1 of weight a0 and +k' for every k'≥0 of weight b0. The ordinary length series F for first passage 0→−1 satisfies F=a0 z+b0 z F/(1−F) by decomposing an initial jump followed by the successive first descents. The excursion series from 0 to 0 in this reversed model is F/(a0 z), by adding a last step −1. A walk from height h to zero splits into h first descents and such an excursion. Summing over h yields F/[a0 z(1−F)] for the possible positive middle of a primitive original excursion. Consequently the original return series is
```
E(z) = 1/(1−z−zF/(1−F)) = (1−F)/(1−F−z).
```
The initial-loop exclusion for r=1 gives (1−z)E(z)−1. Expanding E as sum_{s≥0} z^s(1−F)^(−s) and applying Lagrange inversion with F=z(a0+b0 F/(1−F)) gives the first coefficient; subtracting the preceding length with the same normalized q convention and applying Pascal gives the second. At q=x=1 these are Catalan C_n and C_n−C_(n−1), respectively (unweighted counts are not the novel claim).

## 5. Checks and limits

Literal signed-array enumeration, independent of the path bijection, agrees on 14 near-boundary cases through order 8 (332,572 recursive nodes); the two path recurrences agree in 38 more cases through order 27. The binomial coefficients match in 86 cases through order 44. The permutation product was checked exactly with 797,130 literal placements across 120 margin cases, another 100 exact polynomial comparisons, and 1,656 large modular comparisons. A separate limited one-minus census through order six identifies the first masking failure of a naive multi-hole extension: starting at order four, a final-zero triangle column can contain a + and a − once there is room for bottom-up debt. The proof does not assert the μ=1 identity in general, notwithstanding those finite controls. No general result is inferred for multiple-hole strips with nonzero bulk minus weight.

Four rounds, 22 completed checks, 28 explicitly untested. See the [ledger](hypotheses.csv). Run `node verification/check.js` to reproduce the independent tests.
