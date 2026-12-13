# Exact maximum snake in a 13 × n rectangle

Let T(13,n) be the largest size of a set of cells in a 13-by-n rectangle whose orthogonal adjacency graph is a single induced path. Its endpoints are unrestricted and it need not move monotonically across columns.

**Theorem.** For n=1,2,3,4,5,6 the values are 13, 20, 28, 36, 43, 51 respectively. For every n≥7,

    T(13,n) = 8 n + 3 + [n modulo 6 is 0, 4 or 5].

The correction has least period six. The dated [literature gate](STATE-OF-THE-ART.md) identifies Niu's all-length results through height 12 and his explicit next target of 13. This work does not give a closed form in both dimensions.

## Exact frontier model

Use Niu's exact frontier construction, represented here as an integer bracket word. A candidate occupies contiguous columns; in any valid prefix every component is a path. Except for a completed configuration, each component must contain a frontier cell of degree less than two or else it could never connect to anything later. An isolated cell contributes two unused degree slots. A nontrivial path component has two endpoints; at most two of them can still be open in the frontier. If only one of them is open, it accounts for one forever-hidden endpoint, and the total hidden endpoint count cannot exceed two. The planar components' open pairs are noncrossing in row order: disjoint paths contained in the strip to the left cannot connect four alternating points of its right boundary. Their pairings therefore have a unique nested-bracket encoding. An occupied but saturated cell is kept as an occupancy marker, with no component identifier, since it cannot participate in any future edge.

For a proposed nonempty next-column mask, add every grid edge with both endpoints occupied, including all mandatory same-row seam edges. Reject degrees above two. Contract each earlier path component to a point and test for cycles in the resulting graph; because earlier components are trees, contraction preserves acyclicity (including parallel-edge cycles where relevant). Reject any component which cannot now reach a later column, unless it is the entire completed path; that exception enters a terminal accepting state with no successors. Reject more than two hidden endpoints. The other accepted state records new frontier degrees and connectivity of open endpoints. Reachable profiles that can never lead to acceptance are pruned by reverse reachability. Singletons and paths confined to the first column are handled directly by the starts. Conversely any sequence of legal moves reconstructs the columns, with each prefix a forest of paths, and an accepting state gives one connected path. Thus each stage's maximum acceptance score is the largest snake meeting the first and last column. A snake is translatable to start at the first column, so the rectangle optimum is the running maximum of these acceptance values.

The primary compiled engine contracts the new-column vertical runs first and uses disjoint sets for joins across earlier components. The corroborating engine explicitly builds the graph of old components plus new cells, traverses connected components, and checks treehood by vertex and edge counts. They share the input encoding and exact max-plus DP, but not transition-generation logic.

## Infinite step, finite certificate

Both engines generate 766,428 reachable profiles and 68,383,376 transitions. The accepting-coaccessible graph has 472,446 profiles, 30,810,121 transitions and 12,281 accepting profiles (including the terminal state). With negative infinity for impossibility, let v_n be the vector of maximum selected-cell counts after n columns. Enumerating masks and relaxing along the exact transfer gives the **coordinate-by-coordinate equality**

    v_55 = v_49 + 48.

Each step adds the destination mask popcount and takes a maximum. Consequently it commutes with adding a finite constant to every finite entry, so v_(n+6)=v_n+48 for all n≥49 by induction. This proves an infinite recurrence, not an extrapolation from finite leading values. Both engines match on all 55 computed exact values in [values.txt](values.txt), and these values are strictly increasing in n. The recurrence perpetuates that property, so the exact-span and rectangle maxima coincide here. The six exceptions are read off directly; the closed form is checked at n=7–54 and propagated from n=49. Its offsets do not have a nontrivial cyclic period smaller than six.

## Independent literal controls

A direct path DFS extends each endpoint only to an unused cell adjacent to exactly that endpoint among used cells. There is no frontier encoding in this check. It agrees on 32 rectangles with heights 1–8 and widths 1–4 after visiting 291,476 directed path prefixes. The primary frontiers also reproduce the published height-6 one-sided certificate v_(13+8)≤30+v_13 and T(6,80)=302. Both width-13 engines prove the same recurrence and agree on every exact computed width.

The six lines of [witnesses.txt](witnesses.txt) supply explicit optimal column masks for n=49–54. Their independent Python verifier reconstructs each actual grid path, finding the same frontier before and after a stretch of six columns of total weight 48, at seams 12, 10, 8, 8, 8, 8 respectively. Matching literal interfaces can be joined repeatedly: all inter-column edges depend only on occupancy, degrees and connectivity of open endpoints. The verifier also rebuilds 30 literal instances by taking zero, one, two, four and eight copies of these six blocks. Thus sufficiently long lower bounds admit explicit grid witnesses independent of the exact-state DP used for the upper bound.

Run `bash replay.sh` (C++17, Python 3, no dependencies). This deliberately runs the two memory-heavy compiled checks **sequentially**, then the independent literal path and witness checks. See [hypotheses and scope](https://github.com/InfinitySpeed/mathematical-results/blob/bf9ed4581ae0d03f1f8f139bbf24034681a38cb5/Open-Problems/2026-12-13/0030-utc-width-13-snake-polyomino/HYPOTHESES.md) for what was tested and what remains open.
