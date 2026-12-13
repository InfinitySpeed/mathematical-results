# Odd Hanoi cubes, unrestricted exclusions, and arithmetic progressions

An explicit odd **945×945×945** cube partitions into 36,003 cubes arranged in eleven uniform horizontal layers. Every part of each upper cube's lower face rests on strictly larger cubes. The layer sizes and literal verifier are included.

For the unrestricted axis-aligned model, the least odd admissible side is **between 87 and 945**, inclusive: through 61, direct and independent searches on two-dimensional vertical sections exclude three or more floor squares, which would be necessary on at least two boundary sections of an odd cube. Exact square floor profiles and cap row-count constraints extend the exclusion through 85. The lower endpoint is a bound, not a claim of tilability at 87.

**Arithmetic result.** Every arithmetic progression of sizes contains infinitely many admissible sizes, and every residue class contains starts of arbitrarily long consecutive admissible blocks. More generally, any finite pattern of offsets can be realized on an infinite arithmetic progression of starting points, in every dimension at least two. The argument uses Graham's unit-fraction theorem and the Chinese remainder theorem; it does not give eventual tilability.

**What 2003 still requires.** Two exact arithmetic checks reject every possible slab depth for a construction made by parallel divisor-extrusions of Hanoi square tilings. In that class, 945 is the smallest odd side. Also 5775 and 5776 are the smallest consecutive pair in the narrower class of uniform full horizontal layers. These are restrictions on specific construction classes; the unrestricted side 2003 and eventual existence questions posed by Friedman in 2003 stay open.

[Prior-art check](STATE-OF-THE-ART.md) · [Proofs](PROOF.md) · [29 distinct hypotheses](HYPOTHESES.md).

Run `node verify.js` to reproduce the baseline receipt and `node verify-advanced.js` for the higher-side exclusions, and `node verify-cap-audit.js` for the independent replay of all five hard cap profiles and literal witness checks. The two cap engines also agreed on 494 small control rectangles. The two finite slice implementations cover 30 odd sizes, with 6,024,576 left-frontier calls and 446,865 independent right-frontier calls; every positive bottom profile found by the first had exactly two parts. The arithmetic checks separately verify 2,003 slab depths and both certificates for the 5775/5776 pair.
