# Adaptive hypothesis ledger

Five stages. **14 hypotheses tested or proved**, 36 not tested. Repeated graph/palette configurations are not extra hypotheses.

| ID | Stage | Hypothesis | Evidence and result |
|---|---:|---|---|
| H01 | 1 | A colored matching interpretation continues to hold with missing spokes. | Exact bijection; arbitrary selected triangle lists are allowed. |
| H02 | 1 | Fixing the retained core edges leaves separate vertex cover problems for the colors. | Exact formula, also independently checked by the tiny resource search via the covers constructed below. |
| H03 | 2 | For a forest the integral packing and cover optima always coincide with arbitrary vertex palettes. | Proved by recursive matching and a simultaneous root-spoke cover invariant. |
| H04 | 2 | Even arbitrary deletions of individual triangles preserve the forest min-max. | Same proof since only edge availability lists enter. Witness replay on 1,800 arbitrary-list forests. |
| H05 | 2 | Blocking an arbitrary set of root spokes changes the optimum only via deletion of those color nodes from one local bipartite graph. | Exact recursion. Critical colors are exactly the right vertices exposed by no maximum matching. |
| H06 | 3 | Two colors on an even cycle cannot create a gap. | Proved using bipartite conflict graph; all 4,352 labeled palette configurations at C4 and C6 pass. |
| H07 | 3 | C4 preserves equality for all actual graph palettes, even with arbitrarily many colors. | Exact proof via full colors and opposite edges. Exhaustive additional 69,632 labeled configurations over three or four colors. |
| H08 | 3 | The C4 equality extends to arbitrary selected triangle lists. | Refuted by bitmask lists [5,3,6,4], a C7 conflict graph and values 3,4. |
| H09 | 4 | An even core cycle may create a gap even for full graph-induced lists. | Proved for every even n≥6 by explicit three-switch construction with conflict graph C_(n+3); tested at seven sizes. |
| H10 | 4 | The defect tau−nu is bounded by the active core cycle rank. | Proved using a minimum feedback edge set and forest equality. |
| H11 | 4 | Unicyclic triangle-free cores obey the sharp improved factor 3/2. | Use the additive bound and the K4-free packing-one characterization; C5 with one color attains it. |
| H12 | 4 | The additive bound can be tight with arbitrarily many cycles in connected, bipartite, fully active cores. | Proved via even-cycle witnesses joined by bridges with private colors. |
| H13 | 5 | One closing edge has an exact test using blocked packings and forced covers of the forest. | Proved; directly cross-checked on 4,500 cyclic palette configurations, 8,768 constrained cover queries. |
| H14 | 5 | Square cores with a small number of appended leaves or attached square blocks might create a gap in simple three-color samples. | The corresponding tests found no violation (6,000 assignments across four shapes); no universal claim in those larger classes. |

Replay also checks 3,600 forest witnesses in all, of which 1,980 have independent exhaustive resource optimum checks; at two colors C5 and C7 provide 33 and 129 labeled gap cases, respectively. Random tests of even cycles at larger palettes yielded no gaps in the selected random sample, in contrast to the explicit witness.

## Untested follow-up hypotheses

| ID | Proposed question, not a counted result |
|---|---|
| H15 | Every cactus with only square blocks and actual palettes has equality. |
| H16 | Allow a square block to interact with two independent parent frontiers. |
| H17 | Classify all square obstructions for abstract lists. |
| H18 | Sharp ratio for bipartite unicyclic cores and arbitrary vertex palettes. |
| H19 | Characterize all even-cycle gap patterns under three colors. |
| H20 | No gap for any even cycle with palettes nested by inclusion. |
| H21 | Characterize odd-cycle equality under two colors via the conflict graph. |
| H22 | Find an alternating certificate for weighted unit-center list packing. |
| H23 | Extend the forest theorem to integral resource capacities. |
| H24 | Extend the forest theorem to arbitrary weighted covering costs. |
| H25 | Describe all minimum covers on forests via the local color matroids. |
| H26 | Find a concise matching-only proof of the unicyclic closure criterion. |
| H27 | Remove exponential dependence on palette size for one closing edge. |
| H28 | Replace the feedback edge bound by the minimum number of activated surplus cycles. |
| H29 | Strengthen the bound using palettes whose colors live on disjoint cycles. |
| H30 | Replace the independent color set by a matching with extra triangle types. |
| H31 | Replace the independent color set by a forest with bounded overlap. |
| H32 | Find an exact criterion for theta cores. |
| H33 | Find an exact criterion for a pair of cycles with a common edge. |
| H34 | Resolve the smallest possible bipartite unicyclic example with defect one by vertex count. |
| H35 | Classify whether three switches are necessary in all minimum even-cycle obstructions. |
| H36 | Analyze caps from disjoint common-support components. |
| H37 | Improve the ratio for dense missing-spoke joins of an arbitrary triangle-free core. |
| H38 | Adapt the original Vizing-style argument to one exceptional palette. |
| H39 | Construct a complete block-elimination rule for uniform color sets but sparse triangle lists. |
| H40 | Obtain a fractional-to-integral matching comparison for all partial joins. |
| H41 | Relate the integral defect to an odd-hole transversal of the conflict graph. |
| H42 | Check whether any forest-list conflict graphs are perfect. |
| H43 | Establish equality for core graphs with a universal hub after deleting it. |
| H44 | Extend the root-critical-spoke property to rooted outerplanar blocks. |
| H45 | Characterize when the edge-cover objective is submodular on a cactus. |
| H46 | Bound the defect under bounded core treewidth independently of palette size. |
| H47 | Pick minimum feedback edges by bounded exact triangle impact rather than support size. |
| H48 | Prove possible improvements under maximum core degree three. |
| H49 | Use augmenting paths to get a new global triangle-packing bound in sparse graphs. |
| H50 | Prove that a minimal general counterexample has no replaceable forest-list region. |
