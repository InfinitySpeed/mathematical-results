# A certified stronger lower bound for QAPLIB tai256c

The optimum lies in **[44,706,334, 44,759,294]**. The upper endpoint is
the existing feasible value, not a new solution; the lower endpoint is
a rigorously certified improvement. The strongest comparison point located
was **44,445,735.21**, implying an integer bound of **44,445,736** (Baylis's QUADI, as documented in the [updated source ledger](https://github.com/TomManMaz/tommanmaz.github.io/commit/c94212070ff076d9aa2840a3f038fa538afb6b83)). Under the same even-objective rounding used for our bound this earlier value still rounds to 44,445,736.
[Fujii et al.](https://optimization-online.org/wp-content/uploads/2023/12/FKKMSR1.pdf)
reported the peer-reviewed bound 44,200,000; the legacy
[QAPLIB table](https://qaplib.mgi.polymtl.ca/) lists 44,095,032.
The remaining gap is 52,960, a reduction of 83.1% versus the strongest
located bound. This is not a proof of optimality.

## Why the certificate is valid

The first QAP matrix selects a 92 by 92 all-ones block, and zero elsewhere.
An assignment is therefore equivalent to selecting 92 vertices of the
16 by 16 torus. The second matrix is a dihedrally invariant convolution
kernel with zero diagonal, as checked on the actual benchmark bytes.

Let g(d) be the number of selected pairs a displacement d apart, averaged
over the eight square symmetries. It has g(0)=92, total sum 92 squared,
values in [0,92], and nonnegative Fourier transform (an average of squared
moduli). For Fourier constraints, each scaled cosine is bounded from above
using integer square roots and exact nested square-root expressions; using
these upper endpoints yields valid inequalities because g is nonnegative.
The additional three-point cuts follow by enumerating the eight possibilities
for the three binary occupancies.

Let p be the distribution of 4 by 4 occupancy patterns under all torus shifts
and orientations, recorded by 8,548 symmetry orbits. Its weights are
nonnegative, sum to one, and have expected occupancy 16 times 92/256.
Its left and right 4 by 3 marginal distributions match, as do the top
and bottom 3 by 4 marginals (translation invariance).
For each displacement orbit d, the expected number of occupied pairs with
that separation equals the number of pairs of that type in a 4 by 4 patch
times g(d)/256. The objective is the kernel-weighted sum of g(d).

This constrains variables z=(g,p) with exact integer-scaled equations and
inequalities. For any proposed equality multipliers lambda and nonpositive
inequality multipliers mu, let r=c-lambda*A_eq-mu*A_ub. Then
$$
c z \ge \lambda b_{eq}+\mu b_{ub}
+ 92\sum_{d}\min(r_{g(d)},0)+\min(0,\min_i r_{p(i)}).
$$
The correction terms account for every possible dual residual and do not
assume floating-point dual feasibility. Replaying all multipliers in
dual.json using arbitrary-precision integers gives the exact rational lower
bound 11176583209448769863 / 250000000000 = 44706332.83779508.
The original objective is an even integer, so it is at least 44,706,334.

## Reproduction

Run 'python3 tai256c.py tai256c.dat dual.json' with NumPy and SciPy installed.
This verification route does not use a numerical optimizer.
If regenerating the dual is desired, set PRINT_DUAL=1 and omit dual.json;
HiGHS then proposes multipliers. Its numerical optimum is never used as
the proof. The data file is verified by its SHA-256 inside the script.
