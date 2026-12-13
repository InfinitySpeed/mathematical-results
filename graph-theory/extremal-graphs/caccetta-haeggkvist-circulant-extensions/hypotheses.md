# Adaptive hypothesis ledger

Five iterations, 13 hypotheses tested or proved, 37 not tested. Parameter sweeps are configurations rather than extra hypotheses. No unrestricted threshold movement.

| ID | Stage | Hypothesis and dependency | What was actually done | Result |
|---|---|---|---|---|
| H01 | 1 | For a single exception with at most r core predecessors, uniform core dual is sufficient. | Column-sum proof plus all one-exception configurations through r=5. | Proved. |
| H02 | 1 | With more than r predecessors, use the exception and two disjoint core out-neighbor windows. | Gap proof and direct all-pair check on 418 relevant subsets at r≤5. | Proved for this case; only a 1/3-type bound. |
| H03 | 2 | Exception arcs can realize a ratio strictly larger than the fixed triangle-free core. | Exact LP certificates on 4,882 canonical one-exception maximal-incoming instances. Then a sharp row replacement proof. | Refuted for the exact core and one independent exception. |
| H04 | 2 | The reservoir size identity arises from a single uncovered gap and covering core rows. | Gap count and direct bitmask validation of A⊆out(u) and the reserve, independently of LP. | Proved in the all-girth formulation. |
| H05 | 3 | Sharp core ratio survives any number of independent exceptions. | Integer-token proof; direct column sum and independent shortest-cycle check in 1,728 graphs. | Proved, arbitrary nonnegative weights. |
| H06 | 3 | A dual certificate at the core ratio can always use N distinct rows. | Exhaustive subset search on the multi-exception data after the token proof. | Refuted in 707 of 1,728; multiplicities matter. |
| H07 | 3 | Bound can be attained with strictly positive weight on every exception. | Explicit split-mass construction, direct symbolic weighted row/girth proof. | Proved for all parameters and all exception counts. |
| H08 | 4 | Same unchanged greedy algorithm tolerates directed arcs between exceptions. | 49,920 total two-exception instances at r=1,2; direct replay detects 317 failures with an arc; 379 further failures in 2,000 other cases. | Refuted as an algorithm, not as a density inequality. |
| H09 | 4 | A single directed arc between two exceptions gives a counterexample to the core bound in small cases. | Exact LP primal and dual for all tested cases, including 2,000 samples with nonempty outgoing sets. | No violations in this test; arbitrary parameters unresolved. |
| H10 | 4 | Same proof works for arbitrary k≥3 using only the forbidden short cycles through one exception. | Explicit radius (k−2)r and gap calculation; five k-values in independent cycle checks. | Proved scoped theorem. |
| H11 | 5 | Increasing core size by one preserves its exact weighted core ratio. | Exact LP on six enlarged-core parameter pairs; explicit r=1 witness. | Refuted, does not challenge unrestricted threshold. |
| H12 | 5 | Scoped examples reduce to homomorphisms to the original core. | r=1 explicit sharp non-homomorphic family; verify every core endomorphism is a rotation. | Refuted at every k≥3 for r=1. |
| H13 | 5 | The interval reservoir condition fails on the first noninterval short-cycle-free step sets from strict-size cyclic cores. | Exhaustive r≤5 cyclic-step-set scan and direct A-subset reservoir check for the four alternatives. | No failures in that finite test; general question unproved. |

## Untested follow-up hypotheses

These were not included in the tested count. None is claimed.

| ID | Proposed hypothesis or route |
|---|---|
| H14 | Two exceptional vertices joined by one arc always preserve the sharp ratio; derive a joint rerouting certificate. |
| H15 | A directed matching on exceptions allows a pairwise grouping certificate. |
| H16 | No arcs into a previously processed exception for an acyclic ordering suffice after adaptive token selection. |
| H17 | A maximal directed star admits dual replacements shared among all leaves. |
| H18 | Arbitrary exceptional directed paths admit a min-cost token certificate. |
| H19 | Find the smallest counterexample to the sharp ratio with at least three mutually interacting exceptions. |
| H20 | A directed cycle on exceptions imposes a stricter reserve on its interface to the core. |
| H21 | A single removed core arc that would otherwise form a triangle can be patched by adjusting the dual. |
| H22 | Simultaneous deleted core arcs require an explicit penalty in maximum indegree deficit. |
| H23 | Robustness to deleted core arcs within a short circular interval of origins. |
| H24 | Reservoir property for all cyclic vertex-transitive equality graphs. |
| H25 | Reservoir property for nonabelian Cayley equality graphs. |
| H26 | Derive the reservoir from atom/saturation properties of non-vertex-transitive graphs. |
| H27 | Reverse all arrows and derive same sharp bound for the weighted minimum indegree. |
| H28 | Simultaneously bound an in/out weighted combination by a single dual. |
| H29 | Strengthen to a positive-weight witness vertex under arbitrary zero masses. |
| H30 | Classify all primal weights attaining equality. |
| H31 | Classify nontrivial equality attachments up to cyclic shifts. |
| H32 | Characterize when the proof requires repeated dual weights. |
| H33 | Find a sharp upper bound on the number of repeated dual tokens. |
| H34 | Replace identical core classes by nonuniform interval windows. |
| H35 | Prove sharpness with prescribed exception indegrees/outdegrees. |
| H36 | Analyze extensions of the core by a bounded fraction of deleted vertices. |
| H37 | Replace the intact core assumption with a dense near-homomorphism. |
| H38 | Determine the optimal ratio as a function of additional core vertices beyond kr+1. |
| H39 | Prove exact scope for the digon-only case k=2 by a tournament argument. |
| H40 | Characterize the effect of weighted exceptional self-edges in a graphon limit. |
| H41 | Allow local edges inside exceptional classes via optimally rescaled substitution. |
| H42 | Build an exact certificate for the induced-disjoint union of two possible cores. |
| H43 | Use arc-count, rather than degree, constraints to force a candidate full consecutive core. |
| H44 | Show an almost tight exceptional extension has a large domination core. |
| H45 | Characterize attachment intervals A for which zero exceptional mass is forced. |
| H46 | Analyze local exchange dynamics among nonuniform dual minimizers. |
| H47 | Quantify sensitivity to decreasing one or several class masses. |
| H48 | Compute an extremal one-arc exception example with the largest LP coefficient denominator. |
| H49 | Distinguish the integral dual condition from general existence of rational certificates on extensions with arcs. |
| H50 | Find a systematic decomposition of near-extremal digraphs into a core plus independent exceptions. |
