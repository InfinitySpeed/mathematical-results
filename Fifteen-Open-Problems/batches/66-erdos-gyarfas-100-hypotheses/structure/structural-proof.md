# Erdős–Gyárfás: parity and the first remaining degree layer

**Scope.** These are restrictions on a minimum-order, then minimum-size counterexample. They do not prove that no counterexample exists. The older auxiliary counts and definitions are in [batch 65](https://github.com/InfinitySpeed/mathematical-results/blob/6e35aca977e452a11f2e27fee5607ba02fcc7bbe/Fifteen-Open-Problems/batches/65-erdos-gyarfas-pathwidth-five/PROOF.md). See [Ducoffe–Dumitru](https://arxiv.org/html/2609.28594v1), Lemmas 3.2 and 3.5, and [MathLab](https://hexagonmath.org/pdf/2612.01080v1), Theorem 4.1, for the structural inputs.

## 1. Parity upgrades the auxiliary bound

Let L be the vertices of degree three and H those of degree at least four, with sizes ell and h. Let a_i count L vertices with i neighbors in H, let E be the sum over H of degree minus four, and let d=ell−2h. H is independent and only i=0,1,2 occur. The auxiliary graph M on H has m=a_2 edges. Counting H–L incidences gives 4h+E=a_1+2m. Therefore
```text
d = (2h−m) + E + a_0.
E ≡ ell ≡ d (mod 2).
a_0 ≡ m (mod 2).
```
The second assertion is the handshaking lemma, and the third follows from the first two. Thus an odd lower bound obtained from 2h−m upgrades by one: attainment would force E=0, inconsistent with odd d. The previous auxiliary census yields 2h−m≥7 for h≥11, ≥8 for h≥14, and ≥9 for h≥16. We deduce d≥8 overall (for h≤10 the existing order-40 exclusion gives d≥11), and d≥10 for h≥16.

## 2. First remaining layer: all high vertices degree four; no cut vertex

If d=8, the preceding constraints and n≥41 give h in {11,12,13,14,15}, n in {41,44,47,50,53}. Since E is even and E+a_0≤1, E=0. Thus H consists entirely of degree-four vertices. The only possible pairs (m,a_0) are (2h−8,0) and (2h−7,1); the second is absent for h≥14.

If G has an articulation c, Ducoffe–Dumitru Theorem 2.3 gives precisely two equal-order shores A,B with equal edge counts and two neighbors of c inside each. The vertex c has degree four. In either shore X the internal degree sum is 3|X|+|X∩H|−2, so the high counts in each shore agree, as do the cubic counts. Moreover the cubic count in each shore must be even, because crossing two edges changes degree-sum parity by zero and the remaining vertices have degree four in G. But a cut vertex requires odd n, hence odd h, and each shore would contain ell/2=h+4 odd cubic vertices. Contradiction. Thus every graph surviving the d=8 restrictions is biconnected.

Exact independent censuses with maximum auxiliary degree four can be replayed as follows. The cap is 2h−3−m≤5, evaluated at h=11…15; discard any case outside the allowed (m,a_0) conditions above.
```sh
node aux4.js 5 15 25000 > aux4cap5.json
python3 aux4-independent.py 5 15 > aux4cap5-independent.json
python3 -c 'import json; a=json.load(open("aux4cap5.json")); b=json.load(open("aux4cap5-independent.json")); assert a["stats"]==b and not a["cap"]; print(b[-5:])'
```
These are auxiliary possibilities, not full graphs or counterexamples.

## 3. Triangle-free subcases at d=8

MathLab's Theorem 4.1 gives ell/n≥8/11 in the triangle-free case, hence h≤12. The induced low-degree graph L has c components and total cycle rank b, with c−b=(4h−ell)/2=h−4. Each component has order at least four. Thus h=11 forces seven tree components, with sizes six and six copies of four, or two fives and five copies of four. For h=12, all eight components have order four and are induced four-vertex paths by the equality statement of the same theorem (girth five must hold at equality).

For h=12 each P4 has a high vertex adjacent to both endpoints, called its center. Indeed minimality gives a degree loss to at most two at some high vertex after the component is deleted; with girth five this must occur at the two ends of the path. A center is unique, since two common high neighbors of the endpoints would form C4. A center can serve at most two paths by degree four. Contract each center together with its one or two paths, keeping the other high vertices uncontracted. Orient each residual edge from its low port to its high endpoint block. An endpoint low port in a centered P4 has two simple routes to the center of lengths {1,4}; an interior port has lengths {2,3}.

The quotient on 12 vertices is simple. A high vertex cannot have two neighbors in the same other P4: port separation one or two creates length three or four, while separation three means the two endpoints already share their center and produces C4. Parallel edges via distinct paths in a single center, or oppositely oriented parallels, exploit two independent legs plus two external edges. For types A={1,4}, B={2,3}, the pair AA gives length 4, while AB and BB offer length 8. This precludes those parallels as well. A loop would be a repeated adjacency, a triangle, or a C4 within a center and its own path, all excluded by the construction and girth hypothesis.

**At most one high vertex centers two paths.** If distinct centers x,y each serve two P4s, neither can receive an external edge because all four of its incidences are already used internally. Each center therefore sends eight distinct arcs to the other at most ten vertices; their out-neighbor sets intersect in at least six vertices. Partition those common neighbors by the two petals at x and separately at y. Each partition has two nonempty parts because each contains at most four neighbors per petal. Two nontrivial binary partitions have a pair separated by both: select a pair separated by the first; if it is not separated by the second, select a third point from the other second part and pair it with the point in the opposite first part. Thus the quotient has an oriented-outward C4 using distinct petals at both sources. Four independent legs each have type A or B. With all four A, selecting the shortest legs gives a lifted cycle of length 8. With a in {0,1,2,3} A legs, the shortest choice gives length 12−a and permissible increments are up to a copies of 3 and 4−a copies of 1. An increment 4+a is available (4×1, 3+1+1, 3+3, or 3+3+1 respectively), giving length 16. These are simple cycles: the two petals of each block meet only at their shared center, and the remaining quotient vertices lie in distinct blocks. Contradiction.

Consequently this remaining triangle-free order-44 possibility has either eight distinct centers or exactly one double center and six single centers. No claim is made that either possibility occurs, or that all order-44 graphs have been checked.

## 4. Sharper width bound for the d=8 layer

For each of the 2,060 auxiliary candidates, exact subset dynamic programming obtains vertex-separation width at most three and cutwidth at most five; cutwidth five occurs only twice, at h=12. For a fixed prefix set S, pass costs are respectively the number of vertices of S touching its complement and the number of crossing edges. For either cost c(S), the optimum over permutations of S is f(S)=max(c(S),min over v∈S of f(S−v)), with f(∅)=0. The width counts are recorded in aux-width.out.

Use the block arrangement from [MathLab Theorem 5.1](https://hexagonmath.org/pdf/2612.01080v1), but choose the cutwidth-minimizing order of M. Between blocks, each active original vertex can be charged to a distinct crossing edge of M, so the number is at most five. Partway through a triangle block, at most two new vertices add to the boundary. Subdivision of the remaining requisite edges increases the width by at most one. Reinstalling the a_0+a_1 previously omitted vertices in all bags costs at most 16. Hence **pw(G)≤24** if d=8, instead of the d=8 specialization 35 of the published general estimate. At h≠12, the bound is at most 23. This is not enough to apply the closed width-five case.

```sh
node aux-width.js aux4cap5.json
python3 aux-width-independent.py aux4cap5.json
```

## 5. Large-h boundary layer d=10

For d=10 and h≥16, the older unrestricted auxiliary count gives 2h−m≥9, hence E+a_0≤1 and E even. Thus E=0, so M has maximum degree ≤4. The independent bounded-degree censuses with cap six are empty at order 19 and therefore at all larger orders: the deficit 2h−3−m cannot decrease along a 2-degenerate ordering. Consequently **d=10 with h≥19 requires m=2h−10 and a_0=0**. This eliminates the one-L0 branch throughout this range, but does not exclude d=10 itself.

```sh
node aux4.js 6 22 90000 > aux4cap6.json
python3 aux4-independent.py 6 22 > aux4cap6-independent.json
```

**Completed second computation.** At cap seven with maximum degree four, the two complete independent implementations give matching counts at every level, including 760 graphs at order 19, 24 at 20, and zero at 21. Since d=10 with h≥16 implies E=0 and m≥2h−10, its auxiliary graph would have cap at most seven and maximum degree four. It follows that **d≥11 for h≥21**, eliminating the entire d=10 layer there. The cap-six and cap-seven counts are finite conditional restrictions with unlimited-order implications in their stated scopes; they do not prove an overall order bound.
```sh
node aux4-long.js 7 28 220000 > aux4cap7.json
c++ -O3 -std=c++20 aux4-alternate.cpp -o aux4-alternate
./aux4-alternate 7 22 > aux4cap7-independent.out
```
