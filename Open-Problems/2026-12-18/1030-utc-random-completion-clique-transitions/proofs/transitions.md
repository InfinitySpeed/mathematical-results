# Exact transitions for clique orders 5–24

For all integers r from 5 through 24, Conjecture 6.2 of [Zhao–Wang–Zhou](https://arxiv.org/html/2612.25514v1#S6) holds. Orders 3 and 4 were settled by the source. Every exact rational isolation interval is in [transitions.json](../verification/transitions.json), with common denominator 2^40. This does not prove the transition conjecture for r≥25.

**General reduction of contenders.** For k occupied boxes, the polynomial contribution summed over set partitions of the r labeled balls with k blocks is multiplied by w_s(k)=(s)_k/s^r. Each set partition with positive collision count has k≤r−1. For s≥r−1 the ratio
```
w_(s+1)(k)/w_s(k) = ((s+1)/s)^(−r) · (s+1)/(s+1−k)
```
is increasing in k. The source's Proposition 5.14 (and its proof of strict unimodality in s) shows that w_s(r−1) is strictly decreasing for s≥b, the small-p winner. Then all positive-collision coefficients decrease there, so no s>b can be optimal for any p. This bound holds for every r.

**Exact check for the remaining contenders.** For each adjacent pair s−1,s with r≤s≤b form the integer coefficient vector A for (ψ_{r,s}−ψ_{r,s−1})/p after multiplying by the positive denominator (s(s−1))^r. All 1,923 new adjacent polynomials (plus the two at r=4 as controls) have one sign variation already in their raw coefficient order, after ignoring zeros. Their first coefficient is positive and their value at 1 is negative. By Descartes' rule and continuity, each has a unique positive root, in (0,1). The two exact sign evaluations at rational endpoints isolate it. For each r the brackets in increasing s order are strictly ordered from right to left, so roots satisfy τ_{s+1}<τ_s. Below τ_s the larger adjacent template s is better; above, the smaller s−1 is better. Chaining these inequalities gives the global unique winner in each open interval and exactly the two adjacent winners at every transition. The supplied code verifies the signs and interval ordering, using a labeled-set-partition recurrence and an independent integer-partition expansion for identical exact coefficient counts.

For example at r=5 the four transitions, in increasing p order, are approximately 0.31166508, 0.56194271, 0.75885433, 0.90739580 (interval widths 2^−40), hence the winner changes 8→7→6→5→4.
