# Hypothesis ledger

Four adaptive rounds, 27 assessed, 23 deferred or untested. See the [proof](RESULT.md) and [bounded replay](verification/private_blocks.js).

## Literature gate and shortcut failures

1. **Linial already settles prescribed orthogonality.** Rejected: these are stronger questions.
2. **s=3 is implied by AHH without an extra short-path hypothesis.** Known from Theorem 1.7.
3. **Transitive shortcuts preserve prescribed s-optimality.** Refuted by a five-vertex cyclic example at s=4.
4. **A smaller graph changes the 4-norm.** Impossible for n<=4.
5. **Acyclic orientation preserves every pack optimum under transitive shortcuts.** Refuted by the exact five-vertex two-pack example.
6. **The s-norm loss per arc is at most one.** Refuted; sharp bound s.
7. **A single arc increases lambda_k by at most floor(n/(k+1)).** Proved, sharp on equal disjoint chains.

## Forward-private backbone

8. **Forward chords are safe with exterior attachment only at the two ends.** Proved by contiguous prefix/suffix replacement.
9. **Cyclic exterior breaks the proof.** Refuted: exterior incidences are unchanged.
10. **One whole path can use both endpoints in separate visits.** Handled by disjoint prefix and suffix with original order.
11. **Paths wholly inside a traversed block prevent filling it.** No; they can be absorbed.
12. **Exact equality of multisets of path weights is needed.** No; weak majorization suffices.
13. **Two disjoint blocks need not preserve profiles when combined.** Refuted by sequential replacement and 220 fixture controls.
14. **Additional interior ports preserve forward profiles in general.** Refuted: 20 failures among 611 perturbations and explicit examples.

## Full completion at two ports

15. **Both terminal Hamilton directions are necessary.** Proved via exterior source and sink.
16. **The terminal paths must share a bidirected spine.** Not needed; explicit four-vertex no-digon example.
17. **Using two arbitrary Hamilton orders as prefix/suffix always guarantees disjoint allocation.** Not used; the proof transfers weight to one longest receiver instead.
18. **An exterior transit portal has an extendible fragment.** False; leave it singleton.
19. **Zero and one port have analogous exact characterizations.** Proved.
20. **Weights constant inside the block may be nonunit.** Proved by weighted transfer.
21. **Hamilton existence in every context already determines both complete profiles.** Proved by necessity and sufficiency.
22. **Different internal orders destroy preservation.** No failures in 1091 different-order fixtures.

## Many ports and strong Berge

23. **A port clique plus terminal Hamilton paths avoiding other ports suffices for arbitrary port counts.** Proved by collapsing all donor fragments.
24. **The many-port sufficient criterion is necessary.** Untested.
25. **The AHH-to-Berge reduction extends beyond short cliques when allowed completion is faithful.** Proved.
26. **No extra hypothesis is needed to apply blanket completion.** Refuted by the five-vertex shortcut example; unrestricted implication remains open.
27. **A one-way private backbone can be completed forward without a reverse path.** Proved.
28. **Tiny subset enumeration agrees with literal full path and partition replay.** 800 independent checks plus explicit counterexamples.

## Deferred hypotheses

29. **Exact characterization for three ports.** Untested.
30. **Exact characterization for four ports.** Untested.
31. **Necessary conditions at arbitrarily many ports.** Untested.
32. **A third occupied interior port.** Untested.
33. **Nested blocks with overlapping boundaries.** Untested.
34. **Short paths with arbitrary exterior neighborhoods.** Untested.
35. **Remove all hypotheses from Question 4.1.** Untested.
36. **Strong Berge at s=4.** Untested.
37. **AHH for arbitrary two-path packs.** Untested.
38. **Implement a palette gadget encoding all short-path conflicts.** Untested.
39. **Nonconstant interior vertex weights.** Untested.
40. **Weaker many-port sufficient traversal profile.** Untested.
41. **Cyclic order of three or more interchangeable ports.** Untested.
42. **Preserve fixed exact path-length demands rather than majorization.** Untested.
43. **Sharp loss for two simultaneous shortcuts.** Untested.
44. **Recognize every safe transitive shortcut.** Untested.
45. **Infinite strict extension via a locally semicomplete completion.** Untested.
46. **Semiring composition of multiport profiles.** Untested.
47. **Extend to path–cycle partitions.** Untested.
48. **Overlapping private subpaths.** Untested.
49. **Minimal counterexamples for every extra interior contact type.** Untested.
50. **Quantify improvement from adding only a sparse subset of the missing clique arcs.** Untested.
