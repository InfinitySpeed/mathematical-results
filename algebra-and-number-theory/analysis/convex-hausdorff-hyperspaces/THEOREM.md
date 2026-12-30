# Sharp universal lower bounds for convex Hausdorff hyperspaces

## Statement

Let C be a nonempty closed convex subset of a real Banach space, whose affine span is infinite-dimensional. Write H(C) for the nonempty bounded closed convex subsets of C, and K(C) for its nonempty norm-compact convex subsets, both with the Hausdorff metric. For a metric space M, write Λ(M) for its absolute Lipschitz retract constant (∞ when no finite constant exists).

**Theorem 1.**
```
Λ(H(C)), Λ(K(C)) ≥ √(8e).
```
The constant is sharp as a universal lower bound: Kovalev's Theorem 1.2 attains it for H(C) in every real Hilbert space with infinite affine dimension. In a compact infinite-affine-dimensional convex subset of Hilbert space, H(C)=K(C), giving sharpness also for K.

In particular, this proves the inequality Λ(H(X))≥2 asked by Przesławski and Yost (1995), and restated as Question (a) by Kovalev, with the strictly stronger, optimal universal constant √(8e).

**Theorem 2.** Let Y be the closed linear span of C−c₀, for any c₀∈C. If the sequence space ℓ_q is finitely representable in Y* for some 1<q<∞, then
```
Λ(H(C)), Λ(K(C)) ≥ κ_q := 2(qe)^(1/q).
```
Consequently, if Y* has no nontrivial Rademacher type, then Λ(H(C))=2e, and Λ(K(C))≥2e.

Theorem 1 is the q=2 case of Theorem 2 by Dvoretzky's theorem.

## Proof

### Extension and the tree test

Absolute L-Lipschitz retracts are absolute L-Lipschitz extensors for 1-Lipschitz maps: embed the target isometrically by the Kuratowski construction into an ℓ∞ space, extend the scalar coordinates by the McShane formula, and compose with the L-Lipschitz retraction. This applies to maps on any finite subset of a finite tree.

We use the necessary inequality in Kovalev's Proposition 3.1, and give the brief proof to cover compact hyperspaces without any reflexivity assumptions. Take a rooted finite weighted tree with prescribed nonempty convex sets at its leaves, including a distinguished root leaf o. Let φ_j be a continuous real linear functional at each other leaf, and let p_o belong to the prescribed root set. If F extends with Lipschitz constant L, choose points p_v along the oriented tree away from o, with p_v∈F(v) and

  ||p_v−p_parent|| ≤ L ℓ_a + η

for every edge a, using the Hausdorff bound and an arbitrarily small η>0. Define Φ_a as the sum of φ_j over leaves j beyond a. Telescoping and then taking η↓0 show

  Σ_j inf_{x∈F(j)} φ_j(x−p_o) ≤ L Σ_a ℓ_a ||Φ_a||.       (1)

Only finite sums and approximate nearest points are used.

### Euclidean or ℓ_p correction vectors

Fix q>1; write p=q/(q−1) and κ=κ_q. Use Kovalev's finite tree from §5: a full b-ary tree with height m≥2 and unit edge lengths, and an additional root stem of length m. Here b is any integer at least m^p. Index leaves j=(j₁,…,j_m), so if the largest differing coordinate of i,j is s, their distance is 2s; their distance from o is 2m. Let D=(m−1)b, with coordinates (r,k), 2≤r≤m, 1≤k≤b.

Define t_r=(r−1)^(−q) for r=2,…,m and t_(m+1)=0. Put w_r=(t_r−t_(r+1))^(1/q). For any vector u∈ℝ^D, define

  S_(j,k)(u)=Σ_{r=k}^m w_r u_(r,j_r),   A_k=κ log(m/(k−1)),   2≤k≤m.

The constraints at leaf j are S_(j,k)(u)≥A_k for each k. For 2≤s≤m define the increasing function P_s:[0,∞)→[0,∞) by

  P_s(t)=κ s^q t/(q e)          if t≤e/s^q,
  P_s(t)=(κ/q) log(s^q t)      if t≥e/s^q.

The two branches agree at the boundary. Define the correction vector v_(j,s) by

  (v_(j,s))_(r,j_r) = [P_s(t_r)−P_s(t_(r+1))]/w_r,

all other entries zero. The correction is nonnegative, and S_(j,k)(v_(j,s))=P_s(t_k)>0.

By Hölder's inequality on each interval [t_(r+1),t_r],

  ||v_(j,s)||_p^p ≤ ∫_0^1 |P_s′(t)|^p dt ≤ ∫_0^∞ |P_s′(t)|^p dt
                  = (κ/q)^p q s^p e^(1−p) = (2s)^p.     (2)

The last identity follows by integrating the constant derivative below e/s^q and the derivative κ/(qt) above that value, using p=q/(q−1). Thus ||v_(j,s)||_p≤2s.

Suppose u is coordinatewise nonnegative and satisfies leaf i's constraints. If the largest differing coordinate of i,j is s≥2, their common suffix above s supplies at least A_(s+1)=κ log(m/s); use A_(m+1)=0 if s=m. For k≤s, the remaining shortfall is at most κ log(s/(k−1)), which is bounded above by P_s(t_k). Indeed for z=s^q t_k≥1, the inequality log z≤z/e gives the bound on the linear branch, and the log branch is equality. For k>s the constraints are shared. Therefore u+v_(j,s) satisfies all j constraints. If s=1 the constraints are identical. A nonnegative unconstrained root vector can similarly be corrected using v_(j,m).

### Quotient lifts and a bounded common host

Finite representability means that for every D and every ε>0 there exist functionals ψ_1,…,ψ_D∈Y* giving

  (1−ε)||a||_q ≤ ||Σ_i a_i ψ_i|| ≤ (1+ε)||a||_q.

Set T:Y→ℓ_p^D, T(y)=(ψ_i(y)). The displayed lower bound on T* makes T surjective (otherwise a nonzero functional annihilates its finite-dimensional range). By duality, the quotient norm of u∈ℓ_p^D is at most ||u||_p/(1−ε). Thus for a fixed c>1/(1−ε), each correction vector v_(j,s) has an individual lift z_(j,s) with Tz_(j,s)=v_(j,s) and ||z_(j,s)||≤c||v_(j,s)||_p.

These finitely many lifts can be chosen in the algebraic span W₀ of C−c₀. Indeed T(W₀)=ℝ^D by density and finite dimensionality, so choose a linear right inverse into W₀ and use it to correct the residuals of arbitrarily close approximants to almost minimal representatives. The strict slack in c permits this correction. No single almost-isometric linear section is required.

For every (j,s), choose N_(j,s)>1+max_k A_k/P_s(t_k). Form the compact convex zonotope

  Q = Σ_(j,s) [0,N_(j,s) z_(j,s)].

The quotient image TQ is coordinatewise nonnegative. Prescribe F_o=Q and, for each leaf j,

  F_j = {y∈Q : S_(j,k)(Ty)≥A_k for all 2≤k≤m}.

Each F_j is compact, convex and nonempty, since a sufficiently large multiple of z_(j,m) in Q meets every threshold.

If y∈F_i, choose one zonotope representation and look at the coefficient λ of z_(j,s), where s≥2 is the largest differing coordinate. If λ≤N_(j,s)−1, add z_(j,s): the new point remains in Q, and the correction argument yields membership in F_j. The displacement is at most 2cs. If λ>N_(j,s)−1, then coordinatewise

  Ty ≥ (N_(j,s)−1)v_(j,s),

so every j threshold already holds. The same argument starting in Q works with s=m. By symmetry we obtain d_H(F_i,F_j)≤2cs and d_H(F_o,F_j)≤2cm. Hence the prescription is 1-Lipschitz on the tree with all edge lengths scaled by c.

The finite lifts are contained in the span of finitely many differences of points of C. Choose a simplex within C spanning that finite-dimensional space affinely (or a finite-dimensional larger span containing the lifts). A sufficiently small translated homothetic copy of Q lies in its relative interior. Apply this homothety to all prescribed sets: all Hausdorff bounds and functional differences below scale by the same positive factor. In particular the entire data set can be chosen inside K(C). The notation in the next step refers to the unscaled sets and root point 0, with homothety factors cancelled in (1).

### Quantitative tree obstruction

Put φ_j=T*(Σ_(r=2)^m w_r e_(r,j_r)). For every y∈F_j, φ_j(y)≥κ log m. Thus the numerator of (1) is at least b^m κ log m.

For an edge at level r≥2 (using Kovalev's indexing), there are b^(r−1) descendants and the average of their Euclidean-coordinate dual vectors has fixed common coordinates in groups r,…,m, of ℓ_q norm t_r^(1/q)=1/(r−1). In groups below r, each coordinate is averaged uniformly across b choices, of total ℓ_q norm at most b^(−1/p). The average's norm is therefore at most 1/(r−1)+b^(−1/p). At a leaf edge it is at most 1. At the long root stem it is b^(−1/p), because all coordinates average uniformly. The sum of descendant multiplicities over edges at each level is b^m. Multiplying by the edge lengths and the adjoint upper bound, the denominator of (1) is at most

  c(1+ε)b^m [H_(m−1)+1+2m b^(−1/p)]
  ≤ c(1+ε)b^m [H_(m−1)+3],                           (3)

where H_r is the r-th harmonic number and b≥m^p. This is the ℓ_q counterpart of Kovalev's equation (5.13); summing level-by-level gives (3) directly.

Equations (1)–(3) imply

  L ≥ κ log m / [c(1+ε)(H_(m−1)+3)].

Fix m, let ε↓0 and choose c↓1, then let m→∞. We obtain L≥κ_q for H(C) and K(C).

### Consequences

For q=2, Dvoretzky supplies finite representability in the infinite-dimensional dual Y*, giving √(8e). Kovalev's sharp Hilbert upper bound proves sharpness.

If Y* has no nontrivial Rademacher type, the Maurey–Pisier theorem supplies finite representability of ℓ₁ in Y*. For every fixed 1<q≤2, ℓ_q is finitely representable in ℓ₁: independent symmetric q-stable variables give an isometric finite-dimensional embedding, up to normalization, into L₁, and finite simple-function approximations embed the image with arbitrarily small distortion into finite ℓ₁ spaces. Finite representability composes. Let q↓1 in Theorem 2 to obtain Λ(H(C)),Λ(K(C))≥2e. The universal H upper bound 2e is Kovalev's Theorem 1.1. No universal K upper bound 2e is claimed.

## References and scope

- L. V. Kovalev, *Sharp Lipschitz retraction constants for hyperspaces of convex sets*, arXiv:2612.09350v1, https://arxiv.org/abs/2612.09350. Proposition 3.1, §5.2, equation (5.13), Theorems 1.1–1.2. The finite tree and Hilbert correction method are credited to this paper; the new step is the individual dual quotient lifts with a common bounded positive zonotope, permitting arbitrary Banach spaces without a complemented Euclidean section.
- K. Przesławski, D. Yost, *Lipschitz retracts, selectors, and extensions*, Michigan Math. J. 42(3) (1995), 555–571. Proposition 11 and the original question.
- A. Dvoretzky, *Some results on convex bodies and Banach spaces*, in Proc. International Symposium on Linear Spaces, Jerusalem (1961), 123–160.
- B. Maurey, G. Pisier, *Séries de variables aléatoires vectorielles indépendantes et propriétés géométriques des espaces de Banach*, Studia Math. 58 (1976), 45–90. https://doi.org/10.4064/sm-58-1-45-90.
- J. Bretagnolle, D. Dacunha-Castelle, J.-L. Krivine, *Lois stables et espaces Lp*, Ann. IHP B 2(3) (1966), 231–259. https://www.numdam.org/item/?id=AIHPB_1966__2_3_231_0.

This result does not determine individual constants for arbitrary Banach spaces, exact finite-dimensional Euclidean constants, or the compact hyperspace constant of ℓ₂. No peer review, formal verification, or absolute priority claim is made.

