# Hypothesis ledger
Four adaptive stages, 16 executed checks, 34 untested.

| ID | Stage | Check | Outcome |
|---|---|---|---|
| 1 | Original obstruction | Published cubic anchor passes all density-15 pairs | Refuted; six negative pairs over finite triangle without retained mismatch |
| 2 | Original obstruction | Retaining exact AM loss alone suffices | Refuted; three negative pairs |
| 3 | Original obstruction | Degree-3 adjacent pair can be peeled in density 15 | Numerical control passes at 0.9851; not a premise or exact certificate |
| 4 | Original obstruction | Peeling 3–3 alone repairs original cubic with mismatch | Refuted by 3–4 and 4–4 |
| 5 | Anchors | Retune only degrees 3 and 4 with other anchors fixed | Tested grid found no strict feasible choice; not an impossibility proof |
| 6 | Anchors | Retune four low degrees with retained mismatch | Found rational anchors above |
| 7 | Anchors | Same approach at density 16 without extra spectral terms resolves the diagonal | Refuted e.g. diagonal 4–4 at best tangent |
| 8 | Certificate | Expanded formula is strictly positive on all unexceptional finite pairs | Verified exactly |
| 9 | Certificate | Direct tangent formula independently certifies every pair | Verified exactly |
| 10 | Certificate | Reciprocal tail boxes cover both unbounded degree regimes | Verified, no subdivision needed |
| 11 | Certificate | Cofactor k=1 works after strict gap | Verified exactly |
| 12 | Certificate | Cofactor k=2 works after strict gap | Verified exactly |
| 13 | Quantitative | Hermite remainder dominates squared matrix residual | Analytic proof |
| 14 | Quantitative | Vanishing clean row forces isolated actual projective plane | Proved; seven Fano row controls |
| 15 | Quantitative | Edges/rectangles cover every row outside clean radius | Proved and tested on irregular cyclic controls |
| 16 | Quantitative | One explicit uniform gap works for all three losses | Exact constant comparison and induction |

Not executed: 17–21 alternate anchor shape families; 22–26 higher spectral powers; 27–31 optimized constants/radius/charging schemes; 32–36 general order/density extension; 37–41 lower constructions from perturbed designs; 42–46 quantified near-extremizer classification; 47–50 alternative asymptotic and Lean formalizations. These are directions, not results.
