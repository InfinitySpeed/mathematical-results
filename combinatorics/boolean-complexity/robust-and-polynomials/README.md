# A direct square-root-degree construction for continuous robust AND

For every positive integer m there is an explicit symmetric rational-coefficient polynomial p of total degree less than 2300 sqrt(m), taking values in [0,1] throughout [0,1]^m, with p ≤ 1/3 whenever a coordinate is ≤ 1/3 and p ≥ 2/3 whenever all coordinates are ≥ 2/3. Coordinates in the gap are unrestricted when a low coordinate exists. This directly answers the asymptotic question in [Kretschmer's Problem 8](https://arxiv.org/html/1907.06731v5#S4); the cited Boolean restriction gives the matching order lower bound. No claim is made about the finite-size exact optimum or priority of the bound: [Bae's recent coherent minimum-finding result](https://arxiv.org/abs/2611.26606) supplies an indirect quantum route. The simple classical recurrence below does not assume that result. Interleaved filtering and cubic amplification are inspired by [Høyer–Mosca–de Wolf](https://arxiv.org/abs/quant-ph/0304052).

## Formula
Let K be the least integer with 9^K ≥ 300m. Let F_k(t), for k≥1, be the probability of a strict minority of heads in r_k=51+12(k−1) independent Bernoulli(t) trials; explicitly a binomial polynomial. Put
```text
w_(0,i) = (1−x_i)/(2m)
q_k = sum_i w_(k,i)
w_(k+1,i) = w_(k,i) (3−4q_k)^2 F_(k+1)(x_i)
p(x) = product_(k=0)^K (1−q_k)
```

## Proof
The binomial polynomial satisfies 0≤F_k≤1, F_k(t)≤ε_k for t≥2/3, and F_k(t)≥1−ε_k for t≤1/3, with ε_k=2^(1−k)/18. Indeed, each term of the lower tail at t≥2/3 is at most its binomial coefficient times [t(1−t)]^(r_k/2), giving probability at most (8/9)^(r_k/2). Upper tails follow by reflection. The exact inequalities 18·8^25<9^25 and 2·8^6<9^6 give the stated bound. Thus sum_(k≥1) ε_k≤1/9.

1. For 0≤q≤1 the cubic q(3−4q)^2 is nonnegative and at most one, since 1−q(3−4q)^2=(1−q)(1−4q)^2. Multiplying weights by filters in [0,1] cannot increase their sum. As q_0≤1/2, induction gives 0≤q_k≤1, and 0≤p≤1 on the whole cube.
2. If all coordinates are at least 2/3, then q_0≤1/6 and q_k≤9ε_k q_(k−1)≤q_(k−1)/2. Hence sum q_k≤1/3 and p≥1−sum q_k≥2/3.
3. Suppose x_i≤1/3. If p>1/3, each q_k<2/3. For 0≤q≤2/3 one has 1−4q/3≥(1−q)^2, by the difference q(2/3−q). Thus (3−4q)^2≥9(1−q)^4. Along just the chosen low coordinate,
```text
w_(K,i) >= (1/(3m)) * 9^K * product_(j=1)^K (1−ε_j)
                            * product_(j=0)^(K−1) (1−q_j)^4
         > (1/(3m)) * 9^K * (8/9) * (1/3)^4
         = 8*9^K/(2187m) >= 2400/2187 > 1 .
```
This contradicts w_(K,i)≤q_K≤1. Nothing was assumed about the filter probabilities at other coordinates, beyond membership in [0,1].
4. If D_k bounds all weight degrees at stage k, then D_0=1 and D_k≤3D_(k−1)+r_k. Summing the geometric series gives D_k≤(59/2)3^k, hence deg p≤(177/4)3^K. Minimality of K gives 3^K<3 sqrt(300m). The stated bound follows by squaring the positive constants. Symmetry and rational coefficients follow directly from the recurrence.

## Why keep every stage?
Even with m=1, looking only at the last q_K fails. At x=0, q_1≤1/2; at x=1/4, q_1=(27/32)F_1(1/4)>3/4 (exact control in the verifier). By continuity, some x in (0,1/4) has q_1=3/4, which forces q_k=0 for all k≥2. The product keeps the information from the preceding stages instead of discarding it. Its dual role in the proof is crucial: if the product remains high, the cumulative amplification loss on any genuine low coordinate is bounded.

See [state of the art](STATE-OF-THE-ART.md), [adaptive obligations](hypotheses.md) and [rational replay](verification/replay.js). The replay checks constants and finite controls; the displayed argument proves the full continuum and all m.
