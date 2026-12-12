# Replay of the former 114-grid campaign

The [twenty-test ledger](../../TWENTY-TESTS.md) and [analytic bound of 112](../../BOUND-112.md) are the main results.

- Run `python3 replay.py` for six exact rational contradictions, covering three distinct legacy slices. This uses integer arithmetic and the Python standard library. The published baseline is reconstructed by importing the code one directory up.
- Run `python3 spectral-controls.py` for the integral Gram and star checks, the eight complementary-track masks, and the eleven new score gaps. These are checks of exact calculations used in the arguments, not a search for Conway graphs.
- Run `python3 run.py single` with NumPy and SciPy to regenerate the 110 numerical LP probes, and their rational certificates when recoverable. The exact checker is independent of the optimizer. The recorded status 0 describes a feasible relaxation, not a realizable graph.
- To regenerate T09's exact local-table change, first check the 15 omitted local classes with `python3 ../../signature-moments/aggregate.py`. The masks in `ban.txt` are the corresponding 15 compact certificates' profile fields. Build `axes-ban.cpp` with C++17 and run it using `ban.txt` as standard input. The sorted set difference with `../../frontier-110/axes_typed.txt` is `forbidden-signatures.txt`. The generator skips all labelings of a certified forbidden class. It removes a typed row only if no remaining labeling realizes it.

No numerical run is used to prove the global bound of 112.
