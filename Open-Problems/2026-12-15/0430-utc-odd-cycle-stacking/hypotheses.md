# Hypothesis ledger

Five adaptive phases. Seed changes and output repetitions are not counted as new hypotheses. “Not tested” denotes a named next possibility, not work completed. Logical limitations are marked separately from mathematical exclusions.

## Phase 1: Cut and flux approaches

| ID | Hypothesis or check | Status | Outcome |
|---|---|---|---|
| H1 | Deleting one edge always preserves stackability | refuted | C7 (18,0,0,1,1,0,0); all path scores nonpositive but literal 18-move play wins. |
| H2 | Maximal feasible circulating boundary flux completely decides stackability | refuted | At C9 mass 36 the relaxation finds no losers, although the two-mark C9 obstruction is verified. |
| H3 | Independent branch transfer gives an exact per-cut control | verified known | Used the published tree recurrence as intended; not a new tree theorem. |
| H4 | Two opposite-near singles can yield larger obstructions than adjacent far singles | verified finite | At C13 the literal ancestry DP gives 156 versus 127 maximum losing mass. |
| H5 | A single antipodal mark gives the known extremal thresholds | refuted finite | At C11 it reaches nonstackable mass 62 only, below the known 76. |
| H6 | Cut-only scores give an unconditional search cap | not tested | Did not prove a global cutoff sharper than weighted coverage. |
| H7 | Minimum legal edge flows can be scheduled in every cyclic case | not tested | Only the necessary balance relaxation was run. |
| H8 | A two-direction circulation deletion preserves final pile | not tested | No certified reduction. |
| H9 | Compress interacting paths by first passage to antipodal seam | not tested | Was displaced by exact ancestry. |
| H10 | Greedy execution respecting target root solves all states | not tested | No global greedy proof. |

## Phase 2: Residue algorithm

| ID | Hypothesis or check | Status | Outcome |
|---|---|---|---|
| H11 | Legal plays correspond exactly to binary ancestry forests | proved | Tree derivation from labels and converse by descendant-first execution; prior boundary-tree methods credited. |
| H12 | Adding 3 ordinary source pebbles preserves reachability | proved | Four source pebbles can become one by crossing one edge twice out and once back. |
| H13 | Only minimum positive ordinary mass in each residue is needed | proved | Padding fills every mass in that progression; sum categories compose. |
| H14 | The zero mass can be grouped with positive residue zero | refuted | Literal C5: one mark two steps from the source can stack at zero ordinary mass, but cannot stack with three ordinary pebbles. |
| H15 | Subset-aware min-plus dynamics agree with literal play | verified exact | 1,607 direct reachability controls on cycles C3 through C7, including even controls. |
| H16 | The method parameterizes by number of off-source pebbles | proved | State grammar and height bound 8*n*(k+1), not just runtime on cycles. |
| H17 | A directed-cycle analogue has modulus 2^n-1 | not tested | Excluded from this undirected pass. |
| H18 | Two arbitrary large piles can be handled by the same scalar minimum | not tested | Independent residues would leave a multiobjective tradeoff. |
| H19 | Greedy locally optimal marked routes give the global answer | not tested | The verified algorithm uses all transitions. |
| H20 | Unbounded minima are always attained by unique ancestry tree | not tested | No uniqueness experiment. |

## Phase 3: Complete restricted finite cases

| ID | Hypothesis or check | Status | Outcome |
|---|---|---|---|
| H21 | All almost-stacked patterns through the five published odd cycles reproduce their unrestricted thresholds | verified finite | Independent algorithms reproduce C3..C11 controls. |
| H22 | The least almost-stacked threshold agrees with the eventual one on the new computed lengths | verified exact | Pointwise minimum and residue cutoffs both computed. |
| H23 | At C13 and C15 the two-singleton obstruction remains sharp among all almost-stacked inputs | verified exact | Independent mask DPs give 157 and 317. |
| H24 | At C17 the same specificity remains sharp among all almost-stacked inputs | verified exact | Both mask DPs give 637. |
| H25 | At C19 the same specificity remains sharp among all almost-stacked inputs | verified exact | Both mask DPs give 1,277; unrestricted threshold not proved. |
| H26 | Odd-cycle ASH holds for arbitrary placements at C13 | not tested | Only restricted upper threshold; unrestricted lower yes. |
| H27 | Every restricted extremal placement is unique up to symmetry | not tested | Only representative maximizing masks logged. |
| H28 | Uniform restricted upper bound follows from an induction on mask support | not tested | Finite enumeration not extrapolated. |
| H29 | Even-cycle exact values can be obtained by the same finite envelope | not tested | Some even-length controls, not exact even thresholds. |
| H30 | Compression of unlabeled arbitrary piles via dihedral symmetry resolves C13 | not tested | No arbitrary-placement census. |

## Phase 4: Unbounded algebraic certificate

| ID | Hypothesis or check | Status | Outcome |
|---|---|---|---|
| H31 | The three exact two-singleton minima admit a uniform formula | proved computer-assisted | Finite actual-mass DP at h=2..11, symbolic subsolution at all h>=12, explicit upper constructions. |
| H32 | A piecewise affine subsolution in A and 2^d suffices | verified | 1,472 expressions; two checkers verify all transitions and all terminal inequalities. |
| H33 | Finite differences prove the unbounded tail inequalities | verified | Integer product-region coefficients checked independently against the rational inequality replay. |
| H34 | The resulting lower bound holds with no ASH premise | proved computer-assisted | One explicit genuine nonstackable configuration per h; unrestricted monotonicity above order. |
| H35 | Consecutive length values alone justify the extrapolated formula | logical limitation | The exact unbounded certificate is required; the sample was used only to discover labels. |
| H36 | A closed human proof can replace all 1,472 expressions | not tested | Symbolic proof is exact but computer-assisted. |
| H37 | All targets attain the best residue thresholds | not tested | The proof only needs universal lower labels and particular constructive targets. |
| H38 | An equivalent purely spectral proof exists | not tested | No spectral argument executed. |
| H39 | The same mark locations optimize among every pair for arbitrary h | not tested | Candidate positions screened only for bounded h. |
| H40 | The full formula stack(C_{2h+1})=5*2^(h-1)-3 follows | not tested | The unrestricted upper bound at that value is genuinely open in this pass. |

## Phase 5: Independent controls and limitations

| ID | Hypothesis or check | Status | Outcome |
|---|---|---|---|
| H41 | Weighted cover demand with a single 1 and all other entries 2 guarantees unconditioned stacking | proved classical corollary | Leaf cleanup in a Hamiltonian sweep yields 2^(h+3)-7 via Sjöstrand. |
| H42 | One covering plus any surplus is sufficient on an odd cycle | refuted | Literal nonstackable C7 (1,1,1,2,1,1,2). |
| H43 | Distinct implementations give exact byte equality of each residue minimum through C17 | verified | No hash-only equality there; all minimum records compared. |
| H44 | Sparse configurations from C5 through C23 cross-check the eventual lower witness without residue compression | verified | Separate actual-mass ancestry computation. |
| H45 | Additive residue certificate extends to non-constant move costs | not tested | Generalized move law not part of this run. |
| H46 | A dynamic weighted cover demand substantially tightens the upper coefficient | not tested | No valid stronger cover theorem proved. |
| H47 | A direct cut/cover-first attack settles C13 without ASH | not tested | Two tempting simplifications were refuted, not the general method. |
| H48 | An exact algebraic lower certificate can be formalized in Lean | not tested | Python and JS exact, not kernel-checked. |
| H49 | Asymptotic lower coefficient 5/2 is sharp unconditionally | not tested | Unrestricted upper remains above it. |
| H50 | The grammar yields a minimum-length play without expanding ancestry | not tested | Only decision and size certificates are claimed. |

**25 checked or logically resolved; 25 not tested.** This includes reproducibility controls, not 25 new theorems.
