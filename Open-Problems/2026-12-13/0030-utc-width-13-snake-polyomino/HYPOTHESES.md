# Hypothesis ledger

A scope-specific computational check is not a new structural hypothesis. We tested the 13 numbered ideas below in four adaptive iterations. The later entries are explicit follow-up hypotheses, not counted or reported as tested. No timeouts are treated as mathematical negatives.

| ID | Stage | Hypothesis, actual test, and outcome |
|---|---:|---|
| H01 | 1 | At most two active cells per frontier component suffice. Derived from the endpoint structure and tested by transition assertions over the complete width-13 closure; verified. |
| H02 | 1 | Paired endpoints can be stored in a correctly nested bracket word. Proved by planarity; no mismatch on either complete closure. |
| H03 | 1 | Storing saturation but ignoring the component identities of saturated cells preserves transitions. Proved by contraction; verified against 32 independently enumerated rectangles. |
| H04 | 1 | The quotient reproduces the height-6 period-8, shift-30 one-sided control. Verified at the published base 13; T(6,80)=302. |
| H05 | 2 | The reachable width-13 state graph closes within the bounded run. Verified: 766,428 states, 68,383,376 transitions. |
| H06 | 2 | Backward pruning to accepting states preserves all exact span optima. Proved by reachability; the exact retained graph had 472,446 states and 30,810,121 transitions. |
| H07 | 2 | The width-13 correction is constant after subtracting 8n. Falsified: T(13,49)-392=3, T(13,52)-416=4. |
| H08 | 2 | Scalar equality for T with period six is plausible but must not be used by itself as a proof. Checked the first 55 widths; used the full-vector condition instead. |
| H09 | 3 | The useful full vector has an exact period of six with gain 48. Verified at columns 49 and 55 on both engines. |
| H10 | 3 | The published cutoff at 12 can be crossed without monotonic-path assumptions. Both engines use arbitrary endpoint placement, independently agree on every exact width-13 value through n=55, and prove the same recurrence. |
| H11 | 3 | The apparent all-n expression starts at column 7. Verified by finite prefix and recurrence; 6 fails the eventual correction. |
| H12 | 4 | Every residue class has a literal optimal path with an internal repeatable block of exactly six columns and 48 cells. Independently verified six instances at n=49–54; all 30 expanded or shortened literal paths valid. |
| H13 | 4 | A saturated terminal component can be represented as a sink and still yield explicit witnesses. Verified literally for the six extracted optimal families. |

## Untested follow-up hypotheses

14. Width 14 reaches scalar periodicity before column 80.
15. Width 14 reaches whole-vector periodicity before column 160.
16. Width 14 can be solved from a one-sided rather than exact vector shift.
17. Adding horizontal reflection reduces useful closure by nearly two without increasing the onset.
18. Reversal in the sweep direction can give a sound bidirectional transfer reduction.
19. Tracking a canonical last open endpoint first reduces adjacency build time.
20. A subset-convolution filter can cut mask enumeration before connectivity.
21. Enumerating masks with a prescribed number of horizontal attachments is faster than submask scanning.
22. Symbolic saturation elimination gives a reduced transition graph with equivalent accepting maxima.
23. The coaccessible frontier can be recognized by a direct criterion instead of reverse closure.
24. Every live singleton endpoint can be pushed into one of two canonical boundary patterns without score loss.
25. Critical width-13 cycles have period divisible by six.
26. The width-13 critical graph has a single strongly connected component up to reflection.
27. Every width-13 critical orbit has six-column blocks equivalent to one of the recorded pumps.
28. Some optimal width-13 residue classes require distinct critical SCCs.
29. A small max-plus potential proves the slope eight without constructing the full transition graph.
30. A finite-state potential of locality two columns can certify slope eight.
31. A discharging bound on vacancies can prove the +4 excess.
32. The +3 residues can be separated by a mod-six invariant of the two ends.
33. A closed-form family can realize every optimal value with an onset below the finite exact certificate.
34. The minimal-width pumps can be chosen to use only one endpoint interface up to vertical symmetry.
35. An optimum frequent six-column pump can be embedded into all sufficiently wide extremizers.
36. All very wide extremizers can be produced by pumping finitely many optimal templates.
37. The number of extremal paths has a rational generating function for fixed height.
38. The number of extremal path shapes modulo reflection is eventually governed by the same growth as oriented placements.
39. The scalar period can be inferred from the critical graph without iterating to the onset.
40. A local bound improves the general upper slope for all heights congruent to 1 modulo 3.
41. Infinitely many heights achieve the degree-cap slope.
42. A corner-endpoint constraint changes only the constant term at height 13.
43. Requiring both ends on opposite boundary columns changes the limiting slope at height 13.
44. Enforcing path direction monotonicity changes the limiting slope at height 13.
45. Distinct asymptotic offsets arise for forbidden boundary rows.
46. A cyclic horizontal seam gives a width-13 induced-cycle slope eight.
47. Wrapping the height rather than the length changes the leading width-13 slope.
48. A single deleted cell in an otherwise full strip is bypassable at bounded optimal loss.
49. A periodic deleted-cell obstacle pattern admits a width-13 max-plus quotient with a small period.
50. An explicit uniform bound on the scalar onset can be bounded by an exponential of the physical strip height.
