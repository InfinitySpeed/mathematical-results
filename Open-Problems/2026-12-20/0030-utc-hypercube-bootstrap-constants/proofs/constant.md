# Explicit fixed-threshold percolation upper bound

Fix integers q≥2 and r≥2. Write a_r=2^(r−1), C_2=1/4 and C_r=((q−1)/2) C_(r−1)^2 for r≥3. For every ε>0, the r-neighbour process on K_q^d at p=q^(−L), where L→∞ and d≥(C_r+ε)L^a_r, percolates with probability at least 1−exp(−c d) for some c=c(q,r,ε)>0. In particular
```
liminf_{d→∞} (−ln p_c(K_q^d,r))/d^(1/a_r) ≥ (ln q) C_r^(−1/a_r).
```
The leading coefficient is exact for r=2 by Chen–Yang, credited as prior art. For q=2, r=3 this gives 32^(1/4) ln 2 ≈ 1.64859, versus 2^(−23/4) ≈ 0.01858 obtained from the explicit constants in their Lemma 5.2 (about 88.7 times the sufficient coefficient in the exponent, not speed or a measured threshold). No matching bound or exact r≥3 limit is claimed, nor a universal-in-q result.

## Transfer across dimensions
Let F_r(n) denote the percolation probability in dimension n at fixed q,p. A fully infected face grows after freeing one coordinate if each of q−1 opposite layers internally percolates at r−1: every target receives one permanently infected neighbour from the original layer. Those q−1 layers and all successive batches are mutually disjoint. In dimension n partition into q^(n−m) parallel m-faces. Let X count the internally r-percolating faces, Z the ones whose succeeding layers pass in the prescribed order, μ=q^(n−m)F_r(m), and b=product_{i=m}^{n−1}F_(r−1)(i)^(q−1). Disjoint base faces give E X²≤μ²+μ, and within one order the layers are independent, so E Z=μ b and E Z²≤E X². Cauchy–Schwarz gives F_r(n)≥μ b²/(1+μ). No independence between distinct growth chains is claimed. This extends the binary transfer in Chen–Yang Lemma 5.1 by retaining q−1 opposite layers.

## Two-coordinate seed at threshold two
From a fully infected i-face (both new coordinates fixed at 0), one initially infected vertex in the diagonal i-face at (1,1) forces the full enlarged (i+2)-face. At the old coordinates of the witness, the two vertices at (1,0) and (0,1) each have the witness and (0,0) as infected neighbours. Infect the rest of (1,0) and (0,1) by a spanning tree of the old-coordinate graph using help from (0,0). For q>2, the two full layers along each axis give every other on-axis target two distinct neighbours; then the axes fill all off-axis targets. An odd last dimension only needs a seed in one other layer, which fills with help from the old layer, and the two full layers then fill the rest. The required witness faces at successive even i are disjoint, and the initial vertex is also disjoint. Thus F_2(n)≥p product_{0≤i<n, i even}F_1(i) also for odd n.

Let cost mean −log_q F. At r=1, F_1(i)=1−(1−p)^(q^i). Its cost is at most [L−i]_++O(1) from 1−exp(−p q^i); for i≥(1+ε)L, failure ≤ exp(−q^(i−L)) ≤ exp(−c i) uniformly for large L. Those tail terms have summable costs. Taking the even-index sum gives the seed bound cost(F_2(n))≤L²/4+o(L²) uniformly in n, including any dimension smaller than the summation cutoff.

## Induction, with precise tail control
At any level r where a uniform seed bound −log_q F_r(n)≤C_r L^a_r+o(L^a_r) is known, and level r−1 already has exponential failure for i≥(C_(r−1)+δ)L^(a_r/2), the transfer gives two consequences:
1. Set m=ceil((C_(r−1)+δ)L^(a_r/2)), using C_1=1. The factor b≥1−O(exp(−c m)) uniformly for n>m by a union bound. Then μ/(1+μ) ≥ min(1,μ)/2 shows cost(F_r(n))≤[C_r L^a_r−n]_++o(L^a_r). For n≤m the same holds because m=o(L^a_r) and the uniform seed bound applies.
2. For n≥(C_r+ε)L^a_r, use m=floor(ρ n) for a fixed sufficiently small ρ>0 satisfying (1−ρ)(C_r+ε)>C_r. Then μ≥exp(c₁ n), and the previous-level exponential tail applies throughout i≥m for large L. Hence 1−F_r(n)≤μ^(−1)+2(1−b)≤exp(−c₂ n) after reducing c₂. This true exponential-in-n bound, rather than a fixed failure control at one dimension, justifies the next summation to infinity.

For the next seed bound, the one-coordinate product gives cost at most L+(q−1) sum_i cost(F_r(i)). Up to (C_r+1)L^a_r, use consequence 1 with its uniform error; the descending triangular sum has leading term C_r² L^(2a_r)/2. After that cutoff use consequence 2 and a summable exponential tail. This proves the claimed recurrence, completing the induction. Taking L slightly below (d/C_r)^(1/a_r) yields the liminf statement. The recurrence solves to C_r=4^(−2^(r−2))((q−1)/2)^(2^(r−2)−1).

Finite controls: 36 literal diagonal configurations (both synchronous and immediate updates); 720 rational transfer inequalities, all exact; independent queue enumeration agrees with synchronous percolating-set histograms at four thresholds on Q4 and K_3^2; 55 recurrence identities tested over integer arithmetic. These do not replace the proof.
