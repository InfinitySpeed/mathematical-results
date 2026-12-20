# Adaptive ledger
Four rounds, 21 assessed, 29 not tested.

## 1. Reduction
H01 restriction to three variables preserves the corresponding Schur coefficients, yes. H02 weight method applies to proper edge colourings of root, yes. H03 maximum root degree >3 leads to zero, yes trivial. H04 ordinary color weights are literally the deficiency weights, no, inversion in a rectangle required. H05 inversion preserves the sign with the reversed complementary shape, yes by alternants.

## 2. Component analysis
H06 fixing z edges reduces the other two colors to alternating paths and even cycles, yes. H07 odd paths contribute a factor x+y to half-deficiencies, yes. H08 even paths and isolated vertices contribute balanced powers, yes. H09 this needs every noncubic vertex to have degree two, false; parity covers degree one and zero as well. H10 does the root order enter the resultant cone, no after deficiency reduction. H11 replacing a cubic vertex by a triangle is an exact order extension, yes.

## 3. Certificate construction
H12 low total deficiency is enough for all nonrectangular forms, certified through 17. H13 defect degree 9 rectangle follows from the same cone, false exact −10. H14 the negative cone witness is a graph, not established; not reported as graph witness. H15 degree 12 rectangle is implied by the cone, false by shift. H16 degree 15 rectangle is implied by the cone, false by shift. H17 all forms through degree eight, certified. H18 certifying nonnegativity requires trusting the floating-point solver, false; exact identities suffice.

## 4. Controls and extensions
H19 symmetrized literal edge-coloring can replay the binomial slice inequalities, passed. H20 gap at degree 17 for two boundary forms is mathematical, false; simple exact identities repair numeric instability. H21 automatic discovery above 17, exploratory numeric solver hit iteration limits; no valid conclusion. H22–H50 untested. In particular no graph counterexample or general claw-free Schur statement is inferred.
