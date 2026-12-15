# Scope ledger — 13 checked, 37 not tested

| ID | Round | Check | Result |
|---|---:|---|---|
| 01 | 1 | Bound m by the number of degree-K words | Proved by distinct residue minima |
| 02 | 1 | Bound all other minimal generators by c+m−1 | Proved from the conductor interval |
| 03 | 1 | Drop size-qualified generator triples by weighted monomial capacity | Proved safe by monotonicity |
| 04 | 2 | Zero Wilf number at depth at most 3 | Excluded, including a separate raw enumeration |
| 05 | 2 | W at least 3 in all of that range | Refuted by the exact <5,6,13,14> witness |
| 06 | 2 | W at least the depth in even depths 2,4,6,8 | Confirmed in both finite replays, sharp |
| 07 | 3 | W at least the depth in odd depths 3,5,7 | Refuted by explicit witnesses |
| 08 | 3 | Strict inequality through depth eight | Certified by two exact evaluations; 205,940 qualifying semigroups |
| 09 | 3 | All instances at those depths have genus ≤100 | Refuted; table separately counts instances above 100 |
| 10 | 4 | Sharp even-depth family from m=5 | Proved via explicit residue minima for all j |
| 11 | 4 | Sharp odd-depth family from m=5 | Proved via distinct residue pattern for all j |
| 12 | 4 | Distinct-generator decompositions of the nonprimitive residue give a period-ten bound | Proved, slope +6 per period |
| 13 | 4 | Repeated-generator decomposition covers the remaining m=5 cases | Proved, slope +2 per period; together give the all-depth minimum |

Not tested: H14–H50. Example next directions: H14 certify depth 9 at all m; H15 m=6 at unbounded depth; H16 classify all minimizers rather than providing one witness per depth; H17 exact polyhedral certificate for all m≤12 with unbounded conductor; H18 extrapolate the linear-in-depth bound to arbitrary m≥6; H19 optimize degree bounds by residue collisions; H20 vary e and depth jointly; H21 quantify minimal-generator tails. H22–H50 were not specified or run in the allotted pass. Internal tuples and witness checks are not counted as separate hypotheses.
