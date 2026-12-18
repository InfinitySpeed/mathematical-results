# Finite-iteration growth of small-doubling sets

Baseline checked December 18, 2026. For nonempty finite A in the integers let f(n,K) be the supremum of |nA|/|A| under the strict constraint |2A|<K|A| (Tao's question as stated in [Han–Zhong, Problem 1.1](https://arxiv.org/pdf/2610.15069)). The strict and weak versions differ at jump points. [Han–Zhong, Theorem 1.2](https://arxiv.org/abs/2610.15069) give an exact answer for all n at K≤2, and for all n sufficiently large depending on K for K>2. Lemma 2.5 and Proposition 3.5 already bound the maximal-dimensional contribution for every n. The target here is a finite onset bound for a specific interval above 2; we do not reopen their asymptotic theorem. Classical tools to compare are Freiman's 3k−4 theorem and [Eliahou–Mazumdar's optimal one-step semigroup growth bounds](https://aif.centre-mersenne.org/articles/10.5802/aif.3674/) (the numerical method is Macaulay expansion). General finite-n exactness is not claimed; our intended output is an explicit uniform cutoff or a rigorous obstruction to one.

## Theorem: the exact uniform onset is four

For every real 2<K≤5/2 and every integer n≥4,
```
 f(n,K) = E_M(n) := n(n+1)/2 − (n²−1)/M,
 M = ceil(3/(3−K))−1.
```
Thus M=3 on (2,9/4], 4 on (9/4,12/5], and 5 on (12/5,5/2]. The integer 4 cannot be lowered uniformly: for 13/6<K≤9/4 the displayed formula fails at n=3. Separately f(1,K)=1 and f(2,K)=K. At n=3 the formula does hold throughout (2,23/11], (9/4,7/3], and (12/5,17/7]. No exact result is claimed on the other n=3 intervals.

### Main proof

Here m=|A| and s=|2A|. The separated set [0,M−2]∪{B} with B>n(M−2) and B>2(M−2) gives the lower bound: its n-fold sums with j copies of B form disjoint intervals of lengths 1+(n−j)(M−2), j=0,…,n. This is the d=2 construction in Han–Zhong. Also s/m=3−3/M<K. For m≤3 the number of multisets with n terms gives |nA|/m≤binom(n+2,2)/3=E_3(n).

If m≥4 and s≤3m−4, [Freiman 3k−4](https://arxiv.org/pdf/1308.0741), Theorem 1.1 in Jin, places A in an arithmetic progression of span at most s−m measured in steps. Consequently |nA|≤n(s−m)+1. For n=4 and M=3, the strict inequality 4s<9m gives 4(s−m)+1≤5m=m E_3(4). For M=4, this ratio is <28/5+1/m≤5.85< E_4(4)=25/4. For M=5 it is <6+1/m≤6.25< E_5(4)=7. The linear upper bound increases by less than 3/2 per step after normalizing by m. Each E_M increases by at least two per step from n=4 onward.

Only m=4 or m=5 can have s≥3m−3, since s<(5/2)m; then s=3m−3 exactly. By [Freiman 3k−3](https://arxiv.org/pdf/1308.0741), Jin's Theorem 1.2, either A is in a progression of span ≤2m−2 or is the union of two progressions with the same step whose three two-sum layers are disjoint. The six-point exception does not occur. In the span case the normalized bound is [n(2m−2)+1]/m, at n=4 respectively 25/4 and 33/5, and the slope is ≤8/5. The respective minimum M allowed is 4 and 5. In the two-progression case, write A=P∪Q and group n-sums by the number j of summands from Q. The j-th layer has size at most 1+(n−j)(|P|−1)+j(|Q|−1). Summing gives |nA|/m≤E_m(n)≤E_M(n). This proves the main claim for every n≥4.

### What happens at two and three sums

Take A=[0,m−2]∪{m+h}, 0≤h≤m−5. For every n≥2 the layers with at most n−1 outliers form one contiguous integer interval: the separation m+h between starting points is no larger than 1+2(m−2), the shortest earlier layer width in a consecutive pair. The last layer is a single separated point. Thus |nA|=m+(n−1)(m+h). Taking h/m to K−2 strictly from below gives f(2,K)=K and f(3,K)≥2K−1. The last bound exceeds E_3(3)=10/3 if K>13/6, proving sharpness of the uniform onset. This is not an exact triple-sum result in the failure interval.

For the additional triple-sum equality intervals, only show that a progression-span upper bound does not exceed E_M(3). For M=3, a violation would give 9s≥19m−2, and for m≥11 this implies s/m≥23/11. For m=4,…,10, the least integer s obeying that inequality also has s/m≥23/11 (seven direct divisions). For M=4 a violation gives 3s≥7m. For M=5 it gives 15s≥37m−4; if m≥7 then s/m≥17/7, and for m=6 violations require s≥15. The cases s=3m−3 again use the two-progression formula except for the progression-span alternative. In that alternative normalize into [0,2m−2] and translate the smallest element to zero. Direct enumeration of all 20 four-element or 70 five-element sets of this form yields maxima |3A|=16 and 22 at s=9 and 12 respectively; the verifier counts both via repeated sumsets and literal unordered triples. They are within the asserted bounds. The separated construction supplies equality in all three intervals.

### Adaptive ledger

1. **Three hypotheses tested:** maximal-dimension separated extremizers at finite n (confirmed, known); large-m progression containment for 2<K≤5/2 (valid for m≥6); absence of exceptions to the strict 3k−4 threshold (false, m=4,5).
2. **Three hypotheses tested:** direct span control at n=4 (confirmed, using integral strictness at 9/4); n≥4 by slope domination (confirmed); borderline bi-progression transfer (confirmed for all n).
3. **Two hypotheses tested:** n=3 onset uniformly (refuted by the interval-plus-outlier family); exact two-sum supremum via that family (confirmed).
4. **Two hypotheses tested:** refining the three-sum span test with integrality, and handling both exceptional spans by literal finite classification (confirmed, yielding the three stated triple-sum intervals).

Total: **10 tested, 40 not reached**. Independent controls: 59,982 branch/size inequality checks, 90 finite normalized borderline sets by two different counts, 2,835 interval-plus-outlier cases, and 90 separated construction checks. The primary bound is proved, not extrapolated from the controls. This is a finite-iteration advance in a concrete doubling range, not a new asymptotic formula or a resolution for all K.
