# Fuglede's remaining binary tile-to-spectral threshold

Literature gate, 2026-12-15 05:30 UTC.

## Target
Is every translational tile in \(V=\mathbb F_2^{10}\) spectral? A tile \(A\) has a complement \(B\) for which \(A\times B\to V,\ (a,b)\mapsto a+b\) is bijective. A spectrum \(\Lambda\) is a set of \(|A|\) frequencies such that all nonzero pair differences are Fourier zeros of \(\mathbf 1_A\); Fourier transforms use the integer Walsh convention. Keep the two directions of Fuglede distinct.

## Primary state of the art
- [Ferguson and Sothanaphan](https://arxiv.org/abs/1901.08734) give the spectral-to-tile failure in binary dimension ten and above (via dephased real Hadamard order 12). This does **not** solve the tile-to-spectral direction.
- [Kadowaki, arXiv:2610.24022](https://arxiv.org/abs/2610.24022) proves the dimension-seven equivalence. Every tile of codimension at most three in any binary dimension is spectral via the small-partner theorem.
- [Ferguson and Iosevich, arXiv:2610.36417](https://arxiv.org/abs/2610.36417) prove the dimension-eight equivalence; [their broader preprint, Theorem 1.2 and §5](https://arxiv.org/html/2610.30712v1#S5) proves every nine-dimensional tile is spectral. The converse in dimension nine is a separate issue with a subsequent [reported proof](https://aixiv.online/abs/2611.03171), not used here. Absence of a subspace complement is not equivalent to failure of spectrality: [arXiv:2610.42005](https://arxiv.org/abs/2610.42005) gives a spectral nine-dimensional tile without such a complement.
- [Fan and Kadir, arXiv:2609.00087](https://arxiv.org/abs/2609.00087) give a non-spectral tile in binary dimension thirteen. The later [Collé construction and proof packet](https://mathematics.distributed.systems/problems/open-fuglede-spectral-tiling.html) gives binary dimension eleven, using eight 16-point fibers in \(\mathbb F_2^8\) sharing one exact tiling partner and a certified Fourier clique deficit. Its formal and finite checks are for dimension eleven, not ten.
- Searches under the exact dimension, both naming conventions and both directions, including reverse links to Collé and Ferguson–Iosevich, did not identify a proof or counterexample for this direction in dimension ten. Positive bounds on other cardinalities are not assumed for the remaining sizes \(16,32,64\). Sizes at most eight have subgroup partners by the small-tile result cited in the dimension-eight paper; sizes at least 128 are spectral by the small-partner theorem.

A ten-dimensional explicit tile with no spectrum resolves the gap negatively. An all-tiles theorem resolves it positively. Any family reduction or exact exclusion of a proposed source of counterexamples must be scoped separately.
