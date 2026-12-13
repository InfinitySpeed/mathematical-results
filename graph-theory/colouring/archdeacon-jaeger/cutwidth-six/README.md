# Orientable five-colour double covers at cutwidth at most six

**Theorem.** Every finite loopless bridgeless cubic multigraph of cutwidth at most six has an orientable five-colour cycle double cover. The bound is on the width of a vertex ordering, not on the number of vertices. We make no claim at cutwidth seven or at unbounded width.

Cutwidth at most six means the vertices have an ordering such that for every initial segment, at most six edges join the segment to the unprocessed vertices.

## Flow encodings

Let R be the twenty A4 roots e_a−e_b with a and b different in {0,1,2,3,4}. A feasible R-flow assigns one such root to each oriented edge and balances the signed sums at each vertex. Such a flow gives the desired orientable cover: each coordinate is a directed balanced subgraph, and each edge occurs in exactly two distinct coordinates, with opposite directions. Conversely any such cover gives an R-flow.

Compare these flows to the classical nowhere-zero flows over the additive group F_2^3, which have seven allowed nonzero edge labels. Every bridgeless graph has one, by the nowhere-zero 8-flow theorem and the group-order invariance of nowhere-zero flow existence. Alternatively the six-flow theorem and group-order invariance imply it. See François Jaeger's survey, pp. 75–78, https://www.math.ucdavis.edu/~deloera/MISC/LA-BIBLIO/trunk/Jaeger2.pdf.

At each vertex of a prefix of a width-six layout, replace edges to the future by ordered dangling ports. Define the two spectra to be the sets A and B of allowable ordered boundary label tuples for each of the two flow types. Balance holds at every processed vertex. A prefix with no B tuples cannot belong to a final graph with a classical nowhere-zero flow. When there are no ports, a nonempty spectrum consists of the empty tuple.

## Exact one-vertex updates

For each boundary tuple and each set of r old ports incident to the new vertex, remove those ports, and append the new 3−r outgoing ports. Their common local rule is that the sum of the three outward labels from the new vertex is zero. At a consumed port the outward label is the negative of the old one; over F_2^3 this equals the old one. Enumerate every legal triple at the new vertex. The new width is w+3−2r. The resulting updated spectrum is exact, since all constraints other than the new vertex were already satisfied. This rule is monotone with respect to inclusion of spectra.

In A, identify tuples under a common permutation of the five colours and simultaneous sign reversal. In B, identify tuples under invertible linear maps of F_2^3. These symmetries preserve balance and commute with every local update and with boundary port permutations. Working with orbit representatives therefore loses no solutions to the tracked questions. Any chosen port reordering must be the same for both spectra.

## An independently checked inductive certificate

The certificate lists 2703 pairs (L,B) by width. The first entry is a **lower bound** on the exact A-spectrum, not necessarily its full value; the second is exact. The widths 0 through 6 have respectively 1, 0, 1, 1, 16, 876, 1808 states. The unique width-zero state has both spectra nonempty and contains the initial empty-prefix pair.

For each listed state, try **every** subset of its ports that can be consumed by a cubic vertex without exceeding width six. Compute the exact local images of L and B. If the B-image is empty, nothing must be shown. Otherwise, up to a shared reordering of the ports, the table must contain a pair whose B equals the image and whose L is contained in the L-image. Independent check.cpp verifies precisely these implications, checking 85,293 eligible transitions. This is a finite inductive invariant: induction in the number of vertices shows that every prefix that extends to a bridgeless complete graph is represented by a table entry, with L contained in its actual A-spectrum. At width zero this guarantees a nonempty A-spectrum, for arbitrarily many vertices.

The discovery algorithm uses dominance: given the same exact B (and port order), a smaller L is a stronger invariant entry. This optimisation is not trusted by the checker, which independently computes the local images and checks table closure from scratch. No graph-size enumeration is used in the theorem.

For a non-3-edge-colourable example inside the class, label the outer and inner pentagons of the Petersen graph with vertices 0 through 4 and 5 through 9. Use outer edges i–(i+1), inner edges (5+i)–(5+(i+2)), and spokes i–(5+i), all indices modulo five. Order the vertices 9,6,8,7,5,4,3,2,1,0; direct edge counts certify width at most six.

As a corollary the cover property also holds for graphs assembled from these graphs by 2-edge or 3-edge sums: balanced pairs are opposite roots and balanced triples are directed triangles of roots, respectively, and in each case all possible ordered balanced tuples lie in a single global colour orbit. Thus the covers of two already solved sides can be relabelled to glue. This corollary does not establish such a decomposition for arbitrary cubic graphs.

## Replay

Run `bash replay.sh` (Python 3, C++17 and standard shell tools). This checks the pinned SHA-256, extracts the certificate into a temporary directory, compiles the independent checker and checks all inductions. The large certificate is compressed in [certificate-bundle.tar.gz](certificate-bundle.tar.gz). The discovery code is inside the bundle but is not run by the checker. A passing run ends with `Closure verified, 85293 eligible transitions.`

This does not decide cutwidth seven or the unrestricted conjecture.


Source: [pinned research dossier](https://github.com/InfinitySpeed/mathematical-results/blob/18caf94a5fa79a888d8b4ea117ebb29c4ed42a05/research-notes/archdeacon-jaeger/10-continued-research/archives/Jaeger-cutwidth-six.tar.gz).
