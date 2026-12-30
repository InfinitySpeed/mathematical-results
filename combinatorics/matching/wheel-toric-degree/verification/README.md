# Reproduction and independent checks

All programs use the Python standard library (tested with Python 3.12) and fixed pseudorandom seeds. The proof in ../PROOF.md is a mathematical argument valid at all sizes; these finite checks are not a formal proof or an exhaustive computation over multiplicities.

From this directory:

```sh
python replay.py 10000
python split_hub.py 20000
python circulation.py
python lower.py
python lift_lower.py
```

- **replay.py** constructs feasible aggregate allocations, decomposes their differences into directed alternating paths and cycles, splits at nonsaturated internal vertices, realizes two-color changes in each palette, and independently checks the literal proper colorings via regularization and bipartite perfect matchings. Preparation of a fixed palette coloring uses the established three-color transformation theorem, not an implementation of that theorem. The cycle subroutine uses a separate bounded-degree dynamic program from transfer.py.
- **split_hub.py** independently implements the simplified duplicate-hub proof, colors the split graph by regularization and repeated matching, and checks all resulting degree inequalities.
- **circulation.py** checks full-cycle transfers by a different exact integer lower-bound flow formulation, without relying on the duplicate-hub algorithm.
- **lower.py**, **lift_lower.py** enumerate the square-wheel quartic fiber and independently check the alternating 1/3-multiplicity lift to larger even rims.

Recorded complete runs:

| Check | Result |
|---|---:|
| Random allocation transformations | 10,000 |
| Directed flow paths / internal splits / elementary saturated paths | 4,191 / 11,601 / 15,792 |
| Full rim-cycle transfers | 374 |
| Literal phase checks | 76,458 |
| Actual bipartite coloring decompositions | 65,412 |
| Full proper-coloring validations | 93,284 |
| Direct duplicate-hub full-cycle tests | 14,108 feasible of 20,000 |
| Cases requiring an actual hub split | 5,091 |
| Literal color-class edge checks in split-hub replay | 972,507 |
| Independent full-cycle integer circulation tests | 83,782 feasible of 100,000 |
| Saturated-hub circulation cases | 17,036 |
| Lower-bound lifted witnesses | 9,980 |
| Lower-bound rim-copy checks | 9,980,000 |

All of the above checks passed.

## Optional complete-fiber enumeration

These independent scripts directly enumerate matching decompositions of sampled edge-multiplicity vectors and form connectivity graphs by retaining entire matching factors. They use neither the parity-palette proof nor the path/cycle selection algorithm.

```sh
# Short smoke tests:
python fiber.py --smoke
python fiber_high.py --smoke
# Reproduce the reported complete groups (slower):
python fiber.py
python fiber_high.py
```

The recorded panel completed 606 sampled fibers (315,898 decompositions); 57 completed fibers were on wheels of orders 11 and 13, beyond the original computational verification through order 10. Every completed fiber was connected under moves of at most four factors. One needed four rather than three. There were 64 capped searches; interrupted groups were not scored. The scripts report caps separately. Use --full for additional groups, but their results are not part of the recorded panel.

## Negative control

The saturation/splitting step is essential to this construction. The stronger proposal that every arbitrary unsplit alternating path has a two-color selection within each palette is false. Running transfer.py directly finds an explicit finite counterexample. This does not contradict the theorem, which first splits nonsaturated internal vertices.
