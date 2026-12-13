# Exact spectral filters for Conway 99 triangle-shell search

This is a continuation of the triangle-shell formulation in the parent directory. The bounds and construction status are unchanged: no complete Conway graph, no excluded full shell type, and no new upper bound on the number of grids. The tests below are necessary conditions, not sufficient conditions. See Conway's original [problem statement](https://oeis.org/A248380/a248380.pdf) for context.

## Universal local tests

Let `A` be the adjacency matrix of a candidate SRG(99,14,1,2), and `A0` its principal block on the chosen triangle and its 36 shell vertices. The exact relation is `A² = 12I − A + 2J`. On the constant-orthogonal subspace the eigenvalues are 3 and −4. Thus both `W = 27I − 9A + J` and `P = 44I + 11A − 2J` are positive semidefinite. They are 63 and 77 times the orthogonal projectors onto the −4 and 3 eigenspaces, respectively, and vanish on the constant vector.

For either matrix, choose a maximal nonsingular principal block `M` of its restriction to `A0`. Verify `M` positive definite and the base rank by exact LDL and inverse multiplication. For a set of proposed distant vertices, let `Y` be its base cross block on those rows and `D` its distant principal block (with specified mutual edges). Its Schur complement `R = D − Yᵀ M⁻¹ Y` must be positive semidefinite. Base rows omitted from `M` must satisfy the exact cross-column range condition; the implementation checks this as well. A negative diagonal excludes the corresponding single support. A negative principal 2-by-2 determinant excludes a specified relation between two surviving supports, but does not by itself exclude either support. Higher-order minors can refute a whole proposed local neighborhood.

For a proposed center support `b`, its eight distant neighbors have supports `c₁,…,c₈` obeying `Σcᵢ = 2·1 − b − Hb`. Any two neighbors of the center share at most one shell vertex: they already share the center, and their total common-neighbor count is at most two. The same intersection bound holds between a neighbor and the center because they are adjacent. The full neighborhood of the center induces a matching, since each incident edge lies in exactly one triangle. A distant neighbor sharing a shell vertex with the center is paired with that shell vertex. All remaining distant neighbors must pair with each other, and each such pair has disjoint supports. For each pair, the shell-side common-neighbor counts contributed by the known edges must still obey the SRG caps; the C++ search enforces it, and Python validates the complete packet independently. For a checked packet, the local Schur block annihilates `(4,1,…,1)` for W and `(−3,1,…,1)` for P. These identities follow from `W(A+4I)=0` and `P(A−3I)=0` because all fourteen neighbors of the center are included in the partial graph.

## Exact results on the five fixed sample shells

| Sample | Before | W-diagonal rejects | After | Verified local stars | Exact spectral rejects among those stars |
|---|---:|---:|---:|---:|---:|
| Connected | 126,446 | 25,866 | 100,580 | 37 | 37 |
| One prism | 59,404 | 2,132 | 57,272 | 125 | 125 |
| Six prisms | 5,760 | 0 | 5,760 | 200 | 4 |
| Two equal large components | 47,120 | 345 | 46,775 | 37 | 37 |
| Two prisms | 35,752 | 148 | 35,604 | 87 | 86 |
| Total | 274,482 | 28,491 | 245,991 | 486 | 289 |

The first 200 center indices of each original pool were tried in the local search. A limit of 5,000 nodes per center produced 486 local packets, no exhaustive negatives and 514 unknown centers. Rejection of the saved packet does not rule out a different packet on the same center. The diagonal filter leaves at least the required number of candidate supports containing every shell pair, for each fixed sample. `pair-screen.log` counts directed prospective neighbor links removed by the exact W principal 2-by-2 test among the first 200 centers of each sample, after both endpoints pass diagonal tests and local adjacency constraints. These are counts of ruled-out links, not ruled-out vertices.

## Replay

From the parent shell-search directory run `python shell.py` to recreate its five inputs. Then enter this directory. Python requires NumPy and SymPy; the upstream generator uses SciPy. Set `OPENBLAS_NUM_THREADS=1` for repeatable resource use.

```sh
g++ -O3 -std=c++17 stars.cpp -o stars
python inputs.py
for input in *.txt; do ./stars 5000 200 < "$input" > "${input%.txt}.pilot"; done
python exact_diag.py
python pair_capacity.py
python exact_stars.py
python pair_screen.py
```

The packet search and PSD checks use exact integer or rational arithmetic. The diagonal and link decisions are not based on floating-point thresholds. For the separate bounded solver smoke test, create the filtered NPZ inputs with `python filtered_inputs.py`; then run `python ../search.py connected --seconds 48 --workers 2` with OR-Tools installed and this directory as the working directory. Timing and search outcomes are not treated as certificates.

The pair test removes 3,084,806 directed candidate links in this sample (1,532,239 on the connected shell), and does not by itself exhaust any of the sampled surviving centers. The connected simultaneous 60-support trial on the filtered pool of 100,580 supports stopped at 48 seconds with UNKNOWN. These are separate results: the local 2-by-2 link counts are not yet integrated in that trial.
