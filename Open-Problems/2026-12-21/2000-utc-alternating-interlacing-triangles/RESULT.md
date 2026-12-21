# Exact five- and six-row interlacing-strip comparisons

For the unweighted count of distinct-label fillings in [Newman's strip model](https://hexagonmath.org/pdf/2612.00914v1), complementing a suffix after an equal adjacent pair of bottom signs strictly increases the count in **every five-row strip of widths 5 through 9 and every six-row strip of widths 6 through 8**, for every choice of word and defect in these ranges. Thus the two alternating words are the only maximizers there. This is a finite extension beyond the all-width theorem for heights at most four, not a proof of the five- or six-row all-width statement. The smallest checked widths where h=n overlap the published full-triangle controls.

| Rows | Width | Largest count | Comparisons, modulo global complement |
|---:|---:|---:|---:|
| 5 | 5 | 425816 | 12 |
| 5 | 6 | 1933146288 | 32 |
| 5 | 7 | 29493707210528 | 80 |
| 5 | 8 | 1217107476867120240 | 192 |
| 5 | 9 | 114410364773272639560704 | 448 |
| 6 | 6 | 6143567544 | 32 |
| 6 | 7 | 535998121472608 | 80 |
| 6 | 8 | 171397941351139007680 | 192 |

Of the 1,068 comparisons, 764 at five rows and 304 at six rows, none tied or decreased. At five rows and width nine, the smallest exact ratio is 14050611540077151921536 / 11541336955249335448832 (>1.217), for DDUDDUDD → DDUDUDUU. Both width-nine full-triangle counterexample pairs from Newman's Proposition 9.1 instead strictly increase on the five-row strip. Likewise, the specific published width-ten full-triangle pair DUDDUUDDU → DUDDUDUUD has five-row counts 2477697864463506613178794752 → 7018296054628709217521546752. Width ten was a targeted check, not a census.

## A sharp gap in the auxiliary binary sign model (not the label counts)

Give each compatible upper sign array a strictly positive weight, independent of the prescribed bottom sign word, invariant under complementing all of its bits. A defect means two adjacent bottom signs are equal. For any width and any number of rows with at least one upper sign row, the maximum total weight over bottom words occurs only at the two alternating words; exactly one defect gives precisely half this maximum; two or more defects give strictly less than half. In particular every single-defect repair strictly improves weight whenever the original word has at most two defects.

Proof: an alternating bottom sign word imposes no restrictions on the next sign row. Each defect fixes exactly its corresponding sign above; all other signs in that row are free. Every possible next row extends upwards, for example by repeatedly taking minimums of adjacent bits. Complement gives a weight-preserving bijection between upper sign arrays with either value of any fixed sign. Hence one prescribed value gives exactly half the mass; additional prescribed values exclude an upper array of positive weight even within that half. This proof uses only Newman's weak-betweenness characterization, and does not transfer to counts of linear extensions above different bottom words. Separately, the unweighted binary model gives strict increase under every repair through bottom-sign length 13 (90,114 exact tests, not an all-width proof of that stronger statement).

## Verification

A prefix of low labels is valid precisely when every upper-cell bit agrees with its two child bits when those agree, and every prescribed bottom comparison holds. Since labels are all distinct, a violated strict inequality is visible at a threshold. Thus permitted chains count fillings without multiplicities. One checker adds a cell at a time and tests its incident constraints. The other constructs all admissible bit arrays row by row first, and then sums over one-bit deletions in rank order. Both use exact integers, not numerical approximations. The two checkers agree on 172 complement representatives including four-row controls, five rows through width eight and six rows through width seven. The wider forward runs use 72 and 36 representatives after complement and reflection, respectively; 12 width-nine entries were also replayed directly without using reflection for the selected words. All counts and test assertions are in [replay.js](replay.js). Run node replay.js quick for the two-checker controls, or node replay.js wide to add the two wider exhaustive grids. Neither an extrapolation nor a priority claim is made.
