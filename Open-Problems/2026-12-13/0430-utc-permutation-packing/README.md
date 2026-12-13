# Exact finite packing of 2413 and an all-order bound

For the pattern 2413, the maximum number of occurrences in an unrestricted 16-point permutation is **283**. There are exactly **16** optimizing permutations, forming six quarter-turn orbits. At lengths 17, 18, and 19 the exact maxima are **355, 451, and 558**, respectively (160, 32, and 192 maximizing permutations in 40, 10, and 48 orbits). The two independent length-16 implementations both reproduce the previously tabulated maxima through 15. [OEIS A342854](https://oeis.org/A342854) currently stops at 15. Our bounded prior-art check did not find this exact order-16 result; this is not a publication-priority claim.

One optimizer is:
```
5 6 8 10 15 16 4 14 3 13 1 2 7 9 11 12
```
All six canonical representatives can be reduced to the same 12-point permutation by repeatedly contracting a leftmost adjacent pair of consecutive ranks. The 16 optimizing permutations are listed in `expected.json`. The exact symmetry-based and symmetry-free searches evaluate 2,386,314 and 9,473,958 insertion candidates respectively. The rectangle-grid search through length 18 is exhaustive, evaluates 60,840,499 insertion candidates, and is audited on 362,760 small insertions against literal four-subset counting. The additional compact-grid census through length 19 evaluates 309,535,504 insertion candidates and returns 48 order-19 orbits. At length 20, all insertions into a maximizing length-19 host have at most 691 copies, giving the rigorous interval **691 to 696**. See the [order-20 frontier](ORDER-20-FRONTIER.md) and its literal checker `node verify-frontier.js`. For lengths 21–23, only lower witnesses are reported.

A classical simple-pattern self-inflation argument turns the December 2026 upper bound for the limit, 0.104776, into
```
M(n) ≤ floor(13097 (n^4 − n) / 3000000),    n ≥ 4.
```
This all-order consequence beats the 2018 bound 0.10478046 on normalized finite density for n≥140,959, rather than the n≥3×10¹³ stated explicitly in the December preprint. It does not improve the asymptotic upper bound. The Presutti–Stromquist conjectured equality at approximately 0.1047242275767 remains open.

The proof also sharpens exact finite clone-exchange conditions and shows that such local optimality alone can hold for permutations with arbitrarily small positive limiting density.

- [Literature and prior bounds](STATE-OF-THE-ART.md) · [Proofs](PROOF.md) · [22 distinct structural tests](HYPOTHESES.md)
- Reproduce with `node verify.js`; `node verify.js 16` runs only the paired exhaustive searches and `node verify.js checks` only the smaller audits. Run `node verify-deep.js` for the exhaustive census through length 18 and `node verify-19.js` to certify length 19. The latter is the slower replay.
