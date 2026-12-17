# Scoped exact scan

The input seed and its series–parallel certificate are in Pintér, §3. Every contraction/deletion descendant is still $K_4$-minor-free; edge subdivision preserves this class too (subdivide an edge in a width-two decomposition, using a bag containing its ends and a bag for the new vertex). The replay checks simplicity, degrees two or three, and connectivity after any one vertex is deleted. Rings of the published two-terminal modules and connector paths are series-parallel (series along the chain, and final parallel closure). Normalizing the labeled graph deduplicates some encodings, not graph-isomorphism classes; the arbitrary-length ring scan deduplicates the circular module descriptions under rotation and simultaneous reversal.

## Exact oracle

Use a Boolean variable per vertex, true iff red. For every vertex v, the clause saying v is blue or at least one neighbor is red rules out isolated red vertices. For each distinct pair of neighbors a,b of v, require at least one of a,v,b red; this bounds blue degree by one. For each simple four-vertex path, forbid all four variables being red. The three clause types are exactly the definition. The included deterministic DPLL exhausts both branches with only sound unit propagation. No timeouts are counted as colorable or excluded.

## Four stages — 14 tests, 36 not tested

1. One, two and three successive admissible edge contractions: 12, 66, 228 distinct labeled encodings, all colorable. The published G40 was a separate negative control.
2. Rings with two, three and four Q/R modules using connectors of lengths one or two, with at most 40 vertices: 40, 512, 1,056 encodings; the four detected obstructions all have order 40.
3. Four mixed operations: delete then contract (149), contract then delete (124), contract twice then subdivide (3,428), and contract twice then delete (704). All colorable. The filters require two-connectivity and subcubic degree at the relevant generation stages.
4. Rings made of 1, 2, 3 or 4 copies of Q or R with either orientation, connectors of any positive lengths, under order 40: 58, 1,066, 2,528, and 125 descriptions modulo cyclic rotation/reversal, respectively. All colorable. For the one-module case use a connector of length at least two because Q and R already have a terminal edge. Five modules need at least 45 vertices. This exhausts precisely the described ring family below 40.

No update to the unrestricted best known bound. Arithmetic encodings repeated across stages are not independent cases and are not added into a global unique-graph count. The other 36 candidate tests were not run.
