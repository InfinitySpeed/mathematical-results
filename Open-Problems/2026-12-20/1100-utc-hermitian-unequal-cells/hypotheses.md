# Adaptive hypothesis ledger

UTC occurrence 2026-12-20 11:00. Four rounds, 20 distinct tested assertions; 30 deferred. Data counts are controls, not hypotheses. A pass denotes an analytic proof when indicated; a numerical result alone was not used to close a claim.

| ID | Structural hypothesis and actual test | Result |
| --- | --- | --- |
| H01 | Normalized 4×4 quotients preserve the two largest eigenvalues after the complement shift. Orthogonal decomposition. | Proved (general form of source quotient). |
| H02 | Interlacing with a common principal submatrix makes determinant sign equivalent to top-root order. Checked directly, including zero and multiplicity. | Proved. |
| H03 | The two output directions are interchangeable even after unequal expansion. Inspect the antisymmetric cross term in the exact determinant. | Refuted for unequal sizes at t=1 with opposite digon. |
| H04 | The changed-edge determinant difference collapses to a linear test for a digon and a quadratic test for a nonedge. Schur derivation and 80,000 exact tests. | Proved. |
| H05 | The equal-cell criterion extends simply as a+c≥b+d. Test (4,3,4,5) at the endpoint. | Refuted. |
| H06 | If B≥2p, two arbitrarily large changed cells can still repair the obstruction. Test worst orientation at the endpoint. | Refuted for every a,c. |
| H07 | A single phase can certify a necessary top-eigenvalue threshold. Evaluate H04 at t=1 for both digons. | Proved exact T. |
| H08 | The remaining endpoint test can be made rational via a 2×2 Schur complement. Verify independent leading minors on 63,365 sizes. | Proved. |
| H09 | Only a+c is needed in the asymmetric case. Compare (26,3,26,5) and (1,3,51,5). | Refuted exactly. |
| H10 | Balancing a,c supports the largest feasible threshold at a fixed sum. Use R≥W. | Proved, strictly if b≠d. |
| H11 | The endpoint implies enough total changed mass to enter an easy regime for r≥4/3. Certify the scalar square bound in §2. | Proved S≥4B. |
| H12 | The two-digon original top cannot fall too quickly away from the endpoint. Use evenness in the imaginary coefficient, Weyl, and a largest intercell edge. | Proved x_0(u)≥x_0(1)/(2−u). |
| H13 | The shifted two-digon complement needs a separate parameter inequality. Compare its semidefinite form against 3/2 of the original at the endpoint and then interpolate in t. | Refuted as an independent condition. |
| H14 | An original input digon plus a single opposite arc can be handled without a fourth-cell lower bound for near-equal sizes. Evaluate the principal triangle. | Proved. |
| H15 | In the more unequal regime, a single-arc opposite diagonal is covered via Weyl rather than the triangle. Compare the two different t-dependent thresholds. | Proved. |
| H16 | A weighted antisymmetric compression gives a stronger bound for nonedge-input single opposite arcs near r=1. Use weighted antisymmetric 13 vector and evaluate its target determinant. | Stronger lower bound proved. |
| H17 | Nonedge-input inequalities reduce to a low-degree finite sign certificate over the entire near-equal regime. Two exact coefficient transforms. | Proved strict sign. |
| H18 | First-kind phase alone imposes a restriction on four cell sizes. Use the same sign identities at t=0. | Refuted for every size tuple. |
| H19 | The original worst-direction both-digon endpoint suffices for the full menu. Combine H07–H17 and replay direct eigenvalue checks at 10,240 numerical state/phase inputs. | Proved analytically; numerical tests are corroboration only. |
| H20 | A closed threshold for the minimum last changed size follows from the rational criterion. Solve the affine inequality in c; check sharp cases 106/107. | Proved. |

Rounds: H01–H05 quotient and falsification; H06–H11 boundary and exact rational tests; H12–H16 phase transfer and compression; H17–H20 full certificate and implications. H21–H50 use no experimental budget and are not counted as tested. Deferred scope includes complete equality and quantitative stability, arbitrary internal regular cells of distinct orders/degrees, phases outside the prescribed window, changing multiple diagonal pairs, other boundary cycles and nonuniform intercell orientations.
