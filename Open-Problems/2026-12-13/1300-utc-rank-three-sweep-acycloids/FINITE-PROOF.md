# Exact letter and word thresholds for sweep acycloids

In the permutation (full-support) model of Padrol–Philippe Definitions 7.5 and 7.13, the following statements hold.

1. With at most five letters, every sweep acycloid is an oriented matroid.
2. With six letters, every sweep acycloid of comparison VC dimension at most three is an oriented matroid. This covers non-singleton parallelism classes as well as simple moves.
3. On six letters the minimum number of words in a non-matroidal sweep acycloid is **240**, and every example with exactly 240 words is Hughes's window W(6,3), up to a relabelling. In particular all optimal examples are simple and of VC rank four. No optimum is claimed across seven or more letters.

These are computer-assisted finite exclusions with complete exact Boolean reductions, proof-producing replay and an independent reverse-unit-propagation verifier. They are not a Lean formalization. Loops in an original sweep acycloid can be removed by coalescing the labels tied in every tope (as noted above Proposition 7.15 in the primary source); this only reduces the number of effective letters. Rank-three on seven or more effective letters remains open.

The positive six-letter witness is due to [Hughes](https://hexagonmath.org/2612.00377v1), not new here. With zero-based letters, let 5 occupy just positions 2 or 3 (zero-based). There are 2·5!=240 words. Partition the letters in order as ({0},{1,2,3,5},{4}); its refining words in the family are closed under reversing the middle block, but composing the word `045123` with that partition gives `051234` outside the family. Thus it has a nonsweep potential. The independent program checks the whole witness, including isometry and rank four.

## Reduction via ordered partitions

Use [Padrol and Philippe, Corollary 7.20](https://doi.org/10.1007/s00493-023-00062-3): an allowable graph of permutations arises from a sweep oriented matroid iff every potential sweep is a sweep. A partition I is potential exactly when it has a refining selected word and each selected refining word also remains selected after its blocks have been reversed internally. It is a sweep iff the block composition I∘w is selected for every selected word w. The reduction searches for a potential partition which is not a sweep.

It suffices to test each ordered block size composition up to reversal, since relabelling and global reversal preserve the property. Singleton-only and one-block shapes are trivially sweeps. For a witness shape, relabel the letters into consecutive canonical blocks, preserving the order of one chosen selected refining word inside each block; in these coordinates the identity word is selected. This normalization loses no instance. At five and six letters there are 8 and 18 nontrivial compositions up to reversal, respectively.

For every word w let X_w mean membership. Enforce X_id and equate every word's membership to its reverse. Write d(u,v) for the set of unordered letter pairs whose relative preference differs in u and v. A legal move reverses a nonempty family of disjoint contiguous subwords, so its label is the union of the complete pair sets on the reversed blocks. Use a Boolean Y_D to select possible global move labels D. For each comparison key require exactly one containing move label selected; selected labels are therefore a partition of the comparison coordinates. This is equivalent to Padrol–Philippe's equal-or-disjoint axiom plus coverage: any path from a word to its reverse uses every coordinate, so coverage is necessary. For extra propagation when normalized at the identity, selected words must have comparisons uniform within a selected label D. This is necessary because along any path from the identity those coordinates flip together. In the simple case the only labels are singletons.

For each ordered pair of distinct words u,v require that if both are selected, at least one move u→w obeys:
- w is selected and its move label D is selected;
- D⊆d(u,v), so every flipped comparison moves toward v.
This gives a legal allowable path by induction on the number of differing coordinates. Conversely, an allowable path only flips differing coordinates and never flips any twice, so its first edge satisfies the clause. It is enough to impose the implication for one u from each reversal pair and all v, since reversing both endpoints preserves membership, allowed block reversals and difference sets. This proves both directions of the membership/move encoding, including nonsimple moves.

For each word refining the partition I, equate membership with its within-block reversal. The chosen identity refiner ensures nonempty potential. Require some word w selected with I∘w absent. This is precisely nonfacial potential, not a heuristic proxy. The SMT encoder computes composition via inversion masks; the independent CNF encoder uses stable block-wise sorting of the actual word and constructs moves via substring reversals.

### Optional conditions

- **VC≤3:** for each four-coordinate subset, require at least one sign pattern missing. Complementary patterns are either both present or both absent because the words occur in reversal pairs. Pure CNF disjoins auxiliary possibilities for a missing complementary pattern pair. Cyclic four-edge sets with a pattern already impossible in the entire permutation space may be skipped.
- **At most 238 words:** at most 119 of the reversal-pair membership indicators. The independent CNF encodes the cardinality bound by monotone cumulative unary counts.
- **Uniqueness at 240 words:** allow at most 120 reversal pairs and, for each of the six possible marked letters, require some selected word whose letter is outside positions 2 and 3. By the established absence of a smaller counterexample, a non-matroidal model would have exactly 240 words. If it is not equal to one of the six 240-word windows, it necessarily has a member outside that window. Thus these clauses exclude exactly the known window alternatives in the setting of this optimum investigation.

### Proof verification and scope

The CNF clauses were generated by the independent explicit-word encoder; learned clauses from a proof-logging adaptation of Marijn Heule's MicroSAT were checked by an independent watched-literal RUP checker using the original CNF. A learned clause passes only if negating all its literals leads to a contradiction by unit propagation. Repeating an earlier learned clause is harmless; no deletion is used in the checker. The final empty clause proves unsatisfiability, so the solver itself need not be trusted. A separate exact Boolean encoding was run in libZ3 and agreed, including the longer retry of the initially time-capped (1,5) shape. The code, shaped case list, checked proof receipt and regeneration instructions are provided.

The four-letter exhaustive scan has 56 labelled nonempty allowable families among 4095 reversal-closed choices; the only one of rank three is the full S4. Its remaining 55 cases are of rank at most two. The purely analytic rank-two positive case also follows directly: an antipodal partial cube with degree at least three locally shatters the three edge coordinates (a vertex and its three neighbors give the zero and singleton patterns; their antipodes give the rest). So VC≤2 forces degree at most two, and a connected antipodal partial cube of degree at most two is an even cycle or a single edge, hence a rank-at-most-two oriented-matroid tope graph.
