# The two exceptional families in Zhang's Remark 7

Let g be the complete normal-play Sprague–Grundy sequence for subtraction moves {a,2a+1,3a,c}. [Zhang, Remark 7](https://zhangshenxing.github.io/publications/Zhang2024tcs%20On%20the%20linearity%20of%20the%20periods%20of%20subtraction%20games.pdf#page=10) reported a three-way pattern for odd a between 3 and 25 and odd c below 500. We prove both exceptional formulas for their full parameter ranges, including the exact preperiod and exact least period:

| Family | Minimal preperiod | Least period |
| --- | ---: | ---: |
| c=4a+1, a≥2 (odd or even) | 0 | 5a+1 |
| c=(4i+2)a−1, odd a≥2i+3, i≥1 | (8i−1)a+2i−1 | 4a |

The claim that the remaining odd cases are all ultimately bipartite is **not proved** here. See [the dated literature gate](STATE-OF-THE-ART.md). In particular the 3-move game with the fourth move omitted is already covered by Zhang, Theorem 6.3(2) with t=1; it is not one of our results.

## First family: exact period, no computation

The moves occur in complementary pairs with sum P=5a+1. Hence the Grundy prefix of length P repeats, as in [Blackham, Theorem 2.1](https://scholarsarchive.byu.edu/etd/6735/). For completeness, on the initial block regard predecessor indices modulo P. For a wrapped option of n it becomes n+P−s; this cannot have Grundy value g(n), because moving by P−s from that index reaches n. The legal nonwrapped options already contain all lower Grundy values. Hence the prefix solves the cyclic recurrence and its infinite repetition solves the ordinary game by induction.

A proper least period d of this pure repetition divides P and is at most P/2<3a. Also d≥a+1: g(0),...,g(a−1)=0 while g(a)=1. Direct evaluation below 3a gives g=1 on [a,2a−1], g(2a)=0 and g=2 on [2a+1,3a−1]. Thus g(d)=g(0)=0 forces d=2a, which does not divide 5a+1 for a≥2.

## Second family: formula and exact symbolic verification

Write n=(4b+s)a+r, where 0≤s<4 and 0≤r<a. Put p=r mod 2, t=2i, u=2b, j=b−i. For invalid negative n the verifier returns −1 (absent option). For nonnegative n the following list specifies g. Each row is read left to right with the last alternative as the default.

**Early phase:** b<i, or b=i and s<2.

| s | Value |
|---|---|
| 0 | p if r<u−1; 2 if r=u−1; else 0 |
| 1 | 1−p if r<u; else 1 |
| 2 | p if r≤u; else 2 |
| 3 | 1−p if r≤u; else 3 |

**Late phase:** all other rows.

| s | Value |
|---|---|
| 0 | p if r<t; else 0 |
| 1 | 1−p if r<t; else 1 |
| 2, j=0 | for r<t, 2 if p=0 and 1 if p=1; for r=t, 4; else 2 |
| 2, j>0 | for r<t, p if r<2j, otherwise 2 if p=0 and 1 if p=1; for r=t, 3; else 2 |
| 3 | for r<t, 1−p if r<2j, otherwise 3 if p=0 and 0 if p=1; for r=t, 2; else 3 |

The four arguments to the mex have row/residue coordinates (q−1,r), (q−2,r−1), (q−3,r), (q−4i−2,r+1), with q=4b+s. Normalize the second when r=0 and the fourth when r=a−1. Once s, the parity of r and the residue boundary (zero, interior, or last) are fixed, every test is an affine integer inequality in b,i,(a−1)/2,(r−p)/2, including legality of the four moves. The code branches on each inequality and its integer complement. It may discard a branch only when exact elimination gives a contradiction: multiply two inequalities by nonnegative integers to cancel a variable, and divide coefficients by their gcd with upward rounding of the constant, valid because the residual linear form is integer. Dropping bounds on the eliminated variable is an over-approximation; therefore any actual solution is preserved. Unexcluded chambers must all pass the mex assertion. This verifies the defining recurrence everywhere rather than extrapolating from a finite parameter rectangle.

The standard-library Python verifier exhausts 171 unexcluded leaves over 16 nonempty parity/boundary roots. The induction then proves the stated formula. An independent SMT-LIB encoding against Z3 asks for any valid input violating any defining mex inequality and returns unsat. Neither verification imposes an upper bound on the parameters. Run:

```sh
python3 verification/prove.py
python3 verification/check_smt.py   # requires libz3; no Python z3 package required
```

For b≥2i all four rows are independent of b, because r<2i implies r<2j. At q=8i−1 the last row already agrees with this repeating tail for r≥2i−1. At r=2i−2 it still has 3, while the point 4a later has 1. This gives the asserted minimal preperiod for period 4a. The cyclic tail has exactly one nonsingleton run of 3: the end of row s=3, of length a−2i−1≥2. The only other 3 is isolated in row s=2 at r=2i. Thus no proper divisor of the length 4a can be a period of that tail.

## Scope of the tests

Round one independently extracted exact periods from repeated full mex windows in 4,918 selected inputs; no counterexample was found in that scope. Round two derived the second family's template from the emerging blocks, falsified two initial endpoint formulas, and then checked the final formula against 20,087,100 local mex evaluations on 1,485 parameter pairs. Round three replaced finite checks with exhaustively certified affine branch verification and an independent integer solver replay. Distinct algebraic phase/boundary hypotheses are recorded in the ledger; no claim of 50 completed hypotheses.

Round four tested the original remainder hypothesis on a wider, precisely defined set of inputs. For all odd a≤41, it checks every admissible odd c≤999; for odd 43≤a≤201, it checks the listed affine boundary probes up to c=384a+3. This makes 14,450 cases and 317,105,428 mex positions, all consistent with Zhang's three-way pattern. These are counts for this fourth round only and are not added to round one's overlapping inputs. The bound is exact for each included case: a matching period over a full maximum-move window forces matching forever. Reproduce with `node verification/finite-control.cjs`. These checks do **not** close the unrestricted remaining regime.
