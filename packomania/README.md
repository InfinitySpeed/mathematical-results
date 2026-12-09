# Packomania: 30 verified candidate improvements

28 packings of unequal spheres in a sphere (SSPN) and 2 packings of unequal circles in a circle (CCIN). These are 30 instances of two benchmark families, not proofs of optimality. Each improves on the public comparator used in the dossier. The same ZIP was submitted to the maintainer; no acceptance or official ranking update is claimed here.

- [Complete archive](../results/geometry/packing/packomania/packomania-30-reconstruction.zip): all 30 coordinate files plus baselines, scores and verifier.
- [Scores](../results/geometry/packing/packomania/scores.csv), [exact verifier](../results/geometry/packing/packomania/verify.py), [SHA-256](../results/geometry/packing/packomania/SHA256SUMS).

Highlights: SSPN98 +0.5075% in volume fraction; CCIN114 +0.1248% in area fraction; CCIN103 +0.0778% in area fraction. Percentages are relative to the published comparators, not percentage-point changes in occupancy.

After extracting the ZIP, run `python3 verify.py packings`. The final archive passed 2,261 containment checks and 90,534 pairwise checks using exact integers. The search was AI-assisted.

Public baselines: [SSPN](https://packomania.com/sspn/sspn.html), [CCIN](https://packomania.com/ccin/ccin.html), and the [pinned Müller dataset](https://github.com/muellan/packing/tree/62ef140900e53810975989dfb17d21fb4042e6a7).
