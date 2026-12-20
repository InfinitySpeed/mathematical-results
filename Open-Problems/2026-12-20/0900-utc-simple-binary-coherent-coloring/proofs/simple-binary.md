# A smallest-rank simple binary counterexample to two-color coherence

## Result
Section 7 item 3 of Bérczi–Chandrasekaran–Király–Szabo [arXiv:2612.26857v1](https://arxiv.org/html/2612.26857v1#S7) asks whether two colors suffice under the singleton deletion hypothesis for **simple binary** matroids. No: there is a simple rank-six counterexample with 13 elements. Exact rank-five and smaller exclusions below are finite, with two independently structured replays. The example is not regular or paving; we do not answer either of those questions, graphic k≥3, or the general k+1 conjecture.

## Explicit counterexample and hand proof
Use integers as binary columns in F₂⁶, with addition given by XOR. Write
```text
 U_0=\{1,16,17,32,33,48,49\},\qquad
 E=(U_0\setminus\{49\})\cup\{a,b,c,d,e,f,y\},
```
where a=2, b=4, c=8, d=13, e=11, f=7, y=15, and mark x=1 and y. The six U-elements lie in the rank-three subspace U=span(1,16,32). All 13 columns are nonzero and distinct. Two base decompositions are
* E−x: {17,4,8,13,15,32} and {2,11,7,16,48,33};
* E−y: {1,17,2,4,13,32} and {8,11,7,16,48,33}.

Gaussian elimination, or the independent zero-XOR subset test in the replay, verifies each displayed six-set is independent. In particular E has rank six. Suppose a coherent partition A,B exists. Since both deletions have 12 elements, each deletion produces two bases; hence x and y belong to the same part A of size seven. On deleting y, each part contains exactly three columns in U: there are six in all, and an independent set contains at most three. It follows that the three unmarked columns outside U in each part project to a basis of V/U (an independent basis with three vectors spanning U must have its other three independent modulo U).

In A−x the retained y obeys y=a+d=b+e=c+f, so A cannot use both of any complementary pair. The three unmarked outside columns in A must therefore choose one of each pair. The same holds for B by complementation. Modulo U, the images of a,b,c form a basis, and the images of d,e,f are respectively b+c,a+c,a+b. The sum of any transversal choosing one from each pair equals the sum of the images of a,b,c multiplied by 1 plus the number of replacements, modulo two. In particular an odd number of replacements gives sum zero, while a complementary pair of transversals has odd replacement parity on exactly one side. This contradicts the quotient-basis condition. That argument uses only the six-column U-occupancy and the location of x in U. It also proves noncoherence when any one of the seven nonzero U-columns is omitted and any other U-column is marked x. The replay verifies every singleton deletion in all seven resulting 13-sets, and finds no additional bad pairs (42 total). Contracting a basis of U gives the Fano minor on the seven outside columns, so regularity is not asserted. The rank-three subspace has dependent triples, so paving is not asserted.

## Reduction proving that a finite rank search is sufficient
Write N for the union of two copies of a matroid M. If E is independent in N, an ordinary two-coloring works. Otherwise, rank_N(E)=|E|−1 because both deletions are independent. There is a unique circuit C in E: regard E as an independent set E−x plus x and use the unique fundamental circuit. Every circuit must contain both x and y. By the matroid union rank criterion the violating subset of C must be C itself, and applying the criterion to C−x gives |C|=2rank_M(C)+1. Every coherent coloring of C has both singleton deletions into pairs of bases of M restricted to C; for each S disjoint from C, applying the criterion to (C−x)∪S gives |S|≤2(rank_M(C∪S)−rank_M(C)). Thus E−C splits into two independent sets in M/C. Append these to the two color classes of C; after either deletion the C-part in each color is a basis of C, so independence follows from contraction. Simplicity and binary representability are inherited by the restriction to C. This argument also excludes off-tight counterexamples of smaller rank.

## Two exact rank exclusions
For rank r and |C|=2r+1, normalize one of the two bases of C−x, the one containing y, to the coordinate vectors with y=1. The complementary basis B is an r-subset of the non-unit nonzero binary columns. The marked x is then any other non-unit column not in B. This parameterization is exhaustive, with permitted repetition of isomorphic marked instances.

Put P=C−{x,y}. Inspect all (r−1)-sets T in P whose complement is a basis and which are independent. Let H_T be their linear span. C−y splits iff some T has x outside H_T. Coherence holds iff some T has both x and y outside H_T. These equivalences are immediate by putting x and y together before deletion; each part after deletion must have size r. The first replay uses rank elimination and normal vectors, with all normalized B. The second uses markedly different zero-XOR subset tables and an exhaustive symmetry quotient under coordinate permutations fixing y. It reconstructs the first census after reweighting each orbit. No obstruction appears.

| Rank | Bases B in full normalization | Possible marked x choices | Satisfy both deletion hypotheses | Fail coherence |
|---:|---:|---:|---:|---:|
| 3 | 3 | 3 | 3 | 0 |
| 4 | 201 | 1,407 | 1,386 | 0 |
| 5 | 32,207 | 676,347 | 654,570 | 0 |

Ranks zero through two cannot support a tight simple binary set of size 2r+1. The rank-six example is therefore smallest rank and is also minimum size: any counterexample contains a coherent-coloring obstruction C of size at least 13, by the circuit reduction. No claim is made about completeness of the rank-six isomorphism atlas.

## General simple-binary reduction at any fixed number of colors
For a **loopless** binary vector matroid with arbitrary parallel classes and arbitrary exceptional sets X,Y, fix a color count k. Choose d so that 2^d exceeds the required tag multiplicity and k≤floor((2^d−1)/d). Add a disjoint d-space W. Tag each old column v by an element of W, with different tags on each parallel class, and insert a padding set consisting of k disjoint bases of W. No padding element belongs to X or Y. Existence of the disjoint bases follows from the dual inequality for matroid base packing (equivalently the matroid union rank formula): outside a rank-i subset of all nonzero W there are at least 2^d−2^i≥k(d−i) nonzero vectors. The latter follows from convexity of 2^i on [0,d]. All resulting vectors are distinct and nonzero. In every coherent k-coloring the padding is balanced, with exactly d per color by independence, and spans W in every color. Independence after either deletion is therefore exactly independence of the corresponding vectors in the quotient by W, namely the original vectors. Conversely append one padding basis to each color of any old coloring. The same equivalence holds for each separate deletion hypothesis. This transfers old loopless binary obstructions to simple ones in every k, without claiming that there are obstructions for every k. Taking the published rank-four example and d=3 supplies an elementary rank-seven construction; the tighter rank-six example above uses a different, overlapping rank-three subspace and is not obtained by naive padding in just two extra dimensions.
