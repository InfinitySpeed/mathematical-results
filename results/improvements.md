# Bound and benchmark improvements

[← Results catalogue](README.md)

Values below compare the **same scope or instance**. If the competing value is a pinned publication rather than a live leaderboard, the comparison does not imply a current world record. See [externally recorded entries](records.md) for accepted public benchmarks.

## Mathematical bounds

| Dossier | Comparison | Limit of the claim |
| :--- | :--- | :--- |
| [Alternating Tverberg](../Open-Problems/2026-12-27/alternating-tverberg-linear-bound/) | O(dr min(d,r)) → O(dr), jointly in d and r. | Question 3; constant not claimed optimal. |
| [Exact hyperplane covers](../Open-Problems/2026-12-27/exact-hyperplane-cover/) | Asymptotic coefficient 2000 → <24.638. | Asymptotic comparison; optimum open. |
| [Kneser pebbling](../Open-Problems/2026-12-27/kneser-pebbling/) | Uniform asymptotic ratio one, with sublinear error on odd graphs. | Exact Class 0 conjecture open. |
| [Nowhere-zero group sum coloring](../preprints/nowhere-zero-group-sum-colorings/) | Planar upper bound **140 → 8**, relative to Anholcer–Cichacz–Przybyło (2019), Cor. 3.12; proves Conjecture 4.3. | Same group-labeling model; no optimality or external acceptance claim. |
| [Abelian quadratic saturation](../Open-Problems/2026-12-14/0700-utc-abelian-quadratic-saturation/BOUND-20.md) | Sufficient alphabet: **1,025 → 66 → 20 letters** | The minimum alphabet is unknown; quadratic growth is uniform over all windows. |
| [Binary non-overlapping codes](../combinatorics/codes-and-testing/binary-non-overlapping-codes/) | At length 30, upper bound **13,390,727 → 8,966,400**, about 33% tighter | The published lower bound is not changed; not a new optimum. |
| [Euclidean colouring, dimension 10](../graph-theory/colouring/euclidean-10-colouring/) | Exact certificate for the [original authors’ public 21,609-color candidate](https://github.com/ivaleo/Chromatic), versus their earlier rigorous 45,619 | New certification of that candidate, not discovery of the number or seed; no optimality. |
| [Zarankiewicz 21 × 24](../graph-theory/extremal-graphs/zarankiewicz/21x24/) | Avoiding all-ones 3 × 3 submatrices: construction **210 → 212** ones | Upper bound **216** unchanged. |
| [Order-10 Latin determinant](../Open-Problems/2026-12-14/1000-utc-latin-determinant-order10/) | Upper bound **37,160,294,985 → 37,141,975,365** | The maximum itself is not determined. |
| [Unit distances in the plane](../geometry/discrete-geometry/unit-distance/) | With 27, 28, 29 and 30 points: upper bounds **85 → 84**, **91 → 89**, **97 → 95**, **103 → 101** | The finite cases and source assumptions are stated; the general asymptotic exponent is not improved. |
| [Binary orientable sequences](../combinatorics/codes-and-testing/binary-orientable-sequences/) | At order 21, published construction **1,037,322 → 1,038,614**, with a matching upper certificate | At other orders, distinguish published rows from internal extensions; see dossier. |

| [Binary constant-weight code A(30,14,12)](../combinatorics/codes-and-testing/constant-weight-a30-14-12/) | **36 → 39** relative to Brouwer’s table; independently checked public construction 37. | Explicit 39-word construction; submitted to the table maintainer, acceptance pending. |

## Checked candidates and internal improvements

| Dossier | Result | Status |
| :--- | :--- | :--- |
| [Packomania](../geometry/packing/packomania/) | **30** improved packings against pinned comparators in two benchmark families | Exact geometric checks; submitted, no external acceptance asserted. |
| [EPFL integer square root](../optimization/logic-synthesis/epfl-sqrt/) | Public candidate **2,046 → 2,044 LUT-6 cells** | Exact equivalence; not a merged size result or a depth record. |
| [Covering code K9(8,5)](../combinatorics/codes-and-testing/covering-code/) | **117 → 113** codewords | Internal comparator; exhaustive verification, no public record claim. |

## Historical and non-comparable results

- [Conway 99](../graph-theory/extremal-graphs/conway-99/BOUND-111.md): our bound 111 is weaker than the same-statistic bound 104 in [Davis's public draft and code](https://github.com/1337isnot1337/conway-99/pull/3), which we have not independently replayed. Keep the 111 proof as a historical comparator, not a current public improvement.
- [Preemptive job shop](../optimization/scheduling/preemptive-job-shop/): 1,716, 1,639 and 1,714 are feasible with preemption. The cited [1,751, 1,655 and 1,743](https://github.com/ScheduleOpt/benchmarks/blob/main/jobshop/README.md) are nonpreemptive. The comparison is not an improvement against a like-for-like benchmark.

[Full numerical comparisons and historical catalogue](reference-catalogue.md)


## December 22–23 audited comparisons

- [Davenport–Schinzel construction](../Open-Problems/2026-12-22/1430-utc-large-order-davenport-schinzel/): leading-constant construction for polylogarithmic order rather than the earlier square-root regime.
- [Crossing-free partitions](../Open-Problems/2026-12-22/1630-utc-crossing-free-linear-lift/): linear-size construction rather than exponential-size in dimension.
- [Shortest binary palindromic witness](../Open-Problems/2026-12-23/0000-utc-palindromic-sharp-witnesses/): 9n−7 to optimal 9n−12 for n≥7.
- [Quinary code A₅(11,9)](../combinatorics/codes-and-testing/quinary-a5-11-9/): 25 → 27 explicit codewords; curator acceptance pending.
