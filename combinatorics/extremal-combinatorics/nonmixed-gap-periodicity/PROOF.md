# Minimum period of optimal two-gap packings

 The density formula itself is prior art: Natalchenko–Sagdeev (2025) gave the lower bound and conjectured sharpness; OpenAI Codex and Cinna Davis, November 2026, proved exact density and circle attainment for all gap counts. See https://github.com/1337isnot1337/solved-conjectures/blob/f51a6f97710bf1bf11f33e3e73e798e889a05e74/results/nonmixed-gap-packing/PROOF.md. We address a different invariant: the smallest positive period of any packing attaining that density. No claim of novelty for the density formula or its alternative proof.

## General finite-period obstruction

Let a,b,k,m≥1 be integers; no coprimality assumption is needed for this lemma. Put h=a−b, K=k+m+1, and M={ia+jb:0≤i≤k, 0≤j≤m, i+j>0}. Let C⊂Z/PZ be a nonempty periodic packing of p=|C| centers (the lifted infinite set is M-avoiding), and let s=P−Kp be the number of holes in any packed tile made from k steps a and m steps b. Then s≥0. If s<k, there is an integer c, 0≤c≤s, such that
    hp+ac ≡ 0 mod P.                         (1)
Similarly, if s<m, there is an integer c′, 0≤c′≤s, such that
    −hp+bc′ ≡ 0 mod P.                        (2)

Proof. All lattice words formed by interleaving the k steps a and m steps b have pairwise differences in M. Thus translating ANY such path by C gives K disjoint translates in the finite cyclic group. (In particular no element of M is 0 mod P.) Compare the word a^k b^m with b a^k b^(m−1). Their tiles share 0 and ka+jb for 1≤j≤m; the remaining k points respectively are ia and ia−h, 1≤i≤k. Put U=∪_{i=1}^k(C+ia). Both U and U−h avoid all shared translates. Therefore
    c:=|U\(U−h)|=|(U−h)\U|≤s.              (3)
The sets are finite and have equal size, so equality of difference counts holds. Interpret c as the number of right boundaries of U in the cyclic direction h (a point x is a right boundary if x∈U and x+h∉U).

Define R={x∈C:x+h∉C}, L={y∈C:y−h∉C}. Let z=|R|=|L|. Each of k disjoint rows C+ia has z right boundaries. A right boundary x+i a stops being a boundary of the union exactly when x+h+i a=y+j a for some y∈C, j≠i. If j>i, then x−y=(j−i)a−h=(j−i−1)a+b∈M modulo P, impossible by avoidance. Thus j<i. Write D=i−j∈{1,…,k−1}, so y−x=h+D a mod P. Also y−h∉C: otherwise y−h differs from x by D a∈M. Hence y∈L. For each x there is at most one D and y satisfying this equation, because y's for two distinct D would differ by a nonzero forbidden multiple of a. For each y there is likewise at most one x and D. This defines a partial one-to-one matching between R and L. Each matched pair of drop D cancels exactly k−D right boundaries, one for each row pair 1≤j<i≤k, i−j=D. No cancellation occurs twice. If z₀ is the number of matched pairs, then
    c=k(z−z₀)+Σ_matched D.                    (4)
If s<k, (3) and (4) force z₀=z, so all endpoints are matched and c=ΣD.

Consider the permutation x↦x+h of Z/PZ. In each partially occupied orbit, C is a disjoint union of finite consecutive runs in this direction. Each run of length ℓ contributes (left endpoint−right endpoint)≡−(ℓ−1)h. Fully occupied orbits contribute no endpoints, but their cardinalities times h are zero mod P, so including them does not affect the congruence. Empty orbits contribute nothing. (This reasoning covers h=0 modulo P as well.) Summing yields
    Σ_L y−Σ_R x ≡ (z−p)h mod P.
The complete matching yields the same sum as zh+aΣD. Equating them gives (1), since c=ΣD. Interchanging the two gap lengths and gap counts gives (2). QED.

## Exact minimum period when the Euclidean remainder is ±1

Assume now gcd(a,b)=1. Let K=k+m+1 and write h=a−b=Kd+r with 0≤r<K, allowing arbitrary integer d. If r=1, the known density is H/N with H=b+kd and N=ka+(m+1)b. Then the **least possible positive period of any density-optimal packing is exactly N**. If r=K−1, its least period is exactly (k+1)a+mb, by exchanging a,b and k,m (the new remainder is 1). This holds for all positive gap counts, not just k≤m.

Proof for r=1. The identities N=KH+k and hH=dN+b follow by expansion. An optimum of period P has p=HP/N and s=P−Kp=kP/N. Suppose P<N. Then s<k, so (1) gives c∈[0,s] and integer t=(hp+ac)/P. But
    d < d+b/N = hp/P
      ≤ (hp+ac)/P
      ≤ d+(b+ak)/N < d+1,
since b>0 and b+ak<N (m≥1). This contradicts integrality. Thus P≥N.

For completeness the known character construction attains period N directly. H>0, N=KH+k. Choose Bezout coefficients U₀,V₀ with U₀a+V₀b=1 and put w=U₀(H+1)+V₀H. Since aH−b(H+1)=dN, we have aw≡H+1, bw≡H (mod N), and gcd(w,N)=1 (a common divisor must divide consecutive H,H+1). Then C={x mod N: wx mod N∈[0,H)} has H centers. For any forbidden difference ia+jb, the representative (i+j)H+i lies between H and N−H, since its maximum at i=k,j=m is N−H. This ensures no two selected residues differ by it. Therefore period N is achievable. The lower bound shows its least positive period is N, as for every optimal packing of minimum period. QED.

## Arbitrarily large gap between density denominator and minimal period

Let any integer t≥1, a=t+1, b=k=m=t. Here K=2t+1, h=1, d=0, H=t, N=2t(t+1). Density is 1/(2t+2), but its least achievable period is 2t(t+1), exactly t times the reduced denominator. Thus the least period cannot in general be inferred from the reduced density denominator or from the number of points in a shortest character construction without proving its minimality.


# Rigidity of the optimal period

This extends the preceding minimum-period theorem. Density formula credited to Natalchenko–Sagdeev (lower bound) and Codex–Cinna Davis (full exact formula). We prove uniqueness statements about extremal packings, not a new density formula.

## Unique optimum on its minimum period for remainder ±1

Use the notation of the preceding section, with remainder r=1 after exchanging gaps if needed. The least positive period of an optimum equals N=ka+(m+1)b, and the number of centers is H=b+kd.

At P=N, s=k. The complete matching case in that proof is impossible by the strict congruence. Thus z−z₀≥1. Equation (4) there implies
    k ≥ c = k(z−z₀)+Σ_matched D ≥ k.
All drops D are positive. Equality forces exactly one unmatched endpoint and no matched pairs, so z=1. Also gcd(h,N)=1: N=Kb+kh, gcd(h,b)=1, and gcd(h,K)=1 since h≡1 mod K. Consequently the cyclic translation by h has just one orbit. Since 0<H<N and there is exactly one right boundary, C is a single cyclic run of H centers in the h direction, i.e.
    C = {t+jh mod N : 0≤j<H}
for some t. This is the known character construction and is unique up to translation. The same holds after exchanging gaps in the opposite remainder case.

## Complete periodic rigidity when a=b+1

For every positive b,k,m let a=b+1, K=k+m+1 and N=ka+(m+1)b. Every density-optimal periodic packing of M equals, up to translation,
    C∞ = ⋃_{z∈Z}([0,b−1]+zN).
In particular every positive period is a multiple of N, and every optimal periodic packing has least positive period N. This is stronger than merely minimizing over periods.

Proof. Take an optimal set C⊂Z/PZ; p=bP/N, s=kP/N. Here h=1, and each run of consecutive occupied residues has length at most b because b∈M. Since p<P, the runs are well defined, including wrapped runs. Apply the matching and boundary formula of the preceding section: right endpoint x matches left endpoint y exactly if y−x=1+D a mod P for some 1≤D≤k−1. Regard the runs as vertices and each matched pair as a directed edge, from the run ending at x to the run beginning at y, labelled D. Every vertex has at most one incoming and one outgoing edge.

Let z be the number of runs, z₀ the number of matched pairs, and c=k(z−z₀)+ΣD≤s. There can be no directed cycle of matched runs: summing from left to right through each run and through the matched edges gives
    ℓ_total + a D_total ≡ 0 mod P
with ℓ_total>0, D_total≥0. But ℓ_total+a D_total≤p+a c≤(b+ak)P/N<P since m≥1. This is impossible. Thus the directed graph is a disjoint union of paths (isolated runs allowed), numbering u=z−z₀.

Consider one path with run lengths ℓ_0,…,ℓ_v>0, and cumulative drop Q_i = Σ_{j<i} D_j (Q_0=0, Q_v=T). Shift run i by −Q_i a. By the endpoint match equations, these shifted runs concatenate into one consecutive sequence modulo P: the last point of each shifted run is followed by the first point of the next. Every consecutive subpath whose total drop is ≤k−1 has total occupied length at most b. Indeed, if its length were at least b+1, select the first shifted point and the point b steps later along the sequence. In original coordinates their difference is b+(Q_j−Q_i)a mod P for some later or equal index j, with 0≤Q_j−Q_i≤k−1. This is a forbidden difference in M (it uses one b step and ≤k−1 a steps). Since no forbidden distance can be 0 modulo P for a nonempty periodic packing, the original points are distinct and cannot coexist. This contradiction proves the bound.

Bin the runs by floor(Q_i/k). Each bin is a consecutive subpath of drop ≤k−1 and has total length at most b. Thus the entire path has length at most b(1+floor(T/k)). Summing over all paths gives
    p ≤ b[u+Σ_paths floor(T/k)] ≤ b[u+Σ_paths T/k]
      = bc/k ≤ bs/k = p.
All inequalities are equalities. Each path has T a multiple of k and exact length b(1+T/k). If a path contains at least one match, then k≥2, T>0 and Q_1∈[1,k−1]. For any θ∈[0,k−1] bin instead by floor((Q_i+θ)/k). Because T is a multiple of k the number of bins is still exactly 1+T/k, or at most that number if an empty bin is omitted. Every bin has length ≤b and the total equals b times this number, so every bin is full of length b. At θ=k−1 its first bin contains only the initial run (Q_i=0), forcing ℓ_0=b. At θ=0 its first bin contains also the second run with ℓ_1>0, contradicting fullness. Therefore no matched edges occur in any path. Equality above now yields z=P/N and every run has length exactly b. In particular P is a multiple of N.

It remains to show the runs have start-to-start gaps at least N, whence all are N. If b=1 then a=2, M contains every integer 1,…,N−1: the sums 2i+j, 0≤i≤k, 0≤j≤m, cover that interval because m≥1. Thus gaps ≥N. For b≥2, the forbidden tile differences include every positive position of the nonmixed path {0,a,…,ka,ka+b,…,N−b}; successive gaps along this list (including 0) are at most b+1. Consider a gap g between starts of consecutive occupied runs, lifting cyclically into Z. We know g≥b+1, since both are maximal disjoint runs of b consecutive centers. If g<N, there is a forbidden positive path position within distance b−1 of g: between the positive path positions the nearest distance is at most floor((b+1)/2)≤b−1; if g lies after the last point N−b, the distance is ≤b−1. The first positive path position is a=b+1≤g. But any integer within b−1 of g is the difference of a point of one run and a point of the next. This would violate avoidance. Therefore g≥N, including the gap crossing the cyclic period; with z=P/N runs these gaps sum to P, so all equal N. QED.

## Unique maximizing shift-invariant measure for adjacent steps

The periodic rigidity implies uniqueness of the shift-invariant probability measure of maximal mean density on bi-infinite M-avoiding binary sequences. Indeed, use the finite directed state graph of length L=max M memory bits, with each edge appending one bit and respecting the forbidden differences. Give that edge weight its appended bit. Any oriented cycle generates an M-avoiding periodic sequence; by the density theorem its mean edge weight is ≤δ=b/N. The edge-frequency flow of a shift-invariant measure decomposes into nonnegative directed-cycle flows (finite circulation decomposition). If mean density is δ, all cycles with positive coefficients must have mean δ. By the previous theorem the only periodic sequences with maximal mean are translates of C∞. The corresponding orbit in the graph is a simple cycle: a repeated state within one period N would split it into shorter cycles whose weighted mean is δ, so each equals δ, contradicting the minimum-period theorem. Thus the circulation is supported on just this cycle and is uniform. A measure with these edge frequencies assigns probability one to sequences following the cycle at every time, hence is the uniform measure on the N translates of C∞.

This is a statement about maximizing invariant measures and periodic optima, not about every sequence having maximal upper density. Arbitrarily sparse modifications of an optimum can retain upper density.

