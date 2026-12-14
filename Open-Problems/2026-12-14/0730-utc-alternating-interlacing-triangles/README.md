# Five-row interlacing strips: exact arbitrary-defect repair through width nine

**Result.** In a strip consisting of the lowest five rows of an interlacing triangle, for each width from 6 to 9, every adjacent repeated letter in each bottom word can be repaired by complementing its suffix, and doing so strictly increases the count. The two alternating words are therefore the only maximizers at these widths. Width 5 is the already-known full-triangle control. This is a finite extension toward Newman’s [Question 10.3](https://hexagonmath.org/2612.00914v1), not an all-width proof or a new full-triangle bound. The same question's broader arbitrary-height clause has a new negative case: at height eight, arbitrary-defect repair can already decrease the count.

| Width | All repair comparisons | Smallest count gain | Alternating count |
|---:|---:|---:|---:|
| 5 | 24 | 13742 | 425816 |
| 6 | 64 | 1477472 | 1933146288 |
| 7 | 160 | 126629632 | 29493707210528 |
| 8 | 384 | 8565574240 | 1217107476867120240 |
| 9 | 896 | 482323353920 | 114410364773272639560704 |

At every listed width the smallest gain is attained exactly at a constant word by repairing one of its two end defects. A repair removes exactly one defect, so the strict pairwise inequalities imply that any nonalternating word is below an alternating one. Complement symmetry gives equality of the two alternating counts.

## A height-eight proper-strip counterexample

Fix width 9 and height 8, i.e. rows of lengths 2 through 9 with 44 labels. The word `DDDUDDUU` has repeated letters in positions 5 and 6. Complementing the suffix from position 6 produces `DDDUDUDD`. The two directional recurrences give

| Word | Count |
|---|---:|
| DDDUDDUU | 23929076493197616995989273136 |
| DDDUDUDD | 22440864872698382623003532608 |

This is a loss of 1488211620499234372985740528, about 6.22%. Newman Proposition 9.1 already uses the same word pair for a *full* nine-row triangle, whereas Question 10.3 asks which heights satisfy all repairs and previously notes a failure at heights nine and ten. Removing the top row does not preserve exact counts or even the sign of a repair uniformly: at height seven and width nine the same pair instead increases (544460736140437238115911296 to 587354165921287231946088576, a directional exploratory check). Thus the height-eight witness is not a restatement of the full-height result. It does not settle height seven or smaller at arbitrary widths and says nothing negative about first-defect repair of survivors or alternating maximizers.

Run `node replay.js --height8` for the targeted exact counterexample.

## Recurrence and replay

A bit in a state records whether the label of that cell has already been placed. A threshold state is allowed when each 2-floor triple satisfies: if the two child bits agree, the parent agrees. Moreover each bottom arrow forces precedence of its lower-valued endpoint. Record all allowed single-cell additions starting from empty. Each full chain gives a unique permutation of the cell labels and vice versa, since any violated interlacing bound is seen at a threshold between the violating entries. This is Newman Proposition 8.1 and the Howe–Huffman–Kohlmeyer–Kruer recurrence he credits, specialized to a five-row strip.

The upward bit-parallel DP counts chains of each rank with arbitrary-precision integers. To add a cell, if it has children then at least one must already be present. If it has an absent parent and the other child is already present, the addition is forbidden; bottom precedence independently forbids putting the larger endpoint first. The replay derives the reverse test separately: to remove a cell, if it has children then both cannot be present; if it has a present parent the other child cannot be absent; bottom precedence forbids removing the smaller before the larger. Additionally the literal verifier used at widths 5–8 checks the touched constraints one triple at a time, independently of both bit update formulas.

Run `node replay.js`. It replays every count in `counts.json` using upward and reverse recurrences for all five sizes and verifies widths 5–8 in the slower literal routine. Both masks keep results using exact integers throughout. Bit shifts are only within a single row; the largest entire strip mask in the reported range has 35 bits, exactly represented as an integer. It checks all words via reversal and complement symmetry, even when only representatives require separate counts. The upward run records 13,471,756 rank states and 75,922,139 transitions over representatives, and 1,528 strict comparisons (1,504 on proper strips). The hardest instance category was counted with both exact kernels; no floating estimates enter the claim.

See [BASELINE.md](BASELINE.md) and [LEDGER.tsv](LEDGER.tsv). Other heights and widths are not declared closed, apart from the counterexample establishing failure of the all-width arbitrary-repair property at height eight. The full n≤10 theorem does not determine proper-strip counts.
