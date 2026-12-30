# Real-rooted Ehrhart numerators of arbitrary prism slices in ranks 7–13

For a positive integer capacity vector $c=(c_1,\ldots,c_n)$ and an integer level $0<k<\sum_i c_i$, consider the lattice polytope

$$P(c,k)=\{x\in\prod_i[0,c_i]:\sum_i x_i=k\}.$$

**Theorem.** If the level $k$ or its reflected level $\sum_i c_i-k$ lies in $\{7,8,9,10,11,12,13\}$, every zero of the Ehrhart numerator $h^*(P(c,k);t)$ is real, simple, and strictly negative. Constant numerators are included vacuously. Capacities may be unequal or arbitrarily large, and there is no restriction on the dimension.

This extends the first clause of Ferroni–McGinnis, Conjecture 5.12, beyond the previously reported all-dimension arbitrary-capacity ranks/coranks 3–6. Ordinary hypersimplices (unit capacities) already have an independent computer-assisted all-rank claim. We do not claim novelty there, a solution for every rank, or the conjecture's separate (false) unit-split interlacing clause.

The proof is computer-assisted: an analytic sine-grid estimate reduces each fixed rank to finitely many dimensions, and exact integer certificates establish every remaining capacity vector by a sorted-prefix lower bound. No numerical root approximation is used to accept a case. Details and certificate algorithms are in [PROOF.md](PROOF.md); related work in [PRIOR_ART.md](PRIOR_ART.md). This is not a Lean formalization or an externally refereed result.

## Exact bounds and finite coverage

| Rank | All-dimension tail starts at | Uniform correction bound (rounded upward) | Finite prefix nodes | Hermite fallback leaves |
|---:|---:|---:|---:|---:|
| 7 | 64 | 0.900423 | 3,367 | 0 |
| 8 | 80 | 0.952133 | 8,002 | 1 |
| 9 | 100 | 0.993500 | 17,312 | 14 |
| 10 | 125 | 0.993770 | 35,400 | 29 |
| 11 | 165 | 0.960126 | 69,667 | 45 |
| 12 | 205 | 0.968288 | 133,600 | 77 |
| 13 | 250 | 0.992474 | 250,547 | 183 |

The finite prefix test covers truncated capacity totals at least $2k$; the remaining total below $2k$ is separately exhausted using exact Hermite matrices. Reflection covers coranks.

## Verification

Requires Node.js with BigInt support, no third-party packages. Run from this directory:

```sh
node verify_box_tail_improved.js
for spec in '7 64' '8 80' '9 100' '10 125' '11 165' '12 205' '13 250'; do
  node verify_box_direct_branch.js $spec
done
node verify_box_low_total.js
node verify_box_independent.js
```

The tail verifier includes additional large-dimension checks at ranks 3–6 and 14–15; the low-total verifier also includes ranks 14–15. These extra runs are not all-dimension claims for ranks 14–15. The last verifier independently compares direct lattice counting with the section formula and checks negative simple roots by exact Sturm sequences on 893 controls. The exact integer certificates and replay output are included.
