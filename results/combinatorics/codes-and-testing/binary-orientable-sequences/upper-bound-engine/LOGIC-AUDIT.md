# Logical audit of the upper-bound engine

## A signed walk is not necessarily a physical trail

The fast engine used to seed its matching graph with signed walks without
checking for duplicate physical reversal classes. At order 12 with the marked
classes 357 and 1431 the seeder accepts this length-7 list of classes:

```text
715 1430 845 1625 1235 2405 715
```

With the published order-36 marks there is one more real instance at length 19:
class 27487738265 is both first and last. The corrected engine checks every
seed with the same physical simplicity predicate used in separation. The
seed pair counts and bounds on the tested certificates do not change.

**Why this did not break the existing proofs.** The certificate checker
independently rejects repeated physical classes within a fragment. Also,
shortest signed walks of length at most n+1 are already physical trails:

1. Two equal oriented windows repeat the same continuation state. Delete the
   loop between the occurrences; the result is a strictly shorter signed
   walk with the same endpoints that avoids all the same marked classes.
2. Suppose two distinct oriented windows at distance h ≤ n are reversals.
   The two length-n windows cover the length-(n+h) segment and force it to
   be palindromic. If h is even, the central window of length n is a forbidden
   palindrome. If h is odd, the two central length-n windows are reversals
   of each other and immediately reuse the same incidence at their common
   palindromic context, which violates the signed transition rule.

Thus in the original zero-price seeding range (all lengths from 0 to at most
n−1), the bad walk has a shorter valid replacement. The explicit test keeps
the invariant true even when experimenting with seeding policies. The small
enumerator `check-short-trails.cpp` confirms the local reversal assertion
exhaustively for orders 5–10. This finite check is not the general proof.

Recomputing and independently verifying the duals with the corrected engine
gives the same upper bounds at orders 36, 37 and 38:
34,357,388,844; 68,714,778,136; 137,433,986,454.

## Use the upper proof to restrict the search for a witness

Let D be the number of omitted classes in a proposed optimum, D_open the
number in its open trails, and L_dual the unrounded lower bound on D supplied
by a validated matching dual. The certificate implies

```text
L_dual <= D_open <= D.
```

The gap between its dual matching value and the induced matching is
`4*S*(D_open - L_dual)`, where S is the integer length scale. This gap is the
sum of all selected pair slacks and all positive odd-set penalties times their
unused internal capacity; each term is nonnegative.

When the bound is integral and the target equals it, all gaps are zero:
* There can be no discarded closed trail in the omitted classes.
* Every selected fragment and private dummy must be dual-tight.
* Every odd set with a strictly positive dual penalty must have exactly one
  matching pair crossing its boundary.
* The selected fragments must still use each physical class at most once.
  A matching respecting these restrictions still requires the separate
  connectedness check on the remaining graph.

These are necessary constraints for a witness, not an assumption of existence.
With a fractional dual or a weaker target, use the actual nonnegative slack
budget. Do not require all inequalities to be tight in that case.

`tight-probe.cpp` enumerates all simple real tight routes including every
prefix variant, plus tight private dummies, and performs degree-one
propagation. It handles zero prices and an integral dual only. Compile it
with assertions enabled and run it with the same three arguments as the
independent verifier; check the original certificate with the independent
verifier as well. This is diagnostic code, not a witness or second proof
checker.

| Order | Tight route/dummy choices | Forced choices by endpoint degree | Unresolved terminals |
|---:|---:|---:|---:|
| 36 | 6,934,561 | 11,484 | 242,294 |
| 37 | 17,290,522 | 22,613 | 484,028 |
| 38 | 41,567,476 | 21,597 | 487,604 |

Counts are for specific replayed duals, not an invariant of the order. The
order-38 result uses the 3,255-mark certificate (530,798 terminals including
marks). No tight overlength fallback was accepted as a real route. No forced
physical collision was found by endpoint propagation.

At order 36 a finer test found that 137,798 terminals must use one specific
first physical class even when their full route is not fixed. It excluded only
62 tight choices by itself, so it is not the main lever. Likewise, one
matching with collisions does not refute equality: other tight matchings may
avoid them. A practical next step is a sparse exact search on the tight
routes with physical capacity cuts and the one-crossing constraints, rather
than enumerating all 41.6 million routes up front. This describes the audit before the [proof-guided repair](PROOF-GUIDED.md) found an [attaining order-38 witness](../order-38/).
