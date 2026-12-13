# Integer domination on grid strips: a Lucas-number obstruction and new exact widths

For an h-by-n grid, give each vertex a nonnegative integer weight so that every vertex together with its neighbours has total weight at least k. Write G(h,k,n) for the least total weight. The general finite rectangle problem is still open; see the [dated primary-source comparison](STATE-OF-THE-ART.md).

## An exact theorem for every height and demand

Let N=h+1, D=L_N where L is the Lucas sequence 2,1,3,4,7,…, and let P be the least common multiple of 3 if 2 divides N, 4 if 3 divides N, and 5 if 5 divides N (take 1 if none apply). Write d=D/gcd(D,k). Then:
- The asymptotic integer strip weight per column equals the continuous optimum coefficient **if and only if d divides P**. Otherwise the integer optimum has a strictly higher coefficient.
- In the equality case, **the least period of a perfect infinite labeling is d**. All perfect labelings are periodic with period dividing P≤60. The open finite sequence also eventually increases by exactly P times its coefficient for each P more columns, but this is an upper bound on its recurrence period, not a least-period assertion.
- On the finite cylinder P_h square C_n (n≥3), the integer and continuous optima are equal **if and only if d divides both P and n**.
- The space of perfect real laws has dimension 2 if 2 divides N, plus 3 if 3 divides N, plus 4 if 5 divides N. Along admissible k, the number of labelled nonnegative integer laws grows as a power of k with exactly that exponent.

Equivalently the least positive demand admitting no asymptotic gap at each height is as follows:

| Height | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Least demand | 1 | 1 | 7 | 11 | 3 | 29 | 47 | 19 | 41 | 199 | 161 |

The [proof](LUCAS-CRITERION.md) reduces a zero-gap law to a five-term vanishing sum of roots of unity and constructs every admissible demand by integral combinations of three explicit harmonic templates. The exact independent controls checked 1,400 constructive fixtures (493,200 integer neighbourhood equations) and 22,500 cyclotomic determinant evaluations.

## New exact open-strip formulas

For all n≥1:
- **Six rows, demand two:** floor((41n+32)/15), plus one only at n=16.
- **Seven rows, demand two:** floor((34n+34)/11), minus one at n=2,3,4 and plus one for n≥19 with n≡8 (mod 11).
- **Eight rows, demand two:** floor((46n+44)/13), minus one at n=2,3,4,5,7,9,16,18.
- **Five rows, demand three:** floor((10n+8)/3), with no exceptions.

The [complete machine-readable table](results.json) gives 18 new certified fixed pairs, plus four reproduced public controls. It includes demand-two heights six through eight, demand-three heights four through six, and additional larger demands through height five. Each scalar entry gives every initial value up to the onset, a complete period of values at and beyond onset, and the gain per period. To evaluate at n≥onset, write n=onset+period·a+b with 0≤b<period, then use tail[b]+gain·a. This is exact for every integer length, not an extrapolation from small lengths. **Height nine, demand two** also has the certified complete-profile recurrence G(9,2,n+3)=G(9,2,n)+12 for all n≥38. The complete comparison used 450,410 states at widths 38 and 41. The immutable replay independently checks the first 12 values; the full checkpoint `node verify.js width9` regenerates every initial value so the recurrence can be used at every length. For example G(9,2,40)=162, so G(9,2,n)=4n+2 for n≥40 and n≡1 (mod 3).

The bulk optimum may require a longer cyclic word than the open recurrence. At height eight and demand two the open formula has period 13, but the unique optimal cyclic word has length 26. Hence a cylinder attains 46n/13 exactly when 26 divides n. On every other circumference divisible by 13 its exact optimum is 46n/13+1, including a literal 8-by-13 witness of weight 47. For **all** circumferences n>1,098,720, its exact cylinder optimum is ceil(46n/13) plus one precisely in residues {1,5,8,9,12,13,16,19,20,23,24} modulo 26. The cutoff is conservative; the explicit constructions for all residues start at widths at most 79. At height seven and demand two the corresponding unique cycle has length 11; at height six the two branching components yield exactly 30·2^m labelled cylinder optima at circumference 15m.

The [certificate explanation](TRANSFER-PROOF.md) distinguishes the compressed recurrence, its reflection/blocked implementation, and an independent two-column representation. The archive includes a literal small-board check as well.

```sh
node verify.js dense 6 2
node verify.js pair 6 2
node verify.js dense 5 3
node verify.js blocked 8 2
node verify.js width9
node verify.js bulk 8 2
node verify.js search13
node verify.js allres
node verify.js compose
node verify.js lucas 300
node verify.js resonance 150 150
node verify.js brute
```

See [hypotheses.md](hypotheses.md) and [iterations.md](iterations.md) for what was tried and which branches are still open.
