# Hypothesis ledger

Four adaptive stages; 25 distinct checks assessed, 25 not tested. Instance totals are not counted as structural hypotheses.

## Stage 1: reduce to primitive witnesses
1. Exact ordering/sampling coupling via the last label: proved.
2. Specified cycle, rather than only specified length: tracked exactly.
3. Full cycle exclusion can be replaced by cycles off E(C) plus C-ears: proved.
4. Vertex-disjoint cycles alone are not enough: refuted by two cycles meeting at one vertex.
5. The ear length cutoff is g−floor(L/2), including longer targets: proved.
6. Exact forest-prefix counting of a specified first cycle: proved by partitioning orders according to the final forest prefix. 760 graphs, 37,093 forest prefixes and 1,433 shortest-cycle cases checked.

## Stage 2: sharp exponent
7. Off-cycle short paths are uniquely recovered from two marks: proved by the girth condition.
8. Short arms into C need no named point on C: proved by concatenation and a shorter C arc.
9. Ear buckets with a final variable-length segment recover the path: proved; 539 shortest-target theta fixtures.
10. The arm method also works for a longer C if h>=3: proved; 278 longer-target theta fixtures.
11. Reversal gives a factor two in ear count: proved.
12. A cycle bucket has multiplicity at least 2g in tuple encodings: proved.
13. With p^h=1/(4n²) the resulting geometric series stays below one half: proved; 2,392 numerical controls on the closed bound.
14. Girth-four length-two ears have at most one witness per outside vertex: proved.
15. Girth-three p=1/(4n) gives a stronger exponent: proved.

## Stage 3: asymptotic constant
16. Products of witness non-occurrences give a Harris lower bound: applied with all witness probabilities at most O(n^-2).
17. For h unequal to four the second ear bucket vanishes uniformly at bounded a: proved.
18. The exceptional h=4 length-six tuple contains an adjacent pair: proved by literal mark indices.
19. C4-freeness makes that residual count o(n³): proved by common-neighbour counting.
20. Integrating the pinned-label conditional bound gives coefficient 8 for even girth at least six: proved.
21. Odd shortest girths give exponent 2g/ceil(g/2): proved.
22. Balanced complete bipartite symmetry gives asymptotic upper constant at most 64: proved without assuming first-cycle length four.

## Stage 4: remove the small-girth hole for the constant
23. Spectral cycle bound extends the integration range to p<2/n in triangle-free graphs: proved.
24. Spectral fixed-endpoint walk bound makes the ears negligible there: proved.
25. A quadratic truncation of the exponential gives a rational asymptotic lower coefficient exceeding eight at girth four: exact replay 86983/10395.

## Deferred assumptions / questions 26–50

Not tested: exact extremal coefficient; asymptotic probability for the specified cycle in balanced K_{a,b}; exact first-cycle law in complete bipartite graphs; optimal threshold for near-shortest L/h unbounded; quotient multigraph analogue; weighted label distributions with heterogeneous rates; adversarial dependence across labels; optimal bounded independence; matroid extension outside graphic class; sharp shortest-circuit bound in regular matroids; first-cycle probabilities after edge conditioning; directed cycles; uniform hypergraph loose cycles; graphs with bounded maximum degree; planar graphs; vertex-order exposure; k-th new circuit; joint occurrence for many shortest cycles; higher factorial moments; anti-concentration near the extremizer; stability of sharp exponent; spectral coefficient for fixed odd girth; improved finite constant; all-n extremizers; a deterministic derandomization.
