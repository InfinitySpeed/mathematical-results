# Reproduction results

The three independent finite screening programs ran successfully with Node.js. The general theorems are proved symbolically in the accompanying documents.

- Signed-shift criterion: 321,331 nonempty subsets of cyclic groups of order up to 16 and selected products of cyclic groups of order up to 16.
- Prime-index classification: 12,319,731 slope/subset combinations for p in {2,3,5,7,11,13,17,19}; exact axis-profile predictions agree in every case. The surviving patterns also passed direct enumeration of complete lattice shells through squared radius 8p². The p=5 count of 20 nonhomogeneous slope/subset pairs represents the single isometry class.
- Rectangular permutation classification: 4,037,913 permutations normalized by sigma(0)=0, periods 2 through 11. Counts after restoring the n choices of starting value:

| n | Uniform | Homogeneous |
|---:|---:|---:|
| 2 | 2 | 2 |
| 3 | 6 | 6 |
| 4 | 24 | 24 |
| 5 | 20 | 20 |
| 6 | 36 | 36 |
| 7 | 42 | 42 |
| 8 | 192 | 64 |
| 9 | 54 | 54 |
| 10 | 200 | 200 |
| 11 | 110 | 110 |

The rectangular verification uses exact residue arithmetic and the coordinate sign-shell characterization; no floating-point comparison of lengths is required. Isometry claims for the nonhomogeneous families follow from the mathematical proofs, not a numerically guessed isometry group.
