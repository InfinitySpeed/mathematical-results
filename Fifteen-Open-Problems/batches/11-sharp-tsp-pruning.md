# Sharp 4/3 loss from symmetric near-complete nearest-neighbor pruning

**Proposition.** Let a complete metric TSP instance have (nge4) vertices. At each vertex retain its (n-2) nearest other vertices, breaking ties arbitrarily; keep an undirected edge if either endpoint retains it. The resulting graph has a tour of length at most (4/3) of the complete-graph optimum. The worst-case constant is exactly (4/3), even in full-dimensional Euclidean 3D.

## Proof of upper bound

Omitted edges form a matching: each endpoint of an omitted edge must have discarded the other, and each vertex discards only one. Every omitted edge is at least as long as all other edges incident to either endpoint.

Start from an optimal tour of length (L). If two omitted edges occur, perform the 2-opt reconnection that restores one Hamiltonian cycle after deleting those two edges. Each inserted cross edge is at most as long as either removed edge and is not omitted (the omitted edges form a matching). This never increases length. Continue until at most one omitted edge (AB) remains, of length (D). Let the resulting tour have length (Tle L). Its path from (A) to (B) avoiding (AB) has at least one internal edge (XY), in the order (A,dots,X,Y,dots,B). Replace (AB,XY) by (AY,BX). Both new edges are permitted. Their combined length is at most (2D), by local maximality of (AB). It is also at most (T-D+d(X,Y)), by bounding each new distance along the old path and counting (XY) twice. Thus the increase is at most (min(D-d(X,Y),T-2D)le min(D,T-2D)le T/3). The final permitted tour costs at most (4T/3le4L/3).

## Sharpness

For any fixed (nge5), place (A=(-1,0,0)), (B=(1,0,0)), and let (n-2) distinct, noncoplanar-with-(A,B) cluster points approach ((0,h,0)) for fixed (h<sqrt3) close to (sqrt3). For sufficiently small cluster radius, (AB) is uniquely longest at (A,B), so it is dropped. A permitted tour has four edges between ({A,B}) and the cluster, of total length at least (4sqrt{1+h^2}-o(1)). A tour in the complete graph using (AB) costs at most (2+2sqrt{1+h^2}+o(1)). The ratio tends to at least (4/3) as (h) tends up to (sqrt3). Choose two of the cluster points with non-collinear projections onto the (yz)-plane to get full dimension, without affecting the limit.

This concerns loss from a particular sparsification step, not a polynomial-time algorithm for finding its restricted optimum, and not a lower bound against all approximation algorithms. For comparison, [local TSP edge elimination by Hougardy and Schroeder](https://link.springer.com/article/10.1007/s12532-024-00262-y) uses richer compatibility tests; the [fixed-dimensional Euclidean TSP approximation scheme](https://arxiv.org/abs/2011.03778) is a separate result. Priority of the proposition is not claimed.
