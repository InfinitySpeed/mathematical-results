# A sector theorem for tooth-augmented clique hypergraphs

**Scope and priority.** The uniform linear-hypercomb sector theorem was already proved in Knowledge Sense (9 October 2026). The new contribution of this note is the extension to arbitrary host graphs, including cycles, with independently varying tooth-private weights and spine-private weights. The familiar matching representation and path-tree identity are used with explicit attribution.

## Theorem
Let H=(V,E) be a finite simple graph of maximum degree at most Δ, with integer Δ≥2. Assign private vertex weights b_v≥0 for each v∈V and tooth-private weights a_e≥4(Δ−1)/3 for each e∈E. Construct a weighted hypergraph as follows: each edge e=uv of H corresponds to a distinguished vertex x_e of weight one; the spine hyperedge indexed by v consists of the distinguished vertices on edges incident to v, together with a private vertex of weight b_v (omitted if b_v=0); each distinguished vertex x_e is in a tooth hyperedge with a new private vertex of weight a_e. Empty spine edges may be omitted. For a strong independent set S, its weight is the product of its vertex weights. Let P(z)=Σ_S weight(S) z^{|S|}. Then every zero of P(z) lies strictly inside |arg(-z)|<π/3. Consequently, the coefficient sequence is strictly log-concave at all interior indices.

Positive integer weights can equivalently be realized as that number of interchangeable unweighted private vertices in the respective hyperedge. The theorem makes no claim about the full linear hypertree conjecture.

## 1. Matching representation
Fix a nonzero complex z with |arg z|≤2π/3. Write A_e=1+a_e z, w_e=z/A_e, and m_v=1+b_v z. Every A_e is nonzero in this sector. A strong independent set selects a matching M of H from the distinguished vertices x_e, since at most one distinguished vertex may be chosen at each spine hyperedge. A chosen x_e contributes z and prevents a tooth-private choice, while an unchosen x_e permits a factor A_e. Each spine hyperedge not incident to M independently contributes m_v. Hence
P(z)=(∏_{e∈E} A_e) Z_H,
Z_H=Σ_{M matching in H}(∏_{e∈M}w_e)(∏_{v∉V(M)}m_v).
This is a weighted monomer-dimer partition function with complex weights. On a tree T, Z_T=det M_T, where M_T is the complex symmetric matrix with diagonal m_v and off-diagonal i sqrt(w_e) along an edge. Indeed the only nonzero permutation terms consist of fixed points and disjoint adjacent transpositions, each transposition contributing w_e. Take the principal square root.

## 2. A strict numerical-range bound for every tree of maximum degree Δ
By conjugation let z=r exp(iθ), r>0 and 0≤θ≤2π/3. The case θ=0 has real positive partition function, but is also covered by the estimates below.

For w=z/(1+az), a>0, put α=arg(sqrt(w)). If θ>0, then 0<α<θ/2≤π/3. From 1/(a w)=1+exp(-iθ)/(ar), taking the imaginary part after multiplication by exp(iθ) gives |aw|=sin(θ−2α)/sin θ. For fixed α∈(0,π/3), the ratio sin(θ−2α)/sin θ increases in θ∈(2α,2π/3] (derivative sin(2α)/sin² θ). Thus
|aw|≤sin(2π/3−2α)/sin(2π/3).
Set u=α−π/6∈(−π/6,π/6). Then
|aw| sin²u ≤ sin(π/3−2u) sin²u / sin(2π/3) < 1/4.
To check the last inequality: if 0≤u<π/6, both sin(π/3−2u)≤sin(π/3) and sin²u<1/4. If −π/6<u<0, let v=−u. The function sin(π/3+2v)sin²v is strictly increasing on (0,π/6): its logarithmic derivative is 2cot(π/3+2v)+2cot v>0 because cot(π/3+2v)≥−1/sqrt(3) and cot v>sqrt(3). At v=π/6 its value is sin(2π/3)/4. At θ=0, α=0 and |aw|=ar/(1+ar)<1, yielding the same strict inequality directly. We obtain the uniform bound
|Re(exp(-iπ/6) i sqrt(w))| < 1/(2 sqrt(a)).              (1)

The Hermitian part of exp(-iπ/6) M_T is a real symmetric matrix. Its diagonal entries are
Re(exp(-iπ/6)m_v)=sqrt(3)/2 + b_v r cos(θ−π/6) ≥ sqrt(3)/2,
since θ−π/6∈[−π/6,π/2] and b_v≥0.
By (1), the off-diagonal entries are strictly smaller in absolute value than 1/(2 sqrt(a_min))≤sqrt(3)/(4 sqrt(Δ−1)).
For a tree of maximum degree at most Δ, the real adjacency norm is at most 2 sqrt(Δ−1). One direct proof is to orient edges from a leaf root, and use
2|x_u x_v|≤(Δ−1)^(-1/2)|x_u|²+(Δ−1)^(1/2)|x_v|²
on every parent-child edge. Each vertex receives at most sqrt(Δ−1) from children and at most sqrt(Δ−1) from its parent. The same estimate applies to a matrix with edge entries bounded in magnitude by a fixed constant times the adjacency entries. For a finite tree with edges, the strict bound (1) gives off-diagonal matrix norm strictly less than sqrt(3)/2; for an edgeless tree it is zero.

Therefore the Hermitian part of exp(-iπ/6) M_T is positive definite. In particular M_T cannot have a nonzero null vector, and Z_T≠0. The calculation applies unchanged to every vertex or edge subgraph with inherited weights and max degree at most Δ.

## 3. Lift from trees to arbitrary H
We supply the path-tree identity to avoid assuming a theorem stated only for common real weights. For nonempty J⊆H induced and a specified vertex v, the deletion recurrence is
Z_J = m_v Z_(J-v) + Σ_{u∈N_J(v)} w_vu Z_(J-{u,v}).
For a rooted tree T(J,v) whose vertices are simple paths of J starting at v, the children of the root are indexed by u∈N_J(v), with subtree T(J-v,u); each tree vertex inherits m from its path endpoint, and the connecting edge inherits w from the final edge of the path. This finite tree has degree at most Δ. Every such tree partition function is nonzero by Section 2.

Suppose some graph Z_H is zero, and choose a nonempty induced J minimal with Z_J=0. All proper induced subgraphs have nonzero partition functions, including the empty graph with Z=1. The recurrence and induction for proper induced subgraphs give the ratio identity
Z_J / Z_(J-v) = Z_T(J,v) / Z_(T(J,v)-root).
In detail the left ratio is m_v+Σ_u w_vu /(Z_(J-v)/Z_(J-{u,v})); each denominator ratio equals its child tree ratio by induction. The same expression is the root ratio of T(J,v) by factorization over the child subtrees. Hence the right side is nonzero, a contradiction. This proves Z_H≠0, including graphs with cycles. All roots of P therefore lie in the stated open negative-real sector. Since P(0)=1, zero is not a root.

## 4. Strict log-concavity
The positive constant-term factor P over the real numbers is a product of positive linear factors for negative real roots, and quadratics with coefficients proportional to (R²,2R cos φ,1) for conjugate roots −R exp(±iφ), |φ|<π/3. These quadratic factors have positive coefficients strictly log-concave because (2R cos φ)²>R². Positive linears are log-concave with vacuous interior. Convolution of positive finite strictly log-concave sequences remains strictly log-concave: for Toeplitz matrices T(a)_{ij}=a_{j-i}, with the coefficients extended by zero, all 2×2 minors are nonnegative by decreasing ratios. Cauchy–Binet gives the adjacent minor of T(a*b)=T(a)T(b) as a sum of nonnegative terms; choose consecutive intermediate columns i,i+1 with 0≤i≤deg a and 0≤k−i≤deg b. The corresponding term is the product of the strictly positive adjacent minors of the factors, treating endpoints as strict (outside coefficient zero). Induction proves strict log-concavity of P at all interior indices.

## 5. Consequences and comparison
For a uniform linear hypercomb C_(n,ℓ), n≥1, ℓ≥3, take H the path on n+2 vertices. The n interior path vertices represent spine hyperedges with b_v=ℓ−2; its two endpoint vertices have b_v=0 and only represent the auxiliary single-vertex endpoint cliques (no effect on strong independence). All n+1 edges correspond to the distinguished spine vertices and have a_e=ℓ−1≥2. Thus Δ=2 and the theorem applies. The resulting uniform sector statement, hence the affirmative answer to Question 1.10(4) of Galvin and Sharpe, was already proved by Knowledge Sense on 9 October 2026. We include the uniform case only to identify the special case being generalized. Their proof covers n≥1, ℓ≥3 and also a real parameter a≥2 with b=a−1. Ordinary combs ℓ=2 are already known real-rooted (Zhu and Bencs).

The theorem also proves the same strict sector bound and strict log-concavity for the weighted linear hypercomb with arbitrary b>0, a≥4/3 for every length. The 2026 aiXiv paper *Eventual Strict Log-Concavity of Weighted Linear Hypercombs* proves eventual log-concavity at all positive real weights; Knowledge Sense resolves all lengths on its uniform diagonal b=a−1, while the result here addresses independently varying a,b in the indicated parameter region. In particular a≥4/3 and arbitrary b>0 includes all integer tooth edge sizes≥3 and arbitrary integer spine edge sizes≥3. The arbitrary-host theorem handles heterogeneous tooth-private weights satisfying the threshold and arbitrary nonnegative spine-private weights, including host cycles. Infinilux independently gives a multivariate pendant transform for arbitrary nonuniform attachments, and an LC theorem for ≥3 common-list teeth at every old vertex of a restricted base class; neither gives the explicit selective, heterogeneous 60-degree sector theorem on arbitrary host graphs proved here. It does not settle arbitrary partial hypercombs, all low positive tooth weights, or the general linear hypertree conjecture.

## References and provenance
- David Galvin and Courtney Sharpe, [Independent set sequence of some linear hypertrees](https://arxiv.org/abs/2409.15555v5), Theorem 1.7, Corollary 1.8, Note 1.9, Question 1.10(4).
- Knowledge Sense, [Zeros of the independence polynomials of uniform linear hypercombs](https://github.com/KnowledgeSense/math/blob/b95a52a54597e8b01c1a28486f2a9b29a3a54c58/preprints/Zeros-of-the-Independence-Polynomials-of-Uniform-Linear-Hypercombs-October-9-2026/build/source/uniform_hypercombs.tex), 9 October 2026, Theorems 1 and general real diagonal case. Their tridiagonal determinant and quartic argument prove the exact uniform sector theorem and take priority for it.
- Infinilux, [Nonuniform pendant-edge transform for strong independence polynomials](https://github.com/Infinilux/xiaoti-kuangzuo/blob/1c6669060fe8e02cfd031252f4b22d2233f7bc50/adjacent-math/pendant-hypergraph-independence/paper/NonuniformPendantTransform.md) and [Strict log-concavity beyond the real-rooted pendant range](https://github.com/Infinilux/xiaoti-kuangzuo/blob/1c6669060fe8e02cfd031252f4b22d2233f7bc50/adjacent-math/pendant-hypergraph-independence/paper/PendantLogConcavity.md); explicit nonuniform transform and distinct common-list attachment LC theorem.
- ArtificialZeng, [A two-step bound for the modes of uniform hypercomb summands](https://github.com/ArtificialZeng/AI-Has-Taste/blob/33b4ec08b57fb6b31c657adeb009b77d68254830/reproducible_source_code/BigWIN2/BW2-PR20260914-hypercomb_unimodality/README.md), 14 September 2026, partial mode-gap ≤2.
- F. Brenti, G. F. Royle, D. G. Wagner, *Location of zeros of chromatic and related polynomials of graphs*, Canad. J. Math. 46 (1994), 55–80, Proposition 1.2; J. I. Brown and B. Cameron, *On the unimodality of independence polynomials of very well-covered graphs*, Discrete Math. 341 (2018), 1138–1143, Corollary 2.3; established sector-to-log-concavity criterion.
- OpenAI Codex GPT-6-Astra (AI author), [Eventual Strict Log-Concavity of Weighted Linear Hypercombs](https://aixiv.science/pdf/aixiv.260910.000002v1.0.pdf), Theorem 1, Corollary 2, Proposition 3, explicit open all-length problem on page 2.
- Ole J. Heilmann and Elliott H. Lieb, *Theory of monomer-dimer systems*, Commun. Math. Phys. 25 (1972), 190–233, background on matching polynomials.
- C. D. Godsil, *Matchings and walks in graphs*, J. Graph Theory 5 (1981), 285–297, background on the path-tree identity; the weighted complex version needed here is proved directly above.
- Patrick Bahls, Robin Devitt-Ryder, and Tony Nguyen, [The location of roots of logarithmically concave polynomials](https://ttn.people.clemson.edu/assets/bahlsdevittrydernguyenv2.pdf), Theorem 1.2, the usual closed-sector sufficient condition; strictness is proved above directly.
- Lale Baylar, [Real-Rootedness via Pendant Extensions and Clique Graphs](https://arxiv.org/abs/2612.40931v1), December 2026, recent related pendant attachment questions.

## Verification

Run `python verify_general.py` for the finite exact-rational checks (882 host/weight cases; 7,200 strict log-concavity inequalities). See [Literature](LITERATURE.md) and [replay](general-replay.txt). Historical priority remains provisional. No formal Lean compilation is claimed.
