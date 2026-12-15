# Hypothesis ledger

Rows are distinct proof steps or scoped tests, not counts of individual profiles. Unexecuted rows are not results.

| # | Scope | Claim or target | Status |
|---:|---|---|---|
| 1 | Model | Weak stability under strict cyclic lists equals absence of a triple with three strict improvements | definition and literal replay |
| 2 | Baseline | All 343 order-six deletions have a matching | independent full enumeration confirms attributed result |
| 3 | Baseline | Minimum and maximum stable matching counts across seeds are 138 and 1206 | reproduced |
| 4 | Matching | Two cyclic-side bijections determine the third | proved and used in two opposite enumeration orders |
| 5 | Fixed witness | A triple with a matched arc is permanently unable to block | proved |
| 6 | Fixed witness | A row set is harmless iff it contains no rejecting-member set | proved both directions |
| 7 | Fixed witness | Every deletion permits freeing at least six chosen rows with one witness | verified sharp; 18 seeds at six |
| 8 | Fixed witness | Every deletion permits nine freed rows with one fixed witness | refuted; only 119 of 343 |
| 9 | Fixed witness | Some deletion permits ten freed rows with one fixed witness | refuted exhaustively |
| 10 | Fixed witness | All one-row locations can use a fixed witness | refuted: only 5497 of 6174 |
| 11 | Fixed witness | All two-row locations can use a fixed witness | refuted: only 30894 of 52479 |
| 12 | One row | Every ranking of every single row permits some matching | all 4445280 labeled queries independently replayed |
| 13 | One row | Only baseline stable matchings are necessary in one-row replacements | refuted: 21898 queries require a new matching |
| 14 | One row | Failure of baseline pool can occur with disjoint old/new stable-match sets | verified explicit 403 vs 495 disjoint |
| 15 | One row | Baseline fixed witnesses plus protected top choices cover more one-row locations | no gain beyond 5497 using baseline stable pool |
| 16 | Two rows | Every baseline blocking triple must intersect the two edited agents for the matching to become stable | proved |
| 17 | Two rows | Both matches to prescribed tops protect all blockers containing a changed row | proved |
| 18 | Two rows | Protecting one top can cover arbitrary rankings of the second row | proved by singleton rejecting-set intersections |
| 19 | Two rows | Baseline witnesses alone via top conditions cover every two-row location | refuted: 32854 of 52479 under this certificate |
| 20 | Two rows | Using all matchings plus top conditions covers every two-row location | refuted for this certificate: 49529 fully covered |
| 21 | Two rows | The top-based gap is restricted to same-side choices | refuted: 2826 same-side and 2329 distinct-side top cells remain |
| 22 | Two rows | With edits on the same side no triple contains both; one product region suffices per matching | proved |
| 23 | Two rows | With edits on different sides the shared outgoing offer is fixed across all jointly edited triples | proved |
| 24 | Two rows | At most two ranking-product regions suffice per matching | proved for all orders |
| 25 | Two rows | The residual 5155 top cells are all covered by certified ranking products | verified 103947 rectangle witnesses |
| 26 | Two rows | Every two arbitrary replaced rankings has a stable matching across all 343 seeds | proved by fully checked union: 27205113600 queries |
| 27 | Verification | Literal checker can validate every top witness without search assumptions | verified 965064 records |
| 28 | Verification | Literal rectangle checker can verify cover without trusting the producer's logical split | verified |
| 29 | Scoping | The original published 343 single-deletion points exhaust the present theorem's conclusions | refuted: all one/two arbitrary ranking edits around each added |
| 30 | Follow-on | Complete radius three with arbitrary full replacements | Not tested |
| 31 | Follow-on | Any six-agent counterexample contains a prescribed locally stable deletion profile | Not tested |
| 32 | Follow-on | Complete general size-six existence theorem | Not tested |
| 33 | Follow-on | Construct size-six counterexample outside the two-row neighborhoods | Not tested |
| 34 | Follow-on | Intersect proof with all 24 of Report E cases | Not tested |
| 35 | Follow-on | Recover the unverified Report E case with an independent proof certificate | Not tested |
| 36 | Follow-on | Formalize the rectangle reduction in Lean | Not tested |
| 37 | Follow-on | Formalize all coverage records in Lean | Not tested |
| 38 | Follow-on | Find mathematical locality for size-7 deletion-minimality | Not tested |
| 39 | Follow-on | Classify strategies needing an originally unstable matching for two edits | Not tested |
| 40 | Follow-on | Sharp all-seed repair distance for unrestricted simultaneous edits | Not tested |
| 41 | Follow-on | Try all size-six row additions from smaller profiles | Not tested |
| 42 | Follow-on | Find an auxiliary invariant connecting top-choice cycles and obstruction | Not tested |
| 43 | Follow-on | Reuse stable witnesses from non-I7 large obstructions | Not tested |
| 44 | Follow-on | Generalize to a four-side cycle | Not tested |
| 45 | Follow-on | Classify the robust maximizers at size nine | Not tested |
| 46 | Follow-on | Prove a closed formula for the size-nine histogram without enumeration | Not tested |
| 47 | Follow-on | Enumerate two-list contrast with the pool of original stable matchings only | Not tested |
| 48 | Follow-on | Seek an independent full theorem by profile symmetry rather than local modifications | Not tested |
| 49 | Follow-on | Check all neighboring preference swaps beyond arbitrary two rows | Not tested |
| 50 | Follow-on | Study partial preference completions instead of strict models | Not tested |
