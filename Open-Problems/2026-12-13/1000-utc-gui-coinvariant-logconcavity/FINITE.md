# Exact full-rank certificates for type A

Let \(R_d\) denote the homogeneous degree-\(d\) component of the coinvariant algebra of \(S_n\), and set \(M=n(n-1)/2\) (its top degree). Write
\[
  \Delta(a,b)=R_a\otimes R_b-R_{a+1}\otimes R_{b-1}
  \qquad(0\le b\le a\le M).
\]
Our exact sign computation is a check of the **strong** adjacent property, not merely the diagonal \(a=b\). The representation at \(b=0\) is automatically effective. Standard Poincaré duality \(R_{M-j}\cong R_j\otimes\operatorname{sgn}\) identifies \(\Delta(a,b)\) with \(\Delta(M-b,M-a)\), so only \(a+b\le M\) with \(b\ge1\) require computation. No individual degree is truncated in this run.

## Character ingredients

Index cycle types \(\mu\) and irreducibles \(\lambda\) by partitions of \(n\). With \(m_i(\mu)\) the number of cycles of length \(i\), set \(z_\mu=\prod_i i^{m_i(\mu)}m_i(\mu)!\). The graded trace on the coinvariant algebra is
\[
  \sum_d c_{\mu,d}q^d =
  \frac{\prod_{i=1}^{n}(1-q^i)}{\prod_{j}(1-q^{\mu_j})}.
\]
Indeed the denominator is the reciprocal of the graded polynomial-algebra trace on the permutation representation, while the factors in the numerator follow from the regular invariant sequence of degrees 1 through \(n\). The implementation builds the numerator and divides each denominator factor by an exact coefficient recurrence through degree \(M\). Every row is checked for the sign-twisted reversal and its correct evaluation at \(q=1\).

Character values follow from Murnaghan–Nakayama. For an irreducible label \(\lambda\), use the beta set \(b_i=\lambda_i+k-i\) with \(k\) rows (1-based). A hook removal of size \(r\) moves an occupied \(b\) to \(b-r\ge0\) if unoccupied, and its sign is \((-1)^{\#\{\text{beads strictly between those positions}\}}\). Enumerating all such moves and recursively removing the next cycle length gives the ordinary \(S_n\) irreducible character. The code checks dimensions by the hook formula, the action of sign twist by transposing partitions, trivial and standard characters, and class-column orthogonality. An independent rim-strip implementation is described separately with its replay.

The exact multiplicity for a tested pair is
\[
  \sum_{\mu\vdash n}
  \frac{\chi^\lambda(\mu)}{z_\mu}
  \left(c_{\mu,a}c_{\mu,b}-c_{\mu,a+1}c_{\mu,b-1}\right).
\]
This is an integer and equals the character inner product with \(\Delta(a,b)\). It is bounded in absolute value by \(n!\dim(\lambda)\): the ungraded module is the regular representation, whose tensor square is \(n!\) copies of the regular module; the two nonnegative graded multiplicities are individually bounded by the aggregate multiplicity. For stable signs the calculation selects primes exceeding \(n\) and a product \(Q>2n!\max_{\lambda}\dim(\lambda)\).

## Exact modular evaluation and sign

For every prime \(p\), invert \(z_\mu\) modulo \(p\), and reduce the weighted character table and the vector of trace increments to nonnegative residues. Multiply them as dense arrays, verifying before the call that the number of classes \(K\) satisfies \(K(p-1)^2<2^{53}\). Thus every multiplication and every partial sum of a dot product is an exactly representable nonnegative integer in binary64, even if the addition order changes. Reduction modulo \(p\) occurs only after this exact integer calculation. There is no tolerance, rounding of unknown close values, or inference from a floating sign.

Garner reconstruction determines signed integers uniquely inside \((-Q/2,Q/2)\). The code uses mixed-radix comparisons without allocating a large Python integer for every entry: in bases \(p_0,\dots,p_{h-1}\), the digits of \(\lfloor Q/2\rfloor\) are exactly \((p_i-1)/2\). The lexicographically higher digit tuple, compared from the most significant end, represents a negative centred value. A zero tuple identifies an exact zero. Every block also evaluates several entries independently in ordinary arbitrary-precision integer arithmetic after clearing the denominator by \(n!\).

Tested ranks, numbers of classes and pairs, exact zeros, primes and comparison scope appear in the receipt. This is a finite extension and does not prove strong or diagonal log-concavity in unrestricted rank.


## Diagonal-only continuation and independent checks

Beyond the last fully scanned rank, the separate program checks only \(a=b\), Gui's original conjecture. Duality reduces these to \(1\le a\le\lfloor M/2\rfloor\). For the larger number of classes it chooses the prime size from the actual \(K\), so the binary64 integer dot-product bound still holds. It limits the memory footprint by moving one prime at a time into row chunks and retaining only the much narrower diagonal residues. These runs are deliberately distinguished from the full strong comparisons.

The signed 64-bit character table is also safe in the continuation: before starting, the program verifies that the largest hook dimension in the tested rank interval is below \(2^{63}\). The sum of dimensions over the partitions reached by deletion of a border strip of any fixed size is bounded by the original dimension; each smaller standard tableau extends to one of the larger shape by some standard ordering of the deleted cells, and the shapes of the smaller tableaux distinguish the choices. Each partial Murnaghan–Nakayama sum therefore has absolute value below \(2^{63}\), since each (smaller) character value is bounded by its dimension.

The independent checker constructs the same border-strip transitions without beads. It chooses the contiguous interval of affected rows and uses the fact that their consecutive skew row segments must overlap in exactly one column. The upper residual row is forced to length one less than the next original row. The total hook size fixes the last residual row; requiring a partition and all positive row removals completes the characterization. It compares all resulting transitions with the beta-set code. For traces it independently builds integer cyclotomic polynomials, then multiplies factors with exponents \(\lfloor n/k\rfloor-\#\{r\in\mu:k\mid r\}\ge0\), restoring the sign \((-1)^{n-\ell(\mu)}\). These checks give transition-by-transition and coefficient-by-coefficient verification of the full-rank input formulas in addition to the signed multiplicity checks.


### Compact retention at high diagonal rank

A straightforward implementation retaining all lower character tables was killed by the machine while assembling rank 35; no sign result came from that execution. The compact continuation uses an exact dependency restriction. If the highest target rank is \(H\), a stored row at lower size \(s\) is read only immediately after removing a *largest* cycle of length \(r\) from a later target of size \(s+r\le H\). The leftover cycle partition has largest part at most \(r\le H-s\). Therefore only columns with largest part at most \(H-s\) are necessary at size \(s<H\); all other columns can be discarded (or not generated below the first target). The compact recurrence uses identical beta-set transitions, dimension/transpose controls, and exact CRT signs. In the rank-35 run it keeps 34,114,336 lower-rank character cells, roughly 273 MB of int64 storage. The full current rank-35 table is still generated for the diagonal calculation.

