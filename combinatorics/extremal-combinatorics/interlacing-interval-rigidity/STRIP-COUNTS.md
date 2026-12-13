# Exact strip counts and a lower-height obstruction

Write `C(h,n,s)` for the number of strictly interlacing labelled strips with height `h`, bottom length `n` and bottom ascent–descent word `s`. In a word of consecutive letters, a suffix repair complements everything strictly after a position whose letter agrees with the following letter.

## Height five

- Widths 5–8: every word tested, with exact counts up to complement and reversal. Every possible suffix repair strictly improves the count.
- Widths 9–10: every **survivor** tested (the only words that can maximize, by Proposition 3.1 of the source). Every suffix repair of a survivor stays a survivor and strictly improves the count in these two widths. Consequently the alternating words are the unique maximizers throughout widths 5–10 at height five.
- Width 10 has 42 survivor words in 12 symmetry classes and 21 oriented repair comparisons on class representatives. The exact alternating count is **21791905020540810405984773376**. The smallest of those 21 repair ratios is `12015657841212126890455811072 / 8473607911495387776721753600` (source `DUDDUDDUD`, target `DUDUDUUDU`).
- These are 93 count classes, 222 repair comparisons on representatives, and 78 second-engine count cross-checks at widths 5–9. Neither all words at widths 9–10 nor any width above 10 was resolved for arbitrary repair. The full triangle at width 10 was already settled by Newman; this is the distinct five-row object.

Complementing all labels exchanges U/D; reflecting a row reverse-complements the word. Reversal transports a suffix repair at a defect to the corresponding prefix repair at the reversed defect. Prefix and suffix repairs there are complements of one another, so their counts agree.

## Strict failure at height eight

For width **9**, the repair `DDDUDDUU → DDDUDUDD` is strictly improving at heights 5, 6 and 7, but at height **8** the exact two counts are

- before: **23929076493197616995989273136**;
- after: **22440864872698382623003532608**.

That is a drop of about 6.22%. The second pair in the same published proposition, `DDUDDUUD → DDUDUDDU`, likewise begins decreasing at height eight among heights 5–8: **254965936696640684816119505728 → 252949379112937403182527778752**. The strip midpoint counter verifies this second pair; the principal example above has both midpoint and independent descending verification. [Newman, Proposition 9.1](https://hexagonmath.org/pdf/2612.00914v1#page=11) gives the failure at full height 9 for this pair; the top row is not necessary. The source word is not a survivor, and the repaired defect is neither first nor last. Neither the alternating-maximum conjecture nor the first-defect conjecture is refuted. No global minimal failing strip height is asserted.

## Exact counting method

A threshold mask consists of all cells carrying labels at most the current label. Compatibility has two checks: if both lower neighbors of an upper cell have the same membership, that upper cell has the same membership, and the bottom ascent–descent inequalities must hold across the cut. A labelled strip is exactly an increasing chain of compatible masks with one addition at every step. This is the threshold recurrence of §8.1 of the source, not a new priority claim.

One verifier constructs such chains by descending labels with exact BigInt counts, testing parent/child and bottom constraints locally on a removal. The second uses bit-sliced row masks on additions and binary-label complementation to join the two midpoint layers; an exact digit count guards transfer sums, and any integer that would exceed the IEEE-754 safe range is upgraded to BigInt before addition. The final midpoint dot product uses BigInt throughout. On the principal height-eight failure the descending verifier reproduces the two midpoint counts.

Run `node verify-counts.js` for the finite certificate; add `--full` for the independent descending cross-checks of the principal failure. `node verify-rigidity.js` reruns the separate permutation rigidity controls (`--small` for a shorter run).
