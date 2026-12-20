# An inversion-preserving bijection for Behrend’s permutation stratum

For every n, one bijection sends all minus-one-free alternating sign triangles (ASTs) of order n to permutation matrices of order n, preserving the inversion number and **both exact zero boundaries** in Behrend’s conjecture. The result does not cover arrays with minus ones. The full conjecture combines [Ayyer–Behrend–Fischer, Theorem 5.5](https://arxiv.org/abs/1611.03823) and [Gangl’s two-boundary specialization](https://arxiv.org/html/2612.28892v1), and is stated in [Fischer, §8](https://arxiv.org/abs/1804.07054). We found no matching explicit bijection in the sources checked; this is not a priority guarantee.

For lower bounds l,r on the two zero boundaries, put L=n−1−l and R=n−1−r. If l+r≥n both sets are empty. Otherwise the common inversion polynomial in this stratum is

```
q^(l(l+1)/2) × product over k=0,...,n−1 of [1+min(k,L)+min(k,R)−k]_q,
where [m]_q = 1+q+...+q^(m−1).
```

The exact-boundary polynomial is obtained by the four-term adjacent difference, though the bijection below already preserves the exact boundaries.

## Proof

A minus-one-free AST has one 1 in each row and all chosen columns distinct. Number columns by their offset x from the center and rows bottom up by k=0,...,n−1. Its chosen offsets form a set S. Row k permits the interval [−min(k,L), min(k,R)], and the bottom row must choose 0. The usual inverse pairs are counted from top to bottom, as in the definition in §5.4 of Ayyer–Behrend–Fischer.

Process bottom up, starting with the bottom 0 already used. At step k≥1, the live positions are those in S that are in the permitted interval and have not yet been used. Write s_k for the number of these positions strictly to the right of that row's chosen position. Then
`inv(AST) = sum_k s_k + sum_{x in S, x>0} x`.
Indeed the pairs whose lower row is k are with still-unused final positions strictly to its right. Those already available contribute s_k; every positive x unavailable at this step contributes once for each k=0,...,x−1, while unavailable negative positions contribute zero.

In parallel maintain a finite set of abstract integer labels, initially empty. At step k, add label 0 if −k belongs to S and label k if k belongs to S. This gives as many labels as live positions. Choose label j_k of zero-based rank s_k from the left. Delete it and increase every smaller label by 1. The input labels are contained in the consecutive interval [a_k,a_k+e_k], where a_k=max(0,k−L), e_k=min(k,L)+min(k,R)−k. The output labels are contained in [a_k+1,a_k+e_k]. These claims follow by induction on k: 0 is the new left endpoint while k≤L, k is the new right endpoint while k≤R, and where an endpoint has stopped entering the existing interval already ends there. The induction begins at k=1; the completed sequence has no unused labels. The sum of added labels is the sum of positive offsets in S, and a deletion changes the sum by −j_k+s_k. Thus sum j_k = inv(AST).

A permutation with prescribed matrix corners is constructed in order of its rows, with k=n−i for row i. All earlier choices lie in the now permitted interval because the intervals expand top down. The leftmost allowed column is a_k+1, the permitted unused columns number e_k+1, and all a_k smaller columns are still unused. So choosing the column of zero-based eligible rank j_k−a_k from the left gives that row inversion count j_k. The bottom matrix row uses k=0 and digit 0. Conversely any such permutation produces the unique digits j_k from these ranks.

The label operation is reversible. Given j_k and the output labels B, replace each value at most j_k by that value minus 1, keep each greater value, and adjoin j_k. This is the unique input label set, and the rank of j_k recovers s_k. The appearance of 0 (if k≤L) and k (if k≤R) identifies the entering physical columns −k and k; remove their labels before moving to k−1. Starting with an empty set at k=n−1 reconstructs all of S and all rank choices. The intermediate sets fall in the displayed consecutive intervals and the reconstructed S has n members: the inverted sizes add one at each step and finish with the initial empty set. Choosing the recovered ranks from the right in the live physical positions reconstructs the AST. All operations are mutually inverse.

Finally the forward algorithm just uses S and the chosen offsets, not arbitrary bounds: even at different l,r admitting the same input, all live positions are exactly the offsets in S with absolute value at most k that are still unused. Likewise on the matrix side the digit at row i is the ordinary full inversion-table digit, independent of l,r. The unique unrestricted bijection therefore restricts to a bijection for every lower-bound pair, so preserves the two maximal boundary sizes simultaneously. Multiplying the allowed digit polynomials gives the product claimed above.

### Equivalent product derivation

Let D_q(x^m)=[m]_q x^(m−1), D_q(1)=0. The live-set generating polynomial starts at 1 after the bottom row. At stage k multiply by (1+x) if k≤L, and by (1+q^k x) if k≤R, then apply D_q. The choice of a rank generates [m]_q for m live positions. The constant term after the last stage enforces that all selected positions have been used. Since
`D_q product_{i=a}^b (1+q^i x) = q^a [b−a+1]_q product_{i=a+1}^b (1+q^i x)`,
each stage factors, and sum a_k=l(l+1)/2. This also gives an independent symbolic proof of the common product.

## Signed scope and remaining gap

There is a direct strengthening of the known tight-margin bijection (Gangl Lemma 2.1): at l+r=n−1, its zero padding and 180-degree rotation also preserve the signed inversion statistic. Padding does not change the pair sum, and rotating swaps the order of the rows and reverses the order of the columns, preserving its weak comparison. This is an elementary observation about the published bijection.

The full signed polynomial agrees also for l,r in {0,1}. One way to see this is the outer-column removal in either shape: allowing the extreme right corner/column rather than imposing r=1 adds exactly q^(n−1) times the polynomial of size n−1 with left bound max(l−1,0) and r=0. The first row contains the unique 1 there; delete it together with the extreme column (and the empty opposite exterior column for an AST). The shift counts the n−1 lower row sums. The left analogue adds the smaller polynomial with zero inverse shift. Starting with the published unrestricted bulk polynomial gives the three additional pairs (0,1),(1,0),(1,1) whenever legal. This does not recurse past a first cut in either direction.

A separate reduction for arbitrary signed arrays and slack s=n−1−l−r≥0: erase the prescribed side columns of the AST and rotate the remaining n×(n+s) rectangle. There are exactly s columns D={d_1<...<d_s} of sum zero. Prepend s rows, each with a single 1 in d_i, to get an ASM of order n+s. The embedding is bijective onto square ASMs with the first s rows of that form and the remaining rectangle supported in the corresponding rotated row intervals. Column alternation holds even in a deficient column because its nonempty rotated body begins with −1; subtracting the prepended rows and rotating back is the inverse. The number of minus ones stays fixed and the inversion number increases by sum_i(d_i−i), counting the body columns of sum one weakly to the left of the dummy 1s. This is an exact change of model, not an equality to the desired order-n ASM polynomial. At s=0 it reduces to the known rotation. Interior boundaries with minus ones remain open here.

## Checks

Independent literal enumeration compared all four signed statistics for both shapes at orders 1–7, reproducing the published unrestricted ASM counts. The explicit two-way zero-minus mapping was replayed on every allowed certificate in both directions for every l,r and orders 1–7, then exact simultaneous boundary preservation was checked for every unrestricted zero-minus triangular array through n=8. Exact integer evaluation compared the derivative transfer and product at q=2 and q=3 through order 28. Run `node verify.mjs`.
