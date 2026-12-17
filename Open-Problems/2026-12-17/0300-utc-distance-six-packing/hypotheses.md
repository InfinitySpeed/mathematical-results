# Five adaptive iterations, 16 tested, 34 not tested

| ID | Stage | Test | Outcome |
|---|---:|---|---|
| H1 | 1 | Reconstruct and check published 2520 witness | True; two occurrences of 20; not a new coloring |
| H2 | 1 | All eight one-block choices on credited scaffold | Exactly 010 and 110 legal; all four seams legal |
| H3 | 1 | 19 labels with period 252 on credited scaffold | Individual spacing caps give at most 34 for 35 holes |
| H4 | 2 | Joint 19-label repair at 504 on each compatible phase pair | Capacity deficit for one; exact cover empty for other three |
| H5 | 2 | 20 labels at period 252 with phase 010 | Found a complete valid witness |
| H6 | 2 | 20 labels at period 252 with phase 110 | Found a second complete valid witness |
| H7 | 2 | Check both witnesses with an independent signed-displacement verifier | Passes every color and infinite wrap |
| H8 | 3 | Can any optimal-low-five 20-coloring have period below 252? | No; 84 and 168 fail universally by high-color capacity |
| H9 | 3 | Add all selected printed limiting inequalities to integral periodic counts | Verified first unexcluded periods 16380/408/279/210 |
| H10 | 3 | Speed up period bound by deriving necessary interval for x | Exact agreement for 4×1000 controls, then larger scan |
| H11 | 4 | 18 labels finishing the credited scaffold at arbitrary period or aperiodically | No; capacity sum 179/1323 against 35/252 |
| H12 | 4 | Can phase maximum means be certified independently of Karp? | All checked by potentials and tight cycles |
| H13 | 5 | Near-source 19-coloring by independent exact repair around the two missing cells | No repair through radius 140 in this local model; larger radii capped |
| H14 | 5 | Near-source 19-coloring via high-only tabu | Completed bounded schedules produced no witness; later schedules stopped |
| H15 | 5 | Near-source 19-coloring via full-label tabu | Three completed 450000-iteration variants each retained two conflicts |
| H16 | 5 | Short ejection chains with low and high labels | No chain completing either anchor in the completed small budgets |

An early inconsistent local-repair output left vacancies. The complete-word gate rejected it; a bit-count mask was corrected and the local runs above refer only to the corrected code. No false candidate is counted as a valid word.

## Not run
17. Global 18 lower bound.
18. Construct a 17-label period at or above 16380.
19. Construct a complete nonperiodic 17-coloring.
20. Global exclusion of 17 apart from periodic cases.
21. Test period 210 with a different lower layer.
22. Test period 211 with a different lower layer.
23. Exact capacity of joint colors 8–10.
24. Exact capacity of joint colors 9–12.
25. Explicit complete period-756 19 search.
26. Explicit complete period-1008 19 search.
27. Variable nonuniform color-7 phases.
28. Defects in the color-8 lattice.
29. Change color-6 residues on alternating blocks.
30. Alternative first-five critical components.
31. Mix two different critical components.
32. Reoptimize five-color layer for 19.
33. Inject vacancies and solve open-boundary joins.
34. Finite automaton branch on color-20 cutset.
35. Derive stronger global weighted tradeoff for colors 10 and 11.
36. Interval certificates involving every tail color.
37. Use no-min-gap runs to couple four high labels.
38. Period 225 with unrestricted scaffold.
39. Period 226 with unrestricted scaffold.
40. Period 227 with unrestricted scaffold.
41. Period 228 with unrestricted scaffold.
42. Period 229 with unrestricted scaffold.
43. Full uniqueness of the period-252 witnesses.
44. Classify all completions at period 252.
45. Minimum number of color-20 entries at length 2520 globally.
46. Global upper bound 19 via variable-width concatenation.
47. Find exact first admissible 18-color period.
48. Sharp robustness threshold around reference scaffold.
49. Bound joint capacity on 37 marked residues rather than individual sum.
50. Find minimum period with both low-four and low-five optima.