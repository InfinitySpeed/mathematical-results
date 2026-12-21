# Exact stationary cover-time inequality for all two-conductance cliques through order seven

**Theorem (computer-assisted).** Let \(3\le n\le7\). On a loopless complete graph on \(n\) vertices, give every edge one of two strictly positive conductances, with the distribution of the two weights arbitrary. Start the reversible walk in its stationary distribution and count the starting vertex as visited. The expected cover time is at least \((n-1)H_{n-1}\), with equality exactly when all edge conductances coincide. The same lower bound holds for zero as the lesser conductance if the limiting graph is connected, without an equality statement on that boundary.

This concerns all ratios, not just perturbations of the uniform weight. For orders five, six and seven the exact bounds are \(25/3,137/12,147/10\). Arbitrary conductances, self-loops and larger orders are not settled.

## Exact reduction

By common scaling put the two weights at 1 and \(1+x\), with \(x\ge0\). Let \(G_h\) be the simple graph of heavier edges. Enumerate \(G_h\) up to all vertex permutations, including empty and complete graphs. Complementary patterns are both included. Let \(d\) denote weighted degrees, \(T=\sum_i d_i\), and \(L\) the weighted Laplacian.

For nonempty proper \(B\subset V\), write \(K_B=L[B,B]\) and let \(d_B\) be the restriction of \(d\). Solve the hitting-time equations on \(B\), with zero boundary value outside \(B\): \(K_B h_B=d_B\). Thus the stationary mean elapsed time to first hit \(V\setminus B\) is \(d_B^{\mathsf T}K_B^{-1}d_B/T\). The cover stopping time is the maximum of the single-vertex hitting times; inclusion–exclusion on their survival events and summation over elapsed time give the alternating sum of these means with sign \((-1)^{n-|B|+1}\) (the empty \(B\) term is zero).

Put
\[
 q_B=\det K_B,\quad
 w_B=\det\begin{pmatrix} K_B & d_B \\ d_B^{\mathsf T}&0 \end{pmatrix}.
\]
The term before division by \(T\) is \((-1)^{n-|B|}w_B/q_B\) by the block determinant identity. Every \(q_B(x)>0\) at \(x\ge0\): the Dirichlet form is strictly positive on any nonzero vector vanishing outside \(B\). Combine terms with identical determinant polynomials, then sum across these denominators without division. This yields \(P/(TQ)\) with \(Q>0\). For the exact rational target \(a/b=(n-1)H_{n-1}\) the sign is that of \(S=bP-aTQ\).

## Certificate

All arithmetic is in \(\mathbb Z[x]\), with signed determinant expansion and exhaustive orbit enumeration. The replay checks every coefficient of \(S\) is nonnegative, the first two vanish, and the coefficient of \(x^2\) is strictly positive for every nonconstant pattern. The constant patterns give \(S\equiv0\). This proves the continuous interval \(0\le x<\infty\) and its asserted equality cases. At the connected zero-weight boundary rescale by \(1/(1+x)\), then use continuity of the finite Dirichlet expression at that limit.

| order | heavy-edge types | strict second coefficient | maximum degree of sign numerator |
| --- | ---: | ---: | ---: |
| 3 | 4 | 2 | 5 |
| 4 | 11 | 9 | 15 |
| 5 | 34 | 32 | 44 |
| 6 | 156 | 154 | 142 |
| 7 | 1,044 | 1,042 | 366 |

An independent rational calculation does not use hit-set inclusion–exclusion or determinants. Its states are \((S,i)\), the already visited set and current vertex. For each \(S\), solve the first-step equations by fraction-exact Gaussian elimination after computing supersets of \(S\), then start with the stationary mixture over \(S=\{i\}\). It exactly agrees with the determinant formula on 102, 84 and 72 checks at orders 5, 6 and 7 respectively, at positive ratios 1, 2 and/or 8.

Run `node verification/replay.js` from this folder. With command-line argument `quick`, check through order six and omit the order-seven cross-check. The algebraic certificate, rather than evaluating a finite set of ratios, is what proves the inequalities.

## Scope and credit

See the [original Aldous–Fill problem](https://stat-www.berkeley.edu/pub/users/aldous/RWG/Book_Ralph/Ch6.S6.html), [Goel, Problem 9.2](https://hexagonmath.org/2612.00837v1), and [Long, Theorem 2](https://hexagonmath.org/2612.00978v1) for the local all-order result. Some patterns are already covered by special classical or recent theorems; no new claim for them separately, no priority guarantee, and no global Aldous–Fill resolution.
