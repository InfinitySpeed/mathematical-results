# Completing a triangle shell and excluding cyclic label pairings

12 December 2026 · Unrefereed computational note

**Local exclusion.** Fix any triangle. Its first two families of outer labels
cannot be simultaneously invariant under a 12-cycle on each family. This
concerns only the set of paired labels. Even the matching of graph edges
between the two families is allowed to break that symmetry.

This extends the aligned cyclic experiment of [Cinna Davis](https://itsdavis.com/projects/conway-99/)
([triangle reduction](https://github.com/1337isnot1337/conway-99/blob/main/research/grids-and-triangles/triangle_star.md),
[third-fibre search](https://github.com/1337isnot1337/conway-99/blob/main/experiments/workspace/triangle_free_mates.cpp)).
The general reduction below requires no symmetry. The finite exclusion
requires the stated local cyclic property. No implication forcing that
property is known here.

## An exact completion problem

Let X,Y,Z denote both the three fibres of 12 neighbors of the triangle
and their 60 by 12 binary incidence matrices on the vertices outside its
closed neighborhood. Put B = [X Y Z]. Each fibre has a perfect matching,
and graph edges between any two fibres also form a perfect matching,
by the common-neighbor counts with the triangle vertices. Each exterior
vertex sees two points per fibre. Within one fibre every nonmate pair
has exactly one exterior witness, since it already shares the triangle
vertex and cannot share a neighbor in the three matchings. A mate pair
has none. Thus each matrix lists all 60 edges of a complete graph minus
a matching exactly once.

Use X to index the other two fibres by the graph matchings. With J the
all-ones matrix of the indicated size and I the identity, write

    L = J + 9I − XᵀX,   M = J + 9I − YᵀY,   N = J + 9I − ZᵀZ.
    P = 2J − XᵀY − I − L − M.
    U = [ L   I   I  ]
        [ I   M   Pᵀ ]
        [ I   P   N  ]

Here U is adjacency on the 36 fibre points. The expression for P counts
the paths through the third fibre and must be a permutation matrix.
In particular **X and Y already determine P**. The remaining cross counts are

    XᵀZ = 2J − I − L − Pᵀ − N,
    YᵀZ = 2J − I − Pᵀ − MPᵀ − PᵀN.

For any column i of Z, try each possible mate j. Choose ten rows of XY
with column sums given by the two right sides at i, substituting the
unit vector at j for column i of N. Mate columns must be disjoint.
Other pairs must meet exactly once. For a full solution require two
entries per row of Z. The Python generator handles the unknown mate
by choosing one synthetic row with entries from row j of [I P] and
one extra marker column.

For exterior adjacency A the remaining conditions are

    AB = 2J − B − BU,
    A² + A = 12I + 2J − BBᵀ.

Each row of A is an eight-subset with prescribed sum of rows of B.
Two chosen rows must agree on their mutual edge and their intersection
size must be two minus that edge and their overlap in B. These are
sufficient together with the preceding block equations and zero diagonal.
[triangle_completion.py](triangle_completion.py) accepts a JSON file
containing XY (60 by 24), B (60 by 36), or B and U for arbitrary indexing.
It checks the reconstructed 99 by 99 graph directly before returning it.
The optional [controls](triangle_control.py) use restricted pools containing
the true neighbors of a 243-vertex graph and compare the subset enumeration
against brute force on 150 smaller instances.

## Classifying the cyclic label sets

Now index the two fibres independently so the simultaneous shift adds
one modulo 12. Both mate matchings must be the antipodal shift H by six.
The rows of XY are five orbits, each of size twelve. Normalize the first
pair to {0,a}, a = 1,...,5. The second pair is {y,y+b}, where the five
b values permute 1,...,5. Its four differences are y,y+b,y−a,y+b−a.

The deficit D = 2J − XᵀY is circulant. Let E denote the unknown graph
matching from X to Y and F the matching obtained through Z. Then

    D = E + HE + EH + F.

All entries are at most two and row sums are four. Group rows and columns
in antipodal pairs. In a 2 by 2 block, one entry of E forces three
positive entries of D, hence all four by simultaneous antipodal symmetry.
Two entries of E in a block force a row sum of at least three there,
with doubled entries opposite E. The block row sums depend only on
the offset modulo six. This leaves three cases up to translations and
reflection of the second indexing (reflection of offsets is achieved by
negating both indices).

* A block sum three and a singleton elsewhere force the same E orientation
  everywhere. Set E = I. Offsets with multiplicity are (0,6,6,t).
* A single block sum four forces all entries of this block to be two.
  The six antipodal pairs allow independent flips of E. Offsets are
  (0,6,6,0). There are 64 choices.
* Two block sums two force both blocks to be all ones. E must split each
  pair between the two blocks. Offsets are (0,6,t,t+6), t nonzero modulo
  six. Choose independently which member at each of six source pairs goes
  to the unshifted block and which member at each target pair receives
  that edge. The other edges are forced. There are 4096 choices.

The enumeration subtracts each orbit's four differences from the
available multiplicities in 2J−D. For the first format, t from 0 to 11,
the seed counts are (168,0,0,0,288,0,0,0,288,0,0,0). For the second
format (0,6,t,t+6), t from 0 to 5, they are (168,0,504,0,504,0).
Negation identifies the two nonzero twists in each list.

For the free matching cases we retain representatives of label sets
under common multiplication by a unit modulo 12, translation of the
second fibre and exchange of sides whenever the offset multiset is
preserved. These permutations carry the entire set of legal matchings
bijectively. For each retained label set simultaneous translations
preserve it, so we retain one E per translation orbit. We then reindex
Y by E, obtaining the identity matching in the completion problem.

## Finite replay

Run in this directory with Python, NumPy and a C++20 compiler.

    g++ -O3 -std=c++20 triangle_join.cpp -o triangle_join
    python triangle_seeds.py counts
    python triangle_seeds.py baseline | ./triangle_join
    python triangle_seeds.py paired | ./triangle_join
    python triangle_seeds.py split | ./triangle_join
    python triangle_control.py

| Family | Label sets used | Matchings per set | Inputs | Surviving |
|---|---:|---:|---:|---:|
| Davis aligned control including t = 0 | 456 | 1 | 456 | 0 |
| Paired | 13 | 14 | 182 | 0 |
| Split | 63 | 344 | 21672 | 0 |

The control overlaps the paired family. The numbers are search inputs,
not counts of nonisomorphic graphs. The C++ search stops at necessary
third-fibre constraints. Two rows already sharing two XY labels cannot
belong to the same Z column. For each exterior row with a proposed
Z label pair, the number of already visible common neighbors with any
fibre point plus its adjacency indicator must be at most two. The join
checks this on each intersection of nonmate columns. Its subset recursion
selects a positive remaining quota and branches on the first selected
row meeting it, removing earlier choices. There is no node or time cutoff.
A survivor would need further checks. The noncyclic label sets remain open.
