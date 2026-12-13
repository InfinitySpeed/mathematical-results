# Minimum systems of tops in two seven-agent cyclic obstructions

For each of Atashbar's two nonisomorphic examples with seven agents per side, the minimum total length of a set of fixed ordered list **prefixes**, among the prefixes of that example, forcing absence of a weakly stable matching in every completion is exactly **105**. The first example's prefix certificate is shared by 106,168,320 labelled completions; the second's by 28,311,552. Each count is the product of the factorials of the remaining suffix lengths. The two sets of completions are not asserted disjoint. The result does not optimize the length across possible other seven-agent examples, allow a different kind of partial ranking system, or settle size six.

The public [v2.1 paper](https://github.com/tatashbar/cyclic-three-sided-small-instances/blob/3db9a9ebee4cf0e4baca26b2bf6558c101eb738e/paper/cyc3_paper.pdf) expressly leaves the system-of-tops calculation for I7 undone. Its already-known criterion in the paragraph “A reduced system for tops” is reproduced below with credit. The new results here are the actual two profiles of 105 entries, their exact lower bounds, and the separate deletion extensions.

## Equivalence

A matching assigns every agent a successor in the cyclic list. For a fixed matching, a triple blocks in every completion of the prefixes exactly when it is an actual blocker in the starting profile and all three proposed successors appear in their respective fixed prefixes. Indeed, if an assigned successor is outside the prefix, put it first in its own suffix. The resulting simultaneous ranking completions make it impossible for an unlisted offer to beat any incumbent. Conversely, an improving listed offer beats the incumbent in every completion. Consequently a prefix system forces nonexistence of a stable matching if and only if every matching has at least one such forced blocker. This does not exchange the quantifiers improperly: the specific completion favoring the incumbent may depend on the matching.

## Lower bound on total prefix length

Rank positions below use one-based depths in the original rows. No useful blocker proposes the last rank, so lengths ≥6 are equivalent when n=7. A matching having exactly one blocker in the full profile forces all three proposed successor positions into the prefixes. The per-row maxima of these forced depths sum to 101 for I7 and 103 for the second example. The certificates list one concrete matching attaining every row maximum. For each of these 42 witness statements, independently enumerating the 343 triples proves the blocker is unique and verifies the required depth.

From these row-wise lower bounds, index optional levels in row order, then by increasing depth. Label the first optional level by the bit value 1, the second by 2, and so on. Every selected bit corresponds to a retained level; every full blocker for an uncovered matching has a set of optional levels that it needs (including all prerequisites in those rows). Thus some such set must be retained for that matching. Supersets can be removed from a matching's list of alternatives. For I7, five necessary clauses suffice. Their decimal masks, where a clause permits any one of its listed masks, are:

| Witness matching index | Allowed masks |
|---:|:---|
| 3847447 | 4 |
| 15243386 | 12 |
| 5444127 | 16384 |
| 21971811 | 1, 524288 |
| 12702447 | 1536, 16384 |

The singleton mask 12 has two bits and contains the bit required by 4. The singleton mask 16384 needs another distinct bit, and one of 1 or 524288 needs a fourth. Hence 101+4 is a lower bound. For the second example:

| Witness matching index | Allowed masks |
|---:|:---|
| 9345882 | 128 |
| 6053991 | 16384 |
| 24199121 | 1024, 16384 |
| 10287573 | 128, 16384, 524288 |

The first two require distinct bits, so 103+2 is a lower bound. In either argument, the counted bit is an additional prefix entry, not an arbitrary pairwise comparison. The match indices are zero-based, with A→B and A→C permutations in lexicographic zero-based order; use index (7!)·id(A→B)+id(A→C). The independent lower checker derives and verifies all nine clauses and checks every smaller optional support without presuming it is prefix-closed.

## Upper certificates

The full 21-entry depth vectors, in order A0…A6, B0…B6, C0…C6:

- I7: `6 6 5 6 6 5 5 | 5 5 5 4 6 6 3 | 5 5 4 6 5 5 2`.
- Second obstruction: `6 5 5 5 6 5 4 | 5 5 6 5 6 3 5 | 5 5 5 6 5 5 3`.

Each vector sums to 105. The independent upper verifier enumerates A→B and B→C bijections in lexical order (different parameterization), checks all 25,401,600 resulting matchings for each example, and finds no matching without a forced blocker. Its lists of available forced-blocker types have 135 and 128 triples. This gives a deterministic computer-assisted certificate, not a proof-assistant formalization.

## Data attribution

The two original complete profiles in `certificates.json` are data by Tohid Atashbar, under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The input lists were reformatted as integer arrays; their entries and order were not changed. Originals: [I7](https://github.com/tatashbar/cyclic-three-sided-small-instances/blob/3db9a9ebee4cf0e4baca26b2bf6558c101eb738e/verification_n7/instance_n7.txt), [second instance](https://github.com/tatashbar/cyclic-three-sided-small-instances/blob/3db9a9ebee4cf0e4baca26b2bf6558c101eb738e/verification_v21/second_n7/instance_n7_core5.txt), [upstream license](https://github.com/tatashbar/cyclic-three-sided-small-instances/blob/3db9a9ebee4cf0e4baca26b2bf6558c101eb738e/LICENSE).
