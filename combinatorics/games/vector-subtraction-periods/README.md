# Exact new linear bands for three-move vector subtraction games

The normal-play game T(a,b) allows a player to subtract (a,b), (b,a), or (a+b,a+b) from a position in the nonnegative integer quadrant, when the result stays in that quadrant. We study all Sprague–Grundy values, not just winners.

## The certified statement

Let m be an integer from 15 through **31** and let a,b be any positive integers with (2m−1)a≤b≤2ma. Set p=2ma+b, r=2mb+a, q=p+r and W=r−p. If G is the Sprague–Grundy function, then
- G(x+p,y+r)=G(x,y) for every y≥x;
- G(x+q,y+q)=G(x,y) whenever p≤x≤y<x+W.

The complete receipt in [results.json](results.json) gives detailed cell totals for 14 of the 17 certified linear bands: 1,201,970 phase pairs and 7,989,193,597 mex evaluations in the refined runs, with no feasible mismatch.

These two rules, symmetry and the standard saturation bound reduce every position to a finite window (cf. [Chakrawar, Corollary 14](https://hexagonmath.org/pdf/2611.01142v1#page=10)). Each listed m covers all a, all integer b in its band and infinitely many distinct primitive ratios; it is not a collection of bounded-a examples. The right edge of the consecutive all-a linear bands moves from b/a=28 to b/a=62. This is not a statement about the intervening quadratic ranges. The eventual full conjecture, for all m, remains open. No claim is made about the least periods beyond what follows from the displayed translation invariances.

[Chakrawar, Theorem 15](https://hexagonmath.org/pdf/2611.01142v1#page=11) covered all a when 2≤m≤14, and previously treated all m with a≤3 and individual pairs with larger m. See the [dated literature gate](STATE-OF-THE-ART.md).

In the complementary quadratic bands, the proposed shift, margin and onset in Conjecture 3 also hold at T(2,b) for b=45,49,53,57,61 (m=11–15). Those are five individual new primitive pairs beyond Proposition 17's m≤10 cutoff, not a quadratic-band theorem. They and their positive integer scalings are covered by known floor rescaling; no general quadratic conjecture is resolved here.

## Method and verification

[PROOF.md](PROOF.md) gives a finite reduction independent of a,b's absolute magnitude. The only remaining discrete parameter in the linear run is m. The universal phase enumeration uses 13 exact slope chambers per m, not 13 sampled slopes: each chamber includes a symbolic test for any violating phase and slope. This is exact computer-assisted proof, not a Lean formalization and not an empirical fit for the recurrence.

The uncropped reference and two cropped algorithms agree on m=15. The independent original-coordinate engine computed all three certificate windows for 14 individual boards, including the five new quadratic cases, without any phase logic. A second original-coordinate step-function verifier also passed four larger controls including T(101,2981), outside the prior a≤8 fixed-instance range. All checks had no mismatch. [controls.json](controls.json) records these results. It distinguishes harmless phase-cell comparisons with unattainable window parameters from a real violation.

Reproduce with no dependencies using Node.js:
```sh
node verify-refined.js 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31
node verify.js linear 15
node verify-reference.js 15
node verify.js quadratic 2 45
node verify.js dense 2 61
```

See [iterations.md](iterations.md) and [hypotheses.md](hypotheses.md) for the 11 genuinely tested structural hypotheses in four adaptive rounds, resource caps and remaining proposals.

The completed chambers for m=29–31 have 142,085, 151,033 and 160,253 phase pairs, respectively. The later m=32 run was not certified before the resource cutoff; no assertion is made for it.
