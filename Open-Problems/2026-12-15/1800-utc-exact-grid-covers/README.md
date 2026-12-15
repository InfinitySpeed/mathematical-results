# Independent exact covers of integer grids — baseline

Run 2026-12-15 18:00 UTC. For integers m >= 1 and 1 <= r <= 2m, seek S in Z^m with no adjacent points, such that every point outside S has exactly r nearest lattice neighbors in S. Count both signs of each coordinate step, even in period-two quotients.

## Literature gate

- [Gray–Johnson, Discrete Mathematics 348 (2025), 114645](https://doi.org/10.1016/j.disc.2025.114645), Question 11, asks for all (m,r). Their dimension scaling and m<r<2m obstruction are not new targets.
- [Williams, arXiv:2612.19418v1, Sec. 4, Theorems 4–5](https://arxiv.org/html/2612.19418v1#S4) gives r|2m constructions, six sporadic code-based cases, and the obstruction max prime divisor of (2m+r)/gcd(2m,r) <= 1+2m/r. Explicitly lists (m,r)=(7,4),(10,7),(11,3),(11,10) as outstanding for m<=12. Question 6 about the two-step plot is distinct.
- [Chau, arXiv:2501.05854](https://arxiv.org/abs/2501.05854) answers a different question about existence of general regular graphs, not grids of the specified dimension.
- [Fon-Der-Flaass and perfect cube colorings](https://arxiv.org/abs/1403.8091) is the binary correlation-immunity comparator. [Koolen–Krotov–Martin table](https://doi.org/10.1201/9781003393931) is the comparand for ternary cubes; [Herva–Kari, forced periodicity](https://doi.org/10.1007/s00224-023-10127-x) concerns two-dimensional neighborhoods, not the general dimensional setting.
- Exact and alternate-name checks located no later primary closure of these four grid instances; this is a search verdict, not exhaustive priority. The separate square saturation and word-representation cube projects in this repository are not this question.

Initial targets: close a still-open pair outright or derive a strictly stronger obstruction for unrestricted grids; failing that, identify exactly what arbitrary periods add beyond Hamming or small quotient tests. Do not equate any fixed-period exclusion with nonexistence on the infinite grid.
