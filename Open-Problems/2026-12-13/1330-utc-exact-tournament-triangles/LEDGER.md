# Research rounds and exact checks

Five adaptive rounds. The 60 separately scoped named graph hypotheses below assert concrete spectra for specific examples, emphasizing different cut, parity, leaf and disconnection mechanisms. Counts of intermediate orientations are not counted as distinct conceptual hypotheses.

1. Reproduce the primary ten-vertex table with 25 fixed arcs: all 1,048,576 completions, full contiguous support 4–37 and endpoint multiplicities 6 and 34. An independent C++ triangle counter counts closed directed walks then divides by three; the discovery computation used the outdegree identity and Gray updates.
2. Start from the cubic gap model, test branch/cycle/bridge profiles, and generalize to all connected graphs via the two-flip slide and inward mixed defect. Two independent complete computations agree on all 33,867 labeled simple graphs through six vertices (14,408,716 graph/orientation pairs), plus one seeded set of 100 larger profiles in the native verifier.
3. Translate the full spectrum to cubic equal-observed-degree completion; verify six full cubic spectra, including bipartite, nonbipartite and disconnected data, and verify connectedization shifts by brute cut or independent bridge-decomposed exact cut. This proves variable-K decision NP-complete even connected nonbipartite cubic. Counting hardness and the exact fixed-K XP algorithm are separate results.
4. Derive acyclic addition-edge optimization, strong-component decoupling and small K FPT/kernel. Direct triangle enumeration independently matches all 59,809 observed inputs through five vertices (1,052,741 completions), and checks the exact-K XP semantics on 2,245 tiny input/target tuples. The general width-parameter histogram and sharp 3W activity bound also pass all 59,809 profiles. The 3W theorem itself is analytic.
5. Derive complete histograms for missing forests and bounded cyclomatic excess, plus the fast forest minimum. Independently validate all coefficient counts on 4,660 profiles (1,520 forests, 1,684 at excess one, 1,456 at excess two; profiles may repeat if the seeded and canonical choices happen to coincide).

Not established: fixed-parameter tractability of **exact K** on arbitrary inputs; a general closed spectrum formula for missing graphs outside the cubic equal-observed-degree case; weighted triangle restrictions; or global optimality of the kernel size. For an original graph with many cycles, the exact histogram engine is not claimed polynomial.

## 60 named pure-spectrum hypotheses

| ID | Graph | Vertices | Edges | Fully verified achievable pure counts |
|---:|:---|---:|---:|:---|
| 01 | path 2 | 2 | 1 | 2 |
| 02 | path 3 | 3 | 2 | 2, 3 |
| 03 | path 4 | 4 | 3 | 2, 3, 4 |
| 04 | path 5 | 5 | 4 | 2, 3, 4, 5 |
| 05 | path 6 | 6 | 5 | 2, 3, 4, 5, 6 |
| 06 | path 7 | 7 | 6 | 2, 3, 4, 5, 6, 7 |
| 07 | path 8 | 8 | 7 | 2, 3, 4, 5, 6, 7, 8 |
| 08 | path 9 | 9 | 8 | 2, 3, 4, 5, 6, 7, 8, 9 |
| 09 | cycle 3 | 3 | 3 | 0, 2 |
| 10 | cycle 4 | 4 | 4 | 0, 2, 4 |
| 11 | cycle 5 | 5 | 5 | 0, 2, 4 |
| 12 | cycle 6 | 6 | 6 | 0, 2, 4, 6 |
| 13 | cycle 7 | 7 | 7 | 0, 2, 4, 6 |
| 14 | cycle 8 | 8 | 8 | 0, 2, 4, 6, 8 |
| 15 | cycle 9 | 9 | 9 | 0, 2, 4, 6, 8 |
| 16 | cycle 10 | 10 | 10 | 0, 2, 4, 6, 8, 10 |
| 17 | star 4 | 4 | 3 | 3, 4 |
| 18 | star 5 | 5 | 4 | 4, 5 |
| 19 | star 6 | 6 | 5 | 5, 6 |
| 20 | star 7 | 7 | 6 | 6, 7 |
| 21 | star 8 | 8 | 7 | 7, 8 |
| 22 | star 9 | 9 | 8 | 8, 9 |
| 23 | star 10 | 10 | 9 | 9, 10 |
| 24 | cycle 3 with a 1-edge tail | 4 | 4 | 1, 2, 3 |
| 25 | cycle 3 with a 2-edge tail | 5 | 5 | 1, 2, 3, 4 |
| 26 | cycle 3 with a 3-edge tail | 6 | 6 | 1, 2, 3, 4, 5 |
| 27 | cycle 4 with a 1-edge tail | 5 | 5 | 1, 2, 3, 4, 5 |
| 28 | cycle 4 with a 2-edge tail | 6 | 6 | 1, 2, 3, 4, 5, 6 |
| 29 | cycle 4 with a 3-edge tail | 7 | 7 | 1, 2, 3, 4, 5, 6, 7 |
| 30 | cycle 5 with a 1-edge tail | 6 | 6 | 1, 2, 3, 4, 5 |
| 31 | cycle 5 with a 2-edge tail | 7 | 7 | 1, 2, 3, 4, 5, 6 |
| 32 | cycle 5 with a 3-edge tail | 8 | 8 | 1, 2, 3, 4, 5, 6, 7 |
| 33 | cycles 3 and 3 sharing one vertex | 5 | 6 | 0, 1, 2, 3, 4 |
| 34 | cycles 3 and 4 sharing one vertex | 6 | 7 | 0, 1, 2, 3, 4, 5 |
| 35 | cycles 3 and 5 sharing one vertex | 7 | 8 | 0, 1, 2, 3, 4, 5, 6 |
| 36 | cycles 4 and 4 sharing one vertex | 7 | 8 | 0, 1, 2, 3, 4, 5, 6, 7 |
| 37 | cycles 4 and 5 sharing one vertex | 8 | 9 | 0, 1, 2, 3, 4, 5, 6, 7 |
| 38 | cycles 4 and 6 sharing one vertex | 9 | 10 | 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 |
| 39 | complete bipartite 2+3 | 5 | 6 | 0, 1, 2, 3, 5 |
| 40 | complete bipartite 2+4 | 6 | 8 | 0, 1, 2, 3, 4, 6 |
| 41 | complete bipartite 2+5 | 7 | 10 | 0, 1, 2, 3, 4, 5, 7 |
| 42 | complete bipartite 3+3 | 6 | 9 | 0, 1, 2, 3, 4, 6 |
| 43 | complete bipartite 3+4 | 7 | 12 | 0, 1, 2, 3, 4, 5, 7 |
| 44 | clique 4 | 4 | 6 | 0, 1, 2 |
| 45 | clique 5 | 5 | 10 | 0, 1, 2 |
| 46 | clique 6 | 6 | 15 | 0, 1, 2 |
| 47 | wheel 5 | 5 | 8 | 0, 1, 2, 3, 4 |
| 48 | wheel 6 | 6 | 10 | 0, 1, 2, 3, 4 |
| 49 | wheel 7 | 7 | 12 | 0, 1, 2, 3, 4, 5, 6 |
| 50 | wheel 8 | 8 | 14 | 0, 1, 2, 3, 4, 5, 6 |
| 51 | wheel 9 | 9 | 16 | 0, 1, 2, 3, 4, 5, 6, 7, 8 |
| 52 | disjoint cycles 3+4 | 7 | 7 | 0, 2, 4, 6 |
| 53 | disjoint cycles 3+5 | 8 | 8 | 0, 2, 4, 6 |
| 54 | disjoint cycles 4+4 | 8 | 8 | 0, 2, 4, 6, 8 |
| 55 | disjoint cycles 4+5 | 9 | 9 | 0, 2, 4, 6, 8 |
| 56 | disjoint cycles 4+6 | 10 | 10 | 0, 2, 4, 6, 8, 10 |
| 57 | disjoint cycles 5+5 | 10 | 10 | 0, 2, 4, 6, 8 |
| 58 | two cycles 4+4 with one bridge | 8 | 9 | 0, 1, 2, 3, 4, 5, 6, 7, 8 |
| 59 | two cycles 4+6 with one bridge | 10 | 11 | 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 |
| 60 | two cycles 6+6 with one bridge | 12 | 13 | 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 |
