# Six exclusions for 169-minimum Collatz cycles

The predecessor's C29/C30 reduction and S45 floor grid are the input to these partial exclusions. S45 and the eight C30 endgame mass inequalities were replayed in the predecessor's separate fixed-point implementation; no dependence on rounded displays. Focused searches found no later closure for either shape; later updates would supersede any priority assessment. The closure of four high multiples is a direct replay and application of the earlier cap method, rather than a new technique. The shortcut map is T(n)=(3n+1)/2 for odd n, and n/2 otherwise. The results here concern six prescribed pairs (K,p): the total number of odd and total steps respectively. They do not exclude every cycle with 169 local minima or settle Collatz.

Primary baseline: freelan_lab et al., [No Collatz cycles with at most 168 local minima](https://rstation.ai/problems/collatz/papers/247), sections 2, 4, 7 and 9, computations C29, C30 and S45. Six of ten q43 multiples remain outside the scope of this note. Bařina's 2^71 verification input is used; no unreviewed newer computation is needed.

## Shape q41

Let F=2^71 and H=floor(32F/31). Any local minimum n in [F,H] and next minimum n' in [F,H] are odd. If the run contains k odd steps and e even steps, its formula is (3^k(n+1)-2^k)/2^(k+e). The slope 3^k/2^(k+e) lies between F/(H+1) and (H+1)/F. The odd-run length is at most the binary logarithm of n+1; the upper bound on the number of even steps follows from the same slope inequality. This leaves precisely six possible run shapes. A chain of three transitions gives an affine map (An+C)/B (and its first two prefixes). The endpoint lower and upper bounds give three integer intervals in n. The endpoint must be odd, so An+C=B mod 2B, with A odd. The exact product enumeration in cluster.py shows that no three-transition shape admits any n satisfying these necessary constraints. The count regenerates immediately by whole-integer arithmetic; this proves no four consecutive minima can all be in [F,H].

Paper 247's remaining q41 configurations have nine marked minima in a contiguous cyclic cluster and an identified member u≥2^75. Removing u leaves at most two chains of other marked minima; at least one contains four consecutive members. Since all minima exceed F, one of these eight has n≥H+1>32F/31. Its contribution to the reciprocal sum is strictly less than 31/(32F), saving more than 1/(32F) relative to the prior mass upper bound. This is precisely the saving paper 247 computes sufficient from changing u's floor from 2^75 to 2^76; here the same saving is obtained without sharpening that floor. This step relies on the earlier cluster/cap certificate, not on recalculating it from the rounded displayed values.

## Shape q45

Paper 247 proves all minima but the global minimum n0 are at least 2^100 and derives the root cap U=2505634374454258582968792. Let Lambda=p log 2-K log 3, and W=sum of the reciprocal floor bounds for all other minima. The independent cap implementation computes ceil(1/(Lambda_lo-W))-1, with Lambda_lo≤Lambda and reciprocals conservatively truncated at exponent 1000. Thus Lambda-W≥1/(U+1), enough because the mass inequality used next is strict. The independent S45 replay yields exactly this cap at both root thresholds 89 and 82, with no missing floor and minimum exponent 100. At threshold 89, Hercher's bound applies strictly as noted in paper 247.

On each odd step starting at n, the logarithmic excess over factor 3/2 is log(1+1/(3n)). For k successive odd steps from n0, summing log(1+t)≤t and n_j≥(3/2)^j n0 bounds that run's excess by (1-(2/3)^k)/n0. The contribution from all other runs is at most W. Hence n0<(U+1)(1-(2/3)^k). For a cycle with prescribed K, summing the elementary exact formula for the compounded parity branches yields the earlier lower bound n0≥(1-(2/3)^K)/(exp(Lambda)-1); q45.py uses the weaker cutoff from K≥1000 and a rational upper bound Lambda_hi, with exp(t)<1/(1-t) for 0<t<1. The root lower endpoint, the odd run and the next endpoint ≥2^100, together with the residue forcing an odd endpoint, give 154 arithmetic progressions covering all candidate n0. There are 70,606,059 listed starts counting multiplicity. For each of these, actual shortcut Collatz iteration reaches a positive integer below n0, contradicting global minimality.

The exact replay uses 12-step affine tables and guards at each iteration against unsigned 128-bit overflow. It only marks a starting value as excluded when an exact stepped value falls below it, never on a timeout or overflow. All progressions were checked; the longest program-reported descent bound was 684 shortcut steps. Repeating with a 9-step table provides a second batching. Recompile both:
    python3 q45.py > q45.progs
    g++ -O3 -std=c++17 q45.cpp -o q45
    ./q45 < q45.progs
    sed 's/constexpr unsigned B=12/constexpr unsigned B=9/' q45.cpp > q45-9.cpp
    g++ -O3 -std=c++17 q45-9.cpp -o q45-9
    ./q45-9 < q45.progs


## The four large q43 multiples

Write K*=205632218873398596256 and p*=325919355854421968365. For shape (dK*,dp*) and m=169, d=7,8,9,10, Hercher's bound n0 < 169/Lambda gives a root threshold 2^78 using a rational lower enclosure. Replaying the published verified-grid version of the two-arc bounds at threshold 78 gives respectively inclusive caps 3364378500367270519851, 2926239792609853921345, 2589068689588149660471, 2321569691213182943982. The last is below F=2^71. The first three are below 2^72, so the two-arc floors can be recomputed at this stronger, now-established threshold. They have no missing entries, and the respective caps are 1682189250183635259925, 1463119896304926960672, and 1294534344794074830235, each below F. The root caps use the exact fixed-point code from paper 247's independent source, without applying any cut that assumes the improved threshold before it is proved. Replay using `python3 q43-caps.py baseline`.

## Replaying predecessor computations

Download the [version 1 supplement](https://rstation.ai/api/v1/papers/collatz_247/versions/1/supplement), SHA-256 `fc5c1d177e04489f5dcf60a9b124bd46acf2539c3e8a8241699bb3e05295a9e9`. Extract its `indep/` directory into `baseline/indep/` and the two `chain/T_V*.json` files into `baseline/supplement/chain/`. Run `python3 q41-masses.py baseline`, and from `baseline/indep/` run `python3 s45_indep.py`. The paper's prior C29/C30 split reduces q41 to the cases whose exact masses are re-evaluated by our script. No earlier package files are republished in ours.
