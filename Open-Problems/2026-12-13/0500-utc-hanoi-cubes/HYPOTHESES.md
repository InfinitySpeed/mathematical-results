# Adaptive hypothesis ledger

## 1. Define comparable models

1. The November 2026 two-dimensional fixed-bottom theorem also answers Friedman's cube question: no; it treats squares.
2. Side 2003 or a general exact tilability theorem for cubes was already located: no in the bounded primary-source search.
3. Integer coordinates introduce an additional restriction for axis-aligned integer-sized tilings: false; generic sections from the boundary give integer coordinates.
4. Every sufficiently large size, unbounded sizes, and arbitrarily long blocks are equivalent targets: false; they are kept separate.

## 2. Positive constructions

5. A decreasing sequence of divisor-sized full layers yields a Hanoi cube: proved and checked by separate layer coverage and unit-cell support.
6. There is an explicit odd-sized cube using this mechanism: verified at 945.
7. A smaller odd cube can be produced using arbitrary integer-depth divisor-extrusion slabs: false, by the proper-divisor sum argument through 943.
8. Sides congruent to a prescribed residue contain a fixed arithmetic progression of realizable sizes: proved via Graham and CRT.
9. The same theorem extends to any finite pattern of offsets, not merely a single size: proved with pairwise coprime seeds.
10. This construction works in higher dimensions: proved, using Cartesian grids within layers.
11. The smallest consecutive pair in the narrower pure flat-layer model can be identified exactly: verified, 5775 and 5776.

## 3. Attack the original side 2003

12. Every divisor-extrusion slab must pass a vertical decreasing subset-sum test: proved.
13. A slab that passes the vertical test can always fill the horizontal boundary: false at 2003; all 306 nonempty candidate sets fail, independently verified.
14. The failure at 2003 can be certified even without the final unbounded addition recurrence: yes, every nonempty candidate set has a common divisor at least 28.
15. Independent square columns with divisor-layer caps give a genuinely different 2003 attempt: tested, and their bottom widths cannot sum to 2003.
16. These two exclusions rule out all tilings of side 2003: no; more general support crossings remain untested.

## 4. Unrestricted negative results

17. A generic vertical slice of a cube-Hanoi tiling is a square-Hanoi tiling: proved.
18. There could be an odd cube when each of the four boundary sections uses exactly two bottom squares: impossible by the corner overlap.
19. If exactly two boundary sections use at least three bottom squares, they could be opposite: impossible; established separately.
20. The same negative argument extends to every dimension at least three: proved via coordinate slicing.
21. Finite two-dimensional completion of a proposed bottom composition is decidable through exact height/support states: proved and implemented.
22. The finite cutoff can be audited in an independent direction with a different placement check: two independent solvers agreed through their complete overlap.
23. For larger sizes a general floor-count obstruction follows merely from extrapolating the finite result: false as a method; all explicitly capped branches remain unresolved.

## 5. Close the hard sides beyond 61

24. Normalizing support sizes above their largest relevant value changes the allowed continuations: false, proved under monotone height and persistent barriers. This speeds the exact solver.
25. Admissible 2D floor profiles always assemble independently as rows and columns: false; exact masks certify a genuine no-floor case at 77.
26. The number of row hits of each tile size supplies a divisibility invariant independent of geometry: proved; it provides contradictions even when there are several possible slice profiles.
27. When the only compatible cube floor is uniformly sized one can reduce the next step to a flat rectangular cap: proved; repeated at 75.
28. Capped searches could still be useful if their unknown states were treated as exclusions: no. The stopping rule confines the exact higher cutoff to odd sides through 85; the optional 87 cap enumeration did not complete.
29. The hard cap profiles can be checked by a right-to-left independent implementation and the positive profile witnesses by literal geometry: tested with exact integer states and cell coverage.

Counts of candidate depths, board states, and arithmetic test parameters are not counted as additional hypotheses.
