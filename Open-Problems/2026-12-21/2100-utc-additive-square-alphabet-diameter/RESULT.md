# The same symbolic word admits infinitely many nonaffine integer labelings

The global diameter interval stays **[8, 241,774,790]**: this pass does not establish a smaller infinite alphabet, nor a new exhaustive lower bound. The exact result is about reweighting the symbolic word of Chunqing Liu and Chuyu Liu ([Hexagon 2612.04047v1](https://hexagonmath.org/2612.04047v1)). Their Appendix B treats affine relabelings; the family below is not affine.

## Theorem and transfer

Use their coordinate order 0,1,2,3. Write
```
u = (-749,-16986,16990), v = (14419,4753,-4734),
h = (11,-23,-11),     w = u cross v.
```
For integers x,y define u'=u+3xh, v'=v+3yh, w'=u' cross v'. Suppose w' is primitive, its three entries and 0 are distinct, and
```
x mod 11 in {0,10};   y mod 11 in {0,1,2,3,4,7,10}.
```
Label the four symbols by (0,w') minus its smallest entry, in that order. Then the resulting infinite word is additive-square-free. Adding 1 gives strictly positive labels. For instance x=0,y=1 gives {0,1391102,241968997,241973356}; the integer gaps are primitive and its diameter differs from the original's, so the two alphabets are not affinely equivalent. This is a new valid labeling of the authors' word, not a smaller one.

**Proof.** The primitive normal implies that u',v' form an integral basis for the integer plane w'·z=0: a column c with w'·c=1 completes a determinant-one integer basis. The observation rows in their Lemma 5.1 annihilate h; therefore (m,n) in this plane obey exactly the original two linear inequalities. By their §5 the only possible pairs are {-1,0,1}², and their Lemma 4.1 excludes z=0. Here the leading coordinate of any z is restored by making the four entries sum to zero. The key identity in four coordinates is
```
restore(3h) = (69,33,-69,-33) = A_K A_J (e_2 - e_0).
```
Each integer lift through the K layer for the shifted target is in bijection with an original lift with the same errors and roles, via translation by A_J(e_2-e_0) times (mx+ny). The analogous J-layer bijection translates the raw vector by (mx+ny)(e_2-e_0), leaving total, coordinates 1 and 3, and ordered roles invariant. Only coordinate 2 modulo 11 of the raw key advances by mx+ny. Both bijections follow directly from the invertible incidence-matrix identities and retain the same cut totals. The forward catalogue, depending only on the symbolic word, is unchanged. For each of the eight signed pairs we recomputed the entire matching-role test for all 11 residue shifts. The only nonempty forbidden lists in that sufficient test:
```
(-1,0): 4,5,6         (1,0): 1,2,3,4,6,7,8,9
(0,1): 5,6,8,9         (0,-1): none
(±1,±1): none
```
Taking the intersection of 88 tests over x,y modulo 11 gives exactly the 14 residue pairs in the theorem. A collision in this relaxed catalogue is **not** an exhibited additive square.

The table was replayed two different ways from the pinned authors' repository: outer/central inverse pair joins and packed/explicit forward roles. Both reproduce 300 requested projections, 1,338 hit grids, 43,652 offset triples, 136,648 role/residue assignments, 983 full forward keys and 42,131 distinct forward role triples, and give the same shifted table. A third check uses the compiled inverse join. Dependencies and code are listed below.

**Infinitely many affine classes.** Let q=u cross h, so w'=w+jq when x=0 and j=3y. The gcd of the three coordinates of w cross q is 8,211,691,725. Choose j a positive multiple of 33 times this gcd. Each prime dividing every entry of w+jq would divide this gcd and then also every entry of primitive w, impossible. The four labels are distinct for all but finitely many j since q has three distinct nonzero coordinates. Their diameters grow unboundedly. Primitive integer four-sets with different diameters cannot be equivalent by an affine map: such a map must have rational slope and, by primitivity in both directions, slope ±1.

## Exact limitation: changing the basis along the primitive invisible direction

Permit **all** integer shifts u+xh,v+yh (not just the multiples of 3 covered by the transfer). Restrict to normals that are primitive and have four distinct labels. Among them the unique normal at diameter at most 241,774,790 is the original one. This statement concerns this parameter family only; dividing a nonprimitive cross product and admitting its larger integer kernel is not covered.

The normal is w+xP+yQ with P=(161165,-106535,383920), Q=(577616,178651,204073). Diameter at most D forces each of the three normal coordinates into [-D,D]. Solving the equations in coordinates 0 and 2, using exact Cramer's rule, yields |x|≤1739 and |y|≤904. The complete bounded scan uses six pairwise gaps and gcd, with independent narrow enumeration based on the sign split of the invariant (F cross G)·w. Result: only x=y=0. The portable scan and source-based replays are in this folder. This is a finite exhaustive certificate supplemented by the algebraic proof of coverage, not an unrestricted optimum.

## Reproduction

Use the authors' [pinned repository snapshot](https://github.com/smilexiaoyu/four-integers-additive-square-free/tree/144d71ea821b871700de7f1a595cbfeec4bdabb6), extracted next to the scripts under a name starting `four-`. The existing function interfaces are used as independent verification backends, with assertions specific to the original unshifted sole instance removed when necessary; no supplied witness or source is republished here. Run `g++ -O3 -std=c++17 fastcat.cc -o fastcat`, then `python residue.py` and `python residue_alt.py`. The latter reads the source typeset tables directly with a separate inverse calculation and forward representation. Run `python residue_exact.py` for arithmetic replay. The scripts use NumPy for the first forward backend and the standard library for the second backend and arithmetic check.
