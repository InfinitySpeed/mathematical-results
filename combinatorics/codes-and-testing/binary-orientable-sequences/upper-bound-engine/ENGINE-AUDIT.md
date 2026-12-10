# Code audit: upper-bound search and verification

This audit follows the data path in the current upper solver and proof checker.
The lower-witness checker of order 43 was killed during an untiled check;
the same witness passed a four-slab streaming replay.

## Upper solver (`solve.cpp`, range before the optional compact branch)

| Lines | What they do | Finding/action |
|---:|---|---|
| 7–56 | Width-safe reversal, terminal balances, marked-edge endpoints | These define the problem. Keep the separately implemented terminal builder in the verifier. Dense indexing uses only palindromic contexts; do not materialize 2^n windows. |
| 59–82 | Signed walk and physical simplicity | Both are necessary. Cache only the shortest validated fragment at zero prices; longer priced fragments would require a different dominance rule. Keep the construction-side invariant and verifier rejection. |
| 83–116 | Sparse initial pair graph, depth overlap, shortlist | Seed heuristics can change convergence but not acceptance. Pruning by a previous dual was tried and rejected: the same order-38 bound took 78.5 s versus 23.7 s because the first separation restored about two million edges. |
| 118–132 | Explicit realization and bridge bits | For d≤n−1 the extension is forced; beyond it enumerate every bridge. Keep the abstract zero-reward fallback only for the upper argument, never a physical witness. |
| 135–152 | LEMON graph and edge maps | Two dense integer maps repeat the same information. The optional compact engine stores one byte per distance and derives its integer weight; the initial pair table is flat, one packed word per slot. The final insertion order is retained for comparable tie-breaking. |
| 153–164 | Weighted fractional warm start and integer matching | Main bottleneck. A timed order-38 checkpoint spent 12.11 s in fractional initialization and 6.32 s in integer completion, out of 23.66 s. The two stages are not interchangeable. |
| 165–205 | Check reduced costs and add all violated constraints | Length buckets are independent. If the potential sum alone is high enough, no odd-set correction can make that pair violate the dual. A narrow seed that increases the number of matching rebuilds can cost more overall. |
| 206–245 | Extract relaxed supports and atomically write dual | Support extraction is not needed for a standalone upper checkpoint. The compact branch can skip it entirely using `ORIENT_BOUND_ONLY=1`; that mode cannot supply an attainment witness. |

## Independent checker (`verify.cpp`)

- Lines 24–60 reconstruct the mathematical instance and parse integer dual
  data. This does not read the search graph or its matching.
- Lines 61–79 precompute signed endpoint encodings and opposite contexts.
  Private dummies are checked separately; all odd-set penalties must be
  nonnegative.
- Lines 80–116 verify only the lengths and endpoints for which
  (4(K-Sd) > P_i+P_j) is possible. If (P_{min}) is the smallest supplied
  node potential, (P_i+P_{min} ge 4(K-Sd)) rules out a violation for that
  endpoint, and (2P_{min}) can rule out a whole depth. Ignoring odd-set
  terms in this prefilter is safe because all are nonnegative. Every
  remaining relevant bridge is reconstructed independently. Up to five
  workers partition by depth, and the reported counts are integer sums.
- The final lines recompute the dual objective and the integer ceiling.
  They do not use a solver-supplied objective. A deliberately violated
  potential in an order-12 certificate was rejected.

| Fixed upper certificate | Previous verifier | New verifier | Speed-up |
|---:|---:|---:|---:|
| 38 | 3.03 s | 0.84 s | 3.6× |
| 39 | 7.13 s | 1.54 s | 4.6× |
| 40 | 7.78 s | 1.82 s | 4.3× |

The outputs, including checked constraint counts, matched byte for byte.
This is the speedup of **independent upper replay**, not of the entire
proof search. The archived sequential checkers remain usable.

## Optional compact upper engine

Build with `make solve-compact`. It keeps the matching objective and
full dual separation. `ORIENT_BOUND_ONLY=1` writes a dual without a relaxed
support or paths; use this when the goal is only an upper bound.

`ORIENT_ANYTIME=1` additionally writes `anytime.dual` after a match with at
most 100,000 violated constraints. It increases node potentials just enough
to cover each positive gap, trying three conservative orderings. All
previously valid inequalities remain valid. This may give a weaker but
checkable upper bound before another expensive rebuild. Use
`ORIENT_ANYTIME_ONLY=1` with it to stop at the first such candidate. The
order-40 experiment certified 549,745,354,019 after one pass; the full run
certifies the better 549,745,353,730. Neither implies an exact maximum.

On the exact order-36 checkpoint, a matched run took 10.48 s with the
prior engine and 9.86 s with the compact engine; peak RSS was 296,788 and
243,940 KiB, respectively (18% lower). The compact engine also produced
the same order-38 dual objective and independent replay transcript.

A structural trial ran a fractional-only first separation before any
integer matching. It did **not** help on the marked order-38 checkpoint:
it found 366 cuts in the cheap first pass, then 9,265 after integer
matching, requiring one more graph than the ordinary search to reach the
same verified bound. That branch is not promoted. The useful structural
change here is the independent, early feasible dual checkpoint and
separate witness replay, not replacing integer matching by a fractional
answer.

The compact engine is optional while the larger-order matching benchmark
continues. Do not extrapolate a verifier speedup to the matching solver.


On order 41, the compact flat table and bound-only mode completed a
numerical upper certificate under a 4.1 GB process virtual-memory limit.
The last matching graph had 14,064,970 edges. The independently certified
upper is 1,099,490,708,316. The connected lower witness is
1,099,490,707,420, 896 below it. This is not a closure of order 41.
