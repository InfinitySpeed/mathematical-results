# Ding's width-two branch: a seven-vertex exclusion and two structural reductions

**Question.** Does a 2-ideal clutter with a two-element edge exist that fails 3-idealness but has every proper minor 3-ideal? This is the weighted width-two question left open in [Goel, §8](https://hexagonmath.org/pdf/2612.00674v1#page=35), not the all-rank or unweighted Ding conjecture. The [literature review](STATE-OF-THE-ART.md) gives the distinctions.

## Results

1. **Every example has at least eight vertices.** The exact computation includes all mixed edge sizes through order seven. The order-six literal enumeration covered 4,043,864 labelled width-two antichains; 720 were 2-ideal but not 3-ideal, and each has a proper non-3-ideal width-three deletion isomorphic to the blocker of a five-cycle. These 720 constitute two isomorphism types, so neither type answers the minor-minimal question. Two independent constructions of the complete anchored order-seven enumeration each generated 5,445,780 anchored clutters and agreed on every aggregate count. Only 464,598 had every one-step minor 3-ideal, 464,596 passed the 2-ideal test, and every tested 3-cover with the designated pair tight passed. Any hypothetical minimal obstruction allows that orientation by relabeling.
2. **All-orders component obstruction.** For any partition into low and high vertices with no low–low pair, in a 2-ideal clutter every edge made entirely of low vertices meets at least three components of the graph of low–high pairs. On the exact pair face, a larger edge never creates a new binary constraint: the only nontrivial binary clauses are high–high constraints already backed by actual two-edges. A failed positive 3-cover must have an all-low edge, so this is a restriction on every hypothetical minimal obstruction, with no bound on size.
3. **All-orders classification in the pair-centred 2/3-uniform subclass.** If the unique pair is {s,t} and every other edge is a triple through s or t, 2-idealness holds exactly when the two outside attachment graphs have disjoint vertex supports and are each bipartite. In that case the clutter is fully ideal. The equivalence was also checked on all 4,166 small selector systems with at most four outside vertices.
4. **Stronger local restrictions in the general one-pair rank-three class.** Every mixed-colour wedge forces its outside-only triple and an uncoloured opposite pair. A three-edge alternating attachment path always yields a six-vertex non-3-ideal deletion minor, so no such path can occur in a minimal instance. The local rules were checked on all 65,536 systems with four outside vertices.
5. **Explicit unsuccessful construction family.** All twelve basic split-star seeds fail 2-idealness. Restricting new rows to pairs and triples admissible for the fixed positive witness, three five-cycle seeds and one Fano seed were exhaustively searched without completion; the Fano run visited 5,351 nodes. The tested eight-cycle-core split hit a processing cap and remains unresolved under these completion rules.

The order-eight run for one pair and all other edges triples was incomplete at rotation cutoff; it proves no further boundary.

The general question remains open. See [TIGHT-COMPONENTS.md](TIGHT-COMPONENTS.md) for the all-order proofs including the related clean-tangled literature, and [CENSUS-PROOF.md](CENSUS-PROOF.md) for the coverage and exact verification. This is a finite computer-assisted exclusion, not a foundational formalization.

## Reproduction

```sh
node verify.js literal 6
node verify.js witness6
node verify.js lift7
node verify.js split7
node verify.js centred
node verify.js quotient
node verify.js local
node verify.js star
node verify.js closure
```

[Results](results.json) contain the exact receipts and the two small nonminimal obstruction types. [Hypotheses](hypotheses.md) distinguishes actual tested/proved ideas from proposals; [iterations](iterations.md) records the adaptive path.
