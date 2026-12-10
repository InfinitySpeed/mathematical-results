# Two-fault locating-domination on the infinite square grid: stripe constructions

We consider type B: a sensor set C must distinguish every two distinct fault sets of size at most two in Z² minus C. The signature of a fault set is the union of its closed Manhattan radius-r balls, intersected with C. Empty faults are permitted. These constructions do not claim optimality.

Reference: Das, Lehtilä, Nandi and Sen, "On the density of (1,≤ℓ)-locating-dominating codes in the infinite square grid", https://doi.org/10.1016/j.disc.2026.115311. Table 2 gives the earlier upper bounds 2/3, 3/4, 4/5 for radii 2, 3, 4 respectively at ℓ=2, type B. Theorem 1.4(iii) supplies the general earlier upper bound r/(r+1).

## Theorem: density 1/3 suffices for every integer r ≥ 2

Take C = {(x,y): y is divisible by 3}. For a fault (x,y), the least and greatest rows in its signature are a = 3 ceil((y-r)/3), b = 3 floor((y+r)/3). They lie strictly below and above y, respectively, since y is not a multiple of 3 and r≥2. The following grouping gives both a and b constant within each group, and strictly increasing from group to group:

- If r ≡ 0 or 2 modulo 3, use groups {3k+1, 3k+2}, ordered by k.
- If r ≡ 1 modulo 3, use groups {3k−1, 3k+1}, ordered by k.

These formulas follow by substituting the two y values in the ceiling/floor formulas. Thus the global outermost signature rows determine the smallest and largest groups of the faults. If the groups differ, the two outer rows are each reached by exactly one fault. Each of those row intervals determines its fault: its midpoint gives x, and its half-width gives the distance between the sensor row and y; the side of the row is known.

If the groups coincide, define u=x−y, v=x+y. On row a the interval endpoints are v−r−a and u+r+a. On row b they are u−r+b and v+r−b. Thus the paired row extremes recover min and max of both u and v. For a singleton, both ranges are zero. For two distinct points, if one range is zero, the reconstruction is unique. Otherwise, the only ambiguity is the two matchings between the two u values and the two v values. If both matchings are possible, then all four corners in (u,v) coordinates must represent integral lattice points, so both increments Δu, Δv are even and at least 2. Across both matchings, the interval of possible y=(v−u)/2 has diameter (Δu+Δv)/2 ≥ 2. Adjacent-row groups have diameter 1, so that is impossible there. Diameter-2 groups can only admit equality, Δu=Δv=2. Then two corners have the midpoint y, which is a sensor row and therefore cannot be a fault. So two distinct reconstructions are impossible in all cases. Nonempty faults always produce a nonempty signature.

## Sparser stripes at selected radii (finite certificates)

For r=5 the checker establishes that every fourth row suffices. For r=6 and r=7 every fifth row suffices. The construction is literal: C={(x,y): y is divisible by the spacing}. These compare to the cited theorem's generic bounds 5/6, 6/7 and 7/8; no assertion is made that these generic values are the sharpest previously known for each individual radius.

Completeness of the finite test: given unequal fault sets A,B (each size at most two) with equal signatures, join vertices of A∪B at Manhattan distance at most 2r. The sets of sensors seen by different connected components are disjoint, since otherwise two fault vertices at distance at most 2r would link the components. Therefore on a component where A and B have different restrictions these restrictions still have equal signatures. This component has at most four vertices and diameter at most 6r. Translate one vertex to (0,p) where 1≤p<spacing, preserving C. The restricted fault sets then lie in the radius-6r diamond around (0,p). The verifier enumerates empty, singleton, and unordered two-fault signatures for each such diamond, retaining the complete untruncated sensor neighborhoods. An exact integer bitset represents each signature. Distinct outcomes in the patch therefore prove global injectivity. Run python3 verify.py, or python3 verify.py <radius> <spacing> for one case.
