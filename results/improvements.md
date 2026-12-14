# Bound and benchmark improvements

[← Results catalogue](README.md)

Values below compare the **same scope or instance**. If the competing value is a pinned publication rather than a live leaderboard, the comparison does not imply a current world record. See [externally recorded entries](records.md) for accepted public benchmarks.

## Mathematical bounds

| Dossier | Comparison | Limit of the claim |
| :--- | :--- | :--- |
| [Abelian quadratic saturation](../Open-Problems/2026-12-14/0700-utc-abelian-quadratic-saturation/BOUND-20.md) | Sufficient alphabet: **1,025 → 66 → 20 letters** | The minimum alphabet is unknown; quadratic growth is uniform over all windows. |
| [Conway 99](../graph-theory/extremal-graphs/conway-99/BOUND-111.md) | Maximum number of rook grids: **120 → 112 → 111** | Graph existence and attainability remain open. |
| [Binary non-overlapping codes](../combinatorics/codes-and-testing/binary-non-overlapping-codes/) | At length 30, upper bound **13,390,727 → 8,966,400**, about 33% tighter | The published lower bound is not changed; not a new optimum. |
| [Euclidean colouring, dimension 10](../graph-theory/colouring/euclidean-10-colouring/) | Certified upper bound **45,619 → 21,609** | Seed construction credited in the dossier; no optimality. |
| [Zarankiewicz 21 × 24](../graph-theory/extremal-graphs/zarankiewicz/21x24/) | Avoiding all-ones 3 × 3 submatrices: construction **210 → 212** ones | Upper bound **216** unchanged. |
| [Order-10 Latin determinant](../Open-Problems/2026-12-14/1000-utc-latin-determinant-order10/) | Upper bound **37,160,294,985 → 37,141,975,365** | The maximum itself is not determined. |
| [Unit distances in the plane](../geometry/discrete-geometry/unit-distance/) | With 27, 28, 29 and 30 points: upper bounds **85 → 84**, **91 → 89**, **97 → 95**, **103 → 101** | The finite cases and source assumptions are stated; the general asymptotic exponent is not improved. |
| [Abelian quadratically saturated words](../Open-Problems/2026-12-14/0700-utc-abelian-quadratic-saturation/) | Sufficient alphabet size **1,025 → 66** | The minimum is unknown. |
| [Binary orientable sequences](../combinatorics/codes-and-testing/binary-orientable-sequences/) | At order 21, published construction **1,037,322 → 1,038,614**, with a matching upper certificate | At other orders, distinguish published rows from internal extensions; see dossier. |

## Checked candidates and internal improvements

| Dossier | Result | Status |
| :--- | :--- | :--- |
| [Packomania](../geometry/packing/packomania/) | **30** improved packings against pinned comparators in two benchmark families | Exact geometric checks; submitted, no external acceptance asserted. |
| [Preemptive job shop](../optimization/scheduling/preemptive-job-shop/) | SWV08 **1,751 → 1,716**; SWV09 **1,655 → 1,639**; SWV10 **1,743 → 1,714** | Checked feasible solutions; no public acceptance asserted. |
| [EPFL integer square root](../optimization/logic-synthesis/epfl-sqrt/) | Public candidate **2,046 → 2,044 LUT-6 cells** | Exact equivalence; not a merged size result or a depth record. |
| [Covering code K9(8,5)](../combinatorics/codes-and-testing/covering-code/) | **117 → 113** codewords | Internal comparator; exhaustive verification, no public record claim. |

[Full numerical comparisons and historical catalogue](reference-catalogue.md)
