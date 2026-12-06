# CVRPLib XTW-n280: 17 routes, total 42,966

A one-unit improvement over the best-known solution downloaded from the official CVRPLib on 2026-12-06 (17 routes, 42,967). No claim of optimality. The exact current baseline was fetched twice and the SHA-256 matched.

- Instance: https://galgos.inf.puc-rio.br/cvrplib/en/download/instance/774
- Official latest best-known solution: https://galgos.inf.puc-rio.br/cvrplib/en/download/bks/774
- Bound history: https://galgos.inf.puc-rio.br/cvrplib/en/bounds/774
- Official submission: https://galgos.inf.puc-rio.br/cvrplib/en/check/single
- Input SHA-256: 06a80ccbfe83b6a4ce5828f59dc9ae13c7bbfc2370d7167d55e2944d8c07e177
- Baseline SHA-256: f624ffeb359a2bfeaf79db59169fff88b1d44ce378f2278343c776062d601780
- Candidate SHA-256: 2cc9d818cbbf90e0304e72aa6e4cce6d4731ecf49442d27ae1c2185c7f3cac85

Warm-started PyVRP 0.14.1 ILS, CPU, seed 933, 7-second budget, fleet capped at 17. To check the saved certificate independently, run `python verify.py XTW-n280.vrp XTW-n280.sol` with the original instance downloaded from the link above. The checker uses integer square roots and tests coverage, capacity, customer-service start windows, depot return, and total rounded arc distance. The candidate was also checked in PyVRP's internal model.

This is a public certificate deposit, not yet an official leaderboard entry or acceptance. Research and verification were AI-assisted.
