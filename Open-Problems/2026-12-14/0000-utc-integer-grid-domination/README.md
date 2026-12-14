# Exact integer domination on three-row strips and fractional-tight cylinders

The demand-`k` closed-neighborhood domination number is the least total of nonnegative integer labels such that every closed neighborhood sums to at least `k`. Labels may be capped at `k`: increasing a label above demand is never necessary. The full problem includes arbitrary height, width and demand; see [dated baseline](BASELINE.md). This package establishes an exact all-width answer for demand 9 on three-row open strips and independently replays demands 4–8 already archived in the previous rotation. It gives a short alternative proof for a cylinder family and an explicit three-row minimizer count. The two graph models are not interchangeable.

## Priority correction

The project's [13 December 07:30 archive](https://github.com/InfinitySpeed/mathematical-results/tree/94920c3ae178c61afc06313da741d6b908ebbe7d/Open-Problems/2026-12-13/0730-utc-integer-grid-domination) already contains all-width answers for three-row demands 4–8 and a stronger all-height cylinder criterion for fractional tightness, including demands not clearing the row denominators when harmonic corrections apply. Those are not new here. The exact demand-9 recurrence and the explicit labelled count of all three-row cylinder minimizers at demands divisible by seven are the incremental conclusions; the paired transfer and positive-dual computation supply independent checks and a shorter proof of a restricted prior cylinder result.

## Three-row open strips

Let `F_k(n)` be the optimum on `P_3 × P_n`. The table specifies every positive width. The verifier emits the exact prefix `F_k(1), …, F_k(s+p-1)`; after that use `F_k(n+p)=F_k(n)+D` for all `n≥s`.

| demand k | s | period p | increment D | eventual weight per column |
|---:|---:|---:|---:|---:|
| 4 | 18 | 9 | 26 | 26/9 |
| 5 | 28 | 15 | 54 | 18/5 |
| 6 | 35 | 6 | 26 | 13/3 |
| 7 | 36 | 3 | 15 | 5 |
| 8 | 33 | 12 | 69 | 23/4 |
| 9 | 39 | 9 | 58 | 58/9 |

These are certified starts and periods, not assertions that they are least. For example, the demand-7 output and recurrence simplify to `F_7(n)=5n+4` for every `n≥12`. Fang previously gives the same model for demand 3; Lee–Liu covers demand 2. We use Fang's finite-state translation principle, not as novelty in itself: the increment is demand 9 and independent compressed replay of the preceding demands. The correctness of both finite searches is given below.

A column is a triple `b∈{0,…,k}³`, with weight `w(b)`. Let `Vb=(b_0+b_1,b_0+b_1+b_2,b_1+b_2)` and `R(a,b)=max(0,k·1−a−Vb)` componentwise. The pair-state vector stores, for each ordered pair `(a,b)` of final columns, the least cost of a sequence of length `n` ending at that pair that satisfies every actual column except possibly the last. At `n=1` the left column `a` is the fictitious zero vector. Append `c` exactly when `c≥R(a,b)`, pay `w(c)`, and replace the state by `(b,c)`. The right edge is valid exactly at states with `R(a,b)=0`. These statements include width 1 and follow directly by expanding the three closed-neighborhood inequalities.

In the second kernel the state is `(b,r)`: last actual column and its exact residual requirement. The initial states are `(b,R(0,b))` of cost `w(b)`. Append `c` iff `c≥r`, with new state `(c,R(b,c))`. The least-cost state with `r=0` yields the answer. Here the residual is recomputed directly, independently of the first kernel's lookup table. In both kernels a three-dimensional prefix minimum evaluates all lower-orthant minima exactly: sweep each coordinate independently in increasing order and propagate the previous cell's lower cost along it. Each state vector is checked entrywise at `s` and `s+p`, including equal support. Both updates commute with adding the same constant to every finite entry. This proves the claimed recurrence for all later widths by induction; checking just the terminal optimum would not suffice. The code checks every base answer against both kernels. The additive sentinel is above every finite value: all tracked weights are at most `3k(s+p)`.

## Exact infinite cylinder family and three-row classification

**Theorem.** For any height `m≥1`, put `H=3I+A(P_m)`, let `y=H^{-1}1`, and let `D_m` be the least positive common denominator of its entries. For every circumference `n≥3` and every positive demand `k` divisible by `D_m`, the optimum on `P_m × C_n` is `kn·sum(y)`. For every integer demand, this expression is a lower bound. Equality, whether or not `D_m|k`, is equivalent to having a feasible integral labeling whose closed-neighborhood sums are all exactly `k`.

**Proof.** The equation `y=(1−A(P_m)y)/3` has a unique fixed point by the sup-norm contraction factor at most 2/3. The cube `[1/9,1/3]^m` maps to itself, so all entries of the fixed point are strictly positive. Use the same row weights `y` in every cylinder column. Symmetry of the neighborhood matrix and `Hy=1` show that the weighted sum of the closed-neighborhood labels equals the total label weight. Comparing each local sum to `k` gives the lower bound and equality criterion. Constant columns `ky` attain it and are integral when `D_m|k`. This is the basic fractional packing argument specialized to the cylinder, not a claim that fractional duality is new.

**Three-row refinement.** Here `y=(2,1,2)/7`, and equality with `5kn/7` is possible if and only if `7|k`. If `3∤n`, the optimum at equality is unique. If `3|n` and `k=7h`, all attaining labelings have columns `(2h+a_i,h,2h−a_i)`, where `a_i` cycles through an arbitrary integer triple `(a,b,c)` with sum zero and each entry in `[−2h,2h]`. There are `12h²+6h+1` labelled minimizers in this case (no quotient by cylinder automorphisms).

To prove the refinement, subtract the constant fractional solution and use the exact-neighborhood equations `z_{i−1}+(I+A(P_3))z_i+z_{i+1}=0`. In the symmetric row coordinates `x_i=z_{i,0}+z_{i,2}` and `u_i=z_{i,1}`, the rational sequences `x_i+√2 u_i` and `x_i−√2 u_i` have recurrences with respective middle coefficients `1+√2` and `1−√2`. The first is zero: a term of maximal absolute value would otherwise violate `1+√2>2`. Rationality of `x_i,u_i` forces both sequences zero. In the antisymmetric direction `a_{i−1}+a_i+a_{i+1}=0`, so `a_{i+3}=a_i` and the three values sum to zero. The middle label is thus `k/7`, proving necessity. If `3∤n`, cyclic indexing forces a constant zero perturbation. Otherwise nonnegativity exactly gives the indicated amplitude range. For `t=2h`, the count is `sum_{a=−t}^t(2t+1−|a|)=3t²+3t+1`.

## Reproduction and limits

Run `node verify.js`. It includes demand 1–3 controls and the 4–9 interval extension. See [attempt ledger](HYPOTHESES.tsv). Arbitrary open-strip height/demand and arbitrary cylinder demands not clearing the denominators are not solved. In particular open-strip rates for the tested demands are not obtained by blindly scaling the demand-1 values, nor always by rounding the fractional bulk rate. No first-priority claim is made beyond the dated literature sweep.
