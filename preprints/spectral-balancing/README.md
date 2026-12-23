# Sharp spectral balancing under conditional expectations
Lean 4.19.0; Mathlib v4.19.0. The source Profile.lean contains the theorem
CStarBalancing.cstar_balancing, for arbitrary unital complex C*-algebras
with their positive order and conditional expectation data. Expectation.lean
contains the closure and strict lifting theorems; OrderUnit.lean the
Hahn–Banach positive decomposition; CStarBalancing.lean the cutoff and
state results. SpectralBalancing.lean is the earlier finite-matrix
development. The exact von Neumann endpoint and Gaussian consequences in the
paper are conventional proofs, not claimed to be formalized in these files.

From the root of a Mathlib v4.19.0 checkout, copy this source directory to a
separate folder and run the following, replacing /absolute/path with that folder:

    export SRC=/absolute/path
    lake env bash -c 'export LEAN_PATH="$SRC:$LEAN_PATH"; for f in CStarBalancing OrderUnit Expectation Profile SpectralBalancing; do lean --root="$SRC" -o "$SRC/$f.olean" "$SRC/$f.lean" || exit; done'

The principal theorems report only the standard Lean axioms propext,
Classical.choice, Quot.sound. No sorry or added axioms.
