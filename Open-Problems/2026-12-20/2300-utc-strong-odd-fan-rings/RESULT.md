# Exact strong odd colourings of six-vertex double-fan rings

Let R_k have k≥4 independent hubs arranged cyclically. For every cyclic hub pair, add a separate six-vertex path and join all six vertices to both hubs. The double fan on a path fits in its own edge disc, so R_k is planar. Then
```
strong odd chromatic number of R_k =
  6  when k is even;
  9  when k = 5;
  7  when k is odd and k ≥ 7.
```
If one only colours the path vertices and uses the zero-or-odd condition at every hub, the exact number of path colours is 4 for even k, 8 for k=5, 7 for k=7, and 6 for odd k≥9. Here “only colours the paths” includes proper path-square colouring. This is equivalent to using a disjoint additional hub palette in the full problem. The already treated three-hub case of Santra is not claimed here.

## Reduction to weighted profiles
A path's two hubs must be different (otherwise an internal path vertex sees their colour exactly twice). Path vertices at distance two must also differ: the intermediate vertex sees them both, and their colour is unavailable to the hubs. Thus locally one must properly colour the square of each six-vertex path, without using either hub's colour. Let E and O denote the colours with multiplicities two and one. They may form profiles (|E|,|O|)=(3,0),(2,2),(1,4),(0,6), and any such profile is arranged on the path (words ABCABC, ABCABD, ABCADE, ABCDEF, respectively, with the doubled letters placed at distance three). Between successive paths with profiles (E,O),(E',O'), the hub condition is exactly E⊆O', E'⊆O and O∩O'=∅. Conversely these tests plus adjacent hub inequality and hub-colour avoidance imply every required condition.

## Six, seven, and the five-hub obstruction
With five colours the two distinct hubs leave only three available, so every path has profile (3,0). This fails at each hub. With six colours the only other option is (2,2); a (3,0) needs an adjacent path with at least three singles, which is impossible. Consequently all paths would have profile (2,2); across a hub the even and odd sets swap exactly, and the common four-colour set is unchanged. This both forces even k and gives the even construction by alternating (2,2) words on four path colours with the remaining two colours on alternating hubs.

A colour on k=5 is used at most four times over all five paths. Indeed if it is positive on the whole ring, its weights must alternate 1 and 2, impossible on an odd cycle. On each nonempty proper run of positive weights, both ends have weight 1 (the adjacent edge outside the run has zero), and the weights alternate. A run thus has odd length, and on five edges the possibilities of total weight are 0,1,2,4. Weight four is exactly a three-edge consecutive run of weights (1,2,1); weight two consists of two nonadjacent single edges. If a colour is used by two hubs, they are nonadjacent and it is available on at most one path, so contributes at most one occurrence. With eight colours, the sum of the 30 path occurrences demands exactly seven colours of weight four and one of weight two, because each weight is among {0,1,2,4}. In particular the five hub colours are distinct.

Each hub colour of weight four then has a forced profile: it is centred at the opposite path, the unique middle edge among the three paths not incident with the hub. If all five hub colours have weight four, they contribute exactly four occurrences on each path. The two remaining weight-four colours must have distinct, nonadjacent centres to fit the residual capacity of two per edge (centres at distance one already contribute three on one edge). Their runs leave precisely two slots, on adjacent edges; the weight-two colour cannot occupy them. If a hub colour is weight two, its two single edges must be the outer two edges of its opposite run. Compared to the five full hub colours this removes two occurrences at just its opposite centre, say edge 0. For the other three colours, all of weight four, let c_i count their centres at edge i. Their residual capacity equations are 2c_i+c_{i-1}+c_{i+1}=2+2[i=0] (indices mod 5). If a nonnegative solution existed, averaging it with its reflection about 0 gives c_1=c_4 and c_2=c_3. The equations at 0 and 1 give c_0+c_1=2 and c_0+2c_1+c_2=2, hence c_1=c_2=0, contradicting the equation at 2. Thus eight is impossible.

Explicit upper witnesses, with indices cyclic and each word on the path joining the corresponding hub to the next:
```
k=5, q=9: hubs   01525
paths: 234234 023478 081086 160168 123467
k=7, q=7: hubs   0102435
paths: 234235 452453 314356 560563 012056 260264 412436
```
For the last family, extend the k=7 witness by replacing any (2,2) path slot with three slots carrying its profile, its swapped profile, and its original profile. Alternate the same two endpoint hub colours over the new three-edge arc. The swapped profile uses the same four colours and is compatible on both sides; old outer conditions remain identical. Thus the construction increases k by two indefinitely.

## Path-only exact result
Four suffice on even rings by alternation, and three cannot work. For k=5 the weight bound gives eight. For k=7 each colour has weight ≤7: a longest run has five edges and weights 1,2,1,2,1; with at least two runs the maximum is smaller (each run has odd length and must be separated by a zero). Equality requires one such five-edge run. Using six colours would force all six to be maximal; their counts by centre would satisfy a cyclic convolution equation with kernel 1,2,1,2,1 and constant right-hand side 6. This convolution is invertible over the rationals: its degree-four polynomial has no common root with x^7−1 (the 7th cyclotomic polynomial has degree six, and the value at 1 is 7). The unique solution is the fractional uniform vector 6/7, impossible.

With at most five path colours no odd ring works: profile (3,0) can have no neighbour, since the only profile with at least three singles has an even colour, which cannot match a single of (3,0). Profile (1,4) can have no neighbour once (3,0) is excluded, as disjoint odd sets would need at least six colours. Hence only alternating (2,2) remains. The following explicit path-only words attain the bounds (verify locally using the weighted profiles):
```
k=5, q=8: 012012 012567 673674 346347 012345
k=7, q=7: 012013 301356 563564 345346 601634 142146 201245
k=9, q=6: 012013 301345 452453 234235 501523 014015 450451 123145 230231
```
The k=9 witness has a (2,2) slot, so the same swap extension works. All displayed literal witnesses and the lower-bound profile computation are independently reproducible.

## Arbitrary lengths and optional original hub edges: an upper bound
Santra's Lemma 5.1 gives each path at most six path-square colours with all nonempty colour classes odd. Assign disjoint palettes to paths that share a hub by using a six-fold colouring of the index cycle. For even k this takes 12 colours. For k=2m+1 it takes 12+ceil(6/m): an m-fold colouring with 2m+1 colours is given by the cyclic shifts of an independent set of size m spaced by two. Write 6=am+b, 0≤b<m. Stack a such palettes. If b>0, the index cycle maps to C_(2b+1) by walking around it once with enough backtracks, and pulls back its analogous b-fold colouring with 2b+1 further colours. Keep a separate hub palette. For independent hubs, 2/3 hub colours suffice for even/odd k. With arbitrary retained hub edges along the cycle, colour the square of the hub cycle instead (at most four colours except C5, which takes five). For k≥6, one may concatenate cyclic blocks of lengths three and four, each reading 012 or 0123 with consistent residue labels; every k≥6 is 3a+4b, and across any block boundary the distance-two condition holds. Thus in particular even cycles take at most 16, odd cycles of order ≥7 at most 18, and the five-hub cycle at most 20. This does not improve the global planar lower or upper bound; it rules out exceeding the known lower bound anywhere in this ring template. The exact classifications above were for six-vertex paths and no retained hub edges.

## All 32 patterns on five hubs, and an exact algorithm for arbitrary rings
The finite five-hub extension with arbitrary retained cycle edges has the values below (mask bit i denotes retained edge i,i+1, numbered from 0). Rotation and reflection reduce all 32 patterns to the eight rows. This extension is exact by two finite, independent recurrences; the all-order unmarked classification above has the separate analytical proof.
 
| Mask | Minimum | Hub word | Five path words |
|---:|---:|:---|:---|
| 0 | 9 | 01012 | 782786 245278 452453 304356 613678 |
| 1 | 9 | 01021 | 256278 782784 413478 304356 562563 |
| 3 | 9 | 01203 | 283287 376378 634657 451456 124158 |
| 5 | 10 | 01012 | 256789 789789 234789 345346 563564 |
| 7 | 8 | 01203 | 235267 367367 134167 241245 152154 |
| 11 | 10 | 01202 | 896897 678679 145167 451453 145189 |
| 15 | 9 | 01201 | 286287 075078 154157 245246 623648 |
| 31 | 8 | 01234 | 243247 374376 465467 251256 132135 |

Thus adding hub edges can raise the number from nine to ten or lower it to eight. A vertex-colour bound cannot be inherited by arbitrary subgraphs using monotonicity of the strong odd condition.

**First exact recurrence.** A state records the colours of the previous and current hub and the previous bundle's profile. Choose the next hub colour and next bundle profile. Check the current hub by adding the two profile counts and the indicator of each retained adjacent hub edge. Close a cycle with the first hub/edge state. This tests exactly the feasible colourings because the bundle conditions have already been checked and the hub condition is local.

**Independent recurrence.** Enumerate all hub words up to global colour permutation, keeping adjacent hues distinct. For each colour c independently enumerate a 5-vector in {0,1,2}^5 that avoids both endpoint colours on each edge bundle and, when combined with the fixed retained-edge contributions of c, is zero-or-odd at each hub. A dynamic programme adds one such vector for each colour and ends at (6,6,6,6,6); bounds keep partial sums ≤6. This is equivalent because each individual six-vertex path can realize any multiplicities all ≤2 and summing to six, irrespective of how those multiplicities were assigned. Literal checking of the reconstructed graph colourings is separate.

**Arbitrary path orders.** For a fixed palette K≤20, record locally for each colour whether its multiplicity is zero, odd, or positive even. Append one symbol at a time, forbidden to repeat either of the preceding two, and update this three-valued state. This finite automaton produces all attainable path profiles for an arbitrary length; Boolean powering works when lengths are written in binary. The same first cyclic recurrence tests whether the resulting graph is colourable with K colours; the three-valued counts suffice for the zero-or-odd test even after adding retained hub edges. Taking the smallest K gives an exact algorithm for the entire length-varying cyclic family. The constant state space can be large; no heuristic efficiency claim is made.
