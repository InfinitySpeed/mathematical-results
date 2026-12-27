# A sharp all-girth bound for independently extended extremal circulants

## Statement

Let k ≥ 3, r ≥ 1 and (N=kr+1). Let (D) be an oriented graph with no directed cycle of length at most (k). Suppose it contains an induced labeled copy (H) of the directed circulant on (ℤ/Nℤ) with arcs (u → u+s) for each (1 ≤ s ≤ r), and (X=V(D) minus H) is independent. All interfaces between (H) and (X) are permitted subject to the given absence of short cycles. Then for **every** nonnegative vertex weighting of total mass one, some vertex has out-neighbor mass at most (r/N).

The theorem applies to ordinary independent-class blow-ups as well. If a separate positive-integer class-weight total is (n), the minimum outdegree of the blow-up is at most `⌊rn/N⌋`, strictly below (n/k). No unrestricted Caccetta–Häggkvist threshold or exact-order improvement is claimed.

## Proof

A dual witness consists of (N) row tokens (multiplicities allowed) with at most (r) tokens pointing to any vertex. Given such a witness and weights (p_v), the sum of token out-neighbor weights, divided by (N), is at most (r/N). Some row in its support has out-neighbor weight at most that average.

Initially place one token on each core vertex. For each exception (x), write (A=N^+(x) ∩ H), (B=N^-(x) ∩ H), and (t=(k-2)r). No point of (B) lies in (A+[0,t]): if it did, a forward path of at most (k-2) core arcs would join its originating point of (A) to it, giving a forbidden short cycle through (x). This allows core distance zero, which would give a digon. Define (B_0=H minus (A+[0,t])).

If (A) is empty, every core row dominates the entire (empty) outgoing row of (x). Otherwise, whenever (|B|>r), there is exactly one uncovered gap between consecutive points of (A) on the circle. Indeed, a circular gap of forward distance (g) contributes (max(0,g-t-1)) points to (B_0), and if at least two gaps contributed the total would be at most (N-2(t+1)=(4-k)r-1<r). This is also valid if (A) is a singleton, with its one gap of length (N).

Thus (A) fits in a clockwise interval from its first point to its last with inclusive length (ℓ), where (|B_0|=2r+1−ℓ) and (ℓ ≤ r). There are (r-ℓ+1) consecutive core rows just before that interval whose (r)-window contains all of (A). Let (R) consist of those rows. Each (u∈R) is in (B_0): if its clockwise distance to any point (a∈A) is between 1 and (r), then the clockwise distance from (a) to (u) is at least (N-r>t). Hence (|B minus R|≤ |B_0 minus R|=r).

Process exceptions in any order. If an exception currently receives (h>r) tokens, all those tokens are still in their original core rows, since exceptions have no arcs between them. At least (h−r) of them are on rows that contain (A) in their core out-neighborhood (on rows of (R) if (A≠∅)). Move exactly (h−r) of those tokens to (x). This decreases the tokens pointing to (x) to (r); cannot increase the number pointing to any core vertex, since the replacement row points only to (A); and cannot increase the number pointing to any other exception, by independence. Therefore every column has at most (r) tokens by termination. This also proves an integer certificate, without solving a linear program.

## Sharpness and scope

Take (A={1,…,r}) and (B=B_0={(k-1)r+1,…,kr,0}) for every newly added vertex, and keep the new vertices independent. The shortest core path from any point of (A) to (B) needs at least (k-1) arcs: even the lowest forward distance is ((k-2)r+1). Hence a cycle using at least one exception has length at least (k+1), by looking at a segment from one exception to the next (possibly itself). Split the original mass (1/N) at core vertex 0 positively between it and the exceptional vertices, leaving all other core masses (1/N). Each original in-neighbor of 0 still sees the entire split mass; each new vertex sees (r/N). The minimum is exactly (r/N). There is no bound on (|X|).

For (r=1) this extended graph need not even map by an arc-preserving vertex map to the original circle: its core must map by a rotation, and (x → 1) would force (x) to have the image of 0, contradicting (0 → x). With two or more exceptional vertices, the out-neighborhood at core vertex 0 contains two nonadjacent points, which rules out the circular-interval digraph property. Independence number can grow arbitrarily. This proves an extension beyond merely checking the bare vertex-transitive core and its direct homomorphic blow-ups. No priority claim is made; see the dated [literature review](README.md).

## Limits and finite validation

- All 74,896 subsets of a core for (r=1,…,5) were run through the one-exception gap check. For the 4,882 rotation representatives, the floating simplex identified candidate primal and dual weights; an exact BigInt replay checked every inequality and their equal value. Short-gap integer token transfers were additionally checked against a direct brute-force search of possible disjoint windows before the exact bound was derived.
- 49,920 maximal-incidence labeled two-exception instances for (r=1,2), with zero or one directed exceptional arc, passed the scoped (r/(3r+1)) bound with exact primal/dual certificates. All triangle checks were direct. This does not prove that the argument works when exceptional arcs are allowed: the same greedy transfer makes a column exceed (r) in 317 directed-edge instances. Another 2,000 nonempty staggered samples over (r=1,…,5) found no violation of the bound, but 379 failures of this particular transfer order. The capacity argument does not carry over as written because a transferred token may point to another exception.
- All 1,728 deterministic multi-exception examples across 18 pairs ((k,r)) had shortest cycles greater than (k) by an independent shortest-path oracle, and their greedy certificates validated every column by direct integer summation. A second exhaustive search for a uniform certificate supported on (N) **distinct** rows failed in 707 cases. This is not a failure of the general theorem: multiple tokens must sometimes occupy the same row.
- Core size (3r+1) cannot be relaxed to (3r+2) while keeping the same **core ratio**. At (r=1), extend the five-cycle by (x → 0) and (2,3,4 → x). There are no directed triangles, but its weighted minimum is (1/4>1/5) for weights (1/4) on (0,1,2,x). This does not violate (1/3).
- A further exact scan of (N=3r+1) cyclic step sets at (r≤5) found four nonunit-interval step sets at (N=16); none refuted the reservoir test. There is no general claim for arbitrary step sets or all vertex-transitive cores.

## Replay

Run `node verification/replay.js` from this folder. The primal/dual certificates are checked after rational recovery, not inferred from a floating optimum. The weakness of the search design and selected untested ideas are tracked in [hypotheses.md](hypotheses.md).
