# Prescribed numbers of polyomino tilings of a square

This 13 December 2026 investigation studies [Friedman's exact square-tray problem](https://erich-friedman.github.io/mathmagic/0811.html). Pieces are interchangeable free polyominoes; distinct tray partitions count separately.

## Main results

1. **Every positive number T occurs.** Write T=2^r u with u odd. A square tray of side O(u^(1/3)+r) suffices when pieces may have holes. The core is an exact cube law: a 2s×2s cavity packed with s²−1 interchangeable 2×2 squares has exactly s³ packings. A fixed frame makes the deficit counts additive; four outer rods multiply the count by two. This does not give the optimal side or a hole-free construction.
2. **118 different target counts have exact new table entries** beyond the previous odd-through-101 table or in the separate even classes: 75 even counts in the stated two residue classes and 43 further odd counts. The no-hole variant is certified for 104 of those same targets (75 even and 29 odd). These are lexicographic minima for the original square-tray model, not predictions. See the table for exact scope and archived verification.
3. **Symmetry reduces exact even counts, too.** For T≡2 mod 4 use all three index-two subgroups of the square dihedral group; for T≡4 mod 8 use the three conjugacy classes of involutions. No nontrivial stabilizer is guaranteed for T divisible by 8.

## Files

- [Public baseline](STATE-OF-THE-ART.md), frozen before new experiments.
- [Universal constructive theorem](UNIVERSAL-CONSTRUCTIONS.md).
- [Finite proof and reproduction](FINITE-SPECTRA.md), [minima tables](TABLES.md) and [hypothesis ledger](LEDGER.md).
- [Reference C++ census](native.cpp), [independent Python witness and structure check](verify_witnesses.py), [full census replay](replay_census.py), [certificates](certificates.json), and [compact receipt](census-receipt.txt).

The general optimal-size problem remains open. Focused primary-source searches found Jadyn Sopha's exact odd table through 101 and Friedman's older square and rectangular constructions. Nothing here claims a priority result beyond the cited comparison or that a square variant forbidding holes is universally representable.
