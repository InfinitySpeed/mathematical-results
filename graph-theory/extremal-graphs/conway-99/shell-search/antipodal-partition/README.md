# A six-prism asymmetry theorem and a complete transition model

This does not resolve the six-prism shell. It proves exclusions on support families, before even asking whether their distant edges can be completed. The upper bound of 112 grids and the existence question are unchanged. The earlier studies of actual graph automorphisms, e.g. [Cesarz and Woldar](https://alco.centre-mersenne.org/articles/10.5802/alco.418/), concern the completed graph; the obstruction below also applies to incidence tables that do not extend to an automorphism or to a graph.

## Theorem

Suppose a Conway graph has a triangle whose exterior neighborhood is six triangular prisms. Encode each of its 60 distant vertices as a six-letter word, one shell vertex per prism. The letters have a color in {0,1,2} and a face bit. Each pair of words has at most two equal letters. The incidence condition implies, in two distinct prisms, that a specified pair of letters occurs once when the colors agree and twice when they differ. Consequently each of the four face-bit pairs occurs exactly 15 times, and in each prism each face occurs 30 times.

1. The support family is not invariant under any nonempty pure set of face swaps (63 choices, with no prism or color permutations).
2. Under complementing all six face bits, at least **10 of the 60 words have no partner** in the family. Thus there are at most 25 complementary pairs.

### All pure face-swap closures are impossible

Swapping one, two or three faces would send any selected word to a distinct word sharing at least three letters, impossible. In any invariant family for a swap moving at least three prisms, choose one representative from each two-element orbit. For two moved prisms j,k, an orbit contributes exactly one occurrence of face pattern 01 if and only if its representative has different bits in j,k. Thus there must be exactly 15 representatives differing on j,k. If p_j is the parity of the number of 1 bits in column j of the representatives, then p_j+p_k=1 over F_2 for every two moved prisms. This is inconsistent on any three prisms. The parity calculation also applies to any shell with at least three prism components individually swapped by the tested symmetry, regardless of what happens to other components.

### At least ten unpaired words for the full complement

Delete every complete complementary pair. Let U contain the remaining 2m words. Its face columns Y_j have weight m. For every choice of two prism colors at two specified positions, counts of face patterns 01 and 10 in U are equal, and so are 00 and 11. This is because the original table has equal counts and deleting a complete pair preserves them.

Let p_j be the parity of column j among one representative per deleted pair, and let G be the binary Gram matrix of the six face columns of U. Counting the 01 patterns as above gives the off-diagonal formula G_jk=m+1+p_j+p_k in F_2. The diagonal is m; in matrix form,
```
G = I + (m+1) J + p·1ᵀ + 1·pᵀ.
```
The correction to I has rank at most two, and G has rank at least four. This rules out m=0,1. For m=2 the columns lie in the dimension-three even-weight space of F_2^4, also impossible.

If m=3, complementing precisely those columns with p_j=1 converts the Gram to I. The resulting 6×6 binary matrix is invertible, has orthogonal columns, and each column has weight three. Any input of weight three maps to a sum of three columns of weight three. Its output has weight 1 modulo 4: XOR weights add modulo four when the vectors have even inner product. But there are 20 weight-three inputs and only 12 outputs of weight 1 or 5. This contradicts injectivity.

If m=4, the exact finite screen in `faceproof.py` leaves one shape, up to permuting the two triples of columns internally, permuting rows and complementing columns. Its normalized face rows are two copies of 000|000, three rows A_i=(e_i|111), and three rows B_i=(111|e_i), where e_i is a length-three unit vector.

The screen enumerates all C(34,5)=278,256 possibilities: complement columns to make a chosen row zero, then permute rows to normalize the first column to the lowest weight-four column zero on that row. There are 35 possible columns. No two columns can coincide after this normalization: equality would force opposite p values for the coincident columns, but then their equal inner products with a third column are incompatible. Set p_0=0 without loss and infer the other p values from the first-column products. Check all remaining products. Exactly 48 column sets pass, each with a 3+3 split of p. After complementing columns to turn the unique duplicated row into zero, they all give the same displayed shape. A second finite enumeration splits into two odd-intersection triples with even intersections across them and reproduces all 48. Since m is even, column complements preserve the binary Gram. These enumerations do not use SAT or numerical linear algebra.

Finally restore colors. In any two first-triple columns j,k, the unique unlike-face rows are A_j and A_k. Equality of the color-specific complementary patterns requires these two rows to agree in color on both columns. Thus for each first-triple column j all A_i have a common color a_j. For the same reason the B_i have a common color b_k in each second-triple column k. Now use one first-triple column j and one second-triple column k. The 01 rows are the A_i with i≠j; the 10 rows are the B_l with l≠k. Their color-pair multisets must coincide, so every A_i with i≠j has second-triple color b_k at k. Choosing j≠i shows that all three A_i agree on the entire second triple of letters (colors and faces), forbidden. This rules out m=4.

## Complete model, not an exclusion of the whole shell

The [transition theorem](../transition-cuts/README.md) partitions the distant vertices of a six-prism shell into 20 triangles. The full model labels the vertices by 20 groups of three, fixes their triangle edges, and introduces optional edges only between groups. Inside each group the words are disjoint; outside a group, an edge must have exactly one common selected shell vertex. Each vertex needs one intergroup neighbor through each prism coordinate.

The model also enforces exact shell pair marginals and the two other strongly regular adjacency blocks. With the chosen root triangle and prismatic shell these conditions are necessary and sufficient. The representative first word is sound because independent face swaps, a permutation of the prism positions, and simultaneous color permutations act transitively on the balanced words, whether or not they are symmetries of a particular solution. Relabeling the anonymous triangles and their vertices is sound. For any feasible full assignment the program reconstructs the full 99×99 adjacency matrix and checks the exact SRG identity again.

On the bounded models, the complete system (297,871 variables) and the level-1 relaxation (67,771 variables, omitting the distant common-neighbor equations and the shell-to-distant equations) both returned UNKNOWN. These are not refutations. The antipodal theorem is independent of those solver calls.

```sh
python faceproof.py
PYTHONPATH=.. python solve_partition.py --time 72 --workers 4
PYTHONPATH=.. python solve_partition.py --time 54 --workers 3 --level 1
```
NumPy, SciPy and OR-Tools are needed only for the full/relaxed model. The exact asymmetry proof uses the Python standard library.
