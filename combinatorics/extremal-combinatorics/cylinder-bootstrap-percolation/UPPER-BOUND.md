# Three-neighbour bootstrap percolation on cylinders: a global one-cell gap

Notation: let f(m,n) be the minimum number of seeds on C_m □ P_n, m ≥ 3, at threshold 3. This continues Bushaw and Clifton, arXiv:2608.06133v2, Question 3.2, and the preceding rotation dossier (commit f2af2ee0de802c26866f30e9097148878843964f in InfinitySpeed/mathematical-results, Open-Problems/2026-12-13/0200-utc-cylinder-bootstrap-percolation).

Write L = ceil((m(n+1)+2[m odd])/3). New results:

1. For m ≥ 5 and n ≥ 4, L ≤ f(m,n) ≤ L + [m even, n odd, 3 divides m(n+1)]. In particular the entire odd-circumference regime and the entire even-length regime are exact (the known small circumferences 3 and 4 have their own formulas).
2. At lengths 6, 7, 9 and 11 every circumference is exact. At length 6 use L. At length 7 use L+[6 divides m]. At length 9 use L+[m≡6 mod 12] for m≥5. At length 11 use L+[m even and 8 does not divide m] for m≥5. For m=3,4 always use the known separate formulas below.
3. At circumference 12 and therefore its multiples, the unrounded counting bound is attained for every length n≡1 mod 4, n≥5 (and for all even lengths). At circumference 12 exactly, an odd length n≥5 with n≡3 mod 4 needs one extra seed.

The literal small formulas for all m are f(m,1)=m, f(m,2)=m+[m odd], f(m,3)=ceil(3m/2), f(m,4)=L, f(m,5)=2m+[4 does not divide m]. The circumference-3 formula is n+2 for n≥2; the circumference-4 formula is floor(3n/2)+1+[n=3] for n≥2. The preceding dossier proves these formulas. The general remaining even-circumference/odd-length zero-defect decision is not solved here.

## Proof

The complement U of a seed set percolates exactly when its induced graph is a forest and each component meets the boundary in at most one vertex (such a vertex is a mark). Any cycle or path between two distinct marks is permanently stable. A tree with at most one mark can be removed leaf-first, keeping its possible mark until it is isolated. Equivalently, join every mark to a common additional root: the resulting augmented graph must be a forest. If c0 is the number of unmarked components and e is the number of seed-seed edges, incidence counting gives
    3|S| = m(n+1) + e + c0.
For m odd, both rims must each contain a seed-seed edge because their healthy vertices form an independent set. This proves L.

### Width pumping at constant defect

Use row masks with 1 for an initially healthy cell. The six-column block is a path across columns, not wrapped on itself. For even n its row word is
    42, (23,58)^((n−2)/2), 21.
For odd n≥5 the word is
    42,21,63,42,(23,58)^((n−5)/2),21.
Each has 2(n+1) seeds. On an even length, its left/right columns alternate in opposite phases. Each of the two consecutive triples of columns consists of a middle vertical path reaching one end with alternating branch leaves in its outside columns, and isolated marked cells on the opposite end. There are no healthy-healthy edges between the triples. All components thus have exactly one mark. At any old seam with these two complementary columns, insert the six new columns in the phase shown. Neither new interface has a healthy-healthy edge, so percolation is preserved.

For odd n≥5 the two edge columns alternate in opposite phases except for index 2 (zero-based), where both are healthy and the phases exchange. The row word above has one unmarked component joining exactly these two ports. To check it, the full third row connects the isolated healthy cells in rows 1 and 3. Rows 0 and 1 are disjoint. Below row 3, the first triple's middle column is healthy through row n−2, growing that same component by a vertical path and leaves, and stops before the last row. The second triple's middle column is not healthy in row 3, and its lower path and leaves are rooted in the last row. All surviving isolated cells outside these components are marks; other than the full third row, no healthy edges join the triples. This also covers n=5 by an empty repeated part. Inserting in a seam matching the two edge columns replaces its single healthy-healthy edge by a path with tree branches and adds disjoint rooted trees. It preserves the forest criterion. In both cases each insertion adds exactly six columns and 2(n+1) seeds, without changing the defect 3|S|−m(n+1). The chosen seam persists, allowing arbitrary iteration.

### Finite strip certificates for the base widths

In a prefix, the occupied frontier mask and its connectivity partition, including its part containing the common root, encode every future possibility. At each step add the forced horizontal, vertical and, when allowed, wrap edges; reject cycles. Count seed edges immediately and count a rootless component once it disappears from the frontier. For a state keep just its minimum nonnegative accrued defect. No negative charge is possible, so a cutoff of 4 is safe for proving witnesses with defects at most 4. The last row is marked, and any remaining rootless component is charged then. The phase of the seam constraint is part of the state vector's repetition key. For the odd seam the exceptional third row has a wrap edge only there; repetition is tested only once that row is in the past. Thus a repeated complete vector gives the same finished defects for all subsequent row indices at that period. Multiples of each certificate period preserve the right-hand side of the theorem.

The bases for width residues modulo six are 6,13,8,9,10,11, respectively for residues 0,1,2,3,4,5. Their constrained transfers certify the upper bound for every allowed length. Pump by the matching block to reach all greater widths in the same residue; smaller leftover circumferences 5 and 7 use the preceding dossier. The verifier checks a sample of the generated seams independently by executing the original infection rule after one, two, and three splices.

### Exact odd fixed lengths and the circumference-12 lift

For a fixed length sweep around the circumference, retaining *both* the first and most recent columns with their common-root partition, then add all last-to-first wrap edges at closure. This is exhaustive: every mask is considered, choices are rejected only by permanent cycles or irreversible defect already above the cap, and components are charged exactly once when forgotten. Two identical complete cost vectors give identical values at all later indices separated by their distance. With cap 5, length 7 has defect exactly 3(L+[6 divides m])−8m; length 6 outputs the lower bound. With cap 0 the solver decides precisely which widths have zero defect. At lengths 9 and 11 the accepted widths are exactly multiples of 12 and 8, respectively. All other even widths with an integer edge bound need one additional seed by the upper bound; odd widths already attain L. The full row solver at circumference 12 and cap 0 gives the even lengths and n≡1 mod 4 as its exact accepting lengths. A cyclic cover lifts every witness at circumference 12 to each multiple, preserving percolation and the counting bound.

Run python3 verify.py with GCC and Python 3 (assertions enabled). It compiles the integer-only strip and ring checkers, checks their exact repeated vectors and reported defects against the formulas, and independently tests the strip witnesses via synchronous infection and literal seam splicing. The caps apply to the mathematical defect, not runtime. All claims concern the deterministic combinatorial process.
