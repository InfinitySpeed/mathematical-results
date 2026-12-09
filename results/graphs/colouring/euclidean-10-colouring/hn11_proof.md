# Stronger covering certificate and a 144,060-colouring of Euclidean 11-space

The lattice in hn10_proof.md has covering radius squared at most \(R_*^2=1.632\). This gives \(\chi(\mathbb R^{11})\le5\cdot 28812=144060\), improving the literature bound \(3^{11}=177147\) proved by Arman–Bondarenko–Prymak–Radchenko ([arXiv:2112.13438](https://arxiv.org/abs/2112.13438), [DOI 10.37236/11794](https://doi.org/10.37236/11794)) and listed in [Leaps in Bounds](https://leapsinbounds.org/constants/chromatic-number-space-11/) by 18.68%. This is a second bound from the same construction, not a second unrelated approach.

## Reproduction

Run all commands from this directory, with assertions enabled. The generator relies on SciPy/NumPy to propose short local witness lists; every proposed geometric datum used below is verified in rational arithmetic and every acceptance inequality is integer arithmetic. The checker uses only the C++ standard library.

    OPENBLAS_NUM_THREADS=1 python hn10_deepgen.py --case 28812 --target 1.632 --n 12
    OPENBLAS_NUM_THREADS=1 python hn10_shallow.py
    g++ -O3 -std=c++17 hn10_deepcheck.cpp -o hn10_deepcheck
    ./hn10_deepcheck hn10_hole_cover_28812.txt 1000000
    python hn10_independent.py

The second-last command certifies all crosspolytope cases (75 vertical strata, 135 crosspolytopes, 764913 boxes, maximum depth 31). The shallow checker gives the maximum exact specific witness distance squared \(624811069813/500000000000<5/4\) for 1920 simplex centres modulo \(B\). The final command verifies the separation already documented in the earlier proof.

## Vertical sectors

In the standard equilateral vertical triangle write its vertices as \(0,a,(1+\omega)a\). The lattice is invariant under simultaneous rotation of both horizontal and vertical coordinates by an Eisenstein unit, and under translation by any lattice point. These transformations identify all elementary vertical triangles and cyclically permute the vertices of each. Thus the nearest vertex can be taken as zero. The two sectors distinguished by which of the other vertices is second-nearest are geometrical reflections, which just swap the two remaining squared-distance components. We do not assume there is a corresponding horizontal reflection: both upper distance triples \((S_0,S_1,S_2)\) and \((S_0,S_2,S_1)\) are checked against the same fixed horizontal shifts \(0,g,(1+\omega)g\). The sector where \(a\) is second-nearest is the small triangle with vertices \(0\), \(a/2\), and the circumcentre \(a/2+i\sqrt3 a/6\). It is partitioned into small triangles using a regular rational mesh of denominator \(12\). Squared distance to a fixed vertex is convex on each tile, and is bounded above by its largest value on the three vertices of a tile. The generator rounds these values up to integer multiples of \(10^{-6}\). A triple that is componentwise dominated by another triple may be dropped. A triple with \(S_0 \le R_*^2-3/2\) is already covered by level zero.

## Crosspolytope cells

For each horizontal deep hole \(h\) modulo the base lattice, the generator verifies 16 surrounding lattice vertices \(h\pm v_i\), with eight pairwise orthogonal \(v_i\) of squared norm \(3/2\). These are the vertices of the standard \(E_8\) Delaunay crosspolytope. Write \(x=h+\sum_i u_i v_i\) in these axes, with \(\sum_i|u_i|\le1\), and write \(m=\max_i|u_i|\). Its squared distance to a vertex is at most \((3/2)(1+\sum u_i^2-2m)\). Since \(\sum u_i^2\le m\), failure of the level-zero bound requires \(m<1-(R_*^2-S_0)/(3/2)\). It is enough to partition the coordinate box obtained by rounding this bound up (the implemented grid formula rounds outward, potentially by an extra unit). A box disjoint from the crosspolytope, as detected by the \(\ell_1\) lower bound, can be skipped.

For either shifted level the generator chooses 24 actual points of that horizontal shifted lattice; an incorrect nearest-neighbour order cannot harm proof validity. The coordinates of each candidate relative to the orthogonal axes are the exact rational inner-product projections, enclosed outward on a \(10^{-6}\) grid. By checking endpoints coordinatewise, the verifier bounds the squared distance to each candidate over the whole current box, rounding the right-hand side down, and accepts a box if it is covered by at least one candidate or the level-zero bound. All other boxes are exactly bisected on a longest dimension and both children must pass. If any depth/node guard triggers, the verification fails.

## Simplex cells

Each radius-squared-\(4/3\) Delaunay simplex has circumcentre \(h\) among the thirds of the squared-norm-12 vectors of \(B\) not in \(2B\), by Dartois and Grigis, [Separating Maps of the Lattice E8](https://doi.org/10.1007/s004540010012), §1.4, and the change of scale. The exact enumeration tests a shifted lattice witness at every such centre modulo \(B\) and bounds its squared distance by \(5/4\).

If \(R_*^2-S_0\ge4/3\), level zero covers every simplex. Otherwise the mesh lists only one remaining triple, \((0.300834,0.327992,0.327992)\). Take a point \(h+u\) of a simplex still uncovered by overlapping level-zero bound. With centred vertex vectors \(v_i\), \(i=1,\ldots,9\), let \(t_i=u\cdot v_i\) and \(t=\max t_i\). Then \(\|u\|^2\le t\), since \(u\) is a convex combination of the \(v_i\). If none of its nine vertices covers that point in level zero, then \(2t-\|u\|^2<\varepsilon:=4/3-(1.632-0.300834)<0.002168\), so \(t<\varepsilon\). Also \(\sum t_i=0\) and \(\sum t_i^2=(3/2)\|u\|^2\) by the tight-frame identity for centred regular-simplex vertices. Over the polytope \(\{t_i\le\varepsilon,\ \sum t_i=0\}\), the maximum of the convex sum of squares is at a vertex of the form \((-8\varepsilon,\varepsilon,\ldots,\varepsilon)\) and is \(72\varepsilon^2\). Thus \(\|u\|\le\sqrt{48}\varepsilon<0.016\). The certified \(g\)-shifted level has a horizontal witness at distance \(<\sqrt{5/4}+0.016<1.135\); together with its vertical squared distance at most \(0.327992\), the total squared distance is \(<1.135^2+0.327992<1.632\). This covers the remaining simplex cases.

## Eleven-dimensional product

The 10-dimensional same-colour separation is at least \(\delta=\sqrt{75808977665745781561451833898770558321/10883543624196703704980042125000000000}\) by the existing verifier: its window \(\|k\|\le2\sqrt{6.96}\) is more than enough with the sharper radius, since \(2\sqrt{6.96}-2\sqrt{1.632}>\delta\). Consequently the 10-dimensional width ratio is at least \(\delta/(2\sqrt{1.632})\). A line partitioned into periodic unit intervals with 5 colours has width 4. In the orthogonal product of colourings, each factor can be rescaled to separation arbitrarily close to, but strictly greater than 1. The sum of squared diameters of the product cells is then arbitrarily close to the sum of inverse squared widths. Here that sum can be made strictly smaller than 1 because
\[
  \frac{6.528}{\delta^2}+\frac1{16}<1.
\]
Thus same-colour distinct cells are at distance \(>1\) while each cell has diameter \(<1\). This yields 144060 colours.

