# Hypothesis ledger

Four adaptive rounds: literal control; normalize and bound; sharpen the quotient; check fixed quadratic instances and independent replay. H01–H11 are distinct tested/proved mathematical ideas; H12 is a verification protocol and is not counted separately. Separate values of m, tested boards, phase cells and recomputation are not counted as distinct structural hypotheses. The remaining proposals are not tested.

| ID | Idea and dependency | Result and scope | Evidence |
| --- | --- | --- | --- |
| H01 | Use the published integer H1–H3 windows with the literal three-move rectangular recurrence, stopping at saturation. | Ran 14 independent dense boards (including endpoint/interior linear controls and the five new quadratic pairs); every required equality passed. | verify.js; controls.json |
| H02 | Truncate H1 without a bound depending on a after normalizing by a. | Proved y<6m theta+1 suffices and used it in both exact linear implementations. | PROOF.md §2; verify-reference.js |
| H03 | Transfer coordinates from (x,y) to a lattice whose two generators are the non-diagonal moves; use the entire bounding phase box instead of its attainable parallelogram. | Proved coverage and direct constant-index recurrence, then instantiated this enlarged state space in the symbolic computations. | PROOF.md §1 |
| H04 | Bound the reference game's finite dependency region by an index-sum triangle with fixed negative depth. | Proved K=8m+3, depth 5 and tested the uncropped whole m=15 reference. | PROOF.md §2; controls.json |
| H05 | Partition the continuous slope parameter only at Farey breakpoints with denominator at most 5 and include singletons. | Exact chamber test at m=15 (21 chambers) and a known m=3 control with a conservative larger cut set; no violating chamber. | PROOF.md §3; verify-reference.js |
| H06 | Treat a mismatch at the representative of a state phase as a counterexample without checking phase-window feasibility. | Rejected: millions of phase/index mismatches occur away from the stated window; exact strict inequalities prove their infeasibility at m=15. A sample of an arbitrary enlarged phase box is not a counterexample. | verify.js; controls.json |
| H07 | Use rational affine feasibility to decide if a mismatch can occur anywhere in a chamber, retaining every boundary slope separately. | Proved the half-open inequalities and tested them on the full reference and cropped m=15 branches. | PROOF.md §3; controls.json |
| H08 | Crop the dependency table to a coordinate rectangle after projecting queried index points into the full phase box. | Proved crop sound; m=15 still passes, with far fewer cells than in the uncropped run. | PROOF.md §3; verify.js; controls.json |
| H09 | Use the earlier saturation witness y=4m theta−1 and then reduce the negative depth from five to four. | Proved and executed the resulting 13-chamber verifier over the certified bands. | PROOF.md §4; verify-refined.js; results.json |
| H10 | Use the oblique basis in the quadratic regime, where shifts have two growing integer lattice components, but retain the exact positive margin and later diagonal onset. | Implemented the singleton-slope certificate and independently rechecked five new primitive pairs using the original coordinates. | PROOF.md §5; verify.js; controls.json |
| H11 | Independently use original-coordinate step functions, propagating their breakpoints instead of filling a dense rectangle or enumerating phases. | Succeeded on primitive parameter values above the primary baseline's cutoff a≤8; larger jobs may hit the explicit interval-count cap. This compares full certificate windows rather than sampled coordinates. | verify-sparse.js; results.json |
| H12 | Independently reproduce selected results from the immutable archived source, not workspace state. | Retrieved exact code by commit SHA; reran whole m=15, one phase-quadratic instance and two dense boards. | controls.json |
| H13 | Remove the explicit recurrence calculation by finding a closed formula on phase cells. | Untested in this run; no claim. | — |
| H14 | Use fewer than 13 slope chambers by proving five specific slope cuts redundant, rather than merely merging equal sample outputs. | Untested in this run; no claim. | — |
| H15 | Use a simultaneous symbolic induction on m in all open slope chambers. | Untested in this run; no claim. | — |
| H16 | Construct a finite automaton in the digits of m and a,b simultaneously. | Untested in this run; no claim. | — |
| H17 | Convert the chamber verifier into Lean so the certificates are kernel-checked. | Untested in this run; no claim. | — |
| H18 | Prove a monotonicity relation between new-band certificate arrays for m and m+1. | Untested in this run; no claim. | — |
| H19 | Identify a parameter-dependent embedding from the board at m+1 into m that commutes with mex. | Untested in this run; no claim. | — |
| H20 | Compress repeated legality profiles by run-length monoids with certified composition. | Untested in this run; no claim. | — |
| H21 | Prove a separation theorem that splits the dependency DAG into independently certifiable blocks. | Untested in this run; no claim. | — |
| H22 | Use a sparse memo only on ancestors of feasible H1–H3 query points over each chamber. | Untested in this run; no claim. | — |
| H23 | Replace the real bounding square by the actual attainable phase parallelogram and prove a smaller universal state count. | Untested in this run; no claim. | — |
| H24 | Find the exact minimal valid negative-index depth as a function of m. | Untested in this run; no claim. | — |
| H25 | Find a safe bound of degree below four for elementary operations per linear band. | Untested in this run; no claim. | — |
| H26 | Prove that no rational inequality cut of denominator above four affects any equality window itself. | Untested in this run; no claim. | — |
| H27 | Use integer-only phase congruences to sharpen the continuous feasibility test. | Untested in this run; no claim. | — |
| H28 | Prove the local two-value change conjecture immediately below the diagonal. | Untested in this run; no claim. | — |
| H29 | Prove the 20 local mex patterns conjectured in the primary source. | Untested in this run; no claim. | — |
| H30 | Use a finite local pattern basis to prove all higher m without flooring coefficients. | Untested in this run; no claim. | — |
| H31 | Prove that q is the least eventual diagonal period in each new band. | Untested in this run; no claim. | — |
| H32 | Prove that p is the least first coordinate of an oblique period in each new band. | Untested in this run; no claim. | — |
| H33 | Classify all possible period vectors in the newly certified bands. | Untested in this run; no claim. | — |
| H34 | Derive a sharp second-coordinate saturation bound independent of m for each source x. | Untested in this run; no claim. | — |
| H35 | Obtain the same values from a generating-function representation of finite profiles. | Untested in this run; no claim. | — |
| H36 | Test a recurrence on pushdown languages formed by sequences of the three moves. | Untested in this run; no claim. | — |
| H37 | Characterize lower-dimensional restrictions where all values 0–3 occur. | Untested in this run; no claim. | — |
| H38 | Prove the complete a=2 quadratic family, rather than finitely many members. | Untested in this run; no claim. | — |
| H39 | Prove the a=3 quadratic families simultaneously in the two possible residues. | Untested in this run; no claim. | — |
| H40 | Prove a quadratic band m fixed uniform in a despite both shift coordinates growing with a. | Untested in this run; no claim. | — |
| H41 | Find a sharper H1 cap for the quadratic verifier that is uniform in a,b for fixed slope band. | Untested in this run; no claim. | — |
| H42 | Find case-independent smaller diagonal onset than X0=p+q in quadratic bands. | Untested in this run; no claim. | — |
| H43 | Determine the smallest admissible D in every a=2 quadratic game. | Untested in this run; no claim. | — |
| H44 | Show all attainable quadratic widths are strictly periodic beyond the conjectured onset. | Untested in this run; no claim. | — |
| H45 | Investigate generalized three-move games where the third move is k times the sum. | Untested in this run; no claim. | — |
| H46 | Investigate non-symmetric pairs of positive moves with a dependent third move. | Untested in this run; no claim. | — |
| H47 | Investigate whether the bounded-negative-depth argument extends to three-dimensional dependent move systems. | Untested in this run; no claim. | — |
| H48 | Prove quantitative parity distribution of nim-values in each fundamental window. | Untested in this run; no claim. | — |
| H49 | Prove wins-only terminology from geometric tiling as an independent route to the full Grundy result. | Untested in this run; no claim. | — |
| H50 | Use interval arithmetic with rational certificates to lower run time for very high m. | Untested in this run; no claim. | — |
