# Two limits of one-prime Hecke tests for binary Goldbach

**Research manuscript, 6 December 2026.** A proof of each of the two frozen paper statements TH-8002 and TH-8004 on the Goldbach Research roadmap, together with a few strengthenings. These are statements about reweighting or selecting *genuine* primes. The modified weights are not the actual Goldbach weights. Neither result proves nor refutes the binary Goldbach conjecture, and neither rules out methods using genuine mixed statistics of reflected prime pairs. The new proofs below are ordinary mathematical proofs, not Lean certificates; no submission or platform acceptance is claimed.

**Frozen statements and status.** Appendix A and B below reproduce the exact official statements, including their Lean notation. Public main inspected: commit **81c933c15be15a8ff8c0decc4e31a00ea194cf40**, dated 2026-12-06 04:21:30 UTC. Exact-ID GitHub searches found only catalogue/decomposition issues #7513, #7980 and (for TH-8004) #7997. No Lean proof under either task name appeared in the untruncated tree. This establishes what was found in the public repository, not a guarantee against work unpublished or recorded under another name.

## Notation and quoted inputs

Write \(x_p=\tau(p)/(2p^{11/2})\), where \(\tau\) is the Ramanujan tau function, i.e. the coefficients of the modular discriminant in the power-series variable \(z\), namely \(z\prod_{j\ge1}(1-z^j)^{24}\). The finite polynomial in the frozen statements gives precisely the same coefficient in degree \(p\). Deligne's bound gives \(x_p\in[-1,1]\). We use:

1. **Effective Sato–Tate**, Jesse Thorner, *Effective forms of the Sato–Tate conjecture*, [Theorem 1.1, arXiv:2002.10450v5](https://arxiv.org/abs/2002.10450v5). Applied to the non-CM level-1 form \(\Delta\), it says uniformly for intervals \(I\subseteq[-1,1]\) that
   \[
   \#\{p\le n:x_p\in I\}=\pi(n)\left(\mu(I)+O\left(\frac{\log\log n}{\sqrt{\log n}}\right)\right),
   \qquad d\mu=(2/\pi)\sqrt{1-x^2}\,dx .
   \]
   No Sato–Tate theorem **in arithmetic progressions** is invoked.
2. The standard prime number theorem in **fixed** arithmetic progressions, in the \(\sum\log p\) normalization. We also use the elementary Chebyshev bound \(\pi(n)\ll n/\log n\).
3. **Brun–Titchmarsh**, in the form \(\pi(n;q,a)\le2n/(\varphi(q)\log(n/q))\) for \(n>q\) and \((q,a)=1\), and the elementary bound \(q/\varphi(q)\ll\log\log(3q)\). See H. L. Montgomery and R. C. Vaughan, *The large sieve*, Mathematika **20** (1973), 119–134, [DOI](https://doi.org/10.1112/S0025579300004708).
4. **Rich-fibre incidence bound**, mathematical content of \(\texttt{count\_rich : CountProp}\) in the [pinned verified Goldbach geometry module](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/81c933c15be15a8ff8c0decc4e31a00ea194cf40/lean/Conjectures/Goldbach/RedTeamAGeometryProgressionShadow.lean). Explicitly, let \(V\subseteq\{0,\ldots,n\}\), \(v=|V|\), \(m\ge2,\ Q\ge1\). Then
   \[
   \sum_{1\le q\le Q}\#\{x\in V:\#\{y\in V:y\equiv x\pmod q\}\ge m\}
   \le v+Qv^{3/2}/m+4Q^{1/2}v^{5/4}n^{1/4}/m^{1/2}.
   \tag{I}
   \]
   We take (I) as a prior theorem. We prove the weighted entropy extension needed here directly rather than invoking an unweighted coloring theorem for weighted sums.

Logarithms are natural. Constants attached to a fixed modulus may depend on that modulus. Asymptotic assertions are for sufficiently large \(n\), with one common threshold for all indicated observations.

## 1. Exact moments in every fixed residue class: TH-8002

**Theorem 1.** Fix a modulus \(Q\ge1\). For all sufficiently large even \(n\), and every integer \(0\le D\le c_Q\sqrt{\log n}/\log\log n\) for a sufficiently small \(c_Q>0\), there is a function \(0\le h\le3\), supported on the central primes \(P=\{p\text{ prime}:\lceil n/3\rceil\le p\le\lfloor2n/3\rfloor\}\), such that \(h(p)h(n-p)=0\) for all \(p\in P\) and
\[
  \sum_{\substack{p\in P\\p\equiv a\ (Q)}}h(p)\log p\,x_p^j
  =\sum_{\substack{p\in P\\p\equiv a\ (Q)}}\log p\,x_p^j
  \quad(a\bmod Q,\ 0\le j\le D).
\]
In particular, \(Q=30\) and \(D=2\lfloor(\log n)^{1/8}\rfloor\) give the frozen request.

**Random reflection selection.** The central interval is invariant under reflection \(p\mapsto n-p\). Among primes in it with a prime reflection different from themselves, take one prime of each two-element pair, independently and uniformly. Include a prime whose reflection is not prime with probability \(1/2\), independently. Exclude the midpoint if present. Let \(S\) be the selected set and \(h_0=2\mathbf1_S\). All choices involve disjoint sets of primes.

Let \(U_j\) be the Chebyshev polynomial of the second kind, and \(\mathbf u(x)=(U_0(x),\ldots,U_D(x))^t\). Since \(U_j(\cos\theta)=\sin((j+1)\theta)/\sin\theta\), including endpoints by continuity, \(|U_j|\le j+1\) and \(\sup_x\|\mathbf u(x)\|_2=O((D+1)^{3/2})\). The same formula and orthogonality of sines show that the \(U_j\) are orthonormal in \(L^2(\mu)\).

Write \(P_a=P\cap(a\bmod Q)\), \(S_a=S\cap(a\bmod Q)\), and let
\[
\mathbf d_a=\sum_{p\in P_a}(h_0(p)-1)\log p\,\mathbf u(x_p).
\]
The concatenation of the \(\mathbf d_a\) is a sum of independent, mean-zero vectors of norm \(O((D+1)^{3/2}\log n)\), one per random choice, plus the single possible deterministic midpoint vector. By expanding the squared Euclidean norm and taking expectations, some outcome has
\[
  \max_a\|\mathbf d_a\|_2\ll (D+1)^{3/2}\sqrt n\,\log n . \tag{1}
\]
Fix such an outcome. Its coordinate \(j=0\) implies \(2\sum_{S_a}\log p=\sum_{P_a}\log p+o(n)\). For reduced classes \(a\), the fixed-modulus PNT gives \(\sum_{P_a}\log p\sim n/(3\varphi(Q))\). In particular \(\sum_{S_a}\log p\ge b_Q n\) for a fixed \(b_Q>0\). Nonreduced classes contain no central primes for large \(n\).

**Lower bound for the selected moment matrix.** Put \(G_a=\sum_{p\in S_a}\log p\,\mathbf u(x_p)\mathbf u(x_p)^t\). Let \(F(x)=\mathbf b^t\mathbf u(x)\) with \(\|\mathbf b\|_2=1\); orthonormality implies \(\|F\|_\infty\ge1\) on \([-1,1]\). Fix a small \(0<\epsilon<1\). Defining \(\eta=\frac12(\epsilon/(8e))^D\), the sublevel set \(L=\{x:|F(x)|\le\eta\}\) has Lebesgue measure less than \(\epsilon\). Indeed, if it had measure at least \(\epsilon\), choose \(D+1\) measure quantiles in \(L\) whose pairwise distances are \(\ge\epsilon|i-j|/(D+1)\). Such quantiles exist because cumulative Lebesgue measure is continuous and 1-Lipschitz; one may take interior cumulative levels and choose quantiles in the closed set \(L\). Lagrange interpolation gives
\[
 \|F\|_\infty\le\eta\big(2(D+1)/\epsilon\big)^D
              \sum_{i=0}^D\frac1{i!(D-i)!}
  =\eta\,\frac{(4(D+1)/\epsilon)^D}{D!}\le\tfrac12
\]
for \(D\ge1\), using \(D!\ge(D/e)^D\). For \(D=0\) the assertion is immediate.

The sublevel set is a union of at most \(2D+1\) intervals or singletons by considering the roots of \(F\pm\eta\). Effective Sato–Tate on each component, the bound on the density of \(\mu\), and \(\log p\le\log n\), show
\[
 \sum_{\substack{p\le n\\x_p\in L}}\log p
 \ll n\left(\epsilon+(D+1)\frac{\log\log n}{\sqrt{\log n}}\right).
\]
The implied constant is absolute for \(\Delta\); choose \(\epsilon\) and then \(c_Q\) small enough to make this at most \(b_Q n/2\). The restriction from all primes to \(S_a\) can only decrease this bad mass. Consequently
\[
 \mathbf b^tG_a\mathbf b\ge \eta^2 b_Q n/2
 \quad\text{and}\quad
 \|G_a^{-1}\|_{\rm op}\ll_Q (n\eta^2)^{-1}
\]
for every reduced class. This is the step that avoids any assumption of an effective Sato–Tate law conditional on a residue class.

**Exact repair without creating pairs.** For \(p\in S_a\) put \(h(p)=2-\mathbf u(x_p)^tG_a^{-1}\mathbf d_a\), and put \(h=0\) elsewhere. From (1) the absolute pointwise adjustment is
\[
 O_Q\left(\frac{(D+1)^3\log n}{\sqrt n\,\eta^2}\right)=o(1).
\]
Indeed \(D=O(\sqrt{\log n}/\log\log n)\), so \(\eta^{-2}=\exp(O_Q(D))=n^{o(1)}\). Thus eventually \(1\le h\le3\) on \(S\). The repair alters no selected support, so \(h(p)h(n-p)=0\). By definition of \(G_a\) it subtracts exactly \(\mathbf d_a\) from the vector of moments. Since \(U_0,\ldots,U_D\) form a basis, every stated monomial moment is preserved. ∎

## 2. Simultaneous progression-window moments: TH-8004

For integers \(0\le l\le u\le n,\ q>0,\ 0\le r<q\), write \(W(l,u;q,r)=\{p\in[l,u]:p\equiv r\bmod q\}\). Let \(E\subseteq\{0,\ldots,n\}\). We will construct \(U\subseteq E\) containing no two points reflected about \(n/2\), including no midpoint. For \(\chi(p)=2\mathbf1_U(p)-1\), the proof gives the requested uniform bound \(|\sum_{E\cap W}\chi(p)|\ll n^{1/4}\). When \(E\) consists of primes it gives, for every such window and every \(0\le j\le 2\lfloor(\log n)^{1/8}\rfloor\), the stronger estimates
\[
\begin{split}
 \left|\sum_{E\cap W}\chi(p)\right|&\ll n^{1/4}(\log n)^{-5/32}(\log\log n)^{1/8},\\
 \left|\sum_{E\cap W}\chi(p)\log p\,x_p^j\right|
 &\ll n^{1/4}(\log n)^{27/32}(\log\log n)^{1/8}.
\end{split}
\tag{2}
\]
The log factors in (2) are eventually bounded by the frozen target factors \((\log n)^{-1/8}\) and \((\log n)^{7/8}\), respectively.

**Representatives, blocks, and occupancy.** Take one representative of each two-element reflected pair in \(E\), choosing its smaller element, and take every unpaired element of \(E\) as its own representative. Omit the midpoint. During coloring let \(X\) be the set of still active representatives, \(Y\subseteq X\) those with a mate in \(E\), and \(s=|X|\). For either \(V=X\) or \(V=Y\), sort each residue fibre \(V\cap(a\bmod q)\); for each dyadic \(m\ge n^{1/8}\), keep all complete aligned rank blocks of \(m\) points.

In the prime case a block forces \(q(m-1)\le n\), so \(q\le2n^{7/8}\). Nonreduced classes contain at most one prime. Brun–Titchmarsh thus yields \(qm\ll\epsilon n\), where \(\epsilon=C\log\log n/\log n\) for some absolute \(C>0\); for large \(n\) we have \(\epsilon\le1\). In the general case take \(\epsilon=1\); the span bound suffices. For fixed \(m\), apply (I) with the integer cutoff \(Q\) of order \(\epsilon n/m\), accessible from the occupancy bounds. If the cutoff is less than 1 there are no blocks. The number of complete blocks at level \(m\) in each \(V\) is at most \(1/m\) times the total number of points of that \(V\) in its rich fibres, summed over these moduli. Hence the combined number over both \(V\)'s is
\[
 O\left(s(1/m+A/m^3+B/m^2)\right),\qquad
 A=\epsilon n s^{1/2},\quad B=\epsilon^{1/2}n^{3/4}s^{1/4}. \tag{3}
\]
This covers repeated blocks as indexed occurrences as well.

**Weighted partial coloring.** On each of \(X,Y\) prescribe up to \(K\) vectors of real weights in \([-1,1]\). Restrict each vector to each block in its own set, obtaining a row on \(X\), extended by zero off the block. The number of rows of block length \(m\) is bounded by \(K\) times (3).

For a random vector of independent fair signs on \(X\), the linear form of such a row is centered with moment generating function at most \(\exp(mt^2/2)\), since \(\cosh z\le e^{z^2/2}\). Quantize the row value to a nearest multiple of \(2\Delta\), and let \(J\) be the integer recording this multiple. With \(\lambda=\Delta/\sqrt m\) the following entropy bounds, using natural units, hold:
\[
 H(J)\ll\begin{cases}
 \log(2+1/\lambda),&0<\lambda\le1,\\
 e^{-\lambda^2/4},&\lambda\ge2.
 \end{cases} \tag{4}
\]
For \(0<\lambda\le1\), cross-entropy against the two-sided geometric law proportional to \(e^{-\lambda|j|}\) gives (4), because \(\mathbb E|J|\le1/(2\lambda)+1/2\) by the variance bound. For \(\lambda\ge2\), use the reference law with mass \(1-\beta\) at zero and \((\beta/2)2^{-k}\) at each of \(k,-k\), \(k\ge1\), where \(\beta=e^{-\lambda^2/4}\). Hoeffding from the same moment bound gives \(\Pr(|J|\ge k)\le2e^{-(2k-1)^2\lambda^2/2}\). This controls both the nonzero mass and \(\mathbb E|J|\), proving the second line of (4).

Choose a sufficiently large absolute \(C_0\) and
\[
 \mu=C_0\max(K,(KA)^{1/3},(KB)^{1/2}),\quad z=m/\mu,\qquad
 \Delta_m=\sqrt m
 \begin{cases}4\sqrt{\log(2/z)},&0< z\le1,\\1/z,&z>1.\end{cases}
\]
By (3) the number of rows at this scale is \(O(s/C_0)(z^{-1}+z^{-2}+z^{-3})\). The low-scale entropy per row from (4) is \(O(z^4)\); at high scale it is \(O(\log(2z))\). The two products sum over dyadic levels to \(O(s/C_0)\), since the tails are dominated by a geometric series and by a geometric series times its index. Choose \(C_0\) so the sum is at most \(s/5\). Joint entropy is at most this sum. Thus some quantization fibre contains at least \(2^s e^{-s/5}\) sign vectors. Any ball of Hamming radius \(\lfloor s/10\rfloor\) has at most \(\exp(s H_b(1/10))\) vectors, where \(H_b(t)=-t\log t-(1-t)\log(1-t)\) and \(H_b(1/10)<\log2-1/5\). The bound follows from the binomial theorem applied with bias \(1/10\), and holds also for small \(s\). Taking the half-difference of two suitably distant sign vectors in the fibre gives a partial sign coloring with at least \(s/10\) nonzero entries and row discrepancy at most \(\Delta_m\) at level \(m\).

In a progression window its intersection with a given sorted residue list is a contiguous rank interval. Such an interval decomposes into at most two aligned blocks at each dyadic length: use its maximal included dyadic blocks: the parent of each such block crosses one of the two ends of the interval, and for each length only one parent at either end can do so. Small blocks of length below \(n^{1/8}\) cost \(O(n^{1/8})\) by the geometric series and bounded weights. The large ones cost \(O(\sum_m\Delta_m)=O(\sqrt\mu)\), again by two convergent geometric tails (at low scale an additional square-root index is harmless). Since \(s\le n+1\) and \(\epsilon\le1\), we have \(A\ll B^{3/2}\). Thus the error in one round, simultaneously in every window and for every prescribed weight, is
\[
 O(n^{1/8}+\sqrt K+K^{1/4}\epsilon^{1/8}n^{3/16}s^{1/16}). \tag{5}
\]
Repeat on the uncolored representatives, adapting blocks to the active \(X,Y\) each round. The active size drops to at most \(0.9s\); the final term of (5) sums geometrically in \(s^{1/16}\), and the first two terms have total \(O(\log n(n^{1/8}+\sqrt K))\).

**Transfer to reflected signs.** Let each representative keep its sign and give its mate the opposite sign. Give any midpoint sign \(-1\); let \(U\) be the positive part. An original window's sign sum is the sum from representatives in its window minus the sum of those paired representatives in the reflected window, plus at most one midpoint contribution. Reflection sends \(W(l,u;q,r)\) to \(W(n-u,n-l;q,n-r\bmod q)\). For general \(E\), use \(K=1\) and constant weights 1. Then (5) implies \(O(n^{1/4})\).

For prime \(E\), keep the constant weights and for each \(j\) in the required range add \(\log p\,x_p^j/\log n\) on \(X\), with reflected weights \(\log(n-p)x_{n-p}^j/\log n\) on \(Y\). Both are bounded by 1. Then \(K=O((\log n)^{1/8})\), \(s_{\rm initial}\ll n/\log n\), and \(\epsilon\ll\log\log n/\log n\); insert these into the geometric sum of (5). They give \(O(n^{1/4}(\log n)^{-5/32}(\log\log n)^{1/8})\); the extra \(O(\log n(n^{1/8}+\sqrt K))\) and midpoint error are absorbed. For the Hecke rows multiply by \(\log n\) to undo normalization. This proves (2) and the frozen TH-8004 statement. ∎

## Appendix A · TH-8002: exact frozen statement

Source: [`L-goldbach-red-team-a-hecke-moment-shadow`](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/81c933c15be15a8ff8c0decc4e31a00ea194cf40/research/problems/goldbach/routes/theta-reflection/tasks/L-goldbach-red-team-a-hecke-moment-shadow.json). The following is exactly the JSON `statement` field, not a purported Lean proof.

```lean
by
  classical
  exact
    let tau : ℕ → ℤ := fun n => ((Polynomial.X : Polynomial ℤ) *
      (∏ j ∈ Finset.Icc 1 n, (1 - (Polynomial.X : Polynomial ℤ)^j)^24)).coeff n
    let x := fun p : ℕ => (tau p : ℝ)/(2*(p:ℝ)^(11/2:ℝ))
    ∃ N₀ : ℕ, ∀ n ≥ N₀, Even n →
      let P := (Finset.Icc ((n+2)/3) ((2*n)/3)).filter Nat.Prime
      let d := ⌊(Real.log n)^(1/8:ℝ)⌋₊
      ∃ h : ℕ → ℝ, (∀ p, 0 ≤ h p ∧ h p ≤ 3) ∧ (∀ p, p ∉ P → h p = 0) ∧
        (∀ p ∈ P, h p * h (n-p) = 0) ∧
        ∀ a : Fin 30, ∀ k : ℕ, k ≤ 2*d →
          let F := P.filter (fun p => p%30 = a.val)
          (∑ p ∈ F, h p * Real.log p * (x p)^k) = ∑ p ∈ F, Real.log p * (x p)^k
```

## Appendix B · TH-8004: exact frozen statement

Source: [`L-goldbach-red-team-a-hecke-progression-moments`](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/81c933c15be15a8ff8c0decc4e31a00ea194cf40/research/problems/goldbach/routes/theta-reflection/tasks/L-goldbach-red-team-a-hecke-progression-moments.json). The following is exactly the JSON `statement` field, not a purported Lean proof.

```lean
by
  classical
  exact
    let tau : ℕ → ℤ := fun j => ((Polynomial.X : Polynomial ℤ) *
      (∏ k ∈ Finset.Icc 1 j, (1 - (Polynomial.X : Polynomial ℤ)^k)^24)).coeff j
    let prog := fun (l u q r : ℕ) => (Finset.Icc l u).filter (fun p => p%q=r)
    let x := fun p : ℕ => (tau p:ℝ)/(2*(p:ℝ)^(11/2:ℝ))
    ∃ C : ℝ, 0 < C ∧ ∃ N₀ : ℕ, 4 ≤ N₀ ∧ ∀ n ≥ N₀, Even n →
      ∀ E : Finset ℕ, E ⊆ Finset.range (n+1) →
        ∃ U : Finset ℕ, U ⊆ E ∧ (∀ p ∈ U, n-p ∉ U) ∧
          ∀ l u q r : ℕ, l ≤ u → u ≤ n → 0 < q → r < q →
            let A := E ∩ prog l u q r
            let err := |2*((U ∩ prog l u q r).card:ℝ)-(A.card:ℝ)|
            err ≤ C*(n:ℝ)^(1/4:ℝ) ∧
              ((∀ p ∈ E, Nat.Prime p) →
                err ≤ C*(n:ℝ)^(1/4:ℝ)/(Real.log n)^(1/8:ℝ) ∧
                  ∀ j : ℕ, j ≤ 2*⌊(Real.log n)^(1/8:ℝ)⌋₊ →
                    |∑ p ∈ A, (2*(if p ∈ U then (1:ℝ) else 0)-1)*Real.log p*(x p)^j|
                      ≤ C*(n:ℝ)^(1/4:ℝ)*(Real.log n)^(7/8:ℝ))
```

