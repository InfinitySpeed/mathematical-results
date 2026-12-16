# Hypothesis ledger
Four adaptive stages. Tested or settled: 18. Not tested: 32. Counts such as 287,496 refer to instances/rounding checks, not research hypotheses.

## I. Constraints and failed simplifications
1. Local packing determines the global optimum on all multiforests: false, public Proposition 5.2, replayed for 30 sizes.
2. bins have at most two occupants above 1/3: proved from sum.
3. No heavy-heavy pair can fit: proved from sum.
4. Light-light compatibility is complete across bundles: proved, also below the 1/3 threshold.
5. The local two-item optimum is determined by maximum heavy-light matchings: proved; 14,452 literal matching checks.
6. Arbitrarily prescribed alignments can be realized on rooted forests whenever a bundle uses distinct bins: proved by injection extension.

## II. Construct a common packet partition
7. Group floor(l_e/3) pairs in every bundle: proved sufficient in combination with the next rules.
8. Keep the lightest residual items: proved sufficient by order statistic domination.
9. Keep ceil(k_e/3) heavy-light matches for each light bundle: proved feasible, including heterogeneous weights.
10. Replace ceiling by floor without changing the later pairing guarantee: false for this construction/relaxation; l=2,k=2,h=2 in one light bundle (heavy partners external), B=2; floor takes zero matches, light items cannot pair across bundles, yielding four bins instead of three.
11. Leftover light items admit an exact complete multipartite matching rule: proved by largest-two peeling.

## III. Round both bottlenecks
12. The half-of-residual bound always meets ceil(4b/3): proved.
13. The largest-bundle bottleneck always meets the same bound: proved via coupled residues.
14. A bound on skeleton degree is essential for these two inequalities: false; neither inequality includes degree, replayed degrees 2–8.
15. A common weight in each bundle is required: false; lack of compatible internal heavy-light pairs suffices, heterogeneous instances replayed.

## IV. Validate scope and boundary
16. Published hard sequence belongs to the homogeneous-bundle subclass and saturates its new bound: proved; 30 integer-encoded replays.
17. O(bp)-density of compatible internal heavy-light pairs is allowed with an explicit penalty: proved via deletion comparison of local optima.
18. The theorem depends on >1/3 for construction, rather than only for benchmark identification: false; the proof uses the pair-only benchmark B* at all positive weights.

## Not tested
19. Remove additive rounding for every B.
20. Floor(4B/3) for separated forests.
21. Exact finite worst case at B=1 mod 3.
22. Exact finite worst case at B=2 mod 3.
23. Fixed B exact classification of equality.
24. Arbitrary internal heavy-light pairs with the same coefficient.
25. Mixed bundles with exactly one compatible pair each.
26. Nested internal threshold-compatibility matchings as reusable packets.
27. A global trade-off selecting packet sizes in each bundle adaptively.
28. Improve the internal-pair penalty factor below 2/3.
29. Extend to cactus skeletons without a leading increase.
30. Extend to unicyclic skeletons with a constant number of extra colors.
31. Extend to bounded treewidth.
32. Extend to bounded feedback-edge number.
33. Extend to chordal bipartite skeletons.
34. Extend to arbitrary bipartite skeletons above 1/3.
35. Exact cycle parity criterion for prescribed local packets.
36. Repair two-port conflicts using color switches.
37. Characterize viable prescribed pairings on arbitrary subdivisions.
38. Introduce triple packets for weights just above 1/4.
39. Handle weights in {1/3,1/2,1}.
40. Handle pairwise incompatible triples only on selected vertices.
41. Optimize the approximation against weighted degree instead of B.
42. List-version with a uniform lower bound on edge lists.
43. Online version under revelation by tree depth.
44. Dynamic maintenance under changing bundle multiplicity.
45. Recover exact minimum color count using a finite frontier alphabet.
46. Complexity of the exact threshold for homogeneous bundles.
47. Certifiable factor better than 4/3 for path skeletons.
48. Sharp ratio for stars with parallel bundles.
49. Sharp ratio when all heavy weights are 1.
50. Sharp ratio when light weights all coincide.
