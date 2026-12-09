# QAPLIB tai256c: exact lower bound 44,738,918

Improves the prior 44,732,270 certificate with an exhaustive second split of that certificate's orthogonal-independence branch. Public feasible upper bound remains 44,759,294. At optimum, (i) no two selected vertices are orthogonal neighbors and (ii) every 2×2 square contains at least one selected vertex. Not a proof of optimality.

## Three disjoint cases

1. Some orthogonal edge is occupied at both ends. See `ORIGINAL-METHOD.md` within the archive for the half-integer (g(1,0)) derivation. The exact lower bound is 44,759,610.
2. There are no occupied orthogonal edges, but a 2×2 square is empty. Every 2×2 square contains 0, 1, or 2 selected positions. Write n_j for the number of squares of occupancy j. Then n_0+n_1+n_2=256 and n_1+2n_2=4·92=368, so n_2=112+n_0. Each doubly occupied square contains exactly one diagonal pair, and every occupied diagonal pair belongs to exactly one 2×2 square. Therefore the sum of the two directional pair counts G(1,1)+G(1,-1) is n_2. The dihedral average is g(1,1)=n_2/2=56+n_0/2. If any square is empty, g(1,1)≥56.5. The independent-pattern LP with shapes 4×4, 5×3, and 6×3 and the latter constraint verifies exact lower bound 44,763,546.
3. No orthogonally adjacent vertices and no empty 2×2 square. Then g(1,1)=56. Enumerate legal patch words of sizes 4×4, 5×3, 6×3, 5×4, 6×4, 5×5, 6×5, and 7×4. A row is any binary mask with no adjacent ones. Successive rows must be disjoint for vertical independence, and their union must hit every consecutive two-column interval (no empty 2×2). Therefore this transfer enumeration exactly covers all admissible local patterns. Projection identities are grouped across shared subpatches using the union of their observed binary occupancy keys, and missing keys correctly have mass zero. The resulting rational LP verifies 44,738,917.59940498..., hence even integer cost at least 44,738,918.

The minimum of the three exact bounds proves the unconditional result. Both of the first two branch bounds exceed the independently checked feasible incumbent, giving the two structural assertions for every global optimum. See `ORIGINAL-METHOD.md` within the archive for the kernel, averaging, rational Fourier inequalities, integer-moment cuts, and exact residual-corrected dual proof. The first QAP matrix statically selects 92 locations, the second is symmetric with zero diagonal, so the ordered-pair objective is even.

## Replay

Extract the [certificate archive](../results/optimization/assignment/quadratic-assignment/tai256c-branch-proof-v2.zip), SHA-256 `832b5b36dc85686d40c758db4766e8f59804d3ab2b50abf3400f6502b2955d22`. It contains no third-party benchmark files. Place the instance and solution referenced in the [previous proof](../results/optimization/assignment/quadratic-assignment/BRANCH-PROOF.md) into that directory as `tai256c.dat` and `tai256c.sln`. Then run `sh replay.sh` after installing NumPy and SciPy. It verifies the public feasible solution, then all three branch duals without invoking a numerical optimizer.

Research and verification were AI-assisted. This is a new lower bound on the same instance and does not claim independent catalogue acceptance.
