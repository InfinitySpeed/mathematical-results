# Near-extremal Laplacian multiplicity with cycles

Let G be a finite connected simple graph of order n, diameter d and cyclomatic number r=|E|-n+1. Write m for the multiplicity of the real eigenvalue λ of its combinatorial Laplacian, and k=n-d-m. The results below give new sufficient rejection conditions and a complete classification in one cyclic family within [Alfuraidan et al., §6, Problem 1](https://arxiv.org/html/2612.21768v1#S6). They are not a full classification of connected graphs.

## 1. Uniform structural restriction for bounded cycle rank

**Theorem.** If m≥2 and λ≠1, every diametral path in G leaves at most 2(k+r) vertices off the path. If λ is integral, the stronger bound is k+r. In particular Δ(G)≤2+2k+3r, and for fixed k and r only finitely many distinct eigenvalues λ≠1 can occur. Also, for any connected G, a nonunit Laplacian eigenvalue (an eigenvalue whose algebraic-integer minimal polynomial has constant term other than ±1) has multiplicity at most r+1. Consequently a non-1 eigenvalue of multiplicity exceeding r+1 must be an algebraic unit of degree ≥2, and then (m−1)≤k.

**Proof.** Fix any diametral path P and extend its edges to a spanning tree T. The difference of Laplacians is a sum of r rank-one edge matrices. Hence m_T≥m−r, where m_T can be zero. In T let B_C be the shifted grounded Laplacian on a branch off P. An attachment at an endpoint is allowed, as P need not be diametral in T. The tree elimination of [Alfuraidan et al., Theorem 2](https://arxiv.org/html/2612.21768v1#S3) sets to zero each path coordinate with an active branch, then splits P into at most |J|+1 intervals, where J is the set of forced-zero path coordinates. Each interval contributes at most one null direction and there are |J| independent remaining branch-foot equations. Equivalently, the eigenvector dimension is the sum of branch nullities minus |J| plus the total interval nullity (the endpoint case needs no change to the equations). Thus
```
m_T ≤ 1 + sum_C nullity(B_C)
sum_C rank(B_C) ≤ n-d-m_T ≤ k+r.
```
Every unshifted grounded branch matrix has determinant 1, by the matrix-tree theorem for the branch with an added boundary leaf. For an integer λ≠1 it is invertible when shifted, since positive integers other than 1 are not algebraic units; λ=0 is simple in G. For a nonintegral λ, each singular branch has at least one other conjugate of the same multiplicity and therefore nullity at most half its order. Summing proves the off-path bounds. In T every path vertex has at most two path neighbors, and off-path vertices have at most the number of off-path vertices as degree, since they have one path attachment at most. Add at most r edges incident to a vertex to recover G. The Laplacian eigenvalues, including every conjugate of λ, lie in [0,2Δ(G)]. The elementary conjugacy estimate (degree−1)(m−1)≤k follows by counting distinct eigenvalues against d+1; the latter lower bound follows from the Krylov vectors from a diameter endpoint, whose first nonzero coordinates at successive distances make them linearly independent. Bounded conjugates and degree bound the integer coefficients of the minimal polynomial, proving finiteness. Finally, any repeated Laplacian eigenvalue of a tree must be a unit: interlacing gives that eigenvalue in the principal cofactor of the tree, which has determinant 1. The rank-r perturbation gives the asserted nonunit bound in G. ∎

In any unicyclic graph this implies: with deficiency 1 and multiplicity at least 3, only λ=1 is possible. With deficiency 2 and multiplicity at least 3, the only other candidates are the roots of (x^2-3x+1), and then the multiplicity must be exactly three. This is a necessary statement and does not assert such values are attained by a unicyclic example.

For the last assertion, all other possibilities for m≥3 have degree at least 2 by the unit bound. The conjugacy inequality forces m=3, degree 2 if k=2, with a quadratic (x^2-sx+1) for integral s≥3 since both roots are positive. Take any spanning tree T, so m_T≥2 and its diameter deficiency is at most 3. There must be a singular branch off a diametral path of T, since otherwise the Schur complement is an irreducible tridiagonal matrix of nullity at most one. A singular branch has size at most six and rank at λ at most three. Its unshifted spectrum lies in [0,11] by the row-sum disk bound, and reciprocal roots imply s≤11. The rooted tree audit over orders 1–6 gives precisely these possibilities (rooted shapes up to isomorphism):
```
s=3 -> two-vertex path grounded at an endpoint, rank one
s=4 -> two-leaf star grounded at the center, rank two
s=5 -> three-leaf star grounded at the center, rank three
```
The audit enumerates all Prüfer strings and all roots; the accepted stars have nonzero root coordinate (a leaf equation prohibits a nonzero vector with zero center at these λ). If s=4 or 5 exactly one branch is active; a rank budget of three leaves at most one further singleton branch for s=4, and none for s=5. At least one of the two nonempty intervals cut by the active foot is therefore an unmodified end interval of the diametral path. Its matrix is a grounded path of the form D_l in Alfuraidan et al. Lemma 2. Its spectrum cannot contain 2±√3 (their angles have denominator 6, but grounded paths use ratios of odd integers), nor the larger root of (x^2-5x+1), which exceeds 4. In the latter case apply the argument to the larger conjugate, of the same multiplicity. There is at most one singular path interval and the one-dimensional active-branch kernel is offset by the foot equation, giving m_T≤1, a contradiction.

## 2. Multi-attachment elimination, and exact cycle-and-legs formula

For a symmetric shifted Laplacian partitioned with core block A, off-core block B and coupling C, let Z=C ker(B) (its image in the core), K=Z-perp and s=dim Z. Define the symmetric Schur form S=A−C B⁺ Cᵀ, where B⁺ is inverse on the range and zero on the kernel. Then
```
nullity(full matrix) = nullity(B) − s + nullity(S restricted to K as a bilinear form).
```
Indeed the off-core equations are solvable for a core vector x iff x∈K, and their solutions are the particular elimination plus ker B. The remaining equations projected onto K impose exactly the restricted Schur equation; their part in Z can always be canceled by the kernel freedom with dimension nullity(B)−s. This is valid for many attachments per component, without dividing by a zero pivot. The restricted operator is the compression to K, not just S with its domain truncated.

In a cycle with any number of pendant paths at each vertex, the grounded path blocks are irreducible tridiagonal. Each singular path has a one-dimensional kernel and forces its attachment to zero; let J be distinct such feet, and let a be the number of singular paths. Nonsingular paths contribute their inverse root entry to the corresponding Schur diagonal. The exact multiplicity is a−|J| plus the sum of path interval nullities after removing J; if J is empty use the one cyclic reduced matrix. The latter has nullity at most two, by the second-order recurrence. This specializes the multi-attachment formula, noting the abstract formula also covers components attached at both ends.

## 3. Complete k=1,2 catalogue in ordinary circular caterpillars

A circular caterpillar here is C_q, q≥3, with L leaves attached directly to cycle vertices, with arbitrary multiplicities a_i. For L>0 set J={i:a_i>0}, and h count the cyclic gaps of unmarked vertices whose length is 2 mod 3. (A single marked vertex gives just one gap.) Then
```
m(1) = L−|J|+h,
d = max(floor(q/2)+1, 2+max cycle distance between distinct marked vertices)
```
where the second term is omitted when |J|=1. The residual intervals have diagonal 1, off-diagonal −1, with determinants periodic with period six and zero exactly for interval lengths 2 mod 3. Bare cycles have d=floor(q/2) and m(1)=2 if q is a multiple of 6, otherwise zero.

For λ=1 and L>0 the complete support patterns up to a dihedral symmetry are below. Assign any positive number of leaves per 1 in the pattern, subject only to L−|J|+h≥2. The patterns are of all orders, not a cutoff in L.
```
k=1: 001 (q=3); 001001 (q=6).
k=2: 011 (q=3); 0001, 0011, 0101 (q=4); 00101 (q=5); 000001 (q=6).
Bare case: q=6 gives k=1, λ=1; no bare k=2 case for λ=1.
```
To verify exhaustiveness q−d+|J|−h≥ceil(q/2)−2 since d≤floor(q/2)+2 and h≤|J|. Thus k≤2 implies q≤8. For each q simply enumerate subsets of cycle vertices using the two displayed formulas. The support rule also proves sufficiency without computing a spectrum.

For λ≠1 all leaf blocks invert, and the reduced cyclic matrix has diagonal (2−λ+a_iλ/(λ−1)). Hence m≤2, and the required m≥2 forces m=2 and n−d=k+2≤4. Since n−d≥ceil(q/2) both with and without leaves, q≤8; the diameter bound yields L≤6−ceil(q/2) for L>0. The coefficient gcd of the polynomial image of the 2-by-2 transfer product minus its scalar denominator times identity gives exactly the double eigenvalues other than 1, discarding factors x−1. Independently, compute the full characteristic polynomial via Newton identities and take its derivative gcd, again removing x−1. The table is complete, with weight vectors rotated/reflected freely. The polynomial entries are written in increasing degree.
```
k   leaves around cycle       polynomials whose roots have multiplicity two, excluding λ=1
1   111                       3 - 5x + x²
1   00000                     5 - 5x + x²
1   000000                    -3 + x
2   0121                     2 - 4x + x²
2   1111                      2 - 4x + x²
2   000011                    2 - 4x + x²
2   0000000                   -7 + 14x - 7x² + x³
2   00000000                  -4 + 10x - 6x² + x³
```
This finishes Problem 1 in this family, including unbounded leaf counts at λ=1. Other unicyclic graphs (and the unrestricted connected problem) need further work. See the baseline ledger for the already known circular-caterpillar and tree spectral literature.

## Controls
Two exact polynomial methods agreed on all 40 canonical candidates for the leaf table (187 labeled arrays). The grounded tree sweep used 8,477 rooted labeled fixtures, 2,275 independent quadratic-field rank checks and all relevant rooted-shape checks. Direct integer matrix ranks checked 2,940 cycle-with-path spectra and 528 synthetic singular-interface matrices, including 211 partial coupling spaces. Run `node verify.js` in the verification directory. No controls are offered as a general classification by themselves.
