# Coordinate-level restrictions for eight-dimensional Manhattan equilateral sets

Let $m$ distinct points in $\mathbb R^d$ have a common positive pairwise $\ell_1$ distance. In coordinate $i$ let $k_i$ be the number of strict gaps between consecutive distinct values and write $K=\sum_i k_i$. Constants have no gaps.

**Theorem 1 (all dimensions).**
$$
m\le K-\max_i k_i+2.
$$
In particular, at most $2d$ such points can occur if all but at most one coordinate use at most three distinct values. The one exceptional coordinate is unrestricted. The $2d$ signed coordinate unit vectors attain equality in this restricted class. In dimension eight the unrestricted question is whether more than sixteen points exist. No unrestricted equality is asserted here.

## Two proofs of the gap bound

For every coordinate gap of width $g>0$, use as threshold the subset $A$ of points below it. The sum of $g(1_A(x)-1_A(y))^2$ over all thresholds is exactly $\|x-y\|_1$. Thus the points map to a Euclidean simplex of constant squared distance $\Delta>0$ (the distance in the original metric), under the coordinates $\sqrt g\,1_A$. Center the columns and multiply by $\sqrt{2/\Delta}$ to form the $m\times K$ matrix $X$. Double centering the constant squared-distance matrix gives $XX^\top=I-J/m$. Thus $P=X^\top X$ is an orthogonal projection of rank $m-1$, and $Q=I-P$ is an orthogonal projection of rank $K-m+1$.

Two cuts within the same coordinate form nested nonempty proper sets $A\subset B$, and the unweighted centered threshold covariance is
$$
\langle \overline{1}_A,\overline{1}_B\rangle=|A|(m-|B|)/m>0.
$$
Hence $Q$ is the Gram matrix of vectors whose mutual inner products within each coordinate block are strictly negative. Any $k$ such vectors need dimension at least $k-1$: a nontrivial linear relation cannot contain coefficients of both signs, as taking the inner product of the sums on its two sides would give a negative squared norm. A linear nullspace of dimension at least two necessarily contains a vector with both positive and negative entries (subtract rescalings of two independent nonnegative vectors). This proves the claimed bound.

Independently, if $m-1$ minus the number of outside-coordinate cuts is at least two, the common kernel of the outside thresholds on the centered space has dimension at least two. The operator $X_iX_i^\top$ of the selected coordinate equals the identity on that kernel since all coordinate operators sum to the identity there. It has norm at most one, so its top eigenvalue one has multiplicity at least two. The nonzero eigenvalues of $X_iX_i^\top$ and $X_i^\top X_i$ have the same multiplicities, but $X_i^\top X_i$ is entrywise strictly positive by the nested covariance calculation (including its diagonal), and its largest eigenvalue is simple by Perron–Frobenius. This is a contradiction.

## When the residual dimension is two

Suppose $K-m+1=2$ and some coordinate has four levels (three threshold cuts). Its three complementary projection vectors span two dimensions, have a one-dimensional nullspace, and have a null relation with all coefficients strictly positive after a common sign choice. Indeed, mixed signs are impossible by the first proof. If a null relation had a zero coefficient, pairing the sum with the omitted vector would be strictly negative. None of the vectors is zero and any two are independent: strict negativity rules out positive dependence, and a negative dependence would contradict strict negativity to the third.

Rescale the Gram matrix with $D=\operatorname{diag}(\sqrt{2g/\Delta})$ and let $R=mD^{-1}QD^{-1}$. Its rank remains two. For distinct thresholds $A,B$ its entry is
$$
R_{AB}=|A||B|-m|A\cap B|.
$$
An ordered four-level axis has a positive dependence on its three rescaled vectors. This means the negative of that positive linear combination of centered lower-threshold indicators is a mean-zero contrast strictly increasing across its four coordinate levels and orthogonal to every threshold of every other axis. It consequently has sum zero in each level of every other axis.

For two such axes let $H$ be their $4\times4$ table of level intersection counts, ordered from low to high in both axes. Both its left and right kernels contain strictly increasing contrasts. The cross-block three-by-three residual Gram has rank two because the two blocks span the same residual plane. Taking threshold cumulative counts is an invertible linear change on the centered level functions, so the centered level contingency $H-ab^\top/m$ has rank two (where $a,b$ are row and column margins). The rank of $H$ is then three: $H$ acts independently on the centered and constant components after weighting by the positive margins, or directly $H\mathbf1=a$, $H^\top\mathbf1=b$ and the centered matrix has both sums zero. Thus both nullvectors are unique up to nonzero scale. No two rows, or two columns, can be proportional, since that would give a nullvector with at least two coordinates equal to zero. In particular neither axis has two singleton levels: their singleton rows would both have to be supported at the unique zero value of the other strictly increasing contrast.

Finally the six-by-six residual Gram for these two axes is determined by $H$. Off-diagonal entries are the scaled covariance formula above, computed by the threshold cumulative sums. If the increasing nullvector on the respective four levels is $(z_1,z_2,z_3,z_4)$, the corresponding positive relation among the three residual vectors has entries $w_i=z_{i+1}-z_i$. Set the diagonal at a cut $i$ to $-\sum_{j\ne i}R_{ij}w_j/w_i$, summing only within that axis. This produces the unique six-by-six candidate Gram, which must be positive semidefinite of rank two. Its leading two-by-two principal block must be positive definite by independence of any pair inside the first axis.

## Dimension eight: the 18-gap case is excluded

**Theorem 2.** Any 17-point Manhattan equilateral set in eight dimensions uses at least **19 coordinate gaps**, or at least **27 distinct-level entries summed across the eight coordinates** (including one for a constant coordinate).

By Theorem 1, fewer than 18 gaps are impossible: the residual rank must be nonnegative and if $K=16$ or $17$ the maximum gaps per coordinate is at most one or two, respectively, inconsistent with the total. If $K=18$, the maximum per coordinate is at most three, and at least two axes have exactly three gaps because otherwise $K\le3+7\cdot2=17$. Those two axes must have a contingency table satisfying all conditions above. The exact enumeration below excludes every such table, even without imposing conditions on the other six coordinates.

Enumerate the positive sizes of all four ordered rows summing to 17, omitting profiles with more than one singleton as proved above. Enumerate the first three nonnegative four-entry rows at the chosen sizes. They must be linearly independent: the unique left nullvector of $H$ has nonzero last entry, since it is strictly monotone and has zero mean with positive row margins. The signed three-by-three minors of the first three rows therefore give the right nullvector. Discard if it is not strictly monotone up to sign. Complete the last row with the prescribed size and dot product zero with the right nullvector. The primary method loops over the middle two entries and solves for the remaining entries, since the extreme nullvector values differ. The second method enumerates all compositions for the last row and filters by the dot product (caching by its primitive right nullvector), and finds the ordered left nullvector by fraction-free elimination instead of cofactors. Discard nonpositive column margins, more than one singleton column, or failure of strict monotonicity on the left. Both methods agree to the last count.

Both scans traverse 26,121,508 first-three-row prefixes; 994,434 pass the right nullvector test, and 24,536 completed ordered tables pass both nullvector tests. None gives a rank-two positive semidefinite residual Gram. The final check uses exact BigInt arithmetic: after multiplying by the product of the six positive relation coefficients, every matrix entry is integral; the leading two-by-two principal block must be positive definite, and its Schur complement must vanish entrywise. For the other steps ordinary integers fit exactly in JavaScript's mantissa: row entries are at most 17, the minors are of order only three, and all counters are under $2^{53}$. This is an exhaustive proof of the 18-gap exclusion, not a sampled test.

Run `node scan-primary.mjs` and independently `node scan-independent.mjs`. They assert the full first-row-size grain counts, not only the zero endpoint. For a smaller local validation, run `node margin-controls.mjs`: 28 fixed-margin scans examine 161,680 tables; 14 pass both ordered nullspace checks and zero pass the Gram reconstruction. The ledger reports the analytical, fixed-margin, and global exact stages separately.


## Sources and limitations

See [BASELINE.md](BASELINE.md) for the frozen check and [PRIORITY.md](PRIORITY.md) for dated sources. The scope is a coordinate-level obstruction for 17 points, not a purported proof of the unrestricted eight-dimensional maximum. No same threshold-gap bound in this form was located; the weighted cut representation and elementary simplex/Perron facts are classical.
