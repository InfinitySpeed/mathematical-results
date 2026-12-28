import AR.Forget

/-!
# Chi-square distance between the laws of a block seen after a gap
-/

namespace AR

open Finset Real

variable {A : Type*} [Fintype A]

lemma E_sum {ι : Type*} (p : Ker A) (x n) (s : Finset ι) (f : ι → List A → ℝ) :
    E p x n (fun w => ∑ i ∈ s, f i w) = ∑ i ∈ s, E p x n (f i) := by
  simp only [E_eq_sum, mul_sum]
  exact sum_comm

lemma Pr_append (p : Ker A) (x) (u w : List A) :
    Pr p x (u ++ w) = Pr p x u * Pr (shift p u.length) (push u x) w := by
  induction u generalizing p x with
  | nil => simp [Pr, push, shift_zero]
  | cons a u ih =>
    simp only [List.cons_append, Pr, push, List.length_cons, ih, shift_shift, mul_assoc]

/-- Probability that the block following `h` unobserved symbols is `l`. -/
def mu (p : Ker A) (x : ℕ → A) (h : ℕ) (l : List A) : ℝ :=
  E p x h (fun g => Pr (shift p h) (push g x) l)

lemma sum_mu (p : Ker A) (x h m) (φ : List A → ℝ) :
    ∑ w : Fin m → A, mu p x h (List.ofFn w) * φ (List.ofFn w) = fut p x h m φ := by
  have key : fut p x h m φ = E p x h (fun u => ∑ w : Fin m → A,
      Pr (shift p h) (push u x) (List.ofFn w) * φ (List.ofFn w)) := by
    unfold fut
    rw [E_block]
    refine E_congr p x h fun u hu => ?_
    rw [← E_eq_sum]
    refine E_congr _ _ _ fun w _ => ?_
    rw [← hu, List.drop_left]
  rw [key, E_sum]
  refine sum_congr rfl fun w _ => ?_
  unfold mu
  rw [mul_comm, ← E_smul]
  exact E_congr _ _ _ fun u _ => mul_comm _ _

lemma nonempty_of_good {ε : ℝ} {v : ℕ → ℝ} {p : Ker A} (hp : Good ε v p) (x : ℕ → A) :
    Nonempty A := ⟨x 0⟩

lemma mu_pos {ε : ℝ} {v : ℕ → ℝ} {p : Ker A} (hp : Good ε v p) (hε : 0 < ε) [Nonempty A]
    (x h) (l : List A) : 0 < mu p x h l := by
  unfold mu
  rw [E_eq_sum]
  refine sum_pos (fun w _ => mul_pos (Pr_pos (hp.pos' hε) _ _) ?_) univ_nonempty
  exact Pr_pos ((hp.shift h).pos' hε) _ _

lemma sum_mu_one {ε : ℝ} {v : ℕ → ℝ} {p : Ker A} (hp : Good ε v p) (x h m) :
    ∑ w : Fin m → A, mu p x h (List.ofFn w) = 1 := by
  have := sum_mu p x h m (fun _ => (1:ℝ))
  simp only [mul_one] at this
  rw [this, fut, E_const hp]

/-- `(∑ a)³ / (∑ b)² ≤ ∑ a³ / b²`. -/
lemma cube_sum {ι : Type*} {s : Finset ι} (hs : s.Nonempty) {a b : ι → ℝ}
    (ha : ∀ i ∈ s, 0 ≤ a i) (hb : ∀ i ∈ s, 0 < b i) :
    (∑ i ∈ s, a i) ^ 3 / (∑ i ∈ s, b i) ^ 2 ≤ ∑ i ∈ s, a i ^ 3 / b i ^ 2 := by
  set B := ∑ i ∈ s, b i with hB
  have hB0 : 0 < B := sum_pos hb hs
  have h := (convexOn_pow 3).map_sum_le (t := s) (w := fun i => b i / B) (p := fun i => a i / b i)
    (fun i hi => (div_pos (hb i hi) hB0).le) (by rw [← sum_div, ← hB, div_self hB0.ne'])
    (fun i hi => Set.mem_Ici.2 (div_nonneg (ha i hi) (hb i hi).le))
  simp only [smul_eq_mul] at h
  have e1 : ∑ i ∈ s, b i / B * (a i / b i) = (∑ i ∈ s, a i) / B := by
    rw [sum_div]
    refine sum_congr rfl fun i hi => ?_
    have := (hb i hi).ne'; field_simp
  have e2 : ∑ i ∈ s, b i / B * (a i / b i) ^ 3 = (∑ i ∈ s, a i ^ 3 / b i ^ 2) / B := by
    rw [sum_div]
    refine sum_congr rfl fun i hi => ?_
    have := (hb i hi).ne'; field_simp
  rw [e1, e2, div_pow, div_le_iff₀ (pow_pos hB0 3)] at h
  rw [div_le_iff₀ (pow_pos hB0 2)]
  refine h.trans (le_of_eq ?_)
  field_simp

/-- Third moment of the likelihood ratio of the two block laws. -/
lemma mu_cube {ε : ℝ} {v : ℕ → ℝ} {p : Ker A} (hp : Good ε v p) (hε : 0 < ε) [Nonempty A]
    {S₀ : ℝ} (hS₀ : ∀ n, ∑ j ∈ range n, v (0 + j) ^ 2 ≤ S₀) (x y h m) :
    ∑ w : Fin m → A, mu p x h (List.ofFn w) ^ 3 / mu p y h (List.ofFn w) ^ 2 ≤
      exp (9 * S₀ / (2 * ε ^ 2)) := by
  set a : (Fin m → A) → (Fin h → A) → ℝ := fun w g =>
    Pr p x (List.ofFn g) * Pr (shift p h) (push (List.ofFn g) x) (List.ofFn w) with ha
  set b : (Fin m → A) → (Fin h → A) → ℝ := fun w g =>
    Pr p y (List.ofFn g) * Pr (shift p h) (push (List.ofFn g) y) (List.ofFn w) with hb
  have pos : ∀ (z : ℕ → A) (g : Fin h → A) (w : Fin m → A),
      0 < Pr p z (List.ofFn g) * Pr (shift p h) (push (List.ofFn g) z) (List.ofFn w) :=
    fun z g w => mul_pos (Pr_pos (hp.pos' hε) _ _) (Pr_pos ((hp.shift h).pos' hε) _ _)
  have step : ∑ w : Fin m → A, mu p x h (List.ofFn w) ^ 3 / mu p y h (List.ofFn w) ^ 2 ≤
      ∑ w, ∑ g, a w g ^ 3 / b w g ^ 2 := by
    refine sum_le_sum fun w _ => ?_
    have e1 : mu p x h (List.ofFn w) = ∑ g, a w g := by rw [mu, E_eq_sum]
    have e2 : mu p y h (List.ofFn w) = ∑ g, b w g := by rw [mu, E_eq_sum]
    rw [e1, e2]
    exact cube_sum univ_nonempty (fun g _ => (pos x g w).le) fun g _ => pos y g w
  have whole : E p y (h + m) (fun z => (Pr p x z / Pr p y z) ^ 3) =
      ∑ w, ∑ g, a w g ^ 3 / b w g ^ 2 := by
    rw [E_block, E_eq_sum, sum_comm]
    refine sum_congr rfl fun g _ => ?_
    rw [E_eq_sum, mul_sum]
    refine sum_congr rfl fun w _ => ?_
    simp only [Pr_append, List.length_ofFn, ha, hb]
    have h1 := (Pr_pos (hp.pos' hε) y (List.ofFn g)).ne'
    have h2 := (Pr_pos ((hp.shift h).pos' hε) (push (List.ofFn g) y) (List.ofFn w)).ne'
    field_simp
  refine step.trans (whole ▸ (ratio_moment hε hp 3 0 (h + m) (agree_zero x y)).trans ?_)
  refine exp_le_exp.2 ?_
  have e : ((3:ℕ):ℝ) ^ 2 * (∑ j ∈ range (h + m), v (0 + j) ^ 2) / (2 * ε ^ 2)
      = 9 * (∑ j ∈ range (h + m), v (0 + j) ^ 2) / (2 * ε ^ 2) := by
    push_cast; ring
  rw [e]
  exact div_le_div_of_nonneg_right (by linarith [hS₀ (h + m)]) (by positivity)

/-- **Lemma 3.** The chi-square distance between the two block laws is small. -/
lemma chi_le {ε : ℝ} {v : ℕ → ℝ} {p : Ker A} (hp : Good ε v p) (hε : 0 < ε) [Nonempty A]
    {S₀ d : ℝ} (hS₀ : ∀ n, ∑ j ∈ range n, v (0 + j) ^ 2 ≤ S₀) (x y h m)
    (hd : ∀ φ : List A → ℝ, Unit01 φ → fut p x h m φ - fut p y h m φ ≤ d) :
    ∑ w : Fin m → A, mu p x h (List.ofFn w) ^ 2 / mu p y h (List.ofFn w) - 1 ≤
      sqrt (d * exp (9 * S₀ / (2 * ε ^ 2))) := by
  set P : (Fin m → A) → ℝ := fun w => mu p x h (List.ofFn w) with hPd
  set Q : (Fin m → A) → ℝ := fun w => mu p y h (List.ofFn w) with hQd
  have hP : ∀ w, 0 < P w := fun w => mu_pos hp hε x h _
  have hQ : ∀ w, 0 < Q w := fun w => mu_pos hp hε y h _
  have sP : ∑ w, P w = 1 := sum_mu_one hp x h m
  set L : (Fin m → A) → ℝ := fun w => P w / Q w with hL
  set M : (Fin m → A) → ℝ := fun w => max (L w - 1) 0 with hM
  have hL0 : ∀ w, 0 ≤ L w := fun w => (div_pos (hP w) (hQ w)).le
  have hM0 : ∀ w, 0 ≤ M w := fun w => le_max_right _ _
  have h1 : ∑ w, P w ^ 2 / Q w - 1 ≤ ∑ w, Q w * M w * L w := by
    have e : ∑ w, P w ^ 2 / Q w - 1 = ∑ w, Q w * (L w - 1) * L w := by
      have : ∑ w, Q w * (L w - 1) * L w = ∑ w, (P w ^ 2 / Q w - P w) := by
        refine sum_congr rfl fun w _ => ?_
        have := (hQ w).ne'; simp only [hL]; field_simp
      rw [this, sum_sub_distrib, sP]
    rw [e]
    refine sum_le_sum fun w _ => ?_
    exact mul_le_mul_of_nonneg_right
      (mul_le_mul_of_nonneg_left (le_max_left _ _) (hQ w).le) (hL0 w)
  have h2 : (∑ w, Q w * M w * L w) ^ 2 ≤ (∑ w, Q w * M w) * (∑ w, Q w * M w * L w ^ 2) := by
    refine sum_sq_le_sum_mul_sum_of_sq_le_mul univ
      (fun w _ => mul_nonneg (hQ w).le (hM0 w))
      (fun w _ => mul_nonneg (mul_nonneg (hQ w).le (hM0 w)) (sq_nonneg _))
      (fun w _ => le_of_eq (by ring))
  have h3 : ∑ w, Q w * M w ≤ d := by
    set φ : List A → ℝ := fun l => if mu p y h l < mu p x h l then 1 else 0 with hφ
    have hφ1 : Unit01 φ := fun l => by
      simp only [hφ]; split <;> constructor <;> norm_num
    have e : ∑ w, Q w * M w = fut p x h m φ - fut p y h m φ := by
      rw [← sum_mu, ← sum_mu, ← sum_sub_distrib]
      refine sum_congr rfl fun w _ => ?_
      have hq := (hQ w).ne'
      have eL : L w - 1 = (P w - Q w) / Q w := by simp only [hL]; field_simp
      show Q w * max (L w - 1) 0 = P w * φ (List.ofFn w) - Q w * φ (List.ofFn w)
      simp only [hφ]
      by_cases hc : mu p y h (List.ofFn w) < mu p x h (List.ofFn w)
      · have hc' : Q w < P w := hc
        rw [ite_eq_left hc, max_eq_left, eL]
        · field_simp
        · rw [eL]; exact (div_pos (by linarith) (hQ w)).le
      · have hc' : P w ≤ Q w := not_lt.1 hc
        rw [ite_eq_right hc, max_eq_right]
        · ring
        · rw [eL]; exact div_nonpos_of_nonpos_of_nonneg (by linarith) (hQ w).le
    rw [e]
    exact hd φ hφ1
  have h4 : ∑ w, Q w * M w * L w ^ 2 ≤ exp (9 * S₀ / (2 * ε ^ 2)) := by
    refine (sum_le_sum fun w _ => ?_).trans (mu_cube hp hε hS₀ x y h m)
    have hML : M w ≤ L w := max_le (by linarith) (hL0 w)
    have e : mu p x h (List.ofFn w) ^ 3 / mu p y h (List.ofFn w) ^ 2 = Q w * L w * L w ^ 2 := by
      show P w ^ 3 / Q w ^ 2 = Q w * L w * L w ^ 2
      have := (hQ w).ne'; simp only [hL]; field_simp
    rw [e]
    exact mul_le_mul_of_nonneg_right (mul_le_mul_of_nonneg_left hML (hQ w).le) (sq_nonneg _)
  have h5 : 0 ≤ ∑ w, Q w * M w := sum_nonneg fun w _ => mul_nonneg (hQ w).le (hM0 w)
  have h6 : 0 ≤ ∑ w, Q w * M w * L w ^ 2 :=
    sum_nonneg fun w _ => mul_nonneg (mul_nonneg (hQ w).le (hM0 w)) (sq_nonneg _)
  refine h1.trans (le_sqrt_of_sq_le (h2.trans ?_))
  exact mul_le_mul h3 h4 h6 (h5.trans h3)

/-- Difference of two means through the chi-square distance. -/
lemma mean_diff {U : Type*} [Fintype U] {P Q g : U → ℝ} (hQ : ∀ u, 0 < Q u)
    (sP : ∑ u, P u = 1) (sQ : ∑ u, Q u = 1) {χ V : ℝ} (hχ : ∑ u, P u ^ 2 / Q u - 1 ≤ χ)
    (hV : ∑ u, Q u * (g u - ∑ u', Q u' * g u') ^ 2 ≤ V) :
    |∑ u, P u * g u - ∑ u, Q u * g u| ≤ sqrt (χ * V) := by
  set m := ∑ u', Q u' * g u' with hm
  have e1 : ∑ u, P u * g u - m = ∑ u, (P u - Q u) * (g u - m) := by
    have : ∑ u, (P u - Q u) * (g u - m)
        = ∑ u, P u * g u - (∑ u, P u) * m - ∑ u, Q u * g u + (∑ u, Q u) * m := by
      rw [sum_mul, sum_mul, ← sum_sub_distrib, ← sum_sub_distrib, ← sum_add_distrib]
      exact sum_congr rfl fun u _ => by ring
    rw [this, sP, sQ, ← hm]; ring
  have hchi : ∑ u, (P u - Q u) ^ 2 / Q u = ∑ u, P u ^ 2 / Q u - 1 := by
    have : ∑ u, (P u - Q u) ^ 2 / Q u = ∑ u, P u ^ 2 / Q u - 2 * ∑ u, P u + ∑ u, Q u := by
      rw [mul_sum, ← sum_sub_distrib, ← sum_add_distrib]
      refine sum_congr rfl fun u _ => ?_
      have := (hQ u).ne'; field_simp; ring
    rw [this, sP, sQ]; ring
  have h0 : 0 ≤ ∑ u, (P u - Q u) ^ 2 / Q u :=
    sum_nonneg fun u _ => div_nonneg (sq_nonneg _) (hQ u).le
  have cs : (∑ u, (P u - Q u) * (g u - m)) ^ 2 ≤
      (∑ u, (P u - Q u) ^ 2 / Q u) * (∑ u, Q u * (g u - m) ^ 2) := by
    refine sum_sq_le_sum_mul_sum_of_sq_le_mul univ
      (fun u _ => div_nonneg (sq_nonneg _) (hQ u).le)
      (fun u _ => mul_nonneg (hQ u).le (sq_nonneg _)) (fun u _ => le_of_eq ?_)
    have := (hQ u).ne'; field_simp
  rw [e1]
  refine abs_le_sqrt (cs.trans ?_)
  exact mul_le_mul (hchi ▸ hχ) hV
    (sum_nonneg fun u _ => mul_nonneg (hQ u).le (sq_nonneg _)) (h0.trans (hchi ▸ hχ))

/-- A sub-Gaussian Laplace transform controls the variance. -/
lemma var_of_mgf {U : Type*} [Fintype U] {Q g : U → ℝ} (hQ : ∀ u, 0 ≤ Q u)
    (sQ : ∑ u, Q u = 1) {σ : ℝ} (hσ : 0 ≤ σ)
    (hmgf : ∀ t : ℝ, ∑ u, Q u * exp (t * (g u - ∑ u', Q u' * g u')) ≤ exp (σ * t ^ 2 / 2)) :
    ∑ u, Q u * (g u - ∑ u', Q u' * g u') ^ 2 ≤ σ := by
  set m := ∑ u', Q u' * g u' with hm
  set V := ∑ u, Q u * (g u - m) ^ 2 with hVd
  by_contra hcon
  push Not at hcon
  have key : ∀ t : ℝ, 0 < t → σ * t ^ 2 / 2 ≤ 1 → V ≤ σ + σ ^ 2 * t ^ 2 / 2 := by
    intro t ht hsmall
    have low : 1 + t ^ 2 * V / 2 ≤ exp (σ * t ^ 2 / 2) := by
      have h1 := hmgf t
      have h2 := hmgf (-t)
      rw [neg_sq] at h2
      have h3 : ∑ u, Q u * (1 + t ^ 2 * (g u - m) ^ 2 / 2) ≤
          ∑ u, (Q u * exp (t * (g u - m)) + Q u * exp (-t * (g u - m))) / 2 := by
        refine sum_le_sum fun u _ => ?_
        have c : 1 + (t * (g u - m)) ^ 2 / 2 ≤ cosh (t * (g u - m)) := by
          have s := sinh_sq (t * (g u - m) / 2)
          have c2 := cosh_two_mul (t * (g u - m) / 2)
          rw [show 2 * (t * (g u - m) / 2) = t * (g u - m) by ring] at c2
          have s2 : |t * (g u - m) / 2| ≤ |sinh (t * (g u - m) / 2)| := by
            rw [abs_sinh]; exact self_le_sinh_iff.2 (abs_nonneg _)
          have s3 := sq_le_sq.2 s2
          rw [c2, cosh_sq]
          nlinarith
        rw [cosh_eq, ← neg_mul] at c
        have := mul_le_mul_of_nonneg_left c (hQ u)
        rw [mul_pow] at this
        linarith
      have h4 : ∑ u, Q u * (1 + t ^ 2 * (g u - m) ^ 2 / 2) = 1 + t ^ 2 * V / 2 := by
        have : ∑ u, Q u * (1 + t ^ 2 * (g u - m) ^ 2 / 2)
            = ∑ u, (Q u + t ^ 2 * (Q u * (g u - m) ^ 2) / 2) :=
          sum_congr rfl fun u _ => by ring
        rw [this, sum_add_distrib, sQ, ← sum_div, ← mul_sum, ← hVd]
      rw [h4, ← sum_div, sum_add_distrib] at h3
      linarith
    have z0 : 0 ≤ σ * t ^ 2 / 2 := by positivity
    have up := abs_exp_sub_one_sub_id_le (x := σ * t ^ 2 / 2) (by rwa [abs_of_nonneg z0])
    have up' := (le_abs_self _).trans up
    have : t ^ 2 * V / 2 ≤ t ^ 2 * (σ + σ ^ 2 * t ^ 2 / 2) / 2 := by nlinarith
    have t2 : 0 < t ^ 2 := pow_pos ht 2
    nlinarith
  set t := min (1 / (σ + 1)) (sqrt (V - σ) / (σ + 1)) with ht
  have s1 : 0 < σ + 1 := by linarith
  have ht0 : 0 < t :=
    lt_min (div_pos one_pos s1) (div_pos (sqrt_pos.2 (by linarith)) s1)
  have a1 : t * (σ + 1) ≤ 1 := (le_div_iff₀ s1).1 (min_le_left _ _)
  have a2 : t * (σ + 1) ≤ sqrt (V - σ) := (le_div_iff₀ s1).1 (min_le_right _ _)
  have b1 : (t * (σ + 1)) ^ 2 ≤ 1 := by
    have := mul_nonneg ht0.le s1.le
    nlinarith
  have b2 : (t * (σ + 1)) ^ 2 ≤ V - σ := by
    have h := pow_le_pow_left₀ (mul_nonneg ht0.le s1.le) a2 2
    rwa [sq_sqrt (by linarith)] at h
  have c1 : σ * t ^ 2 ≤ (t * (σ + 1)) ^ 2 := by
    have := mul_le_mul_of_nonneg_right (show σ ≤ (σ+1)^2 by nlinarith) (sq_nonneg t)
    linarith
  have c2 : σ ^ 2 * t ^ 2 ≤ (t * (σ + 1)) ^ 2 := by
    have := mul_le_mul_of_nonneg_right (show σ^2 ≤ (σ+1)^2 by nlinarith) (sq_nonneg t)
    linarith
  have := key t ht0 (by linarith)
  linarith

end AR
