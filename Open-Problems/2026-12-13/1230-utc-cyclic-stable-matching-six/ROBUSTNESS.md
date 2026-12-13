# Size-six deletion robustness

Delete any one agent per side from either of Atashbar's two size-seven nonexistence examples and restrict the lists in order. All 686 source/deletion tuples have a weakly stable matching after **any arbitrary replacement of any one entire preference list** of the remaining profile. There are 686×18×720 = 8,890,560 deletion/agent/ranking tuples, not necessarily different profiles. With no replacement the minimum observed stable count in the 343 deletions of the first example is 138, and in the second example it is 98. The latest author paper already settles no-replacement deletions for I7, and expressly states no deletion was tried for the second example. The arbitrary single-list replacement coverage is additional.

## Witness union proof

With the other agents fixed and one agent v mutable, a matching is impossible to rescue if a blocker does not use v. Otherwise let S be every offered successor of v for which the other two comparisons would improve, except the actually assigned successor. That matching is stable for exactly the orders in which its assigned successor is ahead of S. This can be represented as a bit set with 720 bits. Enumerating all matchings and collecting matching bit sets gives a cover; each of the 12,348 deletion/agent families has complete coverage. The independent checker of positive covers recomputes S by all explicit triples, not from fast candidate filtering, and demands a genuine match for every ranking.

## Nonadaptive certainty is stronger, and often fails

If a set U of lists is unknown, a **particular** matching works for *every* replacement iff each triple either offers some agent what it already has, or has a fixed agent outside U who does not prefer the offer. This follows because every unknown agent can have any list and, for one proposed triple, can independently make one unequal offer outrank its assigned successor. Thus the absence of one common matching is not a counterexample to the requirement that each completion have some (possibly different) matching.

The exact common-matching counts over the two sources and all deletions were:

| Simultaneously unknown lists | Families | A common matching exists | No common matching |
|---:|---:|---:|---:|
| 1 | 12,348 | 10,714 | 1,634 |
| 2 | 104,958 | 59,146 | 45,812 |
| 3 | 559,776 | 151,051 | 408,725 |
| 4 | 2,099,160 | 194,087 | 1,905,073 |

The single-list theorem proves that in all 1,634 no-common cases adaptation really does rescue every completion. For two or more lists, adaptive coverage of the no-common cases is not proved here. A more expensive exploratory two-list top-pair search was stopped and no conclusion is drawn from it.

## Direct search

Four bounded 700-step seeded local walks attempted to find a size-six counterexample near hard deletions. The best exact stable counts were 67, 59, 71 and 58; no counterexample was found. These are exploratory counts, not a global extremum or a statistical estimate of the full space. The native tool includes the seeded search, an exact matching count at every improved profile, and the independent completeness checks for the separate single-list theorem.
