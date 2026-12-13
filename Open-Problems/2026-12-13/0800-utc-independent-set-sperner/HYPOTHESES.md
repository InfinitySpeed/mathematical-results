# Four adaptive passes and hypothesis ledger

An “exact finite” result below is not an all-orders statement. “Proof” means an argument in the linked notes, sometimes with a reproducible finite premise. Parameter values were not counted as separate hypotheses. Exploratory variants with identical mathematical content were grouped.

| ID | Distinct hypothesis or route | Outcome |
|---|---|---|
| 01 | All adjacent Hall tests saturate the smaller rank on paths. | Exact finite range in the receipt; general statement open. |
| 02 | All adjacent Hall tests saturate the smaller rank on cycles. | Exact finite range in the receipt; general statement open. |
| 03 | Local minimum extension degree suffices well below a mode. | Proof; standard double-counting, not new. |
| 04 | Universal maximum extension count suffices in the upper path tail. | Proof via the path boundary gap formula. |
| 05 | The cyclic boundary improves the upper-tail criterion by one. | Proof via cyclic gap formula. |
| 06 | Reflection-weighted quotient checks are equivalent to labelled rank matching. | Exact finite control and general orbit proof. |
| 07 | Dihedral quotient can avoid storing labelled cycle layers entirely. | Gap-necklace representation, rank identities and exact transport. |
| 08 | Rotation-only quotients agree with the dihedral quotients rather than exploiting a symmetry implementation error. | Independently selected orbit groups; overlap in receipt. |
| 09 | Independent literal marginal matching agrees with orbit averaging. | 56 small path/cycle instances confirmed using a separate search and labelled edge checks. |
| 10 | Every adjacent rank pair on paths has normalized matching. | Refuted already by the middle singleton of P3. |
| 11 | Every adjacent rank pair on cycles has normalized matching. | Refuted by the antipodal pairs of C6. |
| 12 | Normalized matching on ranks *strictly below* the path mode. | Finite n=3–27 only, all passed; open in general. |
| 13 | Normalized matching on ranks strictly below the cycle mode. | Finite n=3–27 only, all passed; open in general. |
| 14 | Fixed weights depending only on the two cyclic gaps after an insertion suffice for upward Hall. | Refuted throughout 3k+1 ≤ n ≤ 4k−2. |
| 15 | Ordinary saturation holds on disjoint unions of paths and cycles, not only a single connected graph. | 683 nonempty degree-at-most-two graph types through n=12, all passed adjacent saturation. General case open. |
| 16 | Framing the problem by frozen, periodic separators yields a product-poset upper bound. | Proof. |
| 17 | Every such fiber has exact width given by one centered rank of a bounded-chain convolution. | Proof by centered chain decomposition. |
| 18 | A corresponding exact fiber upper bound works for families avoiding a chain of q+1, not only antichains. | Proof via truncating centered chains. |
| 19 | The separator-weighted typical rank variance can give an explicit asymptotic constant close to one. | Proof and exact arithmetic, see receipt. |
| 20 | The same bound applies to wraparound without a boundary loss in the limiting coefficient. | Proof via bounded density against the stationary Markov chain. |
| 21 | A constant-size block calculation alone already gives a nontrivial explicit bound. | s=4 gives less than 1.099 analytically. |
| 22 | An optimized larger chain block improves the analytic bound. | Verified by actual finite partitions and the rational field check; no optimization claim. |
| 23 | A 16-vertex lower barrier might rule out smaller vertex-transitive failures. | Refuted by exact crown H6 on 12 vertices. |
| 24 | There is no vertex-transitive failure through 11. | Exact classification of 77 types, two implementations. |
| 25 | The crown is the unique vertex-transitive failure at order 12. | Exact census of 74 types, two implementations and direct isomorphism. |
| 26 | Graham’s lower bound 80 is the precise width of the doubled cube. | Exact analytic theorem and census control. |
| 27 | The crown mechanism extends to every even graph order at least 12. | Explicit m-indexed family and exact widths. |
| 28 | Clique blow-ups of crowns have a sharp algebraic failure criterion. | Proof: failure iff t(m−2)>3. |
| 29 | Large-girth missing bipartite edges are enough for a different exact width expression. | All d-regular C4-free bipartite deletion patterns with d≥3, proof. |
| 30 | Projective-plane nonincidence graphs give vertex-transitive witnesses. | Proof for every prime-power q≥3; q=2 negative control; q=2,3 checked literally. |
| 31 | The order-12 phenomenon extends uniformly to each next order. | Refuted by exact odd-order censuses at 13 and 15; order 14 has one failure. |

| 32 | Endpoint conditioning closes another path or a cycle when the smaller path modal ranks coincide after shifting. | General proof, exact P39, and natural densities of arithmetic alignment (not of unconditional solutions). |

Measured scope is 32 distinct investigations or mathematical implications, not 50. Below are 18 distinct, explicitly unverified extensions, not counted as tests:

33. Monotone transportation across two consecutive rank gaps in one coupled scheme.
34. A finite-state canonical insertion map independent of n.
35. Gap-local weights depending on radius-one neighboring gaps.
36. Radius-two gap-local weights on cyclic configurations.
37. Hall certificate from a rank-preserving flow on adjacent gap transpositions.
38. A chain partition with size-biased variance of centers uniformly bounded.
39. An asymptotic ratio of exactly one without a finite exact conjecture proof.
40. Ordinary Sperner for arbitrary max-degree-two disjoint unions.
41. Strong Sperner (constant one for every q) for all paths.
42. Strong Sperner for all cycles.
43. A closed-form optimal chain-block variance.
44. Optimization over periodically alternating separator spacings.
45. Environment-dependent separator locations with certifiable product fibers.
46. A purely deductive (non-census) proof of the 12-vertex minimum.
47. Maximum relative excess at a given vertex-transitive order beyond 16.
48. Novelty of all numerical cycle endpoints under any inaccessible census; no absolute priority asserted.
49. Sharp weighted-fugacity threshold for failures on paths.
50. Sharp weighted-fugacity threshold for failures on cycles.

The four stages were: baseline and Hall proof; independent finite verification and failed stronger matchings; explicit analytic separator bounds; and the related smaller-example question and general constructions. Some exact finite graph and certificate computations ran concurrently within the CPU-only budget.
