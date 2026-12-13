# State of the art — exact prescribed square-tray tiling counts

Checked 13 December 2026 UTC, before new computations. A tiling is an unlabelled partition of an n×n cell square into prescribed free edge-connected polyominoes, possibly with holes. Board symmetries count different partitions whenever they change the tiling. The objective is least side and then fewest pieces, not tilings up to symmetry.

- [Erich Friedman, Math Magic, August 2011, Problem 2](https://erich-friedman.github.io/mathmagic/0811.html) asks this for a prescribed number of solutions and for rectangular trays; its table credits individual constructions.
- [Jadyn Sopha, Dec. 12 preprint 2612.01476v1](https://hexagonmath.org/pdf/2612.01476v1) reports exact lexicographic minima for all 51 odd counts through 101. Its key method is the fixed-tiling lemma for all odd counts: D4 acts with orbit sizes 1/2/4/8, so an odd total supplies a fully symmetric fixed partition. It enumerates masks by adjacency-orbit connectivity and canonicalizes free shapes. Section 5 excludes later odd counts and even-count minima from its scope. The 71-tiling hole-free variant only reports a size-9 witness with 25 pieces, not a sharp piece bound in that variant.
- Focused December searches did not locate a later exact table settling counts above 101, a general even-count extension, or the exact hole-free minima. A targeted accessible search is not proof of global priority.

Plan: independently reproduce odd controls, extend the exact odd range and the hole-free variant at tractable sides, and use all appropriate square-dihedral stabilizers for target classes of even counts. An unattained count in a small-side census only yields a lower bound on its least side.
