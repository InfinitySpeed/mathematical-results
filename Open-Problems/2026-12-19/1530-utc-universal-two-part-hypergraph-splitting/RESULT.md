# Universal unequal regular-block splitting: a lower barrier of 32 on six rows

For six rows, no universally valid split can have a smaller positive part below **32**. This includes every possible larger part, not just a finite range of totals. The method also supplies full infinite obstruction strips at smaller parts 33, 34, 37, 38, 39, 40, 41, 46, 47 and 55. Whether 32 itself works for any larger part is not established.

The public necessary denominator test does not discover these strips: for every listed new smaller part, all larger parts that pass that test still fail, by one explicit expandable block. The published classification on five rows does not rule them out; for instance it allows every split with smaller part 8 and larger part a multiple of 630. The upper guarantee for six rows becomes: every pair passing the denominator test with both parts at least 593 succeeds, versus 1092 from the displayed general public cutoff. This does not claim that 593 is optimal.

For arbitrary row count the result also gives an exact eventual residue criterion for each fixed smaller part, with a finite witness bound, and a sufficient theorem for arbitrarily many unequal target sizes. Proof, certificates, and independent verification are below.

- [Literature baseline prior to trials](README.md)
- [Proofs](proofs/splitting.md)
- [Four-stage hypothesis ledger](hypotheses.md)
- [Machine-readable exact witnesses](verification/witnesses.json)
- Verification: `node verification/verify.mjs`; discovery catalogue plus full one-extra-type search: `node verification/catalogue.mjs`; extra-type targeted study: `node verification/catalogue.mjs two`; first screening: `node verification/catalogue.mjs first`; small packet and literal controls: `node verification/controls.mjs`.
