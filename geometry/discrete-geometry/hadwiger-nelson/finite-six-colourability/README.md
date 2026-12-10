# Finite six-colourability guarantees for unit-distance graphs

Neither result settles the original Hadwiger–Nelson problem for the plane.

- **Edges:** at most **245,590**, using the prior Lean-checked constants, and **245,592** with a strengthened numerical certificate. Old published preprint guarantee: 245,510.
- **Vertices:** at most **10,700** using Uyar's affine-ordering derivation with previously published linear crossing constants and no new structural drawing inequality. Replacing those constants with Uyar's stronger preprint-based structural inputs raises the guarantee to **10,706**. Old published preprint guarantee: 10,689.

The new repair lemma is in TWO_CONFLICT_REPAIR.md; VERTEX_CERTIFICATE_METHOD.md derives the new numerical box inequalities. The exact Python checkers subdivide the boxes differently but share the pinned original geometric routines. The proof uses the cited mathematical inputs and upstream geometry; this is not a new Lean formalization. Some source inputs are preprints. A failed next-integer certificate is not a counterexample.

## Reproduce

Run from this directory. Python 3.11+ and standard library only for the point check and the rational endpoint test:

```sh
python verify_repair_arithmetic.py
python verify_order_lines.py
HN_PARAMS=cap22_params_B268435456.json python -u ordering_published_check.py 10700
HN_PARAMS=cap22_params_B268435456.json python -u ordering_full_check.py 10706
```

The two last drivers run both checkers. Their log files are independently reported. Their near-boundary runtimes can be several minutes.

For the strengthened edge input, with python-flint 0.9.0, run `python -u boost_edge.py` (nontrivial runtime). The supplied discovery log tested additional beta values; the reproduction script checks only the captured successful value. For the finer point probability, use the GNU C++ compiler and the unchanged upstream interval evaluator, then check the logged raw numerator and exact rational:

```sh
g++ -O3 -std=c++17 -fsanitize=signed-integer-overflow -fno-sanitize-recover=all cap14_global_angle.cpp -o angle_verify
python -u angle_boost.py 268435456
```

The unchanged files are by Charles O'Neill and collaborators, upstream repository https://github.com/charlieoneill11/maths-releases/tree/df499d7f102b99d02b0d596fc01eeff966f0b902/hadwiger-nelson, with MIT license in LICENSE-UPSTREAM. FILE_ORIGIN.txt distinguishes upstream files from additions/modifications. The new box checkers adapt the upstream half-million-edge package. The crossing reference is Ali Uyar, doi:10.5281/zenodo.24852157, specifically theorem 1.2 and lemmas 4.1–4.2.
