# Berry–Tabor and higher-dimensional KPZ: follow-on proof pass

Two scoped rigorous results. Neither settles the requested open conjecture; no publication priority is asserted. This pass proves identities and estimates and does not count simulations.

## #13: exact-collision exponent in every noncommensurable rank-two diagonal triple

Let c=(c₁,c₂,c₃)>0 have rational rank two and all pairwise ratios irrational. For positive integral states n, E_n=Σ c_i n_i². Let D(E) count **ordered distinct pairs of states** whose energies agree and are ≤E. Then, for fixed c,
[
   Omega_c(E) le D(E) le O_cigl(E(1+log E)^7igr).
]
In particular D(E)=E^(1+o(1)), and exact-collision pairs per level vanish like at most O(E^(-1/2)(1+log E)^7). This is separate from arbitrarily small *positive* gaps or the nearest-neighbor Poisson question.

The integer kernel of c is Zk for primitive integral k, with every coordinate nonzero (an absent coordinate would give a rational pairwise ratio). For M=√E and any collision, n_i²−m_i²=t k_i for nonzero integer t of size O_c(M²). For fixed t, the number of ordered positive pairs (n_i,m_i) is at most τ(|t k_i|), by factorization (n_i−m_i)(n_i+m_i). Using τ(ab)≤τ(a)τ(b) gives a product bound O_c(τ(|t|)^3). On prime powers (j+1)^3≤binomial(j+7,7)=τ₈(p^j). For example this follows by induction from 1+7/(j+1) ≥ (1+1/(j+1))³ for j≥0. Hence τ(m)^3≤τ₈(m). Counting ordered factorizations d₁···d₈≤X by summing first seven factors and bounding the final count by X/(d₁···d₇) gives Σ_{m≤X}τ₈(m)≤X(1+log X)^7. This proves upper bound.

For lower bound fix K=max|k_i|≥1 and choose any u∈[3K B,4K B] and v∈[B,2B] with B=⌊√(E/(36K²Σc_i))⌋. Then the positive integer states n_i=u+k_i v and m_i=u−k_i v are distinct, with all coordinates at most 6K B (restrict B≥1, enough asymptotically). Their difference in energies is 4uvΣ k_i c_i=0 and energies ≤E. Each (u,v) is recovered from one coordinate's sum and difference, so there are Ω_c(B²) distinct ordered pairs. This furnishes exact degeneracy at a quantified rate even when all individual side-pair ratios are irrational.

Primary comparison: Kim–Marklof–Welsh https://arxiv.org/html/2601.03209v2 Theorem 1.1 treats unfolded pair correlation under Diophantine assumptions; their result does not equate exact collisions with positive near gaps. The rate here concerns only exact equality and also applies when the ratios are extremely well approximable. No priority claim; use as an arithmetic structural distinction.

## #14: sharp finite-time growth at the L² boundary for finite correlated Gaussian noise

Take d≥3, discrete nearest-neighbor walk, independent centered Gaussian time layers, nonnegative finite-range spatial covariance C with C(0)>0. Restrict its support to the reachable difference-walk parity class A. Write p_n(x,y) for the transition probabilities of X=S−S', whose law equals that of the even-time simple walk. Define H_z(x,y)=Σ_{n≥1}z^n p_n(x,y) on A, t=β², and U_t=diag(e^(tC(x))−1). By the previously checked Green gauge, the L² boundary t_c is the unique t>0 with ρ(H_1U_t)=1. Let r,l be its positive right and left Perron vectors with lᵀr=1, and B=(e₀ᵀr)(lᵀ1)>0. Define for s>0 small:
- d=3: h(s)=s^(1/2), L=2√π c_d J.
- d=4: h(s)=s log(1/s), L=c_d J.
- d≥5: h(s)=s, L=Σ_{n≥1}n[p_n(x,y)] on A.
Here J is the all-one matrix, and c_d=2(d/(4π))^(d/2) is the local central limit constant for difference walk on its index-two parity lattice. Then A_c=lᵀ L U_(t_c) r>0 and
[
  mathbb E W_N(t_c)^2 sim rac{B}{A_cGamma(1+gamma)}
   egin{cases}
     sqrt N&d=3,\
     N/log N&d=4,\
     N&dge 5,
   end{cases}
]
where γ=1/2 for d=3 and γ=1 otherwise. W_N(t) is normalized with β=√t. The result is a moment statement, not an identification of the strong-disorder or KPZ transition.

Proof: Gaussian averaging and expansion over marked times give nonnegative terms. For z∈(0,1), coefficient-wise summation over the final horizon N adds a factor 1/(1−z), so Σ_N z^N E W_N(t_c)²=(1−z)^−1 e₀ᵀ(I−H_z U_(t_c))^−1 1. Each H_z is strictly smaller than H_1 for z<1. The local central limit estimate p_n(x,y)∼c_d n^(−d/2) for fixed x,y∈A gives H_1−H_z∼h(1−z)L entrywise. In d=3 substitute z=e^(−v) and rescale n v in Σ(1−e^(−vn))n^(−3/2); the integral ∫_0^∞(1−e^(−x))x^(−3/2)dx=2√π. In d=4 split at n≤1/v: (1−e^(−vn))=vn+O(v²n²), giving v log(1/v) as main term and O(v) from error and high-n tail. In higher d use dominated convergence after division by 1−z. The LLT constant follows from covariance (2/d)I per step and index-two sublattice; equivalently the Fourier symbol ((Σ cos θ_i)/d)^2 has two quadratic maxima on the original torus. Entrywise asymptotic transfer from p_n∼c_dn^(−d/2) follows by bounding a large-n tail between (1±ε) times the model sum and noting finite prefixes are O(v).

For a strictly positive finite matrix the top eigenvalue is algebraically simple and all other eigenvalues have magnitude <1 at z=1. First-order perturbation of that eigenvalue gives deficit 1−ρ(H_zU_(t_c))∼A_c h(1−z). The complementary part of the resolvent remains bounded and the Perron projection tends to r lᵀ. This gives the singular generating-function asymptotic. The moments are nondecreasing (also evident from the nonnegative expansions). The power-series Karamata Tauberian theorem first gives the cumulative sum, with Γ(2+γ) in the denominator, and monotone density then gives the displayed individual moments with Γ(1+γ).

As a separate corollary below the boundary, E W_∞(t)²=e₀ᵀ(I−H_1U_t)^−1 1 ~ B/[lᵀ H_1U'_(t_c) r·(t_c−t)] as t↑t_c, by the same Perron perturbation and strict positivity. This is inverse-linear in distance below threshold, in every d≥3.

Primary comparison: https://arxiv.org/abs/0807.2752 and https://arxiv.org/abs/1007.5162 are the closely related scalar annealed random-walk pinning context; return/renewal critical behavior is not a new method. https://www.stat.berkeley.edu/~pitman/kac.pdf is classical Green/operator expansion antecedent. The defensible content is an explicit finite-set covariance formula and constants, not a claim that the critical exponents or general methodology are new. No adjudication of fixed strong-coupling KPZ universality.
