# Adaptive hypothesis ledger

30 investigated; 20 untested. Exact search size is not a hypothesis count.

| Stage | Assertion tested | Outcome |
|---|---|---|
| 1 | Edge budget at 229 | exact counting; d≤39 |
| 1 | Earlier 225 lower endpoint is strongest | refuted by Pike via Zou (226) |
| 1 | Pure-parity construction can beat 236 | refuted by published A(9,4)=20 |
| 1 | Known upper witness can be reconstructed | 20 words; literal forest has 276 vertices and 96 components |
| 2 | An r≤2 minority hole is necessary in a least-minority solution | refuted by swap |
| 2 | Switching distinct distance-two components interferes | refuted: distinct neighbor unions |
| 2 | All-r≤3 components resist switching | refuted by edge-overlap cover |
| 2 | A diamond-free minority component survives normalization | refuted by missing intermediates on four neighbors |
| 2 | A four-hole component with maximum r4 defeats local cover | exactly refuted |
| 2 | A five-hole connected component with maximum r4 defeats local cover | exactly refuted; unsymmetrized control as well |
| 2 | Six holes with maximum r4 defeat local cover | exactly refuted |
| 2 | Seven holes with maximum r4 defeat local cover | exactly refuted |
| 2 | Seven holes with maximum r5 defeat local cover | exactly refuted |
| 2 | Eight holes with r≤4 fit 39 edges | refuted by degree budget |
| 2 | Eight holes with r5 and 39 edges defeat local cover | exactly refuted |
| 2 | Nine holes with r5 and 39 edges even pass the local forest model | exactly refuted |
| 3 | Minority neighborhoods project to closed cube neighborhoods | proved |
| 3 | Harper bound and maximum r allow a minority >43 for k229 | refuted via dual exact orders |
| 3 | The h≥5 clique around r6 holes can satisfy degree budgets for b11–13 | refuted |
| 3 | A near-complete r7 group survives for b16–19 | refuted |
| 3 | b22–27 can accommodate two missing-heavy r8 centers | refuted |
| 3 | b28–35 admits enough r≥8 sites | refuted by clique bound |
| 3 | b36–41 admits high sites spread over several radius-two balls, none containing them | refuted by Frankl stability |
| 3 | One radius-two ball plus the allowable outsiders provides enough edges | refuted |
| 3 | b42–43 allows three r9 sites | refuted by three-neighborhood incidence |
| 4 | Size-229 global obstruction lifts to size-460 simple bound in Q10 | proved by slicing |
| 4 | Single-neighborhood screening alone requires b≤59 at 230 | false; it allows b=94 |
| 4 | Tightest neighborhood of all degree prefixes lowers b to at most 59 | proved via balanced sum and exact Harper evaluation |
| 4 | The tested degree-moment screening closes 230 | false; numerous surviving degree profiles |
| 4 | A one-parity construction with 20 points can be discovered without using the previous code data | explicit search and literal verification |

## Untested

- Global exclusion of 230
- Global exclusion of 231
- Global exclusion of 232
- Global exclusion of 233
- Global exclusion of 234
- Global exclusion of 235
- A mixed construction that beats 236
- Halfcube edge-isoperimetry as a stronger degree filter
- Use component counts beyond the one-component edge budget
- Structural classification at 236
- Classify all 20-element codes underlying the pure witness
- Size-230 exact shape enumeration
- Global automorphism exclusion
- Exact equality in the Q10 slicing bound
- Subcube interface combination for Q10
- Entropy strengthening of Harper prefixes
- Rule out r9-rich neighborhoods at size 230
- Characterize all local minima under mixed-parity moves
- Linear programming bounds on complete distance distributions
- Formal proof in Lean
