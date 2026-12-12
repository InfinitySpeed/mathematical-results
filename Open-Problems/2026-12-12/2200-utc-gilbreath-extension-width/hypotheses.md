# Scoped hypotheses and verification ledger
This pass tested eight distinct claims in four adaptive stages. H09–H50 were not tested before the proof reached the target; no claim of 50 completed hypotheses is made.

| ID | Stage | Hypothesis | Result |
|---|---:|---|---|
| H01 | 1 | Reverse preimage step increases the fiber by its positive entries at most the center. | Proved by disjointness and checked on 97,656 bounded center words (including the empty control). |
| H02 | 1 | Full two-sided extension width never decreases along inverse steps, even if zero enters. | Proved via H01; same bounded stress suite. |
| H03 | 1 | An arbitrary inverse-center word must begin with one after zeros are removed. | False; singleton word (2) gives width six. This motivated testing realizability. |
| H04 | 2 | For realizable Gilbreath profiles, the first positive center is one. | Proved by the valid-append recurrence, checked on all 587,224 eligible prefixes through length ten. |
| H05 | 2 | Even widths cannot occur for arbitrary profiles once the first positive center is one. | False: (1,3) gives five positive distances, width ten. |
| H06 | 3 | For realizable profiles, width ≤9 is equivalent to one of four explicit nonempty words, apart from the length-two exception. | Proved; checked on all 587,224 prefixes. In particular widths 6 and 8 are impossible, a consequence rather than a separate hypothesis. |
| H07 | 3 | Each near-minimal fiber fills the even-distance interval around the last term with the radius in the stated table. | Proved by calculating the four full fibers, checked on all small-width instances in the census. |
| H08 | 4 | Independent literal difference triangles reproduce reverse-tree eligibility for all candidate appends in the stated finite window. | Verified for all 124,779 candidates on the 2,003 independently generated prefixes through length eight. |

H09–H50: untested. No hypothesis about the original prime conjecture was tested.
