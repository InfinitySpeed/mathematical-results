# The single-test Schur threshold fails on at least 78.57% of parameters

[Public baseline](STATE-OF-THE-ART.md) | [Exact residue and literal integer check](verification/verify.js) | [Periodic discovery script](verification/search.js) | [Ledger](hypotheses.md)

**Theorem.** For all sufficiently large k in the union of the residue classes below, the single green test in Ahmed–Boza–Revuelta [§8](https://arxiv.org/html/2612.27463v1#S8) cannot recover the full threshold S(k). In fact each row gives a lower bound T(k)>=F(k) for the single-test forcing length. Their public sufficient two-test result and their exact full-equation formula are unchanged.

The old **certified failure classes** have relative density 4/11 ≈ 36.36%; the certified union below has density 55659/70840 ≈ 78.57%. This confirms failure on 89697 new residue classes modulo 212520, or about 66.32% of the parameters not previously covered by that periodic obstruction. It is not a classification of the remaining parameters. The density refers to all positive integer k, not to samples or tested programs. Example: at k=36 the old general full threshold is 319, whereas the single test has T(36)>=385. We do not assert T(36)=385.

## Explicit certificates

Digits 0,1,2 mark red, blue and green; read each word from residue zero to modulus minus one. “All” means all k>=6 in the stated class, with further qualifications shown. The first green violation of the specified infinite periodic coloring is the displayed value F(k). The red/blue classes are sum-free in the full cyclic residue group, and hence on the positive integers.

| Modulus | k residue(s) | Word | F(k) | Range |
| ---: | --- | --- | --- | --- |
| 10 | 6, 7, 8 | `2200111002` | 10k−10 | all k≥6 in the listed classes |
| 11 | 6, 7, 8, 9 | `22001111002` | 11k−11 | all |
| 12 | 8 | `220011110022` | 10k−9 | all |
| 12 | 9 | `220011110022` | 10k−18 | all; strict improvement for k≥21 |
| 21 | 7 | `220011100222201111002` | 9k | k≥28 |
| 22 | 13 | `2011020211202112020110` | 10k−10 | all |
| 23 | 7 | `22001111002222001111002` | 10k | k≥30 |
| 23 | 8 | `22001111002222001111022` | 10k | k≥31 |
| 23 | 13, 14 | `20110220110220110220110` | 11k−11 | all |
| 23 | 19 | `22001111002222001111002` | 10k−18 | all |
| 23 | 20 | `22001111002222001111002` | 10k−6 | all |
| 24 | 13 | `201102011220102201022110` | 9k+12 | k≥37 |
| 24 | 14 | `201201021120102102012210` | 10k−10 | all |

## Proof and exact check

For a fixed color word w and modulus m, write H={h in [1,m] : w_(h mod m)=2}, the smallest positive green representatives. Every green variable can be reduced to the positive representative in H without changing the residue of x+y+(k−2)z. This never increases the sum, because k>=6. Thus the first green solution in this coloring has total
    min { z k+b : x,y,z in H, b=x+y−2z, w_((x+y+(k−2)z) mod m)=2 }.
The minimum is attainable literally, using the representatives themselves; the target is green and larger than any summand. The set of candidate affine forms is constant on a fixed residue of k modulo m. The color word is legal below this first total precisely if no red/blue residues i,j of the same color have i+j of that color. Both facts require only comparison in a finite residue group, not a search in the original infinite assertion.

The verifier checks all same-red/blue pairs, and for every row and k residue compares the indicated affine form to every candidate. It requires the indicated slope to be minimal, recognizes equality at the indicated intercept, and raises the smallest permitted k only where a larger-slope form could lie below it at small k. An independent literal recomputation forms the sumset of actual green integers through the candidate total and finds its first collision with every possible repeated value, at five distinct k values per row and residue. Beyond the explicit k bound the affine comparison is uncapped. This proves T(k)>=F(k), rather than equality: some nonperiodic or other periodic coloring may avoid the test for longer.

For a concrete analytic check, in modulus 10 red is {2,3,7,8}, blue {4,5,6}, green {0,±1}. In modulus 11 the analogous red set is {2,3,8,9}, blue {4,5,6,7}, and green {0,±1}. The differences green−green−green lie in [−3,3] modulo m. For the listed residues k−2 lies outside this interval, so z≡±1 is impossible. The smallest z≡0 is m; the smallest successful x+y is also m (take 1 and m−1), giving mk−m. The modulus-11 coloring sharpens the old explicit lower bound 11k−14 to 11k−11 on the same classes; novelty in parameter coverage lies in the other moduli, not in claiming the mod-11 classes for the first time.

For modulus 23, rows 13 and 14 use the green residues 6[-3,3] modulo 23. The two smallest possible z, 5 and 6, are excluded: the missing residues of H−H−H after division by 6 are 10,11,12,13, and the scaled products with k−2 belong to that missing interval. The next z is 11, and x=5,y=6 gives the claimed first total. The exact small-table proof checks the minimum and red/blue sets, independently of this observation.

The seven displayed moduli divide L=212520. Counting the union directly gives 166977 of L classes; independently, group choices by modulus and apply generalized CRT inclusion–exclusion to their intersections, contributing L/lcm for each consistent choice. The old classes contribute 77280, leaving 89697 newly certified. By the source's formula S(k)=9k−4−[k≡1 (mod 5)], all listed rows exceed S(k) throughout their ranges except k=9 in the modulus 12 second row, which is not used for a strict improvement from that row. Thus all the counted classes are genuine failures for all sufficiently large k.

## Scope of the search

The discovery code enumerated cyclic color words for m≤27 up to red/blue exchange, with |G|≤m/2, by forward enumeration of forbidden red/blue residue triples. The size cap cannot remove any asymptotically useful cyclic witness in this range: if |G|>m/2 then G+G equals the whole group, so the first green integer repeats to give slope at most 5 (red and blue alone cannot color [5] without a Schur triple). The green test's useful affine slope is at least 9; the code prunes a violation using any repeated value z≤8. For survivors it computes the best eventual first total within the cyclic model, lexicographically by slope then intercept. The 4,145,577 retained-coloring leaves are not 4,145,577 distinct research hypotheses. The all-parameter theorem only uses the explicit witnesses and verifier; comprehensiveness of this bounded periodic search is not needed for it.
