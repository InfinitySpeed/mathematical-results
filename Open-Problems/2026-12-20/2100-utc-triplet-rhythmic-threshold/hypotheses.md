# Adaptive ledger

Four rounds: (1) literature and controls, (2) witness search, (3) optimality and omission census, (4) symbolic extension attempts and literal replay. Fifteen substantive checks were completed or scoped; thirty-five future ideas below were not tested. Seeds and catalogue entries are not counted as separate hypotheses.

| # | Round | Test | Outcome |
|---|---|---|---|
| 1 | 1 | Translate zero-based triples to Johnson's interval without changing differences | proved bijection |
| 2 | 1 | Small range n=2,3,4,6 fails at the geometric ceiling | exhausted by both exact engines |
| 3 | 1 | The small published n=9,10,11 prescribed counts serve as three independent controls | reproduced 18,40,66 |
| 4 | 2 | An exact cover with point columns primary and difference columns secondary captures the unrestricted problem | proved and used |
| 5 | 2 | An independently written point-first bitmask recursion agrees on the negative controls | verified |
| 6 | 2 | A moderate node budget at each seed always finds all tilings in the tested band | falsified by individual caps; retries found witnesses |
| 7 | 2 | Literal coverage and distinct differences suffice to certify a witness without trusting the search code | proved and replayed |
| 8 | 3 | The mod-3 split between monochromatic and transversal triples gives a necessary menu inequality | rederived, known |
| 9 | 3 | At each order from 7 to 56 the residue bound is attained | certified in this finite range |
| 10 | 3 | Every optimal residue-admissible menu at n=7 is realizable | refuted: only six of 15, using exact omission census |
| 11 | 3 | Every optimal residue-admissible menu at n=8 is realizable | refuted: only three of six |
| 12 | 3 | The omission obstruction persists for n=12 and 13 | refuted: all four menus each are attained |
| 13 | 4 | Stretching each triple into equal contiguous buckets by one AP per original triple-index gives distinct differences | impossible by the equal second moment identity |
| 14 | 4 | The tested three-slope, exact-length affine strip menu produces a complete symbolic pump in the smallest tested widths | negative for K=3..9; larger attempts capped; exploratory only, no scope claim |
| 15 | 4 | The base block exhibits 7 through at least 200 without any symbolic pumping assumption | verified by literal witnesses, no all-orders implication |

## Not tested

16. Prove all n by a period-nine pump.
17. construct n→n+1 with a bounded edit.
18. construct n→n+9 with a bounded edit.
19. allow strip lengths differing by one.
20. allow slope magnitude four.
21. allow slope magnitude five.
22. allow residue-dependent discontinuities in strips.
23. permit geometric nesting of an absorber.
24. synchronize a patch at both interval endpoints.
25. build a defect-two universal tail.
26. use residues mod 9 rather than 3 to classify fixed menus.
27. derive sharp two-tail inequalities.
28. assess stability at maximal difference density.
29. classify arbitrary omitted pairs.
30. characterize families requiring an omitted multiple of 3.
31. derive positive count using switch connectivity.
32. build a block transition graph on boundary coincidences.
33. prove mixing of AP swaps.
34. derive sufficient conditions after random thinning.
35. use cyclic tilings plus bounded unwrapping.
36. test sparse binary encodings of starts.
37. use unequal block lengths in the scaling construction.
38. show an explicit universal threshold from published absorbers.
39. classify optimal Langford menus for all n.
40. bound minimum witness diversity in each residue class.
41. test matching relaxation against minimal finite obstructions.
42. identify forced triples for n beyond 13.
43. prove nonisomorphic extremal profiles unbounded.
44. derive product construction with crossing bucket roles.
45. use interval differences from separate residue phases.
46. lower the node budget by SAT conflict learning.
47. replace exact cover with total unimodularity in a restricted model.
48. test a minimum-entropy pivot.
49. derive improved necessary inequalities via cubic moments.
50. prove the next arity's threshold with a uniform lifting.
