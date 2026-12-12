# A rational matrix multiplication construction with 11,570 products

Let R(a,b,c) denote bilinear rank for multiplying an a-by-b matrix by a b-by-c matrix over Q.

R(24,30,31) <= R(24,30,24) + R(24,30,7)
           =  R(24,24,30) + R(7,24,30)
          <=  R(24,24,24) + R(24,24,6) + 3042
          <=  6488 + (40 * 51) + 3042
           =  11570.

The inequalities use, in order, splitting the output columns at 24, permutation of tensor axes, splitting the output of the 24×24×30 subproblem at 24, and the Kronecker product of the 3×6×3 and 8×4×2 leaves (permutations of 3×3×6 and 2×4×8). The construction is over the rationals, not over arbitrary rings or in characteristic two. It does not imply a measured wall-clock speedup, and it does not determine the rank exactly.

Leaf sources:
- Rank 40: https://fmm.univ-lille.fr/3x3x6_tensor.mpl.bz2
- Rank 51: https://fmm.univ-lille.fr/2x4x8_tensor.mpl.bz2
- Rank 6488: Khoruzhii et al., https://github.com/khoruzhii/lita/blob/master/schemes/24x24x24_r6488.npz
- Rank 3042: Zortex, https://zortex.me/static/research/fmm-certificates/files/schemes_all_438/RECORD_7x24x30_m3042_Z.json.gz

Reproduce the exact leaf checks:
    python small11570.py RECORD_7x24x30_m3042_Z.json.gz
    python lita_verify.py

The second check uses NumPy one-thread float64 GEMM as exact integer arithmetic: every input is an integer residue or the exact product of integer residues reduced modulo p; every partial sum of scaled products is at most 6488(p-1)^2 < 2^53. Products, sums and fused multiply-adds are exact. Three distinct primes have product larger than the rigorous bound on each rational coefficient difference after clearing denominators. Verifying every coefficient modulo each prime is therefore sufficient for exact equality over Q.

For replay, save the two Lille leaves under the basenames in their URLs,
the Khoruzhii leaf as `lita6488.npz` (use GitHub's raw file), and the Zortex
leaf under its URL basename. These third-party data files are not vendored.

The companion script `python3 verify-3612.py` downloads two checksum-pinned
leaves and verifies a 3,612-product integer construction for the
13×18×26 shape, by a column cut of 24+2. Its exact full tensor check covers
18,198,922 contributions. These are checkable upper bounds; neither
novelty, optimality, nor a runtime gain is asserted here.
