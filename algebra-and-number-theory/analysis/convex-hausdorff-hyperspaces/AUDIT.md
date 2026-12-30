# Verification and literature

## Public baseline

Kovalev, arXiv:2612.09350v1, proves the sharp Hilbert value √(8e), the universal upper bound 2e, and asks whether all infinite-dimensional Banach spaces have constant at least 2 (Przesławski–Yost 1995). The original theorem is not a general lower bound √(8e). The present proof expressly credits his finite-tree obstruction and correction method.

The distinction is the use of nearly Euclidean quotients supplied by finite representability in the dual, rather than assuming an almost-isometric complemented Euclidean subspace of the primal space. The lifts of correction vectors are chosen independently. The zonotope argument ensures *both* directions of the Hausdorff bound while keeping all prescribed sets compact. Thus neither a linear norm-preserving section nor a global retraction onto a Euclidean subspace is needed.

## Checkpoints

The proof was independently reconstructed from the definitions, including the following critical checks:

1. Finite representability gives a surjective quotient with the necessary quotient norm estimate, even when the Banach space is nonreflexive.
2. The individual lifts may be taken in the algebraic affine-direction span by correction using a fixed finite-dimensional right inverse.
3. Every correction has ℓ_p norm ≤2s by integration and Hölder; the log shortfall is bounded by the piecewise-linear/log envelope.
4. Saturation of a zonotope coefficient implies that the target leaf already meets all constraints, so truncation does not break the two-sided Hausdorff estimate.
5. The tree edge average calculation counts b^m descendant multiplicities at every level, with the long stem handled separately.
6. Homothety into a finite simplex contained in C preserves the obstruction.
7. Dvoretzky applies to the infinite-dimensional dual. For trivial type, Maurey–Pisier and finite representability through stable random variables yield the q↓1 endpoint. The universal upper bound for the bounded closed convex hyperspace is quoted, not re-proved.

No numerical sample is used as a substitute for any of these steps. The proof does not claim exact finite-dimensional constants, exact individual constants for all Banach spaces, or that the full compact hyperspace of an arbitrary Banach space has the same upper bound as its closed bounded hyperspace.

## Prior-art search

Search of the title, arXiv identifier, original authors' names, and key technical phrases found Kovalev's preprint and Przesławski–Yost as the exact baseline. Public GitHub code searches for the identifier, author and hyperspace keywords included the publicly visible repositories associated with Blake Stone, Cinna Davis, Matthew Eucaristo, MathLab and other open-math agents. These searches returned no matching proof. Public indexing and repository coverage are inherently incomplete, so no categorical priority claim is made.
