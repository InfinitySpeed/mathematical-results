# The error term for the anti-Ramsey number of set partitions

Baseline gate, 21 December 2026 10:00 UTC. In [Janjić–Kamčev–Tukara, arXiv:2612.30376v1](https://arxiv.org/html/2612.30376v1#S1), ar*(r) is the **maximum** number of colours on nonempty proper subsets of [r] that forbids a rainbow partition, with any number of blocks ≥2. Use their definition in §3 (a wording slip in §6 calls it a minimum). Their Theorem 1.1 makes the number the additive constant for rainbow perfect matchings of fixed uniformity on sufficiently many vertices. Theorem 4.3 gives the lower bound B(r)+c(ceil(r/2)); Proposition 4.7 proves the matching upper bound under essential injectivity on special sets. Theorem 1.3 gives the unrestricted upper B(r)+2 binom(r,floor(r/3)); §5 Remark 5.3 suggests further LYM splitting. Question 6.1 asks for B(r)+c(ceil(r/2)) as the unrestricted upper bound. Values at r=4,5,6 are already covered in the introduction. B(r)=binom(r−1,ceil(r/2)). Lemma 4.4 reduces the forbidden partitions to two or three blocks, and Lemmas 5.1–5.2 control inclusion and intersection of minimum-size representatives.

The [Guo–Lu–Peng preceding matching lower bound](https://arxiv.org/html/2612.30376v1#bib.bib17) is cited in the preprint bibliography, and the intersecting-antichain ingredient is Bollobás, *Sperner systems consisting of pairs of complementary subsets* (1965), cited as Theorem 2.2. The older Erdős–Kleitman and Frankl–Kupavskii problems count families or use a different colouring model and are not this ar* problem. Searches for the authors, exact title, alternate rainbow-set-partition terminology, and Question 6.1 did not locate a newer resolution or an exponent improvement. No priority claim beyond the sources checked. Compare to the unrestricted Theorem 1.3, not to the conjectured sharp value as if proved.

Plan: exploit simultaneous exclusion of large representatives and their complements; test layer shadow bounds, parity, and whether the exclusion can reduce the exponential error scale. Nothing claimed solved at the gate.

## Outcome

[Theorem and proof](RESULT.md): equality in Question 6.1 for all even sizes r≥74, also r=68; every extremizer has the prescribed size-pattern form. Earlier paper's global upper error is replaced by the exact published lower correction in that range. Odd sizes and some smaller even cases remain outside this proof. [Ledger](hypotheses.md): four rounds, 18 investigated, 32 not tested. Run `node replay.js`. No claim of external review.

[Proof](RESULT.md) · [Dated 20-source literature audit](LITERATURE.md) · `node replay.js`
