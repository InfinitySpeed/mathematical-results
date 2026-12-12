# Adaptive hypothesis ledger

Five stages. **10 scoped tests executed; 40 untested**. Many boxes and angles are checks, not independent hypotheses.

| Round | ID | Scope tested | Outcome |
|---|---|---|---|
| 1 | H01 | All relevant line loads of the 6×6 witness are as stated in the paper. | Exact independent row/diagonal sums and height tail agree. Known reproduction. |
| 1 | H02 | The stronger 20×20 external witness's primitive line load reproduces without its checker. | Exact 2,900 breakpoints agree. Does not verify its angular certificate or lifting argument. |
| 2 | H03 | Jointly bounding x and its distance correction reduces the swept-ray uncertainty. | Proved by an endpoint ratio inequality, 21.1% fewer boxes at the same cap. |
| 2 | H04 | J≤3.26 for the original density, over the complete board. | Both coupled and source-style exact cutoffs pass. |
| 3 | H05 | The same fixed density can be certified at J≤3.255. | Exact coupled global certificate passes. |
| 3 | H06 | A shallow cut at depth five suffices for J≤3.255. | Rejected by the actual certifier, not a counterexample to the bound. |
| 3 | H07 | A crude direct upper union of cellwise maximal segments passes at J≤3.27 within the bounded run. | Timeout, no claim of success or disproof. |
| 4 | H08 | The peak is high enough to obstruct scaling to 1.51206 under the uniform condition. | Proved from one point and two lower integrators. |
| 4 | H09 | The missing single-site correction permits higher asymptotic scaling at that point. | Ruled out: the squared single-site total over all rays is O(1), so the logarithmic coefficient is unchanged. |
| 5 | H10 | The tightened angular cap converts to a valid 1.510805 coefficient with positive primitive-line slack. | Verified by exact rational comparisons. |

Forty follow-up tests not started. No priority claim or overall frontier improvement.