# Hypothesis ledger

41 investigated; 11 still open or untested. Distinct scopes are explicit. Tests are not counted as proofs beyond their coverage.

| Stage | Hypothesis | Result |
|---|---|---|
| Threshold model | Every locally valid threshold mask lies on a chain | proved by choosing distinct real values in the required threshold halves |
| State budgeting | Finite alternate widths fit memory when counting locally admissible column vectors | exact transfer computes 41,351,434 states at height 5 width 11 and 276,423,616 at width 12 |
| State budgeting | A full width-11 triangle is a feasible dense all-pattern computation | rejected before execution: alternating case alone has 49,240,171,578 states |
| Exact engine | Changing one column changes just two rank contributions | proved from lexicographic completion rank |
| Exact engine | Reverse order and literal transition comparisons independently match the forward engine | exact agreement across every released word and state count |
| Symmetry | Complement and reversal preserve both unsigned counts and signed layers | proved by value reversal or left–right reflection; sign factors cancel |
| Finite height 5 | Alternation strictly maximizes at the released widths through 12 | exact two-direction count on every survivor |
| Finite height 6 | Alternation strictly maximizes at every released six-row width | exact two-direction scope stated in RESULT |
| Finite height 7 | Alternation strictly maximizes for 7, 8, 9 and 10 columns | exact two-direction survivor census |
| Finite height 8 | Alternation strictly maximizes for 8 and 9 columns | exact two-direction survivor census |
| Repair | All repairs are improving for height five through width 11 | exact complete word enumeration and replay |
| Repair | All repairs of surviving height-five words improve the count at width 12 | exact verified survivor comparisons |
| Repair | The all-defect theorem could extend to height six | refuted by a strict width-nine counterexample |
| Repair | The height-six failure already appears at width ≤8 | refuted by exact complete count on the smaller widths |
| Repair | The first-defect comparison fails in the tested six-row all-word scope | no failure in exact comparisons through width 9 |
| Normalization | The normalized maximum could remain alternating at height five, even though it fails for full triangles | refuted exactly at width 10 |
| Normalization | The normalized maximum could remain alternating at height six | refuted exactly at width 10 |
| Cancellation | The final signed layer equals the monotone count times the number of bottom permutations | public identity independently reproduced for every released signed word |
| Cancellation | Every difference between consecutive signed layers is a nonnegative even integer | integer check agrees with the public theorem |
| Cancellation | Nonalternating words can tie or exceed the alternating value in a published-width finite cancellation layer | no such case at widths 3–9, all layers checked |
| Total | The size-nine total in the body of Newman's paper is reproducible | two exact engines agree after expanding all 256 words; not a new numerical result |
| Raw masks | Alternation is strictly maximal for the raw binary threshold state count in the small enumerated scope | column enumeration confirms heights 3–8 and widths through 11 |
| Raw masks | An arbitrary defect repair can fail on the raw total in the same scope | none found; distinct from the filled-chain counterexample |
| Raw masks | Some rank layer of binary masks beats the alternating word in the small control scope | none found through width 8 at heights 3–8 |
| Compression | Destination top bit can be summed out without losing the recurrence | proved and exact checks through height 10 |
| Compression | The compressed bottom update is rank one in the bottom bit for each control label | proved by two local matrices |
| Compression | The shrinking tail removes an initial transient in the reduced expression | proved because the tail lies in the image of the rank-one factor |
| Compression | A state-count recurrence of order at most 2^(h−2) exists for all h≥3 | proved for alternating words |
| Linear algebra | The compressed determinant is 3^(d/2) for every h≥4 | proved from elementary gates |
| Linear algebra | Eigenvalues pair as lambda and 3/lambda at every height h≥4 | proved using gate reversal by cyclic similarity and parity |
| Linear algebra | The Perron matrix is primitive and the leading amplitude of the alternating count is positive | proved by controlled bit flips |
| Defect transfer | An explicit second compressed gate counts a repeated adjacent letter | proved by the low-bit complement table |
| Defect transfer | An unaccompanied defect is contractive in the same Perron norm in every component | fails even at h=3, where B=[[2,1],[2,2]] and C=[[1,0],[4,2]]; the second component gives a violation |
| Defect transfer | A sufficiently separated defect contracts in the certified exact checks | seven exact integer matrix bounds for heights 3–9 with prescribed spacing |
| Defect transfer | All patterns can be parsed into a finite suffix certificate at heights 3–10 | exact, independently replayed |
| Defect transfer | A uniform factor 19/20 per defect is enough for the universal count bound | exact integer verification of the full suffix trees |
| Defect transfer | A positive density of defects creates a strict exponential gap for states | proved by multiplying the certified bounds |
| Defect transfer | State counts within a fixed fraction of the alternating count force uniformly bounded defect number | proved consequence |
| Spectral data | The small-degree denominator can be computed without enumerating fillings | exact characteristic polynomial examples at heights 1–7 |
| Repair | The all-defect comparison holds for seven-row strips through width ten | refuted by a strict width-ten counterexample |
| Normalization | The normalized maximum could remain alternating at height seven | refuted exactly at width ten |

## Open or untested

- All-width height-five repair inequality for filled chains
- Unrestricted full-triangle alternating conjecture
- Global layerwise maximization of every cancellation layer
- Transfer bound for actual chain counts with arbitrary words
- Universal state penalty at all heights >10
- Prove exact state maximum at every width, not just exponential order
- Structural formula for every height's minimal recurrence degree
- Closed forms for all normalized filling ratios
- Exact full triangle enumeration at width 11
- An order-sensitive injection for first defects beyond the finite frontier
- Lean proof of the new spectral and exact-count statements
