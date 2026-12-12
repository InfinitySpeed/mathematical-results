# Hypotheses and outcomes

A case is a fully specified already graceful labeled core and, where needed, a root demand. Counts include applicable cases only; they are not counts of approaches. G37 is the three-leaf replication of G19 and is not counted independently. G51 is the new residue-class criterion, giving 50 distinct tested statements after deduplication (47 failed, three proved). The results concern imposed label order only.

| ID | Hypothesis | Applicable cases | Failing cases | Outcome |
|---|---|---:|---:|---|
| G01 | Both extreme labels admit a one-leaf insertion | 974 | 0 | Proved |
| G02 | Every root admits a one-leaf insertion | 974 | 954 | Refuted |
| G03 | At least one internal label admits a one-leaf insertion | 4,994 | 36 | Refuted |
| G04 | All leaves admit a one-leaf insertion | 974 | 910 | Refuted |
| G05 | All nonleaves admit a one-leaf insertion | 974 | 668 | Refuted |
| G06 | All max-degree vertices admit a one-leaf insertion | 974 | 160 | Refuted |
| G07 | Admissible internal labels must be leaves | 974 | 794 | Refuted |
| G08 | Admissible internal labels must be nonleaves | 974 | 880 | Refuted |
| G09 | Odd-degree vertices always admit one leaf | 974 | 910 | Refuted |
| G10 | Even-degree vertices always admit one leaf | 974 | 554 | Refuted |
| G11 | Degree-two vertices always admit one leaf | 974 | 552 | Refuted |
| G12 | Degree-three vertices always admit one leaf | 974 | 146 | Refuted |
| G13 | The lower median label always admits one leaf | 974 | 646 | Refuted |
| G14 | Admissible roots always have degree one or maximal degree | 974 | 790 | Refuted |
| G15 | Every neighbor of label 0 admits one leaf | 974 | 461 | Refuted |
| G16 | There is an interior cut crossing every edge | 974 | 764 | Refuted |
| G17 | At least half the labels admit one leaf | 974 | 82 | Refuted |
| G18 | At one root: arbitrary two-gap extension iff one-leaf extension | 1,470 | 156 | Refuted |
| G19 | At one root: contiguous two-slot extension iff one-leaf extension | 1,470 | 0 | Proved |
| G20 | Two different one-leaf-admissible roots can always extend jointly | 1,820 | 78 | Refuted |
| G21 | Two different roots extend jointly if either is admissible alone | 3,794 | 764 | Refuted |
| G22 | Two different individually blocked roots cannot extend jointly | 400 | 262 | Refuted |
| G23 | Successful two-root extension needs an individually admissible root | 3,292 | 262 | Refuted |
| G24 | Every successful two-root extension is sequentially attainable | 3,292 | 1,102 | Refuted |
| G25 | Every successful two-root extension has a contiguous insertion | 3,292 | 1,838 | Refuted |
| G26 | A successful contiguous two-root extension is sequentially attainable | 1,454 | 366 | Refuted |
| G27 | A successful sequential two-root extension has a contiguous insertion | 2,190 | 1,102 | Refuted |
| G28 | Adjacent roots always admit a two-root extension | 1,248 | 240 | Refuted |
| G29 | The two extreme labels always admit a joint extension | 222 | 18 | Refuted |
| G30 | A request including an extreme label always extends | 2,274 | 276 | Refuted |
| G31 | Two original leaves always extend jointly | 996 | 270 | Refuted |
| G32 | Two original internal vertices always extend jointly | 904 | 126 | Refuted |
| G33 | Two distinct labels summing to n−1 always extend jointly | 646 | 84 | Refuted |
| G34 | All successful two-leaf same-root extensions allow sequential insertion | 1,148 | 156 | Refuted |
| G35 | If the two-root extension works but a root is blocked alone, the insertion is contiguous | 1,550 | 730 | Refuted |
| G36 | At one root: arbitrary three-gap extension iff one-leaf extension | 322 | 6 | Refuted |
| G37 | At one root: contiguous three-slot extension iff one-leaf extension | 322 | 0 | Proved; replication of G19, not counted again |
| G38 | Every successful same-root three-leaf extension allows sequential insertion | 250 | 6 | Refuted |
| G39 | Three distinct individually admissible roots always extend jointly | 358 | 8 | Refuted |
| G40 | Three distinct roots always extend jointly if at least two are admissible alone | 804 | 16 | Refuted |
| G41 | A successful extension at three distinct roots needs one admissible alone | 922 | 4 | Refuted |
| G42 | All three feasible pairs imply a feasible triple of distinct roots | 600 | 2 | Refuted |
| G43 | Feasible triple of distinct roots implies all three pairs feasible | 922 | 324 | Refuted |
| G44 | Feasible triple of distinct roots implies at least one pair feasible | 43,952 | 534 | Refuted |
| G45 | Every successful three-leaf extension using multiple roots is sequentially attainable | 2,166 | 562 | Refuted |
| G46 | Every successful three-leaf extension using multiple roots has a contiguous insertion | 2,166 | 1,054 | Refuted |
| G47 | Every successful contiguous three-leaf extension using multiple roots is sequentially attainable | 1,112 | 156 | Refuted |
| G48 | Every successful sequential three-leaf extension using multiple roots has a contiguous insertion | 1,604 | 648 | Refuted |
| G49 | For two distinct roots with repeated demand, feasibility of all pairs implies triple feasibility | 1,150 | 76 | Refuted |
| G50 | Three distinct individually blocked roots with no sequential path do not have a simultaneous extension | 4 | 4 | Refuted |
| G51 | A contiguous width-k gap preserves distinct old differences iff the crossing differences are a suffix in every residue class modulo k | Widths 1–5, through order 8 | 0 | Proved |

All initial counterexamples are emitted by the [main replay](verification/search.js). Supplemental exact searches and the proof are in the [extended replay](verification/extended.js) and [proof](proofs/interval-insertion.md).

### Adaptive progression

1. **One leaf:** compare eligibility against local degrees, extreme labels and cuts. Only 20/974 labeled trees allowed every root; initial interior-eligibility success was provisional.
2. **Two leaves:** local eligibility was not a sufficient invariant, so compare a genuinely simultaneous increasing embedding against sequential insertion. Both implications between individual/pair feasibility fail in general; a star supplies a simultaneous success with no first legal step.
3. **Three leaves:** replace one-root eligibility by a stronger pairwise feasibility condition; some triples fail despite all pairs passing. The inverse direction requiring at least one feasible pair survived the initial order-six computation but was targeted next.
4. **Adapted checks and proof:** compare forced missing differences residue by residue, prove the contiguous one-root reduction for every width, independently re-enumerate two witnesses, and deepen surviving empirical hypotheses G03 and G44. There were 36 order-nine labeled counterexamples to G03 and 534 order-seven/eight rooted witnesses against G44.
