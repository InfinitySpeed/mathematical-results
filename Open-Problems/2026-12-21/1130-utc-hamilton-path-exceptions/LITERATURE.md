# Priority audit · 21 December 2026

**21 distinct original research works examined.** The exact target is the fixed-end exception function b(k), not general Hamiltonicity or the existence question already answered by Liu–Yang–Zeng. We found no public earlier equivalent for the exact composition, the 4k−4 lower bound, or existence of the limiting coefficient. This is a located-literature conclusion, not an absolute priority or peer-review claim. The value of the limit remains open. The saturated separator count is not new; Zhan is the closest constructional antecedent.

| Source checked | Finding for this claim |
| --- | --- |
| [Liu–Yang–Zeng, *Cycles of length n−1 in Hamiltonian graphs with small independence number*, §§1, 2, 7](https://arxiv.org/html/2612.30886v1#S7) | Defines the exact b(k), records 2k−2 below and linear bound above, and explicitly asks for asymptotics. The paper already answers the unmarked existence question. |
| [Zhan, *Hamiltonian graphs with prescribed minimum degree and no near-spanning cycles*, §2](https://arxiv.org/html/2609.05468v1#S2) | Closest constructional antecedent: saturated separator/segment count, tuning minimum degree and lengths via class balance; not a composition for fixed-end exception counts or the independence coefficient 4. |
| [Keevash–Sudakov, *Pancyclicity of Hamiltonian and highly connected graphs*, §4](https://people.math.ethz.ch/~sudakovb/pancyclic.pdf) | Earlier cubic n−1 guarantee. |
| [Draganić–Munhá Correia–Sudakov, *A note on the Erdős pancyclicity problem*, Proposition 2.9 and §§3–4](https://people.math.ethz.ch/~sudakovb/erdos-pancyclicity-problem.pdf) | Quadratic sufficient bounds for a marked edge and pancyclicity; not lower-limit composition. |
| [Lee–Sudakov, *Hamiltonicity, independence number, and pancyclicity*, Theorem 2.1](https://people.math.ethz.ch/~sudakovb/HamiltonicityPancyclicity.pdf) | Near-spanning cycle results with prescribed vertices under a superlinear condition; no fixed-end exception extremum. |
| [Dankovics, *Low independence number and Hamiltonicity implies pancyclicity*](https://arxiv.org/abs/1809.07736) | Earlier pancyclic upper bound, not a lower obstruction. |
| [Chvátal–Erdős, *A note on Hamiltonian circuits*, Theorem 3](https://users.renyi.hu/~p_erdos/1972-02.pdf) | Hamilton-connectedness from connectivity above independence; not this low-connectivity extremum. |
| [Chvátal, *Tough graphs and Hamiltonian circuits*](https://www.sciencedirect.com/science/article/pii/0012365X73901386) | Classical component count behind toughness; no exception composition. |
| [Chen–Folz–Shan, *A proof of Chvátal's toughness conjecture*, §1](https://arxiv.org/html/2612.22466v1#S1) | Necessary cut count and high-toughness Hamilton structure, not the lower obstruction. |
| [Draganić et al., *Chvátal–Erdős condition for pancyclicity*](https://jamathr.org/index.php/jamr/article/view/Vol-2Issue-1Paper-1) | Upper result with connectivity surplus over independence. |
| [Letzter, *Pancyclicity of highly connected graphs*](https://arxiv.org/abs/2306.12579) | Stronger high-connectivity pancyclicity; not unrestricted b(k). |
| [Liu–Yang–Zeng, *Pancyclicity of graphs containing a triangle under the Chvátal–Erdős condition*](https://arxiv.org/abs/2612.09849) | Requires connectivity sufficient to rule out the obstruction family. |
| [Wei–Zhu, *The Chvátal–Erdős condition for panconnectivity of triangle-free graphs*](https://www.sciencedirect.com/science/article/pii/S0012365X01002850) | Panconnectivity with connectivity and triangle-free hypotheses, not b(k). |
| [Faudree–Gould–Jacobson, *Pancyclic graphs and linear forests*](https://www.math.emory.edu/~rg/P131Y09.pdf) | Prescribed linear forests under other degree conditions. |
| [Faudree–Gould–Jacobson–Lesniak, *Generalizing pancyclic and k-ordered graphs*](https://www.math.emory.edu/~rg/P103Y04.pdf) | Prescribed ordered vertices under degree hypotheses rather than fixed-end omissions. |
| [Schmeichel–Hakimi, *A cycle structure theorem for Hamiltonian graphs*](https://www.sciencedirect.com/science/article/pii/0095895688900585) | Near-spanning cycle results conditioned on degree sums along a Hamilton cycle. |
| [Bondy, *Pancyclic graphs I*](https://www.sciencedirect.com/science/article/pii/0095895671900165) | Dense pancyclicity and the balanced complete bipartite exception, which already gives ratio 2. |
| [West and collaborators, Hamiltonian necessary conditions](https://dwest.web.illinois.edu/pubs/hamnec.pdf) | Tight component-count obstructions, not a b(k) recurrence. |
| [Girão–Kittipassorn–Narayanan, *Long cycles in Hamiltonian graphs*](https://arxiv.org/abs/1709.04895) | Another long cycle under minimum degree three, not exactly n−1 or prescribed edge. |
| [Bucić et al., *Cycle lengths in Hamiltonian graphs*](https://arxiv.org/abs/2104.07633) | Many distinct lengths under other degree conditions, not exact fixed-end omissions. |
| [Jedličková–Kratochvíl, Hamilton paths at small independence number](https://arxiv.org/abs/2403.03668) | Structural Hamilton-path obstructions for small independence number, not an all-k exception count. |

The separator proof was also checked independently by subset DP and brute-force independence on 63 unequal-piece compositions (131 pieces, 639 omission decisions). This finite replay is not the reason the analytical composition holds.
