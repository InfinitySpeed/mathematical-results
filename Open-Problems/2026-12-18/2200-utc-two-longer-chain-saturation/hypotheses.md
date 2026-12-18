# Hypothesis ledger

Round 1, reproduce and correct the unequal-pair baseline. Round 2, search for a constant witness for the explicitly open three-longest-chain branch. Round 3, make the seed actually saturated. Round 4, prove and independently replay the final claim. Twelve lines have an outcome (including theorem and validation hypotheses), thirty-eight were not tested to an outcome. A stopped larger search is not counted.

| ID | Round | Hypothesis | Outcome |
|---|---:|---|---|
| H01 | 1 | B4 full-block unequal pairs | 0/8 split traces; not a boundedness witness |
| H02 | 1 | B5 full-block unequal pairs | already contains (3,3,2); rejected |
| H03 | 1 | B6 full-block unequal pairs | already contains (3,3,2); rejected |
| H04 | 1 | Sparse B5 unequal pairs | saturation completed at size 20; known by Proposition 3.18 |
| H05 | 1 | Sparse B6 unequal pairs | 32/32 split traces blocked by 25-set free seed; does not improve public 20 |
| H06 | 2 | Three pairs and isolate; four quotient atoms | full 16-set quotient plus each split trace is P-free, so no smaller template can work in these dimensions |
| H07 | 2 | Three pairs and isolate; five quotient atoms | 15-set seed covers all 16 split traces, found after 9350 proposals |
| H08 | 2 | Replace three pairs by three length-3 chains in five-atom search | 0/16 best in 24750 proposals; heuristic negative, no impossibility claimed |
| H09 | 3 | Close unsplit omissions greedily in five-atom winning seed | 19-set saturated prototype |
| H10 | 3 | Minimize extension order while holding seed fixed | 4000 additional orders did not improve 19; no exact minimum claim |
| H11 | 4 | Replace the distinguished double coordinate by an arbitrarily large block | all-order lift by exact relation table; 1902 literal insertion controls |
| H12 | 4 | Check prototype without chain-endpoint logic | independent comparison-graph enumeration confirms freeness and all 45 insertions |
| H13 | — | Exact optimum among all five-atom templates | Not tested to an outcome; no inference |
| H14 | — | Find a five-atom template smaller than 19 | Not tested to an outcome; no inference |
| H15 | — | Global lower bound 19 for some n | Not tested to an outcome; no inference |
| H16 | — | Minimum for all n | Not tested to an outcome; no inference |
| H17 | — | Six-atom complement-symmetric three-pair template | Not tested to an outcome; no inference |
| H18 | — | Five-atom complement-symmetric three-pair template | Not tested to an outcome; no inference |
| H19 | — | Two separately blown-up blocks | Not tested to an outcome; no inference |
| H20 | — | Three separately blown-up blocks | Not tested to an outcome; no inference |
| H21 | — | Maximum block-compression at fixed target size | Not tested to an outcome; no inference |
| H22 | — | Alternative cover optimizing number of split witnesses | Not tested to an outcome; no inference |
| H23 | — | Characterize all 19-set templates up to permutation | Not tested to an outcome; no inference |
| H24 | — | Prove greedy complementation closure optimal | Not tested to an outcome; no inference |
| H25 | — | Reduce core to three anchor coordinates with multiple blocks | Not tested to an outcome; no inference |
| H26 | — | SAT encoding of five-atom global minimum | Not tested to an outcome; no inference |
| H27 | — | Integer-cover encoding with exact dual certificate | Not tested to an outcome; no inference |
| H28 | — | Independent replay with proof-logging SAT | Not tested to an outcome; no inference |
| H29 | — | All-order construction for 3C3+C1 | Not tested to an outcome; no inference |
| H30 | — | All-order construction for 3C4+C1 | Not tested to an outcome; no inference |
| H31 | — | All-order length extension k to k+1 | Not tested to an outcome; no inference |
| H32 | — | All-order length extension k to k+2 | Not tested to an outcome; no inference |
| H33 | — | Unified template for all odd k | Not tested to an outcome; no inference |
| H34 | — | Unified template for all even k | Not tested to an outcome; no inference |
| H35 | — | Uniform polynomial-in-k bound | Not tested to an outcome; no inference |
| H36 | — | Extend three long chains to four at k=2 | Not tested to an outcome; no inference |
| H37 | — | Extend three long chains to five at k=2 | Not tested to an outcome; no inference |
| H38 | — | Extend three long chains to arbitrary odd multiplicity | Not tested to an outcome; no inference |
| H39 | — | Extend three long chains to arbitrary even multiplicity | Not tested to an outcome; no inference |
| H40 | — | Allow second isolated point | Not tested to an outcome; no inference |
| H41 | — | Replace singleton by one C2 for k=3 | Not tested to an outcome; no inference |
| H42 | — | Replace singleton by one C3 for k=4 | Not tested to an outcome; no inference |
| H43 | — | Allow two distinct shorter chains at k=3 | Not tested to an outcome; no inference |
| H44 | — | Tensor-product construction of saturated families | Not tested to an outcome; no inference |
| H45 | — | Ordinal-sum transfer for chain length growth | Not tested to an outcome; no inference |
| H46 | — | Gluing along a shared atom | Not tested to an outcome; no inference |
| H47 | — | Type enumeration for type compression certificates | Not tested to an outcome; no inference |
| H48 | — | Exact extremal-size certificate for 3C2+C1 on B6 | Not tested to an outcome; no inference |
| H49 | — | Exact extremal-size certificate for 3C2+C1 on B7 | Not tested to an outcome; no inference |
| H50 | — | Exact partially ordered quotient characterization for all chain tuples | Not tested to an outcome; no inference |
