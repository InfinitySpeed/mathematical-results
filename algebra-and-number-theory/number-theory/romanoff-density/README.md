# Romanoff upper-density certificate

**Historical, not the current best.** [Salavatov, Table 1 and reference 7](https://hexagonmath.org/pdf/2612.02030v1#page=1) credits this certificate and reaches **<0.48926165**, with the same normalization over all integers.


The set \(A=\{n\text{ odd}:n=p+2^k\text{ for some prime }p,\ k\ge0\}\) has upper asymptotic density **strictly below \(0.489355130049283\)**, measured among all integers, on this certificate. It is not a statement that the limit defining density exists. The strongest comparison found in the prior literature audit was D. N. Giraudin's [Hexagon preprint, Theorem 1](https://hexagonmath.org/2611.00570v1): \(0.489356157186869\). The improvement is just over \(1.0271\cdot 10^{-6}\).

## Reproduce

    g++ -std=c++17 -O3 romanoff.cpp -o romanoff
    python3 romanoff.py ./romanoff 1000000 17

The script reads a pinned public 45 MB compressed histogram, SHA-256-checks its uncompressed bytes, and verifies its first three integer moments (orders 0, 1, 2). The underlying 35-prime histogram is reused rather than regenerated. Its [pinned source and generator](https://github.com/fortunto2/romanoff-c45/tree/4d32dcc095441e512f234c1f3050734a0024ab32) are due to Salavatov, building on Patankar's 34-prime base. Uncompressed SHA-256: faeb38402213e6d89d06a3fbc962f2192c0498075571697ab6530becd37fc046. The full histogram has 1,500,762 entries plus an aggregate tail. Moment agreement is a diagnostic check, not by itself a proof of uniqueness of the histogram.

Previously replayed output, with final rational rounded upwards to 50 significant digits:

    primes 78497 base 35 groups 74072
    histogram moments 0,1,2 validated
    discarded_mass_units 1761906542
    upper exact 0.48935513004928224377728651232547723552058178947314
    omitted weight units 1761906542 primes 78497 atoms 9253
    improvement 0.0000010271375867562227134876745227644794182105268643154

The smaller baseline invocation (200000 primes cutoff, 16 grid bits) also replayed:

    upper exact 0.48935527632503219644150318353424243954068492999412
    omitted weight units 293044443 primes 17983 atoms 9162

## Mathematical and arithmetic justification

Use [Giraudin's proof](https://hexagonmath.org/pdf/2611.00570v1), Lemmas 1–3. With base survival count \(\nu_0\) in period \(T_0\), its averaging lemma bounds the density by the expectation of \(\min(1/2,\kappa\nu_0 H)\); \(\kappa=(\prod_{q}q/(q-1))/(T_0\lambda)\), with \(\lambda=2\sum_{j=0}^{59}((2j+1)3^{2j+1})^{-1}<\log 2\). The law of \(H\) is the independent product of variables \((d-j)/d\), where \(j\) is the number of distinct forbidden residues from the group of primes of multiplicative order \(d\) for 2. Conditional on the number \(j\), their forbidden set is uniform. Replacing the surviving count by its conditional mean is legitimate by concavity, even for overlapping orders. The base is Salavatov's 35-prime version, i.e. the 34-prime base with prime 2731 absorbed into its order-26 dependency block. The prime set is then all odd primes below one million.

For each group, adding a prime \(q\) to a state with \(j\) covered residues keeps \(j\) with probability \((q-d+j)/q\) and increases it with probability \((d-j)/q\). These updates, and products of probability masses across groups, are always rounded down to multiples of \(2^{-63}\). Products of multipliers are rounded up to multiples of \(2^{-60}\). Within each grid cell, replacing retained atoms by their weighted mean is another valid Jensen upper bound; the mean is then rounded up. Missing mass can always be charged \(1/2\), as can the aggregate base tail. In the native loop the largest integer products and cell totals fit 128 bits: the total mass in fixed units never exceeds \(2^{63}\) and multiplier units never exceed \(2^{60}\). The arithmetic is integer-only.

At the end, for a retained atom with units \((h,w)\), all computed histogram values \(\nu_0\le \lfloor2^{60}/(2\kappa h)\rfloor\) contribute their linear term. With \(P_0,P_1\) the corresponding histogram count and first-moment prefixes, put \(m_0=\sum wP_0\), \(m_1=\sum whP_1\). The exact result is
\[
  \frac{2^{63} M_0-m_0}{2\cdot2^{63}M_0}
       +\frac{\kappa m_1}{2^{60}2^{63}M_0},
\]
where \(M_0\) is the base modulus. The first term charges the entire complement at \(1/2\). Python evaluates this formula with exact fractions and uses upward rounding only for the displayed decimal. No external submission or acceptance is claimed.

Root replay on the cloud executor: `replay.log` records the checksum, exact integer moment tests and final result. This independently reruns our pipeline using the cited histogram; it does not regenerate the prior histogram.
