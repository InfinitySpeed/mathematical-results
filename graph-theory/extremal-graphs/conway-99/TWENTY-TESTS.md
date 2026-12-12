# Twenty tests at the former 114-grid endpoint

12 December 2026 · Research ledger

**Outcome:** [the direct spectral proof](BOUND-112.md) lowers the global bound to **112**. It does not combine eleven optimizer outcomes: the decisive lemma, T19 below, proves that two red lines cannot be anticomplete. In particular 113 and 114 are both excluded. Existence of the graph and attainability of 112 remain open.

The eleven slices refer to the previously verified 82/93 case reduction in [the endpoint dossier](endpoint-114/ZERO-RED-PACKING.md). A surviving relaxation in this ledger is not a Conway graph. Negative and narrower tests are retained because they separate the source of the proof from other plausible routes.

| ID | Hypothesis tested | Observed result / scope |
|---|---|---|
| T01 | Couple the grid-load eigenvector \(f=15-e\) to neighbor sums of each red-axis color, using actual line endpoint color/load triples. | Eleven LP relaxations remain feasible. |
| T02 | Add the load edge-energy equality \(f^\top Af=3\|f\|^2+51\sum f\), with the same line margins. | Eleven LP relaxations remain feasible. |
| T03 | Use \(Af=3f+51\) as root-specific load budgets for high-load incidences in each line-degree group. | Eleven LP relaxations remain feasible. |
| T04 | Separate the zero-red neighbor square moment \(\|A1_Z\|^2=12Z-2E_{00}+2Z^2\) by root colors. | Exact contradictions in \((98,0,0,32,1)\) and \((99,1,0,34,5)\); nine relaxations survive. |
| T05 | Add the two-red neighbor square moment and its covariance with zero-red neighbor counts. | Exact contradictions in \((99,1,0,33,4)\) and \((99,1,0,34,5)\); nine relaxations survive. |
| T06 | At each one-red root, pack nonred adjusted scores against the specific red score and actual degree histogram. | Eleven LP relaxations remain feasible. |
| T07 | For two-red roots, pack both red scores jointly with the local degree histogram and the nonred capacity. | Eleven LP relaxations remain feasible. |
| T08 | Insert exact exceptional edges inside a type-11 grid and matching capacities between disjoint mixed grids. | Exact contradictions in \((98,0,0,32,1)\) and \((99,1,0,34,5)\); nine relaxations survive. |
| T09 | Remove a typed local signature only if all of its labeled realizations lie in the fifteen already certified forbidden local classes. | Exact labeled enumeration removes 3 of 362 typed signatures; all eleven LP relaxations survive. |
| T10 | Enforce actual multinomial neighbor-load residue patterns from \(Ae=3e+114\pmod3\), instead of only aggregate load arithmetic. | Eleven LP relaxations remain feasible. |
| T11 | Sharpen the opposite-side witness limit to \(\min(2,j,k)\) for line degrees \(j,k\), counting at most one witness per grid through a side. | Proved. Relative to the earlier averaged loss, the additional witness charge is half the absolute difference of \(\min(2,j)\) and \(\min(2,k)\). No slice closure claimed. |
| T12 | Force a low-line charge by cuts in the graph of disjoint triangle pairs with exactly two cross edges. | Proved a necessary cut lower bound from degree \(36-6j-3u\), where \(u\) is the line's number of nongrid prism partners; it did not give a sufficient endpoint charge. |
| T13 | Use exact exterior row multicover, degree/codegree caps and matching of neighbor types to force a common exterior neighbor of all three tips of a nongrid prism. | Negative exact local test: 91 tip-independent and 4 one-tip-edge profiles survive. No whole exterior graph was constructed. |
| T14 | Can both alternate witness slots of a one-tip-edge prism be realized at the same common exterior root of all tips? | No. Two witness grids would share the root–tip–tip triangle yet have a forbidden edge between their off-line sets, or would coincide and require the root adjacent to two vertices it misses. |
| T15 | Can a tip-independent prism realize all three alternate witnesses at one root with all three transports two-crossing? | No. The prism fixes two tracks, and an odd number of complementary swaps violates codegree two. Exact eight-mask test: four even masks pass, four odd masks fail. |
| T16 | Can the match graph of disjoint triple-red blocks contain an induced five-leaf star? | No: after gauging the matching permutations, center coefficient 2 and leaf coefficients 1 give an exact quadratic value \(-2\). |
| T17 | Does the length-five binary signature relaxation exclude all five-red-triple local states involving an anticomplete line? | No. Across five relevant parameter choices, 680 to 3,312 exact finite profiles remain. |
| T18 | Can a red line in four or five triple-red grids coexist with an anticomplete red line after projecting onto the prism-face differences? | No. Four prism pairs give squared norm exactly 84 but at least 105 from exterior vertices; five give norm zero despite nonzero exterior evaluations. Superseded by T19. |
| T19 | Is an anticomplete red pair possible when *all six* prisms through a red line are used, including nonred faces? | **No.** Bessel gives \(19/4>4\), or an integer quadratic-form evaluation of \(-12\); this yields the direct global bound of 112. |
| T20 | Does the red-line score budget with \(a(T)=0\) contradict the eleven formerly remaining parameter tuples individually? | Yes, even without the direct proof. The exact lower-minus-upper gaps are 60, 36, 42, 51, 92, 28, 69, 28, 36, 44 and 44 in the previously published tuple order. |

T01–T10 comprise 110 numerical feasibility probes. For each of the six reported infeasibility outcomes, the separate integer checker verifies a rational Farkas contradiction; these represent three distinct slices, not six. Feasible relaxation outcomes are reported as such, without classifying them as realizable. T11–T20 are exact local, spectral or counting tests with their indicated scopes.

See [the replay directory](endpoint-114/twenty-tests/) for the typed constraints, sparse certificates, and test controls. Earlier 114 profiles are superseded by the analytic theorem.
