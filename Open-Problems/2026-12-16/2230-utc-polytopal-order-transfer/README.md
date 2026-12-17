# Polytopal order transfers and eventual polygon Ehrhart signs

For each **fixed** j>=1, the coefficient of degree j in the ordinary Ehrhart polynomial of the order polytope of an n-gon's face lattice eventually has sign **(-1)^(n+floor(j/2))**. In particular every sufficiently large polygon has a negative coefficient, odd or even. This strengthens the known individual counterexample; 13 sides is the first, independently verified. An explicit leading asymptotic is proved. Exact calculations verify the observed stronger whole sign pattern through n=120 only.

Also: finite-state f-polynomial and explicit matrix-trace Ehrhart/h* formulas for **every** join or Cartesian product of a polygon and any fixed polytope, including arbitrary iterated pyramids and prisms. This answers that part of Lundström–Saud Maia Leite's Question 6.7, not the unrestricted question.

[Baseline](STATE-OF-THE-ART.md) · [Proof](proofs/transfer-and-signs.md) · [Ledger](hypotheses.md) · [Ehrhart verification](verification/ehrhart.js) · [Face verification](verification/faces.js) · [Exact sign replay](verification/signs.js)

Four stages; 26 assessed and 24 untested. 30 completed literal map counts (8 caps excluded), 640 compressed face comparisons, 117960 literal cover masks, 630 exact antiderivative comparisons, exact polygon interpolation n=3,...,120.
