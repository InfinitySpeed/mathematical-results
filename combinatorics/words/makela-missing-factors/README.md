# Sharp local digram obligations in Mäkelä's ternary avoidance problem

**Status:** exact finite theorems and a necessary condition on every infinite witness. The original infinite-existence question remains open. See [dated literature gate](STATE-OF-THE-ART.md); no worldwide priority claim is made.

A ternary word is admissible here if it has no two consecutive equally long blocks with the same letter counts and with half-length at least two. The three doubles 00, 11, and 22 are therefore allowed. A digram is an ordered factor of length two.

## Sharp window bounds

1. **Every admissible factor of length 64 includes each double 00, 11, 22.** The claim fails at 63. For just this length-64 claim, it is enough to exclude half-lengths 2–22, and 22 is the least sufficient consecutive cutoff.
2. **Every admissible factor of length 93 includes at least eight of the nine digrams.** The claim fails at 92. In particular every infinite witness, if one exists, has all three doubles with occurrence-start gaps at most 63; every 93-letter window also has at least five of the six unequal digrams.
3. **Every admissible factor of length 53 includes some triple aaa**, while the claim fails at 52. Every length-50 window includes each unordered unequal adjacency, and every length-19 window includes at least two of the three double types; both bounds are sharp.

The exact finite census behind these claims is:

| Avoided factors (in addition to all square half-lengths ≥2) | Maximum length | Extremizers | Prefix nodes |
|---|---:|---:|---:|
| 00 | 63 | 2 | 1,023,592 |
| 01, 10 | 49 | 2 | 257,640 |
| 01, 02 | 13 | 2 | 276 |
| 01, 12 | 92 | 4 | 4,782,159 |
| 000, 111, 222 | 52 | 12 | 272,929 |
| 00, 11 | 18 | 4 | 1,744 |

These figures count labeled words. The exhaustive recurrence appends each of three letters, rejecting exactly the forbidden factor or square **ending at the new final position**; anything earlier was already checked, so inductive coverage is exact. The prefix tree includes the empty word. Two independent implementations agree: depth-first using integer-radix sums and breadth-first using a sliding three-coordinate count vector.

To deduce claim 2: at length 93 all three loops occur by claim 1, so if two missing digrams exist they are unequal-letter arcs. Each pair of distinct unequal-letter arcs is either opposite, has a common source or target, or forms a directed path through the three letters. Relabeling and reversal reduce these cases to the three listed representatives. All their maximal lengths are below 93. The length-92 sharp example is an admissible extremizer for 01,12, and contains only seven digrams (at least seven follows because none of the other two-absence types can reach 92 and because three missing arcs would either include one of those smaller types or form a directed 3-cycle, whose sharp maximum length is 85; alternatively, count the digrams directly in the recorded example). Similarly length-64, length-53, length-50, and length-19 claims use their direct max-plus-one and alphabet symmetry. For the common-source entry there is also a short bound: after the first 0, the word consists only of 0s, at most three; before that there are at most ten binary letters.

## Exact minimum number of periods

To force 00 in every ternary length-64 word it is necessary and sufficient, at optimum, to forbid **16 distinct half-lengths**, out of all usable half-lengths 2–32. There are exactly **10** optimal masks, listed in [certificate.json](certificate.json) under `all_minimum_masks`. A particularly small maximum cutoff is achieved by

```
2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 16, 17, 19, 22
```

All optima work for each double simultaneously by relabeling.

- **Necessary periods.** For each of 2, 3, 4, 5, 6, 7, 8, 11, 13, 16, 19 there is a literal length-64 word without 00 whose complete set of collision half-lengths is exactly that singleton. Any sufficient mask must include these eleven periods. The eleven signatures do not say 22 is individually mandatory over the full domain.
- **Lower bound.** After including the mandatory eleven, every size-15 candidate adds four of the other twenty periods. A bank of 32 explicit 00-free words is sufficient: for each of the 4,845 candidates, one bank word has no collision whose half-length is selected by that candidate. By monotonicity no smaller mask can suffice either. The checker recomputes every collision by sorting the two literal halves.
- **Exact classification.** A second bank of 55 words rules out all size-16 candidates except exactly the ten listed. For each of these ten, the breadth and depth prefix recurrences independently exhaust the tree before length 64. On the displayed mask they agree on 1,457,030 nodes, maximum depth 63, and four extremizers.
- The least consecutive cutoff 22 is a separate assertion: an explicit length-64 survivor avoids 00 and all half-lengths 2–21, and an independent search exhausts all such words for half-lengths 2–22.

## Replay

Run `python3 check.py` with a C++17 compiler. The certificate contains complete extremizers, alternative optimal masks and literal lower-bound witnesses. The [ledger](hypotheses.md) distinguishes closed families from reproducible bounded witnesses and from budget stops. None of these results asserts infinite existence or improves the known 25,379-letter unrestricted finite witness.
