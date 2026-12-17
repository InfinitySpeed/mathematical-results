# Hypothesis ledger
Four adaptive stages, 15 executed structural checks; 35 not executed. Per-width cases and literal vertex checks are not counted as separate hypotheses.

| ID | Stage | Hypothesis or check | Outcome |
|---|---|---|---|
| 1 | Model | At least two colors per column by disjoint boundary pairs | Proved independently of transfer |
| 2 | Model | Radius-one column rules capture all legal labelings | Proved by direct ring/closed-walk correspondence |
| 3 | Model | Bit-union and missing-set constructions are identical | Exact equality on all 65,536 pairs |
| 4 | Model | Excluding light columns loses no valid walk | Proved using 1; both full and pruned languages agree |
| 5 | Zero | All even circumferences attain lower bound | Refuted by 4 and 8 |
| 6 | Zero | Only multiples of six attain lower bound | Refuted e.g. by 10 and 14 |
| 7 | Zero | Zero return lengths have eventual period dividing six | Certified by complete subset repetition at all 312 roots |
| 8 | Zero | Six and all even n≥10 are the exact zero regime | Certified from recurrence and its finite prefix |
| 9 | Defect | Every positive closed walk ≤2 has a positive/zero boundary | Proved since n≥3 |
| 10 | Defect | Simultaneous color/vertical-reversal symmetries preserve language | Proved; 228 canonical roots |
| 11 | Defect | Defect one is enough at all odd n | Certified with exact subset repetition |
| 12 | Defect | n=8 can attain defect one | Refuted by both exact graph constructions |
| 13 | Witness | The six pumping bases share exact boundary states | Certified (one repeated period for n=6) |
| 14 | Witness | Direct ring witness check validates finite and pumped words | All 335 pass |
| 15 | Witness | Exact even cases extend to all widths divisible by four | Proved by stacking and published lower bound |

Untested IDs, with planned direction only: 16–20 widths 2,5,6,7,8; 21–25 alternative lower certificates for n=4/8 and positive-defect languages (discharging, subset ranks, boolean matrices, automaton minimization, forbidden words); 26–30 variable widths modulo 2–6; 31–35 general odd-circumference corrections via cuts, fusion, parity, defects or boundary color transport; 36–40 extremizer enumeration by rotations, reflection, colors, minimum-period decomposition or generating functions; 41–45 alternate boundary conditions (path, twisted, mixed, pinned, removed corner); 46–50 external extensions to ordinary rainbow, 2-rainbow, 4-rainbow, weak three and directed cylinders. No result asserted for untested entries.
