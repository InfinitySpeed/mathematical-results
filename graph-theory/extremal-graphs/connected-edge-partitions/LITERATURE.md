# Literature and independent verification

The source result is Barát–Blázsik–Máčajová–Mazák, [Simple cubic graphs without connected s-partitions](https://arxiv.org/html/2612.40746v1), §§1–6. Their existence result and transfer framework are credited. The present theorem concerns obstruction size (linear rather than quadratic in the stated constructions), not Conjecture 1.1 for 3-edge-connected graphs. The independent citation and code searches by eprint, exact title, “connected s-partitions”, “heterogeneous ring”, “linear-size cubic counterexamples”, and alternate connected-edge-set terminology did not identify an earlier equivalent construction. The following sources were inspected in relevant passages, publisher abstracts or author abstracts; several concern adjacent, rather than identical, questions.

1. [Barát–Blázsik–Máčajová–Mazák](https://arxiv.org/html/2612.40746v1), the full closely relevant source.
2. [Jünger–Reinelt–Pulleyblank, On partitioning the edges of graphs into connected subgraphs](https://doi.org/10.1002/jgt.3190090416), foundational connectivity conditions and final smaller-part convention.
3. [Klimošová–Thomassé, Edge-partitioning 3-edge-connected graphs into paths](https://www.sciencedirect.com/science/article/pii/S0095895622000454), 3-edge-connected high-degree path partitions, different low-degree scope.
4. [Liu–Zhou, Graphs and digraphs with given girth and connectivity](https://www.sciencedirect.com/science/article/pii/0012365X9200576D), high-girth obstructions to stronger partitions.
5. [Merker, Decomposing series-parallel graphs into paths of length 3 and triangles](https://orbit.dtu.dk/en/publications/decomposing-series-parallel-graphs-into-paths-of-length-3-and-tri/), planar size-three pieces only.
6. [Bulteau et al., Decomposing cubic graphs into connected subgraphs of size three](https://igm.univ-mlv.fr/~bulteau/pdf/BFLRR-cocoon16.pdf), complexity of decompositions with allowed 3-edge pieces, different from minimizing obstruction size.
7. [Counting connected partitions of graphs](https://onlinelibrary.wiley.com/doi/10.1002/jgt.23127), lower bounds on the number of realizable size tuples; rooted connectivity theorem.
8. [Bensmail, Arbitrarily edge-partitionable graphs](https://www.sciencedirect.com/science/article/pii/S0166218X24004232), directly relevant arbitrary edge-size realizations and line-graph equivalence. Abstract, introduction, section summaries inspected; journal full text unavailable.
9. [Dyer–Frieze, On the complexity of partitioning graphs into connected subgraphs](https://www.sciencedirect.com/science/article/pii/0166218X85900083), equal-size vertex and edge decision problems; primary PDF snippets including edge partitions and complexity.
10. [Baudon–Bensmail–Vayssieres, Partitioning vertices and edges of graphs into connected subgraphs](https://www.sciencedirect.com/science/article/pii/S0096300325002577), total partitionability and relation to AEP.
11. [Closure results for arbitrarily partitionable graphs](https://www.opuscula.agh.edu.pl/om-vol44iss6art1), closure sufficient conditions including equal-size vertex partitions (applicable context via line graphs).
12. [More aspects of arbitrarily partitionable graphs](https://bibliotekanauki.pl/articles/32222538.pdf), complexity in claw-free/line-graph examples, not the stated cubic quantitative theorem.
13. [Edge-decomposition of graphs into copies of a tree with four edges](https://arxiv.org/abs/1203.1671), prescribed tree type, high edge-connectivity.
14. [Decomposing highly edge-connected graphs into homomorphic copies of a fixed tree](https://www.sciencedirect.com/science/article/pii/S009589561630020X), homomorphic tree copies, different from connected-piece counterexamples.
15. [Decomposing graphs into paths of fixed length](https://orbit.dtu.dk/en/publications/decomposing-graphs-into-paths-of-fixed-length/), high edge-connectivity path decomposition.
16. [Decomposing highly connected graphs into paths of length five](https://www.sciencedirect.com/science/article/pii/S0166218X16303651), specific prescribed path sizes.
17. [Decompositions of highly connected graphs into paths of length 3](https://onlinelibrary.wiley.com/doi/abs/10.1002/jgt.20311), size-three paths at higher connectivity.
18. [Decomposing highly edge-connected graphs into paths of any given length](https://arxiv.org/abs/1509.06393), sufficient conditions for prescribed paths, not minimal cubic obstructions.
19. [Bensmail et al., A proof of the Barát–Thomassen conjecture](https://arxiv.org/abs/1603.00197), high edge-connectivity suffices for specified tree decompositions.
20. [Decomposing graphs into paths and trees](https://www.sciencedirect.com/science/article/pii/S157106531730197X), 3-edge connectivity for path decompositions at large degree; counterexamples for tree types with higher maximum degree.
21. [Barát–Thomassen, Claw-decompositions and Tutte-orientations](https://onlinelibrary.wiley.com/doi/10.1002/jgt.20149), prescribed claw decompositions, foundational stronger tree-type problem.
22. [Edge-decomposing graphs into coprime forests](https://arxiv.org/abs/1803.03704), sufficiently high-degree decomposition for coprime component sizes, different conditions.

Additional bibliography, not counted as inspected full research: [Kotzig 1957](https://www.dml.cz/manakin/handle/10338.dmlcz/117236) (bibliographic record; known 2-partition result credited through the source); [Catlin 1992 survey](https://doi.org/10.1002/jgt.3190160209) (full open unavailable, cited by source). Prior-art clearance remains provisional; these searches do not establish exhaustive priority.

## Finite verification

The construction checker replays 1,996 integer parameters through s=2000 and directly constructs 214 graphs, checking cubic degree, connectivity, simplicity and absence of bridges. Literal exact cover independently tests selected instances; a capped run is not a nonexistence certificate. The analytic construction proof does not depend on finite check coverage.

Independent literal replay completed for s=4,5,7,8 after 391, 6,118, 53,064 and 64,858 nodes respectively, with no partition. At s=9 and 10 the runs exceeded the 100,000-node cap; no exact-cover certificate is asserted for those two instances. The general residue proof and construction checker establish them independently of the capped search.
