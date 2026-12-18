# Two reversals in Litt’s game with a biased coin

This gives an affirmative answer to the first part of [Laschos, arXiv:2612.29309v1, Question 12(2)](https://arxiv.org/html/2612.29309v1#S12). The question of a general bound in terms of the pattern length remains open.

Take Alice’s word `0000110000`, Bob’s word `0010000001`, and IID letters with probability 11/50 of a 1. Both patterns have length ten and exactly two 1s, so their occurrence probabilities agree. Count overlapping occurrences, as in the stated problem. The strict lead (Bob’s win probability minus Alice’s) is positive at 16 tosses, negative at 18, and positive at 22. In fact it is positive at 16–17, negative at 18–21, and positive at 22–23. Nothing here claims there are no later reversals.

## Exact certificate

Let x=p/(1−p) for the coin probability p. The lead at horizon n is (1−p)^n times the following polynomial:

| n | Polynomial |
|---|---|
| 16 | x^4 |
| 18 | x^3 (−2 + 4x + 8x² + 3x³) |
| 22 | x^3 (−6 − 7x + 41x² + 144x³ + 194x⁴ + 134x⁵ + 48x⁶ + 7x⁷) |

At p=11/50, the exact numerators with denominator 50^n are 181278385635294440196561, -164287656945295479483592419, and 23738853197026841339190262094271, respectively. These coefficients count strings by number of 1s and compare the signs of the two occurrence counts. The replay uses two independent counting implementations: a full literal suffix enumeration of every string and a prefix-state transfer with score and Hamming-weight counters. They give identical coefficient vectors.

The three signs also hold for every real p in **[0.21992, 0.23070]**. For a certified interval [a/D,b/D], substitute p=(a(1−t)+bt)/D, with t in [0,1]. Expand D^n times the lead as a homogeneous polynomial in (1−t,t). For (a,b,D)=(21992,23070,100000), every coefficient is strictly positive for horizons 16 and 22, and strictly negative for horizon 18. The interval is not claimed to be optimal.

## Scope

The source had explicit one-reversal examples; the same law here yields at least two. The computation does not claim shortest patterns, earliest reversals among all pairs, the number of changes at all later horizons, or that three or more reversals are impossible. The screening in the ledger uses floating point only to select candidates. All displayed claims use exact integer arithmetic. Search for the exact words and for multiple reversals did not surface an earlier matching witness; this is not a comprehensive priority assurance.
