# Result catalogue

[Repository home](../README.md) · [Verification guide](verification.md) · [Public comparisons](public-comparisons.md)

The comparisons below are to the references identified in the linked dossiers. Results at different sizes are different **instances**, not different problems. An older version of the same result is not counted again. Reports of submissions are not claims of external acceptance.

## Geometry and packing

| Dossier | Comparison or exact statement | What it establishes |
|---|---|---|
| [Planar unit distances at 27–30 points](../results/geometry/discrete-geometry/unit-distance/finite-27-to-30.md) | Upper bounds **85/91/97/103 → 84/89/95/101**. | Finite deductions using the cited computer-assisted upper bound at 24 points. Not an asymptotic result. |
| [Planar unit distances: finite crossing and sampling bounds](../results/geometry/discrete-geometry/unit-distance/finite-exact-sampling/README.md) | Upper bounds **168, 230, 603, 1607, 5841** at 40, 50, 100, 200 and 500 points. | Exact vertex sampling improves on applying the same newer published crossing inequalities directly; also supersedes parts of the old 31–51 table. |
| [Planar unit distances: explicit coefficient](../results/geometry/discrete-geometry/unit-distance/crossing-constant/README.md) | Every n: coefficient **<1.896806** on n^(4/3), or **<1.876245** using Uyar's preprint inputs. | Combines newer crossing bounds; no change to the best exponent. |
| [Heilbronn: 93–97 points in a disk](../results/geometry/discrete-geometry/heilbronn/disk-93-to-95/README.md) | Certified minimum triangle areas **≥0.00068068765**, **≥0.00067885914**, and **≥0.00067838803** at 93–95 points, with improvements also at 96 and 97. | Five feasible constructions [merged into the public catalogue](https://github.com/tejstead/heilbronn-site/pull/403); not optima. |
| [Packomania](../results/geometry/packing/packomania/README.md) · [all 30 scores](../results/geometry/packing/packomania/scores.csv) | 28 sphere instances and 2 circle instances. Relative occupancy: 98 spheres **+0.5075%** in volume; 114 circles **+0.1248%** and 103 circles **+0.0778%** in area. | Feasible coordinates checked with exact integers. Archive sent to Packomania; acceptance not established here. |
| [Heilbronn, 36 points](../results/geometry/discrete-geometry/heilbronn/heilbronn36.md) | Upper bound **0.02 → 0.013737**, compared with the cited Leaps in Bounds entry. | Bounds the smallest triangle area that can be guaranteed by a 36-point arrangement in a square. Not an optimum or a result about the 3D version. |
| [No isosceles triples in a grid](../results/geometry/discrete-geometry/no-isosceles/note.md) | **36 → 38** points on a 22-by-22 grid, versus the cited table. | Explicit lower bound checked on all 8,436 triples, including the dossier’s collinearity condition. |
| [Squares in lattice disk cuts](../results/geometry/discrete-geometry/lattice-squares/note.md) | Replays OEIS A348469 through n=100 and computes n=101–200; endpoints **905** and **3,587**. | Extension of the sequence under its lattice-disk definition, not an unrestricted planar maximum. |

## Optimization and logic synthesis

| Dossier | Comparison or exact statement | What it establishes |
|---|---|---|
| [ORTEC2022](../results/optimization/routing/ortec2022-vrptw/README.md) · [13 comparisons](../results/reference/RECORDS-20.md#results) | All 13 reported MonoCost values are [published as incumbent-verified by MAMUT](https://github.com/ANR-MAMUT/MAMUT-routing-Ortec2022/blob/main/CHANGELOG.md#2026-12-09), credited to InfinitySpeed. Example: the curated instance **198,614 → 197,058**. | Includes one explicitly identified corrected-window variant. Feasible best-known routes, not optima or measured road savings. |
| [CVRPLib XTW-n280](../results/optimization/routing/cvrplib-xtw-n280/README.md) | [Official best-known value: **42,839** with 17 routes](https://galgos.inf.puc-rio.br/cvrplib/en/bounds/774). | The repository stores the earlier **42,966** witness, not the current best-known route file. No optimum is claimed. |
| [Poryos Lyon](../results/optimization/routing/poryos2026-lyon/README.md) and [San Francisco](../results/optimization/routing/poryos2026-san-francisco/README.md) | Lyon **256,769.316 → 256,760.567 m**; San Francisco **1,201,661.182 → 1,201,363.051 m**. | [Published by the benchmark maintainers as best-known solutions](https://github.com/ANR-MAMUT/MAMUT-routing-Poryos2026/issues/3#issuecomment-7472431049), with 35 and 76 routes respectively. The objective uses straight-line distances, not driving distances. |
| [Preemptive job shop, SWV08–10](../results/reference/RESULTS-14-VERIFIED.md#preemptive-job-shop-scheduling) | SWV08 **1,751 → 1,716**; SWV09 **1,655 → 1,639**; SWV10 **1,743 → 1,714**. | Feasible schedules checked against the instance constraints; sent to the corresponding author, with no benchmark acceptance asserted. |
| [Quadratic assignment, tai256c](../results/optimization/assignment/quadratic-assignment/TAI256C-RESULTS.md) | Certified lower bound **44,738,918 → 44,749,290**. The cited feasible upper bound is **44,759,294**, leaving **10,004** between them. | Exact lower bound; no new feasible permutation or proof of optimality. |
| [EPFL integer square root](../results/optimization/logic-synthesis/epfl-sqrt/) | **2,044 LUT-6 / 1,971 levels** in the [size-track submission](https://github.com/lsils/benchmarks/pull/112). | Exact equivalence checked. Listed in the [unofficial tracker](https://github.com/lsils/benchmarks/issues/90); not merged in the official table. Not a depth-track result. |

## Designs, codes and testing

| Dossier | Comparison or exact statement | What it establishes |
|---|---|---|
| [Binary orientable sequences: order 21](../results/combinatorics/codes-and-testing/binary-orientable-sequences/order-21/) | Previously published construction **1,037,322**; exact maximum **1,038,614**. | Explicit witness and two integer upper certificates; specialist review pending. Orders 17 and 18 are independent verifications, not new records. |
| [Binary orientable sequences: order 22](../results/combinatorics/codes-and-testing/binary-orientable-sequences/order-22/) | Earlier published construction **2,084,626**; exact maximum **2,086,042**. | Explicit witness and independently checked integer upper certificate. No external acceptance claimed. |
| [Binary orientable sequences: order 23](../results/combinatorics/codes-and-testing/binary-orientable-sequences/order-23/) | Earlier published construction **4,169,792**; exact maximum **4,172,220**. | Explicit witness and independently checked integer upper certificate. No external acceptance claimed. |
| [Binary orientable sequences: order 24](../results/combinatorics/codes-and-testing/binary-orientable-sequences/order-24/) | Earlier published construction **8,361,474**; exact maximum **8,364,461**. | Explicit witness and independently checked integer upper certificate. No external acceptance claimed. |
| [Binary orientable sequences: order 25](../results/combinatorics/codes-and-testing/binary-orientable-sequences/order-25/) | Earlier published construction **16,723,980**; exact maximum **16,729,014**. | Explicit witness and independently checked integer upper certificate. No external acceptance claimed. |
| [Binary orientable sequences: order 26](../results/combinatorics/codes-and-testing/binary-orientable-sequences/order-26/) | Earlier published construction **33,496,470**; exact maximum **33,501,736**. | Explicit witness and independently checked integer upper certificate. No external acceptance claimed. |
| [Binary orientable sequences: order 27](../results/combinatorics/codes-and-testing/binary-orientable-sequences/order-27/) | Exact maximum **67,003,746**. | Replayed construction and exact upper proof. |
| [Binary orientable sequences: order 28](../results/combinatorics/codes-and-testing/binary-orientable-sequences/order-28/) | Exact maximum **134,104,292**. | Replayed construction and exact upper proof. |
| [Binary orientable sequences: order 29](../results/combinatorics/codes-and-testing/binary-orientable-sequences/order-29/) | Exact maximum **268,208,744**. | Replayed construction and exact upper proof. |
| [Binary orientable sequences: order 30](../results/combinatorics/codes-and-testing/binary-orientable-sequences/order-30/) | Exact maximum **536,626,864**. | Replayed construction and exact upper proof. |
| [Binary orientable sequences: order 31](../results/combinatorics/codes-and-testing/binary-orientable-sequences/order-31/) | Exact maximum **1,073,254,294**. | Replayed construction and exact upper proof. |
| [Binary orientable sequences: order 32](../results/combinatorics/codes-and-testing/binary-orientable-sequences/order-32/) | Exact maximum **2,146,962,967**. | Replayed construction and exact upper proof. |
| [Binary orientable sequences: order 33](../results/combinatorics/codes-and-testing/binary-orientable-sequences/order-33/) | Exact maximum **4,293,926,168**. | Replayed construction and exact upper proof. |
| [Binary orientable sequences: order 34](../results/combinatorics/codes-and-testing/binary-orientable-sequences/order-34/) | Exact maximum **8,588,825,508**. | Replayed construction and exact upper proof. |
| [Binary orientable sequences: order 35](../results/combinatorics/codes-and-testing/binary-orientable-sequences/order-35/) | Exact maximum **17,177,652,102**. | Replayed construction and two exact upper certificates. |
| [Binary orientable sequences: order 36](../results/combinatorics/codes-and-testing/binary-orientable-sequences/order-36/) | Exact maximum **34,357,388,844**. | Integer upper certificate and independently checked connected witness. |
| [Binary orientable sequences: order 37](../results/combinatorics/codes-and-testing/binary-orientable-sequences/order-37/) | Exact maximum **68,714,778,136**. | Integer upper certificate and independently checked connected witness. |
| [Binary orientable sequences: order 38](../results/combinatorics/codes-and-testing/binary-orientable-sequences/order-38/) | Exact maximum **137,433,986,454**. | Integer upper certificate and independently checked connected witness. |
| [Binary orientable sequences: order 39](../results/combinatorics/codes-and-testing/binary-orientable-sequences/order-39/) | Exact maximum **274,867,975,284**. | Integer upper certificate and independently checked connected witness. |
| [Zarankiewicz 21 × 24](../results/graphs/extremal-graphs/zarankiewicz/21x24/README.md) | Lower bound **210 → 212** ones with no all-ones 3 × 3 submatrix. | Exact construction; the cited upper bound is 216. |
| [Eleven covering designs](../results/reference/RESULTS-14-VERIFIED.md#covering-designs) | Eleven block-count comparisons; example: C(89,21,6), **47,017 → 42,606** (−9.38%). | Each construction covers every required subset. The dossier does not claim registration or optimality. |
| [Covering design C(46,10,3)](../results/combinatorics/designs/covering-designs/c46-k10-t3-174.md) | **177** in the cited public comparison; **175** in the earlier repository version; **174** in the current certificate. | A 174-block upper bound, not an exact minimum. |
| [Covering code K₉(8,5)](../results/combinatorics/codes-and-testing/covering-code/k9-8-5-113.md) | **117 → 113** codewords, compared with the previous certificate in this repository. | Exhaustive coverage check for length-eight words on a nine-symbol alphabet. |
| [Binary covering array](https://github.com/chrispbsmolen/ca-tools/pull/177) | **1,245 → 1,088 rows** (−12.61%) for strength 8 on 16 binary columns. | [Exhaustively checked and added to the ca-tools table](https://github.com/chrispbsmolen/ca-tools/pull/177#issuecomment-7464548352). The previous table comparison came from deleting one column from a 17-column array; no optimum is claimed. |
| [Group testing](../results/combinatorics/codes-and-testing/group-testing/bound-92873.md) | Leading coefficient **0.92865 → 0.92873** in the documented lower-bound refinements, with explicit linear terms. | A finite lower bound in the specified nontrivial disjunct-matrix setting, not a general optimal test count. |
| [Social Golfer](../results/combinatorics/designs/social-golfer/note.md) | **9 → 10** rounds for 45 players; **11 → 12** for 66, versus the cited table. | Explicit schedules with no repeated pair; both exact optima remain unsettled in the dossier. |
| [Symmetric configuration 75₉](../results/combinatorics/designs/configuration-75-9/README.md) | Eight unresolved profiles in the cited work reduce to one; **38** candidate base designs remain. | Necessary conditions only. Existence is not settled. |
| [Density Hales–Jewett](../results/combinatorics/ramsey-theory/density-hales-jewett/note.md) | Exact replay of the previously published **183** for the four-symbol, four-dimensional case. | Independent verification, **not** a new value or a general theorem. |

## Graphs and discrete structures

| Dossier | Comparison or exact statement | What it establishes |
|---|---|---|
| [Erdős–Gyárfás: degree and edge limits](../results/graphs/extremal-graphs/erdos-gyarfas/degree-refinement-5-over-13.md) · [edge bound and code](../results/graphs/extremal-graphs/erdos-gyarfas/density/README.md) | Degree cap **5/13** of the other vertices in any counterexample; [stronger degree cap **3/8**](../results/graphs/extremal-graphs/erdos-gyarfas/degree-refinement-3-over-8.md) for a smallest-order, smallest-size counterexample. Edge cap there: **2n−10**. | Analytic degree proofs and two exhaustive edge-bound implementations; neither settles the conjecture. |
| [Euclidean graph colouring](../results/graphs/colouring/euclidean-10-colouring/README.md) | Dimension 10: **45,619 → 21,609** colours. Dimension 11: **177,147 → 144,060**. | Certifies upper bounds using numerical seeds credited to Ivanov and Glushkova; no optimum claimed. |
| [Cubic domination](../results/graphs/graph-invariants/cubic-domination/theorem.md) | Family on **60k** vertices with induced-cycle vertex count **36k** and domination number **37k**. | Exact values for the constructed family and a linearly growing separation. |
| [Dichromatic graphs](../results/graphs/colouring/dichromatic/digraph-note.md) | Explicit witness with **92 vertices and 314 arcs** and dichromatic number 3 in the specified class. | Checker verifies graph constraints and the colouring result. No minimum order is claimed. |
| [Bilu–Linial signings](../results/graphs/graph-invariants/bilu-linial/bilu-linial.md) | Explicit order bounds in all degrees **d ≥ 3**; cubic example about **16.7% smaller** than the cited explicit construction. | Quantitative improvement to a known refutation, not the original refutation. |
| [Szeged–Wiener equality](../results/graphs/graph-invariants/szeged-equality/equality.md) | Two equality families for **n ≥ 11** in the stated clique-size regime. | Partial classification for clique number at least n−3, not the unrestricted classification. |
| [Hadwiger–Nelson: finite six-colourability](../results/geometry/discrete-geometry/hadwiger-nelson/finite-six-colourability/README.md) | Six colours suffice up to **245,592 edges** (superseding the 245,590 checkpoint) or **10,700 vertices**. With stronger structural inputs from a preprint, the vertex threshold is **10,706**. | Finite guarantees only; exact replay and dependencies included. |

## Algebra, analysis and number theory

| Dossier | Comparison or exact statement | What it establishes |
|---|---|---|
| [Truncated multiplication](../results/algebra-and-number-theory/algebra/polynomial-rank/truncated-rank.md) · [five inputs over GF(4)](../results/algebra-and-number-theory/algebra/polynomial-rank/gf4-rank-note.md) | Field-sensitive lower bounds; exact one-step rank **15** in the specified GF(4) case. | Results about the stated rank model, not unrestricted multiplication circuits. |
| [Hadamard order 2676](../results/algebra-and-number-theory/algebra/hadamard-2676/README.md) | Rigidity and block-lift restrictions for specified constructions. | Does not prove or disprove existence at order 2676. |
| [Arithmetic circuits on grids](../results/algebra-and-number-theory/algebra/arithmetic-hard-core-grid/grid-hard-core.md) | VNP-completeness under polynomial projections for the stated weighted model and a lower-bound transfer using a cited premise. | Exact arithmetic circuit statements, not Boolean P versus NP. |
| [Autocorrelation](../results/algebra-and-number-theory/analysis/autocorrelation/note.md) | Upper bound **0.410767175 → 0.410767156858**, compared with the cited certificate. | A small rigorous tightening that builds on Sonny’s work; the constant is not determined. |
| [Van der Waerden numbers](../results/combinatorics/ramsey-theory/van-der-waerden/) | InfinitySpeed’s checked constructions give **W(9,4) ≥ 31,590** and **W(7,4) ≥ 10,866**. | pinetail-a subsequently pushed W(9,4) to [**32,133**](https://github.com/daniel-munro/leaps-in-bounds/blob/main/certificates/van-der-waerden/van-der-waerden-9-4-lower-32133.yml). The earlier 31,590 construction remains valid. These are lower bounds, not exact values. |
| [Romanoff density](../results/algebra-and-number-theory/number-theory/romanoff-density/README.md) | Upper bound **0.489356157186869 → 0.489355130049283** using the cited histogram and method. | An upper bound on the limit superior, not a proof that a density limit exists. |
| [Collatz cycle shapes](../results/algebra-and-number-theory/number-theory/collatz-cycle-shapes/NOTE.md) | Six shape exclusions at **169** local minima; one shape also excluded at **170**. | Extends specified cases of the cited computational method. It does not rule out all cycles with those counts. |
| [Goldbach method barriers](../results/algebra-and-number-theory/number-theory/goldbach-method-barriers/manuscript.md) | Two limits on specified one-prime tests, identified as **TH-8002** and **TH-8004** in the cited roadmap. | Mathematical arguments about those tests, not a proof or refutation of Goldbach and not a Lean submission. |

## Detailed comparisons and certificates

- [Optimization and combinatorics comparisons](../results/reference/RECORDS-20.md): routing, covering, group testing and quadratic assignment.
- [Covering and scheduling comparisons and checksums](../results/reference/RESULTS-14-VERIFIED.md): covering designs and job-shop scheduling.
- [30 Packomania scores and exact certificates](../results/geometry/packing/packomania/README.md): unequal sphere and circle packing.

### Structural constraints (not numerical record improvements)

- [Ramsey R(3,10): scoped order-five exclusions and Kamaro certificates](../results/combinatorics/ramsey-theory/ramsey/r310-kamaro/). The 40–41 interval is unchanged.

- [Ramsey \(R(4,6)\): large-prime symmetries](../results/combinatorics/ramsey-theory/ramsey/r46-large-prime-symmetry/README.md). Prime orders at least 7 are excluded on hypothetical witnesses with 36–39 vertices; the interval 36–40 is unchanged.

| [Ramsey R(4,6): order-five fixed vertices](../results/combinatorics/ramsey-theory/ramsey/r46-order-five-fixed/README.md) | At orders 36/37/38/39, at most **6/7/8/9** fixed vertices for any order-five automorphism. | Two exact finite checks support the three-pentagon lemma; the 36–40 interval is unchanged. |
