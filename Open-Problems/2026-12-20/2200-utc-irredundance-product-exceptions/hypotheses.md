# Hypothesis ledger

Four adaptive rounds. Tested or proved: 19. Not tested: 31. Each line counts an idea, not a graph, branch, mask, or tuple.

| ID | Round | Hypothesis | Actual result |
|---|---:|---|---|
| H01 | 1 | Social-vertex bound alone closes the 37 exceptions | Fails as a bound: the independent part has no forced deficit. |
| H02 | 1 | An anchored selected edge bounds the isolated vertices | Verified on 35 listed products; insufficient for four of these by itself. |
| H03 | 1 | One prescribed witness improves the edge bound | No worst-case gain in the nine tested products. |
| H04 | 1 | Two prescribed witnesses improve the edge bound | Reduces many witness profiles, but the maxima on the tested comparable products do not improve. |
| H05 | 1 | A blown-up witness can be excluded solely because its label equals another chosen vertex | False: different clones may share a projected label. Corrected the projection rule. |
| H06 | 2 | Merge all possible witnesses of a selected vertex into a single graph vertex | Valid relaxation; in the four-triangle case it did not itself give the desired clique bound. |
| H07 | 2 | Branch on all literal compatible selected–witness pairs | Exact model; initial vertex order exceeded the search cap on 17 of 19 four-triangle anchor orbits. |
| H08 | 2 | Use degree ordering in the pair compatibility graph | Cleared all 19 four-triangle and 65 mixed four-factor anchor orbits. |
| H09 | 2 | Branch on nonisolated–witness pairs and solve the remaining independent set separately | Confirmed both optima α=27 and α=36 independently; exploratory larger runs were superseded. |
| H10 | 3 | The tensor quotient simultaneously charges for lonely and social vertices | Proved s+2r≤2^d by nondegeneracy and the diagonal witness matrix. |
| H11 | 3 | Uniform binary sampling gives a useful dimension lower bound | Proved r≥ceil(2^d |L|/N) for nonempty balanced products. This weaker bound already closes additional profiles. |
| H12 | 3 | The two highest-ranked coordinate slices bound arbitrary projection cardinality | Proved and evaluated by integer recurrence for all 37 exceptions. |
| H13 | 3 | Bound the weighted mass of the isolated set using only the heaviest part ratio | Proved the exponent log_2(1/p), giving the no-heavy theorem. |
| H14 | 3 | Bipartition and product shifts remove all no-heavy two-part-factor cases | Proved via a perfect matching; also handles factors of order two. |
| H15 | 4 | The largest part ratio alone determines the answer in all unbalanced products | False: three factors with part sizes 3,1,1 give 81, not 75. |
| H16 | 4 | Match opposite heavy sign patterns blockwise | Proved the matching, including unequal other factors and multiple heavy coordinates. |
| H17 | 4 | An arbitrary tie choice between opposite heavy blocks preserves independence | Proved using strict positivity of the logarithmic weights. |
| H18 | 4 | Matching deficiency controls irredundance as well as independence | Proved by counting private witnesses and the neighborhood of isolated vertices. |
| H19 | 4 | The light/heavy split covers the stronger published conjecture, with exact finite values | Proved in all cases; finite controls are supplementary. |

- H20, not tested: Give an efficient exact algorithm in the number of heavy factors when all part sizes differ.
- H21, not tested: Classify maximum sets in the heavy case.
- H22, not tested: Sharpness of the quantitative rank gap in non-heavy factors.
- H23, not tested: Stability near the matching deficiency optimum.
- H24, not tested: Derive equality when pN=2^d without referencing small examples.
- H25, not tested: Find a simpler purely combinatorial proof of the weighted tensor mass inequality.
- H26, not tested: Classify all rank-mass equality cases across heterogeneous factors.
- H27, not tested: Describe irredundant sets of every size by their induced subgraphs.
- H28, not tested: Replace the rank-two determinant representation by general fixed-rank forms.
- H29, not tested: Optimize bounds for products of other graph classes with signed adjacency representations.
- H30, not tested: Use modular pairings to formally check the proof.
- H31, not tested: Characterize all graphs on which matching deficiency proves IR=alpha.
- H32, not tested: Connect the deficiency obstruction to fractional independence integrality.
- H33, not tested: Study the smallest gap between fractional independence and IR for other products.
- H34, not tested: Calculate the exact upper domination number for every mixed factor outside this class.
- H35, not tested: Obtain an exact weighted version for arbitrary vertex weights on the product.
- H36, not tested: Extend to nonsimple graph products.
- H37, not tested: Analyze the effect of replacing some direct factors by strong products.
- H38, not tested: Analyze the effect of replacing some direct factors by Cartesian products.
- H39, not tested: Prove sharp edit-distance stability in balanced factors.
- H40, not tested: Find the minimum number of random slices needed to certify rank concentration.
- H41, not tested: Derive asymptotic rates for weighted-majority deficits.
- H42, not tested: Find lattice local limit estimates for equal-weight ties.
- H43, not tested: Classify irredundant sets robust to loss of a private neighbor.
- H44, not tested: Prove a two-witness redundancy variant.
- H45, not tested: Determine game variants for the same factors.
- H46, not tested: Study the fractional relaxation with private witnesses.
- H47, not tested: Prove universal sparsity conditions for maximal lower irredundance.
- H48, not tested: Find exact enumerators for maximum irredundant sets.
- H49, not tested: Formalize all exceptional-free deductions in Lean.
- H50, not tested: Seek a rank inequality for three or more independent slice directions.

## Iteration notes

1. Fixing an edge was powerful enough for many exceptional factors but left the smallest difficult examples.
2. Compatibility of pairs settled two small examples. It did not explain why all higher-dimensional exceptions and unbalanced products might follow from one principle.
3. Factoring the pairing through the orthogonal quotient makes the crucial rank accounting global. A weighted slice inequality avoids any case census in the main light-factor theorem.
4. Large parts require a different mechanism: pair opposite sign blocks, then use an independent choice of larger sides and the matching-deficiency bound. This closes the whole conjecture rather than just the 37 balanced cases.
