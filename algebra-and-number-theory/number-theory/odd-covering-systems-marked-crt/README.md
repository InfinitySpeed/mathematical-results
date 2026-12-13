# Odd distinct covering systems: why local CRT fiber capacity cannot certify a simultaneous lift

This is a fixed-projection **subproblem** of the open odd covering conjecture; no progress on the global lcm or minimum modulus bounds is claimed. See the [dated primary-source gate](STATE-OF-THE-ART.md). The structural result is an exact obstruction to a class of local extension tests, not evidence that the whole conjecture is false.

## Exact realization and obstructions of arbitrary size

Fix a cofactor Q with gcd(Q,3)=1. A marked fiber over b mod Q contains all residues whose cofactor coordinate is b, with the 3-adic coordinate free. Consider new moduli 3d_i, with distinct d_i dividing Q, and fix the projection of each residue class to its cofactor d_i. The remaining free choice is its color modulo 3. Fiber b is completely covered exactly if all three colors occur among classes whose cofactor projections contain b. This is the classical polychromatic coloring problem on its incidence hypergraph.

**Every finite hypergraph is realized.** For its vertices choose distinct odd primes p_i≥5 and put Q=product p_i. For each hyperedge e, use the unique marked cofactor residue having coordinate 0 modulo p_i for i in e and 1 for i outside e. The d_i=p_i class projects to 0; the CRT guarantees exactly the requested incidence and permits any choice modulo 3. All 3p_i are odd and distinct. The numerical bit lengths are polynomial in the explicitly provided hypergraph. This is not a reduction to unrestricted odd distinct covering: the other cofactor residues are not claimed covered, and the projections are fixed.

**Exact consequence.** Convert any simple graph to a 3-uniform hypergraph by replacing each edge uv with {u,v,z_uv}, where z_uv is private to the edge. A marked fiber is tight and must be rainbow. Therefore the CRT instance is feasible exactly if the graph is 3-colourable. This establishes NP-completeness for the explicit fixed-projection marked-fiber problem, using classical graph 3-colorability and the polynomial CRT encoding (membership in NP: specify the residues modulo 3 and check every listed fiber).

**No bounded-size fiber test suffices, even with surplus capacity.** Take an odd wheel whose rim is an odd cycle of length m≥5. It is not 3-colourable: removal of the hub's colour leaves two for the odd rim. Deleting any one rim edge leaves a path, which is 2-colourable apart from the hub. Deleting any one spoke lets its rim vertex use the hub's colour, and the other rim vertices form a 2-colourable path. Consequently the 2m marked fibers form an infeasible family every proper subfamily of which lifts, with no bound on its size.

For any k≥2, pad by two extra moduli at each depth j=2,…,k, namely 3^j and 3^j r, for a fresh odd prime r put in Q with every marked residue equal to zero modulo r. Both new projections contain every marked fiber. They increase each fiber's sum of potential coverage measures to **4/3−3^(−k)**; indeed the extra sum is 1/3−3^(−k). If the shallow colors miss one class modulo 3 on a fiber, the deeper classes have total measure strictly less than 1/3 and cannot repair that gap. Hence the same arbitrarily large minimal obstructions survive all finite padding depths and almost 33⅓% local surplus. Within this universal padding design the cap is sharp: use three universally eligible depth-two classes with distinct cofactor divisors 1,r,s for fresh primes; choose all original graph vertices color 0 and all private edge vertices color 1, then choose the three depth-two residues over the missing color 2. That fills every selected fiber and costs exactly 1/3 extra. This sharpness is for the construction, not a universal capacity theorem for all CRT lifts.

## Adaptive test ledger

[Exact replay](verification/replay.js) constructs actual cofactor residues as BigInts, checks their prime divisibility, and compares graph coloring against independent propagating all-different constraints on the fiber incidences. For each infeasible case, it checks every single-fiber deletion by both methods. [All 50 scoped hypotheses](hypotheses.csv) ask whether the marked lift exists despite every individual fiber having enough eligible classes. The 50 input graphs are pairwise nonisomorphic, not different seeds or 50 unrelated methods.

| Round | Change following observed results | feasible | infeasible |
| --- | --- | ---: | ---: |
| 1 | Basic cycles, dense constraints and nontrivial cubic controls | 7 | 3 |
| 2 | After clique obstructions, compare joins with a hub, including odd/even rims | 5 | 5 |
| 3 | Attack critical cases by subdivision, then add chords and use dense controls | 8 | 2 |
| 4 | Lift restored cases and compare triangle-free Mycielski obstructions | 1 | 9 |
| 5 | Test products and separated components following the lift split | 2 | 8 |

The odd wheel theorem, not the finite sample, proves unbounded witness size. The graph coloring equivalence is standard; the point here is the explicit realization and surplus obstruction in this precise conditional CRT problem. The missing global step is to force enough marked fibers and these incidence conditions in every actual odd covering candidate, or find a different argument altogether.
