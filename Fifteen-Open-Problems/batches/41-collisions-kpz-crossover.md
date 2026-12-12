# New pass: sharper exact-collision count and a second-moment crossover law

Two proved scoped follow-ups to [the previous estimates](35-parallel-berry-kpz.md). Not literature-first claims, no global conjecture solution, no code or run counts.

## #13: systematic exact collisions in rank-two 3D rectangular spectra

Keep the previous notation: c is positive, of Q-rank two, and each pairwise ratio is irrational; Zk is the integer relation lattice, with all k_i≠0; D(E) counts ordered distinct state pairs of equal energy ≤E. Improve the former lower bound from Ω_c(E) to **Ω_c(E (log E)²)**, retaining O_c(E(1+log E)^7).

Let M be large and let r(t)=#{(a,b)∈[1,M]² : ab=t}. Ayyad–Cochrane–Zheng, https://www.sciencedirect.com/science/article/pii/S0022314X96901055 , prove Σ_t r(t)² ∼ (12/π²) M² log M. Remove all pairs with a=|k_i| b for at least one i. There are O_c(M) such pairs, and the loss in Σ r² is at most 2M·O_c(M)=O_c(M²), since every t has at most M factor pairs. Denote the retained multiplicities r_g. Cauchy applied to r_g^(3/2),r_g^(1/2) gives Σ r_g³ ≥ (Σ r_g²)²/(Σ r_g) ≳_c M²(log M)² because Σ r_g≤M².

For each ordered triple of good factor pairs (a_i,b_i) with common product t, form x_i=a_i+|k_i| b_i and y_i=|a_i−|k_i| b_i|. Both are positive. As x_i²−y_i²=4|k_i|t, set (n_i,m_i)=(x_i,y_i) if k_i>0 and swap otherwise. Then n_i²−m_i²=4k_i t, giving exact resonance, and each coordinate is at most (1+max |k_i|)M, so energies are O_c(M²). To recover a factor pair from output, signs k_i determine x_i,y_i; the pair {a_i, |k_i|b_i} is the unordered {(x_i+y_i)/2,(x_i−y_i)/2}, so at most two choices per coordinate. Hence output collision-pair multiplicity at most 8. Choose M a sufficiently small fixed multiple of √E. This proves the claimed lower bound. It improves our prior structural bound, not an asserted improvement on a cited deployed baseline. The primary metric asymptotic of Kim–Marklof–Welsh, https://arxiv.org/html/2601.03209v2 , is about all local differences, a distinct statistic.

## #14: scaling function across the finite-window L² boundary

Same d≥3, nontrivial finite-support nonnegative reachable Gaussian covariance, positive finite Green matrix H, and coefficient U_t=diag(e^(tC)−1), t=β². In previous proof t_c is the unique L² threshold, ρ(H_1U_(t_c))=1. Left/right Perron vectors l,r normalized by lᵀr=1; B=(e₀ᵀr)(lᵀ1); A=lᵀL U_(t_c)r from the critical LLT coefficient H_1−H_z ∼ h(1−z)L; D=lᵀH_1U'_(t_c)r. All positive. Write
- d=3: h(v)=√v, γ=1/2.
- d=4: h(v)=v log(1/v), γ=1.
- d≥5: h(v)=v, γ=1.

For every fixed real λ and every x>0, take t_N=t_c+λ h(1/N). Then
[
 h(1/N)mathbb E W_{lfloor Nxfloor}(t_N)^2
 longrightarrow rac BAsum_{jge0}rac{(lambda D/A)^j x^{gamma(j+1)}}{Gamma(1+gamma(j+1))}.
]
Thus the crossover width in t is Θ(N^(-1/2)), Θ(log N/N), or Θ(1/N), respectively. For γ=1, if ν=λD/A is nonzero the scaling function equals (B/A)(e^(νx)−1)/ν; for ν=0 it equals (B/A)x. For γ=1/2 the entire Mittag–Leffler-type series is explicit. At λ=0 the previous critical moment follows. The scaling concerns only annealed second moments near the L² threshold, not strong-coupling KPZ.

Proof: let h_N=h(1/N), F_N(x)=h_N E W_floor(Nx)(t_N)^2, and z=e^(−s/N), s>0. Fix s sufficiently large that As^γ−λD>0. The entrywise LLT expansion and differentiability of U give
H_zU_(t_N)=H_1U_c+h_N(λH_1U'_c−s^γ L U_c)+o(h_N),
since h(1−z)/h_N→s^γ. First-order perturbation of the simple Perron eigenvalue gives deficit h_N(As^γ−λD)+o(h_N); hence below 1 for all large N at that z. The positive marked-time series used in the prior proof converges at this z, even when t_N>t_c. Integrating the step function F_N exactly over intervals [j/N,(j+1)/N) yields
[
 int_0^infty e^{-sx}F_N(x)dx
   = rac{h_N}{s} e_0^{T}(I-H_zU_(t_N))^{-1}mathbf1
   longrightarrow rac{B}{s(As^gamma-lambda D)}.
]
Indeed the integration factor (1−z)/s cancels the 1/(1−z) from summing over the unmarked final horizon. The remaining eigenvalues stay uniformly away from one and the Perron projection tends to r lᵀ. For all sufficiently large s, geometric expansion of the limit transform and term-wise Laplace integration (absolute convergence for s^γ>|λ|D/A) identify the displayed continuous series. To pass to values, choose an exponential tilt e^(−s₀x) with s₀ large enough. The finite positive tilted measures with densities e^(−s₀x)F_N(x) have Laplace transforms converging at every q≥0, including total mass at q=0. The continuity theorem for Laplace transforms gives weak convergence to the continuous limiting density (uniqueness also identifies it even for an alternating expansion when λ<0). On finite compact intervals, remove the tilt using a bounded continuous weight. Each F_N is nondecreasing in x because it is a second moment of a martingale at fixed t_N. Its value at x is between the averages over [x−δ,x] and [x,x+δ]; send N then δ to the limits. This proves pointwise convergence for all x>0.

Compare classical random-walk pinning and moment renewal analysis: https://arxiv.org/abs/0807.2752 ; https://arxiv.org/abs/1808.03586 (2D weak-noise/critical-window regime, different). The d≥3 formula here is a finite-covariance explicit second-moment crossover, with no established literature priority. Do not frame as a KPZ universality proof.
