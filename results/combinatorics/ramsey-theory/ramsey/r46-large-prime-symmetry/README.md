# Large-prime automorphisms of hypothetical Ramsey (4,6)-graphs

A Ramsey (4,6)-graph is a finite simple graph containing neither a clique of size four nor an independent set of size six. We use "red" for edges and "blue" for nonedges. A graph automorphism in this note preserves both colors, not just the uncolored complete graph.

**Theorem.** A Ramsey (4,6)-graph on 36, 37, 38, or 39 vertices has no automorphism of prime order p ≥ 7. In particular every prime divisor of its automorphism-group order is at most 5. All the p ≥ 11 computer cases have Lean-checked LRAT refutations. The p = 7 result combines the stated exact Ramsey values, a Lean-checked LRAT refutation, and two independent exhaustive finite enumerations of the last case.

These are restrictions on hypothetical graphs, not improvements to numerical bounds on the classical Ramsey number. The range 36–40 recorded in [Small Ramsey Numbers, revision 18, Tables Ia and Ib](https://www.cs.rit.edu/~spr/ElJC/ejcram18.pdf#page=6) explains why orders 36–39 matter; the theorem itself does not depend on that upper bound. In particular the proofs do not rule out asymmetric graphs, do not produce a 36-vertex witness, and do not establish the exact value of R(4,6).

Excluding only vertex-transitive graphs is not the novelty claimed here: [Goedgebeur and Van Overberghe (2022), §3.3](https://doi.org/10.1016/j.dam.2021.10.023) tested vertex-transitive graphs across this range. The prime-order restriction applies even to nontransitive graphs. The Exoo extension checks below do not change the global interval.

## 1. Standard inputs and the fixed-vertex lemma

We use R(3,4)=R(4,3)=9, R(4,4)=18, R(3,6)=18, and R(4,5)=25 from Radziszowski's [Small Ramsey Numbers, revision 18, Table Ia](https://www.cs.rit.edu/~spr/ElJC/ejcram18.pdf#page=6), electronic journal survey DS1, DOI [10.37236/21](https://doi.org/10.37236/21). Any vertex in a Ramsey (4,6)-graph on n vertices has red degree between n−25 and 17: its red neighborhood is (3,6), and its blue neighborhood is (4,5).

Let O be one nontrivial orbit, of length p, of an automorphism of prime order p; let F be its set of fixed vertices. Each vertex of F is red to all of O or blue to all of O. Write B for the first group and C for the second. Let a be the clique number and b the independence number of the red graph induced on O. If p ≥ 11, then 2 ≤ a ≤ 3 and b ≤ 5.

- If a=2, B is independent, so |B| ≤ 5. Also b ≥ 4, by R(3,4)=9 applied to O. If b=5, then C is empty; if b=4, C must be a red clique, so |C| ≤ 3. Therefore |F| ≤ 8.
- If a=3, then B is empty. By R(4,3)=9, b ≥ 3. Thus C has neither a red K4 nor an independent triple (the latter, joined in blue to three vertices of O, makes a forbidden blue K6). Hence |C| ≤ 8.

The nonidentity cycle types on 36 vertices with p ≥ 11 and at most eight fixed vertices are exactly 11^3 1^3 and 17^2 1^2. The two certificates below exclude them. For 11^3 1^3, a fixed vertex has red degree 11 times the number of red-adjacent moved orbits plus at most two, and so it must have exactly one red-adjacent orbit.

## 2. Passing from 36 to 37–39 vertices

If the number of moved vertices kp is at most 36, delete only fixed vertices to obtain a 36-vertex graph; this preserves the nonidentity order-p automorphism. If kp > 36, the moved vertices induce one of exactly three possible core types on at most 39 vertices: a 37-cycle on 37 vertices, two 19-cycles on 38 vertices, or three 13-cycles on 39 vertices. All three are excluded by the supplied certificates. The 37-cycle case also follows directly from the previously known exact circulant value R_C(4,6)=34; see [Furini et al., circulant calculations](https://fabiofurini.github.io/ramsey-number-lower-bounds/known-numbers.html). Finally, Cauchy's theorem for finite groups gives the conclusion about prime divisors.

Here are the additional constraints used for the 39-vertex case. Write the three cyclic orbits as consecutive blocks of 13 vertices with a one-step cyclic permutation in each. Orbit 0 contains a red edge (otherwise its 13 vertices are independent). Multiplying all cyclic coordinates by the same nonzero residue allows it to be labeled as edge 0–1. Between orbit 0 and either other orbit there is a red edge: if all links were blue, three independent vertices in each orbit, guaranteed by R(4,3), would form a blue K6. By independently rotating the second and third orbit, edges 0–13 and 0–26 can therefore both be made red. These relabelings preserve the existence of the given cyclic symmetry.

The three representative red degrees, one per vertex orbit, must be in [14,17]. This is the only arithmetic restriction imposed on the 39-vertex instance. No upper bound on the total number of edges or computer-derived extremal edge count is assumed.

## 3. Order-seven refinement on 36 vertices

A moved orbit of length 7 is a circulant on the prime cyclic group of order 7. The empty and complete graphs are forbidden. Taking one unoriented difference pair gives a red 7-cycle, with clique number 2 and independence number 3. Taking two gives its complement, with clique number 3 and independence number 2. In the first type, the red-joined fixed vertices form an independent set, so there are at most five of them; the blue-joined fixed vertices have neither a red K4 nor a blue K3, so there are at most eight. In the second type, all fixed vertices are blue-joined to the orbit; they have neither a red K4 nor a blue K4, giving at most 17 fixed vertices. Thus at least three nontrivial cycles are needed on 36 vertices.

If there are exactly three 7-cycles, the 15 fixed vertices rule out the first orbit type for every moved orbit. All links from fixed to moved vertices are consequently blue. The fixed graph is (4,4); the red neighborhood of a fixed vertex within it has neither a red triangle nor an independent four-set, so its red degree is at most 8, contradicting the full graph's minimum red degree 11. The type with four 7-cycles is excluded by the supplied certificate, leaving only five 7-cycles and one fixed vertex. That remaining case is excluded by the two standalone complete enumerations in [ORDER-SEVEN.md](ORDER-SEVEN.md). For orders 37–39, the number of vertices in 7-cycles is still at most 35; dropping excess fixed vertices gives the already excluded case at order 36.

## 4. Encoding and verification

Relabel every moved cycle as a consecutive block with one-step rotation. Assign one Boolean variable to each orbit of unordered pairs under this permutation; true indicates red. Every set of four vertices contributes a clause of negated pair-orbit variables; every set of six contributes a clause of positive pair-orbit variables. Literal and clause repetitions may be removed. This encodes exactly the graphs with the required forbidden subgraphs and prescribed symmetry, before extra degree or normalization clauses.

For the cases with extra fixed-vertex degree clauses, the independent verifier checks the base clauses and validates that falsifying any added clause forces a degree outside [n−25,17]. In the 39-vertex instance, the extra three red units are justified above. The other constraints use weighted partial-sum threshold variables. If a prefix has threshold A for t and threshold B for t−w, adding indicator x of weight w makes the new threshold A OR (x AND B). Its four implication clauses are checked exhaustively for every Boolean assignment to their underlying variables. The verifier checks the complete lists of required final thresholds against the displayed degree bounds. No auxiliary restriction on original edges is inserted beyond those justified here.

The separate full certificate archive contains the exact ordered CNF files and their textual LRAT refutations. This repository folder contains the proof notes, source, checkers, logs and manifest, but not the compressed instances and traces. The full archive is named `ramsey46-symmetries-and-local-checks.tar.gz` (30,520,621 bytes), SHA-256 `d0af3b376cb6c8719b193329ec1d800abc80848faaa8961ddb020c94931ea305`. To replay the archived LRAT verification, unpack that archive and run:

    bash verify.sh

Use Python 3, gzip, GNU sha256sum, and Lean 4.35.0. Set LEAN to an alternate Lean executable if needed. No solver or external downloads are needed to replay. Python independently reconstructs the mathematical encoding; Lean's standard-library LRAT checker checks the recorded certificates (its correctness theorem is Std.Tactic.BVDecide.LRAT.check_sound). This is a finite checker-backed proof with separately documented mathematical reductions, not an end-to-end formalization of Ramsey graph theory in Lean. Calculations may take a few minutes. The command above does not run the separate order-seven enumeration or Exoo nonextension tests; they are described in [ORDER-SEVEN.md](ORDER-SEVEN.md) and [EXOO-LOCAL.md](EXOO-LOCAL.md), with executable source and output logs.

To regenerate the instances without proof traces, compile orbits.cpp with g++ -O3 -std=c++17. The simple instances use ./orbits N prime number_of_nontrivial_cycles; pipe into fixed-degrees.py N prime number_of_nontrivial_cycles when the instance name ends in “degrees,” or into canon39.py followed by orbit_degrees.py 39 13 3 for the 39-vertex instance.

| Archived instance | What is excluded |
| --- | --- |
| p11k3degrees | 36 vertices, order 11, three moved cycles |
| p17k2 | 36 vertices, order 17, two moved cycles |
| n37p37k1 | 37 vertices, order 37, a single moved cycle (reproduction) |
| n38p19k2 | 38 vertices, order 19, two moved cycles |
| n39p13k3canonNoCap | 39 vertices, order 13, three moved cycles |
| p7k4degrees | 36 vertices, order 7, four moved cycles |
