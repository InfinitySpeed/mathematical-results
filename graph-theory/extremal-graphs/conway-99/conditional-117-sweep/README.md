# Ten further local exclusions at the 117-grid target

Rerunning the projected defect-core method on the 78 classes not yet excluded by version 2 certified ten further local impossibilities. The combined result for that catalogue is 34 of 102 classes; these ten proofs do not assume there are exactly 117 grids and so also apply to other targets. The separate exact-117 spectral-budget experiment gave no additional verified exclusions.

Extract `certificates-and-replay.zip`, run `make` in the extracted folder, and run `python3 core.py evidence/certificates/<profile> --replay --verifier /path/to/drat-trim` on each of the ten certificate directories. The archive includes the generated-CNF digests and shortened, reverified DRAT traces. Scoped UNSAT does not lower the global bound of 117.
