# Computational mathematics: results and certificates

[Browse all results](catalogue/index.md) · [Public comparisons](catalogue/public-comparisons.md) · [How to verify a result](catalogue/verification.md) · [New bounds and exact values](research/bounds-and-certificates/)

This repository contains explicit constructions, exact bounds, proofs and independent checks of earlier results. Each entry says **what was measured, what it is compared with, and what the evidence establishes**. Research and verification were AI-assisted.

## Find a result

| Topic | What is here | Where to start |
|---|---|---|
| Geometry and packing | Circle and sphere packings, a bound for Heilbronn’s triangle problem, and exact lattice constructions | [Geometry](catalogue/index.md#geometry-and-packing) |
| Routing and scheduling | Feasible vehicle routes and preemptive job-shop schedules | [Routing and scheduling](catalogue/index.md#routing-and-scheduling) |
| Combinatorial designs and codes | Covering designs, covering codes, covering arrays, group tests and Social Golfer schedules | [Designs and codes](catalogue/index.md#designs-codes-and-testing) |
| Graphs and discrete structures | Graph-colouring certificates, explicit examples and partial structural results | [Graphs and discrete structures](catalogue/index.md#graphs-and-discrete-structures) |
| Algebra, analysis and number theory | Rank bounds, arithmetic circuits, autocorrelation, Romanoff, and restricted Collatz and Goldbach results | [Algebra, analysis and number theory](catalogue/index.md#algebra-analysis-and-number-theory) |

## Examples of comparisons

| Result | Reference → documented value | Evidence |
|---|---|---|
| Packomania, 98 spheres | Largest radius **0.292236180175 → 0.292729709588218**; **+0.5075%** relative occupied volume | [Coordinates, all 30 scores and exact verifier](packomania/) |
| Job shop, SWV08 | Completion time **1,751 → 1,716** (lower is better) | [Benchmark comparison and three schedules](RESULTS-14-VERIFIED.md#preemptive-job-shop-scheduling) |
| Covering design C(46,10,3) | **177 → 174** blocks against the cited public comparison (lower is better) | [Construction and exact check](covering-designs/c46-k10-t3-174.md) |
| Quadratic assignment, tai256c | Certified lower bound **44,738,918 → 44,749,290**; known feasible cost **44,759,294** | [Exact certificate and feasible-solution search](quadratic-assignment/TAI256C-RESULTS.md) |

A **feasible construction** establishes one attainable value. A **bound** rules out values on one side. Neither is an optimum unless the two sides meet. A **submission** is distinct from acceptance or a live leaderboard entry. Comparisons are against the reference in each dossier, not a claim about unpublished results or today’s ranking.

The [optimization and combinatorics table](RECORDS-20.md) and [covering and scheduling certificates](RESULTS-14-VERIFIED.md) give the full comparisons. When several notes concern the same instance, the [catalogue](catalogue/index.md) links to the strongest version documented in this repository. Evidence paths remain unchanged.
