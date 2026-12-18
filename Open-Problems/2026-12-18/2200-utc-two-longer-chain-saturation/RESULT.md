# Constant induced saturation for three two-element chains and an isolated point

**Theorem.** Let P = 3C₂+C₁, the disjoint union of three incomparable 2-element chains and one isolated point. For every n, sat*(n,P) ≤ 19; for every n ≥ 5 the following construction uses exactly 19 distinct sets. This proves the k=2 instance of the 3C_k+C₁ branch identified in §3 of [Ji, Patkós and Yue](https://arxiv.org/html/2505.23128v2#S3), not the branch for arbitrary k and not optimality. No matching prior proof was located; the result is a certified construction, not a claim that all literature has been exhausted.

## Construction and all-order proof

Use four named coordinates and let B consist of the other n−4 coordinates. In a six-coordinate prototype, label the four named points by bit values 1,2,4,8 and let bits 16,32 represent the block B. Take the decimal masks

```
0, 1, 2, 4, 5, 9, 12, 14, 48, 49, 51, 52, 55, 58, 59, 60, 61, 62, 63
```

All selected masks contain either both of bits 16,32 or neither. For general n ≥ 5 replace the double bit by B. Inclusions of the 19 selected sets are unchanged. Any missing set X has 4-bit trace s and has empty, full, or proper nonempty intersection with B. The relations of X to every selected set are exactly those of the missing mask s, s+48, or s+16, respectively. For n=5 the third type is impossible, which causes no problem. This is also an instance of the indistinguishable-coordinates extension of Keszegh et al., [Corollary 3.5](https://real.mtak.hu/138971/1/1-s2.0-S0097316521000960-main.pdf).

The prototype is P-free and each of its 45 missing masks produces P. The independently repeated finite proof uses two different checks. The first enumerates ordered strict subset pairs and requires the endpoints of each chain to be incomparable across different chains. The second tests all seven-element subsets of the extended family, looking for exactly three disjoint edges and one isolated vertex in the comparability graph; it uses neither the endpoint checker nor the listed witnesses. Both exclude P in the prototype and find it after every missing mask is added. [Replay](verification/replay.cjs) also checks literal transported witnesses for 1902 missing sets over n=5,…,10. These replays are controls, not the reason the theorem holds for all n. For n ≤ 4 any maximal P-free family has size at most 16.

## 45 explicit insertion witnesses

Each row gives the missing decimal mask, then three ordered pairs and an isolated mask. The rows with bit 32 but not bit 16 are optional symmetry counterparts in the all-order proof.

| Mask | Pair 1 | Pair 2 | Pair 3 | Isolated |
|---:|---|---|---|---:|
| 3 | 2 < 3 | 4 < 5 | 48 < 49 | 9 |
| 6 | 1 < 5 | 2 < 6 | 48 < 52 | 12 |
| 7 | 5 < 7 | 9 < 59 | 12 < 14 | 52 |
| 8 | 1 < 5 | 48 < 52 | 8 < 12 | 2 |
| 10 | 1 < 5 | 2 < 10 | 48 < 52 | 12 |
| 11 | 4 < 5 | 9 < 11 | 49 < 51 | 58 |
| 13 | 2 < 14 | 5 < 13 | 52 < 60 | 49 |
| 15 | 5 < 15 | 49 < 51 | 52 < 60 | 58 |
| 16 | 1 < 9 | 4 < 12 | 16 < 48 | 2 |
| 17 | 2 < 14 | 52 < 60 | 17 < 49 | 5 |
| 18 | 1 < 5 | 2 < 18 | 48 < 52 | 12 |
| 19 | 2 < 19 | 4 < 5 | 48 < 49 | 9 |
| 20 | 1 < 5 | 2 < 58 | 20 < 52 | 12 |
| 21 | 2 < 14 | 5 < 21 | 48 < 49 | 9 |
| 22 | 1 < 5 | 2 < 22 | 48 < 52 | 12 |
| 23 | 5 < 23 | 9 < 59 | 12 < 14 | 52 |
| 24 | 1 < 5 | 2 < 14 | 48 < 52 | 24 |
| 25 | 2 < 14 | 9 < 25 | 48 < 49 | 5 |
| 26 | 1 < 5 | 2 < 26 | 48 < 52 | 12 |
| 27 | 4 < 5 | 9 < 27 | 49 < 51 | 58 |
| 28 | 1 < 5 | 2 < 14 | 48 < 52 | 28 |
| 29 | 2 < 14 | 5 < 29 | 52 < 60 | 49 |
| 30 | 1 < 5 | 14 < 30 | 52 < 60 | 58 |
| 31 | 5 < 31 | 49 < 51 | 52 < 60 | 58 |
| 32 | 1 < 9 | 4 < 12 | 32 < 48 | 2 |
| 33 | 2 < 14 | 52 < 60 | 33 < 49 | 5 |
| 34 | 1 < 5 | 2 < 34 | 48 < 52 | 12 |
| 35 | 2 < 35 | 4 < 5 | 48 < 49 | 9 |
| 36 | 1 < 5 | 2 < 58 | 36 < 52 | 12 |
| 37 | 2 < 14 | 5 < 37 | 48 < 49 | 9 |
| 38 | 1 < 5 | 2 < 38 | 48 < 52 | 12 |
| 39 | 5 < 39 | 9 < 59 | 12 < 14 | 52 |
| 40 | 1 < 5 | 2 < 14 | 48 < 52 | 40 |
| 41 | 2 < 14 | 9 < 41 | 48 < 49 | 5 |
| 42 | 1 < 5 | 2 < 42 | 48 < 52 | 12 |
| 43 | 4 < 5 | 9 < 43 | 49 < 51 | 58 |
| 44 | 1 < 5 | 2 < 14 | 48 < 52 | 44 |
| 45 | 2 < 14 | 5 < 45 | 52 < 60 | 49 |
| 46 | 1 < 5 | 14 < 46 | 52 < 60 | 58 |
| 47 | 5 < 47 | 49 < 51 | 52 < 60 | 58 |
| 50 | 1 < 5 | 12 < 14 | 50 < 58 | 52 |
| 53 | 2 < 51 | 5 < 53 | 12 < 60 | 9 |
| 54 | 1 < 5 | 12 < 14 | 52 < 54 | 58 |
| 56 | 1 < 5 | 12 < 14 | 56 < 58 | 52 |
| 57 | 2 < 14 | 9 < 57 | 52 < 60 | 5 |

## Limits and antedating

The (3,3,2) pilot is a **rediscovery** of the bound 20 from [Keszegh et al., Proposition 3.18](https://real.mtak.hu/138971/1/1-s2.0-S0097316521000960-main.pdf#page=18), not an improvement. Their bound 14 for 3C₂ does not imply the theorem with an isolated point. Finding P with one inserted set for a distinct forbidden poset is not monotone under merely adding a component. The all-k statement and minimum constants remain open in this dossier.
