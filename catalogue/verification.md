# How to verify a result

[Repository home](../README.md) · [Result catalogue](index.md)

1. Read the result’s statement and cited comparator. Match the **instance, rules, units and direction of improvement** before comparing numbers.
2. Open the linked certificate: coordinates, routes, schedule, proof or archive. Follow its dossier for dependencies and pinned input files.
3. Run its checker where available. A successful replay checks the stated witness or argument. It does not verify a claim of novelty or leaderboard acceptance.

## Quick replay: Packomania

From a local copy of this repository, with Python 3 and unzip:

```sh
cd packomania
sha256sum -c SHA256SUMS
unzip -q packomania-30-reconstruction.zip -d replay
python3 replay/verify.py replay/packings
```

Expected output: **30 witnesses checked; 2261 containment checks and 90534 pairwise checks passed (exact integers).** The checker tests containment, prescribed radius ratios and non-overlap. [The CSV](../results/geometry/packing/packomania/scores.csv) gives largest-radius and relative occupancy changes separately. At fixed instance size, occupancy scales as radius squared for circles and radius cubed for spheres.

## Other replay instructions

- [Covering and scheduling archives](../results/reference/RESULTS-14-VERIFIED.md#reproducible-certificates): the table links to the archives; [SHA-256 digests](../results/reference/RESULTS-14-SHA256.txt) identify the exact files. Unpack the selected archive and follow its included notes.
- [CVRPLib witness](../results/optimization/routing/cvrplib-xtw-n280/README.md): the verifier needs the original XTW-n280 instance from CVRPLib and the repository’s solution file.
- [Quadratic assignment](../results/optimization/assignment/quadratic-assignment/THREE-BRANCH-PROOF.md#replay): follow the three-case certificate’s pinned inputs and replay steps. The number certified is a **lower bound**, not the cost of a new feasible solution.
- [Heilbronn geometry proof](../results/geometry/discrete-geometry/heilbronn/heilbronn36.md): read the area-partition argument and its cited finite bounds; no optimizer output substitutes for the proof.
