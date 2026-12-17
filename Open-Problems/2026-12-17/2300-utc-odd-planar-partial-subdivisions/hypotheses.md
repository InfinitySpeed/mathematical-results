# Four iterations and actual hypotheses

29 tested scopes, 21 not tested in this occurrence. The 50,664 expanded colorings are replay instances, not separate hypotheses.

1. Nine base flag hypotheses: lengths 3, 4 and 5, each with flags 00, 01 and 10; the relevant nonsignaling end has two choices in every case. Three periodic extension hypotheses: each residue class modulo 3 was checked on longer paths and proved by triple insertion.
2. Ten graph scopes: path, odd cycle, even cycle, four-clique, star, complete bipartite graph, two triangles sharing a vertex, wheel, disconnected graph, and diamond. Whole admissible ternary edge-length portfolios were replayed except the wheel, which was capped at 25,000 profiles.
3. Three adaptive mixed-length scopes: short-only partial subdivision, long-only partial subdivision, and mixed partial subdivision including lengths up to 9, each with a separate seeded family of arbitrary proper four-colored bases. Tested with direct expanded-graph verification.
4. Four boundary cases: untouched unprotected even vertex (fixed-color obstruction), a partial repair respecting the hypothesis, an all-demand long tree (defect repair), and an odd short Eulerian component (cycle toggle and defect repair).

No conditional or global improvement beyond the theorem in proof.md is claimed. In particular we did not test a route from unrestricted planar graphs to the covered precolored subdivision form; the 21 additional planned tests were not run.

```
Stage 1: 9 base endpoint patterns, plus all three modulo insertion classes.
Stage 2: path 448
Stage 2: odd cycle 198
Stage 2: even cycle 416
Stage 2: clique four 729
Stage 2: star 728
Stage 2: complete bipartite 17971
Stage 2: two triangles sharing vertex 720
Stage 2: wheel 25000
Stage 2: disconnected 81
Stage 2: diamond 243
Stage 3: only short 1199
Stage 3: only long 1453
Stage 3: mixed 1478
Stage 4: uncovered fixed witness, repaired matching, all-demand long tree, and odd short-cycle defect.
Expanded valid colorings in stages 2-3: 50664
```
