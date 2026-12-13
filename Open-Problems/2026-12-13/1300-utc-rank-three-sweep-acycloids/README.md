# Rank-three sweep acycloids and the sharp six-letter obstruction

Two results for [Padrol–Philippe Question 7.21](https://doi.org/10.1007/s00493-023-00062-3):

- **Minimum letters and sharp six-letter result.** All sweep acycloids on at most five effective letters are oriented matroids, and all six-letter sweep acycloids of comparison VC dimension at most three are oriented matroids. On six letters, **240** words is the exact minimum for a non-matroidal example. At 240 words the only possibility, up to renaming the letters, is Hughes's known central-position window W(6,3). The finite exclusions include parallel/non-simple moves and are independently exact-RUP checked.
- **All one-marker saturated families.** For any nonempty complement-closed family of predecessor sets with unrestricted internal order, we give necessary and sufficient local conditions for simple allowability. Among those, exactly the full-cube and the single-centroid-subset cases are oriented matroids. The comparison rank is exactly n−2 when the marked letter cannot be first or last, and n−1 otherwise. In particular no one-marker predecessor-set restriction of this kind can close the rank-three case on n≥6.

The question of rank-three counterexamples on **seven or more** effective letters remains open; 240 is a minimum on six letters, not a global minimum for every order. The proof does not claim that the known Hughes construction is new or that its Lean theorem was reverified here.

[Primary dated baseline](STATE-OF-THE-ART.md) · [Finite proof and all quantifiers](FINITE-PROOF.md) · [Analytic characterization](STRUCTURE.md) · [Case ledger](LEDGER.md).

## Replay

Run from the dossier with standard Python 3 and C/C++ compilers:

```sh
python3 verify_structure.py
python3 run_certificates.py
```

The second command regenerates and checks all exact refutations. On ordinary CPU it can take a few minutes; it uses temporary files, one solver process at a time, and no external network. To replay just the rank-three tests, use `python3 run_certificates.py --batch n6-rank3`. Use `--keep-proofs directory` to retain gzipped DIMACS formulas and raw proof logs. The alternate SMT discovery encoder in `search_smt.py` uses libz3; it is not needed for the stand-alone checked replay. The vendored MicroSAT adaptation retains the MIT license header and adds proof logging and explicit model output; the custom checker independently proves each refutation valid, so the discovery solver is not in the proof trust base.

Upstream solver: [Marijn Heule's MicroSAT at 26985d9b6b9aa5375d345051bd98afd63213043d](https://github.com/marijnheule/microsat/tree/26985d9b6b9aa5375d345051bd98afd63213043d), MIT. No dependency is contacted by the standard checker run.
