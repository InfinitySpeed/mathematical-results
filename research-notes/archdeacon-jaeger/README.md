# Archdeacon–Jaeger exploratory notebook

**Status: open.** This branch archives research attempts on the orientable five-cycle double-cover conjecture (O5CDC). It is deliberately separate from the verified-results collection on the default branch. The code, counterexamples to intermediate claims, finite checks, and proof drafts are kept even when the approach did not close the conjecture. Do not treat empirical coverage or a restricted reduction as a general theorem.

The conjecture asks for at most five classes of directed circuits in every bridgeless graph, with each edge used once in each direction across the classes. The cubic experiments encode the colors as balanced signed roots `e_i-e_j`. See [Mattiolo et al.](https://arxiv.org/abs/2510.19411) and [Oum, §9.3](https://arxiv.org/abs/2607.16356v3). This is unrelated to binary orientable sequences.

## Where to start

| Folder | What it contains |
|---|---|
| [01: Petersen four-pole](01-petersen-four-pole) | Local signed-root lifting, trial reductions and explicit witnesses on named cubic graphs. |
| [02: Four-edge cuts](02-four-edge-cuts) | Restricted reduction for small, high-girth four-poles; verifier and the compressed certificate. |
| [03: Ladders](03-ladders) | Alternating ladder reductions, boundary transfer graph, exhaustive small checks and failed extensions. |
| [04: Square census through order 32](04-square-census-through-32/o5cdc-square-replay) | Marked-square replay code, witnesses reconstructed from public input, checksums and logs. |
| [05: Edge separation](05-edge-separation/o5cdc-separation) | Distinguishing two marked roots; explicit witnesses on bounded families. |
| [06: Square census through order 34](06-square-census-through-34/o5cdc-separation) | Larger census, decompositions, generated examples and independent replay software. |
| [07: Pentagons and cap flexibility](07-pentagon-and-cap) | Conditions allowing a designated pentagon to lift, local obstructions, and marked test runs. |
| [08: Fifty hypotheses](08-fifty-hypotheses) | Full research ledger, this batch's exact replay scripts and logs. The original ledger is in French. |
| [09: Finite-reduction attempt](09-reductions) | The attempt to reduce all cases to a finite test, three standalone checkers, and the original proof notes in French. |
| [10: Continued research](10-continued-research) | 38 exact archives, restricted theorems, stress tests, negative results, and later working code. Includes the planar-cut theorem and standalone checker. |
| [Research notes](notes) | Modular-flow lifting, cut gluing, long-cycle obstructions and a compact record of which methods remain open. |
| [Original bundles](original-bundles) | Exact archives from these experiments and their SHA-256 digests. |

## Results and limitations

- **Finite evidence:** 41,484,412 marked squares were checked through order 34 for a compatible adjacent pairing; not both pairings at order 34. For the listed high-girth census through order 30, 306,339 marked pentagons and 39,259,140 cap/edge tests were verified. These are bounded computations, not a proof for arbitrary cubic graphs. Large witness streams in some censuses are reconstructed with the recorded public inputs and checksums, rather than vendored.
- **Restricted positive reductions:** low-order four-poles, planar capped factors, certain pentagon exteriors, and some bipartite exteriors can be handled. The fifty-hypothesis batch also includes constructions for the odd flower snarks and cyclic claw necklaces.
- **Failed general routes:** a valid mod-5 flow need not lift; even where covers exist it can take a linear number of edge changes to repair a chosen flow. Minimum-genus embeddings can miss valid covers. Fixed small-state recolorings can get stuck. No universal smaller cubic replacement works for an arbitrary cycle of length at least four when it must preserve all cap-generated signatures.
- **Remaining proof obligation:** choose compatible boundary states in both pieces, or prove that every minimal counterexample has one of a finite collection of reducible configurations. Neither has been established. No finite global search bound is claimed.
- **Attribution and maturity:** this is a working archive, not a claim of priority, peer review or acceptance. Some ingredients are known and are rederived in the notes. Ordinary Petersen coloring does not by itself guarantee that the orientation of a specific pulled-back cover is preserved; see [Ulyanov, §2.4](https://arxiv.org/html/2501.05348v3#S2.SS4).

## Quick replay

```sh
python3 08-fifty-hypotheses/replay.py --full
python3 09-reductions/verify.py
node 09-reductions/cap4.js
node 09-reductions/rank4.js
```

For the 4-edge-cut certificates, unpack the original ZIP beside the original scripts. For the large square and pentagon runs, follow the per-folder instructions and verify input hashes before launching. Follow the source catalogues' attribution and reuse terms for public input graphs.

