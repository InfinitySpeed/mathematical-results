# Asymmetric induced saturation: heterogeneous multipartite targets

Baseline checked 2026-12-18, 05:30 UTC. The target is Conjecture 1.7 of [Fan, Sahab Hajebi, Sepehr Hajebi and Spirkl](https://arxiv.org/html/2606.24763v1#S1.SS2): every finite noncomplete simple graph H admits an H-free finite simple graph with at least one edge such that every edge deletion produces an induced H. Complementation gives the addition form with at least one nonedge. Symmetric saturation is a different problem.

Theorem 1.8 covers unique largest multipartite part and certain equal-part sizes, together with separate block, leaf, and line-graph families. Theorem 1.9 covers up to six vertices. Section 3 treats parts at most two separately (Theorem 3.3), then uses intersecting r-uniform sets (Theorem 3.5) or graph joins/products of intersection graphs (Theorem 3.7) for the specified equal-part families. This project asks whether these resource arguments can cover genuinely mixed tied-largest part sizes. The recent [author thesis](https://uwspace.uwaterloo.ca/items/a84dad16-7303-4791-b456-6ecd95167d9f) describes the conjecture as open. A targeted search by deletion-normality, addition-normality, asymmetric induced saturation and multipartite terminology did not surface a general closure. No priority claim.

## Outcome

Two all-order sufficient criteria for genuinely mixed complete multipartite targets, including K_(3,m,m) for m>=4 and K_(4,m,m) for m>=5; an exact freeness criterion for the two-coordinate host. General conjecture open.

- [Proof](proofs/heterogeneous-pools.md)
- [Hypotheses and four experimental rounds](hypotheses.md)
- [Executable checks](verification/replay.js)

Verified: 10 exhaustive local clique controls, 210 constructed fixtures, 307,636 literal pair checks, and 4 direct before/after induced-host checks. 9 research hypotheses tested; 41 deferred. No priority claim.
