# Unique Lucas-sum permutations: a full classification

**Theorem.** Set L₀=2, L₁=1 and Lⱼ₊₂=Lⱼ₊₁+Lⱼ, and include L₀ in the set of allowable sums. Write F₀=0,F₁=1 for the Fibonacci numbers. A positive integer n has exactly one permutation π of {1,…,n} for which i+π(i) is always a Lucas number if and only if either n=1 or n=uⱼ for some j≥3, where

```
u₃=3,  u₄=5,  uⱼ=Lⱼ−1−uⱼ₋₂   (j≥5).
uⱼ=Fⱼ₊₁ − 1_{j ≡ 1 or 2 (mod 4)}.
```

The first lengths are 1,3,5,7,12,21,34,54,88,144,233,376,609,987. This answers open direction (2) in §6 of Tyler B. Hughes's [Dec 3 paper](https://hexagonmath.org/2612.00280v1). The simple detour argument adapts Hughes's Fibonacci Step Lemma; the new part is the complete Lucas classification, the exact higher-multiplicity interpretation and the Lucas scale isolation. These statements are separate from his open infinite Fibonacci growth-record conjecture.

## 1. Scale and uniqueness

Let a(n) denote the Lucas count, a(0)=1. Whenever n<s≤2n is a permitted sum, the map i↦s−i reverses the interval [s−n,n] and extends every valid permutation on [1,s−n−1]. In particular a(n)≥a(s−n−1). A valid permutation always exists: for n=1 use sum 2, and for n≥2 use the largest Lucas number M≤2n. It exceeds n since the next number is strictly less than 2M (the increasing list starts 2,3,4,7,…). Induct on n. If two admissible sums exceed n, their extensions differ at n and a(n)≥2. For n≥2 define its scale j by Lⱼ≤2n<Lⱼ₊₁; every such j is ≥3. For n in scale j≥5, uniqueness thus requires n≥A=Lⱼ₋₁. Put M=Lⱼ, B=Lⱼ₋₂, I=Lⱼ₋₃ and t=M−1−n. Then

```
B−1 ≤ 2t,     t ≤ B−1,
```

because 2n≤M+A−1 and n≥A. Also a(t)=1 whenever a(n)=1.

## 2. The exact detour correspondence for scales n≥A

In the bipartite graph of rows and columns, entries larger than A can only be matched by sum M and force their reflection partners. Remove these forced rows and columns. The remaining indices are [1,t] and J=[B,A]. Since 2B>A and t+A<M, the only allowable sums for J×J and cross pairs are M and A, respectively. (All earlier sums are ≤B.) For each x∈J, its internal edge goes to z=M−x∈J. If that edge is omitted, row x and column z must respectively use the low column A−x and low row A−z. Thus every omitted internal edge replaces a low edge of sum 2A−M=I, namely (A−z,A−x). Conversely, each such low edge can either stay a direct edge while row x uses column z, or take precisely that detour. The auxiliary rows and columns for different low edges are distinct; hence the choices are independent for all edges of a given low permutation. Every allowed low edge of sum I has its two auxiliaries in J: both low endpoints are positive and smaller than I; other low edges do not change. Endpoints of J lacking a cross edge simply use their internal edge. We obtain the exact count

```
a(n)=sum over valid π on [1,t] of 2^{ #(i with i+π(i)=I) }.
```

Consequently n is unique iff t is unique and its permutation avoids sum I. When n is unique, its permutation is the block reversal extension and avoids A whenever 2t<A.

## 3. Sufficiency and necessity

Directly, n=1 is unique; among n=2,3,4,5 only 3 and 5 are unique. Their permutations are (3,2,1) and (1,5,4,3,2), respectively, avoiding the preceding target L₂=3 and L₃=4. At n=2 both permutations are valid. At n=4 the distinct permutations (1,2,4,3) and (2,1,4,3) have sums in {2,3,4,7}.

For all j≥3, Lⱼ₋₁≤uⱼ≤Lⱼ−1 and 2uⱼ<Lⱼ₊₁. The bases j=3,4 are literal; subsequently the lower bound follows from uⱼ₋₂≤Lⱼ₋₂−1 and positivity gives uⱼ≤Lⱼ−1. For the upper scale inequality, uⱼ≤Lⱼ₋₁+Lⱼ₋₄−1 using uⱼ₋₂≥Lⱼ₋₃. Since 2Lⱼ₋₄≤Lⱼ₋₂ for j≥5, one has the stronger 2uⱼ≤Lⱼ₊₁−2 there. The lower scale inequality Lⱼ≤2uⱼ follows from Lⱼ₋₂≤Lⱼ₋₁ and the preceding lower bound. Now t=uⱼ₋₂ and 2t<A, so §2 propagates both uniqueness and avoidance of A.

Conversely, induction on n and §1 say unique t equals 1 or a smaller uₘ. The case t=1 is impossible for j≥5 since B−1≥3−1 and in fact B≥4. If m≥j−1, then t≥Lⱼ₋₂=B, too large. If m≤j−4, then 2t<Lₘ₊₁≤Lⱼ₋₃≤B−1, too small. If m=j−3≥5, then 2t≤Lₘ₊₁−2=B−2, again too small. The only possible exceptions to these interval exclusions have m=3, j=6 (n=14) or m=4, j=7 (n=23). At n=14 the low permutation on [1,3] uses I=4; at n=23 the low permutation on [1,5] uses I=7. Both have a detour, so neither is unique. The remaining case m=j−2 yields n=uⱼ as claimed. Finally the closed form follows from Lⱼ=Fⱼ₋₁+Fⱼ₊₁, since the four-period correction then obeys εⱼ=1−εⱼ₋₂.

## 4. General computational reduction and scope

The same surgery counts weighted permanents for arbitrary remaining *symmetric* index sets, not just intervals. For consecutive largest targets M=A+B with 2B≥A, remove indices x>B. Edges involving such an x use only A or M. If x≥A, its M partner is low and forced; if B<x<A and its M partner is absent, its A partner is low and forced. Remove both directions of every forced low partner, or return zero if unavailable or used twice. For an internal edge row x, column z=M−x with weight w, factor out w. Omitting that edge induces the low edge (A−z,A−x) with normalized weight w(x,A−x)w(A−z,z)/w; add it to the existing low edge. These are exactly the two choices for covering the auxiliary row and column. The new edge's sum is A−B, an earlier target in the relevant Fibonacci and Lucas ranges. Iterate on the remaining low index set (using small direct permanents at the bottom). This works with arbitrary positive symmetric initial weights, accounting for all multiplicities without floating point. The base complete code also includes a direct unmatched-column DP and an independent acyclicity test: relative to a canonical matching, another matching exists exactly if its nonmatching arcs contain a directed cycle.

The new infinite theorem above is independent of CPU results. See [LEDGER.tsv](LEDGER.tsv) for scoped checks and limits. `node replay.js` runs exact controls, classification checks and the bounded Fibonacci growth scan. The public paper already describes an exact rational block reduction through 40; do not claim first use of block reduction. The finite exact scan through n=4,000 proves that precisely 4, 7, 12, 20, 33, 54, 88, 143, 232, 376, 609, 986, 1596 and 2583 are strict records in that range (the predicted Fⱼ−1). Comparisons use exact powers of integers, with certified leading-bit bounds to accelerate comparisons. The infinite Fibonacci Conjecture 8 is not proved. Independently, the Lucas analytical classification matches a cycle audit at every length through 6,000 (18,003,000 matching-vertex occurrences); both weighted and literal count routines agree in all 46 base cases.
