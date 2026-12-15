# Reproducible checks

Run the four standalone JavaScript files with Node 18 or newer. They use no network, solver dependency, or data files. The first, second, and fourth files are exact finite controls apart from harmless floating-point probes of inequalities also checked by integer identities or proved algebraically. The third is exploratory, not a certificate.

- `quotients.js`: 65,536 labeled four-by-four checks with literal induced enumeration, 7,000 weighted four-row controls (80 separately expanded literally), and 300 bounded five-row random probes. Enumerates maximal compatible column supports for r=3,4,5,6.
- `analytic-controls.js`: 1,101 literal star controls, 700 crowns, 700 mixed two-neighbor/co-singleton templates, 2,197 equality tests on a rational grid, and 4,092 exact telescoping identities. At r=5, calculations only support the analytic scope stated in the paper.
- `five-row-exploration.js`: collapses the 162 maximal labeled supports to 13 row relabeling orbits. 416 deterministic coordinate-optimization starts found no score >1. Lack of a counterexample is not an upper bound; even maximizing over all row/column weights on each listed template remains unproved.
- `chain-blocks.js`: 200 exact comparisons of direct weighted induced counts and the product formula for complement chain components.

The output of each command is saved in `results.json`.
