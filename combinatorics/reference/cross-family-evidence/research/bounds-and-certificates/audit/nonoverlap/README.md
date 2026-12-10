# Finite bounds for binary non-overlapping synchronization codes

Let S(n) be the largest size of a length-n binary code in which no
nonempty proper prefix is a suffix of the same or another codeword.
The established lower bound for n=30 is 7,555,935. The result below
does not determine S(30) or improve the lower bound.

## Results and audit

| n | Previous project upper bound | This certificate |
|--:|--:|--:|
| 30 | 9,413,216 | 8,966,400 |
| 31 | 18,268,653 | 17,600,400 |
| 32 | 35,261,474 | 33,953,700 |
| 33 | 68,484,445 | 65,933,000 |
| 34 | 132,289,649 | 127,520,000 |
| 35 | 257,223,002 | 248,698,500 |
| 36 | 500,730,905 | 484,804,000 |
| 37 | 983,606,205 | 950,514,000 |
| 38 | 1,928,233,866 | 1,860,230,000 |
| 39 | 3,795,981,068 | 3,654,180,000 |

The checked public Leaps in Bounds reference for S(30) remained
13,390,727; the previous project bound is not to be conflated with
that catalogue value. The [maintainer requested a Lean proof or peer-reviewed publication](https://github.com/daniel-munro/leaps-in-bounds/discussions/367); the project bound is not incorporated there. Earlier S(30) proof checks out. Its sweep
script used zero as the length-one sentinel; the row of this sweep
with d=n-1 must not use that sentinel as an upper bound. All chosen
reported cutoff rows for n=30,...,39 have no length-one pair, so this
does not change the earlier published results.

Main references:
- Blackburn, https://arxiv.org/html/2611.21913v2, Theorems 2 and 6,
  equation (11), and Lemmas 7 and 8.
- Stanovnik, Moskon and Mraz, https://arxiv.org/html/2307.12593,
  exact binary values through 29, Tables 1 and 2, and integer
  partition reformulation.
- https://leapsinbounds.org/constants/binary-nonoverlapping-code-30/
- Prior project proof:
  https://github.com/InfinitySpeed/mathematical-results/blob/main/research/bounds-and-certificates/proofs/synchronization-and-zero-forcing.md

## Proof

Put a_i=l_i/2^i and b_i=r_i/2^i, where l_i and r_i are the integer
partition cardinalities associated with a maximum code. Blackburn's
Theorems 2 and 6 give (l_1,r_1)=(1,1) and, for i<n,
l_i+r_i=sum_{j=1}^{i-1}l_j r_(i-j). The intermediate family is
itself non-overlapping, so its cardinality is at most S(i).

For 1<=d<n, take p_j=[z^j]P_d(z), where P_d is Blackburn's
truncated-product polynomial. The coefficients p_j are nonnegative,
vanish up to degree d, and are normalized sums of l_i r_(j-i) with
both indices <=d. The smaller of the two first positive roots
A_d(tau)=1 and B_d(tau)=1 satisfies P_d(tau)=tau-1 and lies in [1,2].
Indeed both degree-one coefficients are 1/2, and nonnegativity
gives tau>=1 as in Lemma 7. The displayed equality expands to
sum_j p_j*tau^j=tau-1.

Use the stronger intermediate step in the proof of Lemma 8:
S(n)/2^n <= p_n + (1/2)*sum_{j=d+1}^{n-1}p_j.
For a root in [L,R], dropping coefficients above degree n and using
tau>=L, tau-1<=R-1 imply sum_{j=d+1}^n p_j L^j <= R-1.
Finite individual caps p_j<=C_j/2^j follow by pairing terms with
unequal indices using (l_i+r_i)(l_h+r_h) and splitting a diagonal
term by floor((l_i+r_i)^2/4). If either index is 1, the stronger
identity l_h+r_h applies. If j<n there is also the cap S(j);
where exact values are unavailable use the original Levenshtein bound.

For the strongest n=30 row, enumerate integer splits through i=11.
Interchanging left and right fixes (l_2,r_2)=(0,1) without loss:
all coefficients, constraints, and objective are symmetric.
Each prefix determines both sides up to 11. For an unequal pair
with one known i, its paired terms are at most max(l_i,r_i)U_h
for a valid bound U_h on the other total. When both sides are known,
use the exact paired value. Recursively propagate these nonnegative
caps to every later intermediate total. Across all 6,001,931
prefixes, pointwise maximum numerators for p_25,...,p_30 at d=24 are
[283953,464997,627632,929647,1565425,2519136].
This enumeration covers all recurrence prefixes, possibly more than
live optimal prefixes; this is a valid relaxation.

Now maximize the weighted objective over the interval budget
and the individual caps. The exact fractional-knapsack rule provides
an upper bound; alternatively for any h>=0, it is bounded by
h(R-1)+sum_j(C_j/2^j)*max(w_j-h L^j,0), with w_n=1 and other w_j=1/2.
Taking the best of finitely many h equal to one of the profit-to-cost
ratios (or zero) provides a separate exact verifier. Recursively
bisect [1,2] and accept any slab whose bound is below (B+1)/2^n.
The final integer conclusion S(n)<=B follows because the size of
the code is integral. Both verifiers give 2,228 accepted slabs
at n=30 and agree on the final result.

## Reproduction

    g++ -O3 -std=c++17 caps.cpp -o caps
    ./caps 11 24
    python exact.py 31 25 17600400 32 26 33953700 33 27 65933000 34 28 127520000 35 28 248698500 36 29 484804000 37 29 950514000 38 30 1860230000 39 31 3654180000
    python dual_check.py 30 24 8966400 283953 464997 627632 929647 1565425 2519136

The independently implemented Python integer prefix checker is
much slower at depth 11. At depth 10 it replicated C++'s 192,656
prefixes and each cap, establishing the slightly weaker independently
enumerated bound S(30)<=8,967,200:
    python check_prefix.py 30 24 10 8967200

This is a numerical improvement to the finite upper bound, not a
new asymptotic constant and not a solution to the extremal problem.
