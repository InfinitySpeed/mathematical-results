# Every sixteen-point binary tile has a subspace complement

[Public-baseline audit](PRIOR-ART-AUDIT.md).

**Theorem (computer-assisted).** In every finite vector space over \(\mathbb F_2\), every translational tile of cardinality 16 has a tiling complement that is a linear subspace. Equivalently, a sixteen-point tile can always be written (after a linear choice of coordinates) as a graph over \(\mathbb F_2^4\). It has a four-dimensional subspace spectrum. In particular **size 16 cannot be a tile-to-spectral counterexample in binary dimension ten**. The remaining possible witness sizes there are 32 and 64, not covered here.

The lift to a length-15 perfect code is the one used by [Ferguson and Iosevich, Proposition 5.1](https://arxiv.org/html/2610.30712v1#S5.SS1) for affine dimension at most nine. Their proof checks the perfect-code classes with kernel dimension at least six. We check the complete classification without a kernel cutoff; this removes the ambient-dimension restriction. We did not find another write-up of this full-catalogue assertion in the sources checked.

## 1. Reduction to the translation kernel of a perfect code

Let \(E\) be a sixteen-point tile, translate it to contain zero, and set \(V=\operatorname{span}(E)\). Restrict an ambient tiling to \(V\): in each coset of \(V\), only translates based in that same coset can contribute. Thus \(E\oplus D=V\) for a suitable partner \(D\subset V\).

Let \(S=\{0,e_1,\ldots,e_{15}\}\subset\mathbb F_2^{15}\). Define the surjective linear map \(H:\mathbb F_2^{15}\to V\) with columns the fifteen nonzero points of \(E\), in any order. It maps \(S\) bijectively to \(E\). Then \(C=H^{-1}(D)\) tiles \(\mathbb F_2^{15}\) by the radius-one Hamming ball \(S\): apply \(H\) and use the unique decomposition \(H(x)=H(s)+d\) to obtain the unique \(x=s+(x+s)\) with \(x+s\in C\). Thus \(C\) is a perfect one-error-correcting code. Let \(K=\{k:C+k=C\}\) be its translation kernel. It contains \(\ker H\).

For every perfect code of this length, the finite certificate below gives a linear map \(P:\mathbb F_2^{15}\to\mathbb F_2^4\) that vanishes on \(K\) and sends the fifteen unit vectors to the fifteen distinct nonzero four-bit labels. This statement is invariant under code equivalence: translating the code leaves \(K\) unchanged, and permuting its coordinates simply permutes the fifteen labels. Since \(P\) vanishes on \(\ker H\), it factors as \(P=\overline P\circ H\) for a linear map \(\overline P:V\to\mathbb F_2^4\). Its restriction to \(E\) is bijective. Therefore \(E\) meets each coset of \(\ker\overline P\) in exactly one point, and extending \(\overline P\) to the ambient vector space proves the theorem. The pullbacks of the sixteen characters on \(\mathbb F_2^4\) give the asserted spectrum.

## 2. Finite statement and independent certificate replay

Use the authoritative 5,983 equivalence classes of [Östergård–Pottonen, arXiv:0806.2513v3](https://arxiv.org/abs/0806.2513v3), ancillary file `anc/perfect15`, SHA-256 `3bcb77324a7770c44f64b785d67d8da0f003113451575e06ca24852c7e5084f3`. We rely on their classification for completeness of the list; we do not re-prove the classification. Their 16-bit hexadecimal format has physical bit 3 fixed to zero, which must be deleted.

The producer computes the integer Walsh transform of each code indicator. Its nonzero support spans \(K^\perp\). It finds four vectors there such that the fifteen nonempty XOR combinations all have binary weight eight. These form a simplex subcode. The fifteen coordinates of the generator form distinct nonzero four-bit labels (also checked literally). All 5,983 searches succeeded.

The independent checker reads each input line with a separate hexadecimal decoder, confirms the radius-one balls cover all 32,768 points without a collision, and computes \(K\) by **direct translation equality** without any Fourier calculation. It tests that the supplied four rows annihilate each member of this actual kernel, and checks all fifteen resulting coordinate labels are distinct and nonzero. No tolerance, solver verdict, or floating point is involved. Counts:
- 5,983 verified codes and maps;
- 196,050,944 radius-one incidences;
- 130,146 exact kernel memberships;
- kernel dimensions and numbers \(1:19,\ 2:177,\ 3:1295,\ 4:2896,\ 5:1222,\ 6:305,\ 7:48,\ 8:17,\ 9:3,\ 11:1\).

The supplied `verification/perfect-cert.tsv.gz.b64` is the compressed certificate ledger, not the upstream classification. The producer/checker and exact retrieval digest are included. Run `bash verification/replay-perfect.sh`; an independently downloaded original source file may also be supplied as an argument.

## 3. Equivalence at this cardinality and dimension-ten boundary

For completeness the **spectral-to-tile** direction at size sixteen, in an arbitrary binary ambient dimension, follows from previously published lower-dimensional results. Translate a spectral pair so both sets contain zero. The log-Hadamard rows have weight eight and distinct nonzero rows intersect in four ones. Thus their span is self-orthogonal, supported in fifteen coordinates (the column indexed by the zero frequency is zero), and has dimension at most seven. Mapping points to their evaluations against the spectrum is injective on the set, and its image is still spectral in that row span. Embed the row span in dimension eight and apply [Ferguson–Iosevich, Theorem 1.1](https://arxiv.org/html/2610.36417v1): a spectral set there has a subspace complement. Restrict the tiling to the row span, then pull the complement back along the evaluation map. This converse is an implication of existing results, not claimed as new.

Together with the small-tile and small-partner results in the [baseline](STATE-OF-THE-ART.md), the exact remaining cardinalities for a possible ten-dimensional non-spectral tile are **32 and 64**. If the proposed tile has affine span at most nine, restrict to that span and use the existing dimension-nine tile-to-spectral theorem. A periodic tile descends to a tile by quotienting a period line, and a spectrum of the quotient lifts by taking all extensions of its frequencies. A partition having a periodic complement likewise gives injective projection on the tile, so a quotient spectrum lifts. Thus neither the tile-span nor these periodic branches contain a ten-dimensional counterexample. These are standard reductions, not full resolution.

## 4. Independent exploratory searches on the known 11-dimensional example

The 70 four-fiber subsets obtained from the eight [published Collé fibers](https://mathematics.distributed.systems/problems/open-fuglede-spectral-tiling.html) (labeled by the four points of a new \(\mathbb F_2^2\)) are all spectral: in every case the common Fourier-zero Cayley graph on the horizontal group contains a 16-clique, giving the product spectrum with all four vertical frequencies. This rules out simply deleting four whole fibers, even when the remaining labels form a new indexing rather than an affine section. The results are certified by actual frequency lists and a separate literal-character check and do not assume common support of the tiling partner is sufficient.

For a more general fold of that fixed pair, each pair of group elements in one quotient-line orbit gives a two-color constraint on the tile elements used in their unique decompositions. Cuts that take one color class are precisely the folds used here. Directions inside the horizontal group for which the partner projects injectively all give it a Fourier-support clique of order eight (165 directions). Any resulting tile over that projected partner has a product spectrum: each vertical fiber is a complement of the same horizontal partner and therefore has Fourier zeros on the partner's nonzero support. Directions outside the horizontal group admit pointwise mixing; the sampled colorings were spectral, but this was **not** an exhaustive exclusion. None of these tests asserts a 32- or 64-point theorem in general.

## Larger tiles and the scope of this theorem

[Ferguson and Iosevich's sixty-four-point example in dimension nine](https://arxiv.org/html/2610.42005v1) has no subspace complement but is spectral. This is a different cardinality and a strictly stronger property than spectrality. Our extension concerns exactly sixteen-point tiles, and uses the same lift as their earlier dimension-nine theorem.

