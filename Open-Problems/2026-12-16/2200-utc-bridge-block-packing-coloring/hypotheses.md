# Hypothesis ledger

Four adaptive stages: 21 hypotheses assessed, 29 untested. Exhaustive finite graphs, attachments, and candidate triples are controls, not additional hypotheses.

## I. Locate the interface
1. The published 1-subdivision result already resolves (1,1,2,3): false by the tuple comparison; both statuses documented.
2. An odd cycle can pass through a bridge: false, by the cut property.
3. A bridge can shorten a path within one bridge-deletion block: false, by the block tree.
4. Bridge ports can coincide inside a nonsingleton subcubic block: false by internal degree >=2.
5. Incomparable blocks can impose distance-three constraints on chosen vertices that avoid incoming ports: false by the two mandatory endpoint segments.
6. Three or more bridges can generate a distance-three conflict with a descendant that avoids its incoming port: false by length.
7. A middle nonsingleton block can connect a two-bridge distance-three conflict to a descendant that avoids its incoming port: false by distinct ports.

## II. Transfer the packing labels
8. A single intermediate singleton can create a distance-three conflict: true; 5,083 cross-pair controls of this type.
9. At most one upper selected vertex can conflict with the given lower block: proved by separation >=3 and the length cases.
10. Bipartite local distance-three constraints alone suffice for the flip argument with arbitrary fixed pins: this argument needs port coherence; arbitrary color equations with two opposite pins are inconsistent.
11. Port-coherent local colorings can be assembled without backtracking on a rooted tree: proved.
12. The two resulting palettes both have distance four, not just one: proved and checked on the full assembled graphs.

## III. Repair an occupied port
13. An occupied subcubic incoming port always has internal degree two: proved for nontrivial blocks.
14. Replacing such a selected port by either neighbor preserves the odd-cycle transversal: proved by the two internal incident edges.
15. At most one unit of distance is lost in each displaced pair: proved by the triangle inequality.
16. The only internal distance-three conflicts after a switch form a star: proved and 3,563 observed.
17. The moved vertex is the only selected vertex within two of the incoming port: proved; checked by the interface oracle.

## IV. Sharpness and scope
18. A single distance-three palette always suffices for subcubic cacti: false, four-triangle witness, all 81 choices checked.
19. Both packing palettes can demand distance five on this family: false, three-triangle witness, all 27 choices checked.
20. This family is contained in the claw-free or (3,0)-saturated hypotheses: false, verified explicit graph outside both and outside 1-saturation.
21. Genuine large transversals occur within one bridge-deletion block: proved by the ear-cycle construction, 72 further controls up to transversal size 24.

## Not tested
22. Extension to all blocks with a 2-packing (distance three) odd-cycle transversal.
23. Port coherence for every locally (1,1,3,3)-colorable block.
24. Sufficiency of coherence at a single optimally chosen root direction.
25. Root-independent certificate using all port states.
26. Gluing across two-edge cuts.
27. Gluing across three-edge cuts.
28. Transfer through 2-vertex separators.
29. Allow a non-subcubic bridge degree at a nontrivial block vertex.
30. Complete minimal obstruction list for port coherence.
31. Complexity of finding the 3-packing transversal.
32. Fixed-parameter algorithm in transversal size.
33. Characterization for 2-connected series-parallel blocks.
34. Characterization inside generalized prisms.
35. Guarantee on bridgeless cubic planar blocks with large girth.
36. Petersen replacement gadgets that preserve all port constraints.
37. Characterize cacti that admit (1,1,2).
38. Characterize cacti that admit (1,1,3).
39. Universal asymmetric (1,1,3,4) on the theorem class.
40. Weighted distance version.
41. Directed distance version.
42. List packing colorings with prescribed labels.
43. Online assembly without a fixed root.
44. Terminal-pair enumeration for the five-class packing of triangle expansions.
45. Fractional packing variants.
46. Force both packing palettes to have bounded relative size.
47. Sharp minimum size of nonclaw-free mixed-block obstruction to (1,1,4,4).
48. Density consequences for packing-independent sets.
49. Transfer to iterated line graphs.
50. Full Gastineau–Togni conjecture.
