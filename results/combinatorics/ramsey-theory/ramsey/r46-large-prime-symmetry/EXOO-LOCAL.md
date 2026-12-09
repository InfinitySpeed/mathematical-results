# Local nonextension of the 37 known Exoo Ramsey (4,6)-graphs

The 37 original 35-vertex Ramsey (4,6)-graphs are from Geoffrey Exoo, "On the Ramsey Number R(4,6)", Electronic Journal of Combinatorics 19(1) (2012), P66 ([article](https://www.combinatorics.org/ojs/index.php/eljc/article/view/2102)); their graph6 bytes are from [Brendan McKay's archive](https://users.cecs.anu.edu.au/~bdm/data/ramsey.html), file r46_35some.g6. We checked their validity, and exhaustively searched exact induced supergraphs on 36 vertices. The tests allow all attachments, not merely those with the shape of the deleted vertices.

| Number of vertices deleted from each public seed | Size of induced core | Labeled deletion cases | Any extension to 36 |
| --- | ---: | ---: | ---: |
| 0 | 35 | 37 | No |
| 1 | 34 | 1,295 | No |
| 2 | 33 | 22,015 | No |
| 3 | 32 | 242,165 | No |

These are labeled cases; repeats and isomorphic cores are not removed. In particular any hypothetical 36-vertex Ramsey (4,6)-graph avoids every 32-vertex induced subgraph of each of the 37 Exoo graphs. This does **not** establish that the collection of 35-vertex Ramsey graphs is complete and does not change the classical Ramsey number. It is not part of the proof classifying automorphisms.

For a fixed core, list every possible red neighborhood of a new vertex. For each red triangle in the core at least one of its vertices must be blue to the new vertex. For every blue clique of five in the core at least one point must be red to it. Recursively branch on the red/blue bit for every unassigned vertex and propagate the forced bits; valid final degrees lie from 11 to 17, giving immediate bounds on how many core neighbors are necessary. Combine all allowed neighborhoods in nondecreasing bitmask order, including repetitions, and try every red/blue assignment between the newly added vertices. For each monochromatic clique among new vertices, the corresponding common neighborhood in the core cannot have a clique of the size needed to complete it to red K4 or blue K6. Check this as soon as the last of those new vertices is inserted. Every putative extension may be relabeled to the prescribed order, so exhaustive recursion leaves no missing labeling. This includes all forbidden subgraphs, broken down by how many of their vertices fall in the core.

Two methods independently confirm all 37 direct extensions and all 1,295 one-deletion cases: the specialized search above, and a direct SAT reduction with every 4/6-subset as a forbidden-clique constraint. LRAT proofs for the 37 direct extensions were also replayed with Lean's Std checker. The second full pass for two deletions is independent follow-up work; only the specialized exhaustive computation is completed for three deletions. The specialized attachment search also recovers valid 35-vertex extensions when deleting three vertices from each of two known 35-vertex seeds (30 positive controls). The partial four-deletion run is not part of the displayed theorem.

## Replaying the exhaustive search

Retrieve the input from [McKay's original graph6 file](https://users.cecs.anu.edu.au/~bdm/data/r46_35some.g6), SHA-256 89a39d9cccb6a538e8d71d8e82abf84030ff9cde400727291b978fbad0003fc3. The original seed data is not redistributed here.

Compile the programs with a C++17 compiler:

    g++ -O3 -std=c++17 exact_extend.cpp -o exact_extend
    g++ -O3 -std=c++17 exact_extend2.cpp -o exact_extend2
    g++ -O3 -std=c++17 exact_extend_general.cpp -o exact_extend_general

For deletion counts 0, 1, 2 and 3 respectively:

    ./exact_extend r46_35some.g6 0
    ./exact_extend r46_35some.g6 1
    ./exact_extend2 r46_35some.g6 2
    ./exact_extend_general r46_35some.g6 3 0 37

The last two arguments to the last program specify an inclusive first and exclusive last input seed index. The checked output is retained as exact0.log through exact3.log. The more recent count of 242,165 is the number of cases scanned, not a count of isomorphism classes.
