# Two decisions on nine-vertex list colouring

An attempt to decide the minimum order of a cubic strong-list gap led to two separate answers to [Evan Leonard's dissertation](https://etd.auburn.edu/handle/10415/9413), §4.3.

- **Conjecture 4.7 is false.** A six-colour three-list assignment on K_(3,3,3) is uncolourable. The obstruction has a short counting proof. The correct universal threshold is seven. Up to equivalence, the full obstruction catalogue has 60 cases: 1 with four colours, 58 with five, and 1 with six.
- **Conjecture 4.6 holds.** Exactly nine of the 12 graphs obtained by deleting two independent edges between each pair of parts of K_(3,3,3) are 3-choosable. They are Leonard's nine candidates in G*. They are not {1,2}-partitionable by his Lemma 4.2.
- **Sharp edge maximum:** a 3-choosable spanning subgraph of K_(3,3,3) has at most 24 edges. The unique optimum deletes one vertex's three edges to an opposite part.
- **Cubic frontier:** 34 smaller candidates for the strong-six list gap. No bad lists from palettes up to seven and no assignments with three universal colours among them; the unrestricted cubic minimum of 10, 12 or 14 is still open.

[Proof](proofs/list-obstructions.md) · [Cubic baseline](STATE-OF-THE-ART.md) · [Auxiliary baseline](CORES-BASELINE.md) · [Hypothesis ledger](hypotheses.md) · [Reproduce list classifications](verification/classify.js) · [Reproduce cubic census and certificates](verification/cubic.js). [Independent obstruction replay](verification/independent-catalogue.js) · [Densest subgraphs](verification/dense.js). Replays require only Node.js.
