import AR.Basic

/-!
# Comparing the chains started from two histories
-/

namespace AR

open Finset Real

variable {A : Type*} [Fintype A]

/-- Convexity bound for the exponential on a symmetric interval. -/
lemma exp_le_chord {c z m : ℝ} (hc : 0 < c) (h1 : -c ≤ z) (h2 : z ≤ c) :
    exp (m * z) ≤ cosh (m * c) + z / c * sinh (m * c) := by
  have ha : 0 ≤ (c - z) / (2 * c) := div_nonneg (by linarith) (by linarith)
  have hb : 0 ≤ (c + z) / (2 * c) := div_nonneg (by linarith) (by linarith)
  have hab : (c - z) / (2 * c) + (c + z) / (2 * c) = 1 := by field_simp; ring
  have h := convexOn_exp.2 (Set.mem_univ (-(m * c))) (Set.mem_univ (m * c)) ha hb hab
  simp only [smul_eq_mul] at h
  have e1 : (c - z) / (2 * c) * -(m * c) + (c + z) / (2 * c) * (m * c) = m * z := by
    field_simp; ring
  rw [e1] at h
  refine h.trans (le_of_eq ?_)
  rw [cosh_eq, sinh_eq]; field_simp; ring

/-- One symbol: moments of the likelihood ratio of two laws that are `d`-close. -/
lemma one_step {ε d : ℝ} (hε : 0 < ε) {q r : A → ℝ} (hq : ∀ a, ε ≤ q a) (hr : ∀ a, ε ≤ r a)
    (sq : ∑ a, q a = 1) (sr : ∑ a, r a = 1) (hd : ∀ a, |r a - q a| ≤ d) (m : ℕ) :
    ∑ a, q a * (r a / q a) ^ m ≤ exp ((m : ℝ) ^ 2 * d ^ 2 / (2 * ε ^ 2)) := by
  have hq0 : ∀ a, 0 < q a := fun a => hε.trans_le (hq a)
  have hr0 : ∀ a, 0 < r a := fun a => hε.trans_le (hr a)
  by_cases hd0 : d ≤ 0
  · have : ∀ a, r a = q a := fun a => by
      have := (abs_nonneg _).trans (hd a)
      have h0 : d = 0 := le_antisymm hd0 this
      have := hd a
      rw [h0, abs_nonpos_iff, sub_eq_zero] at this
      exact this
    have h1 : ∑ a, q a * (r a / q a) ^ m = 1 := by
      rw [← sq]; refine sum_congr rfl fun a _ => ?_
      rw [this a, div_self (hq0 a).ne', one_pow, mul_one]
    rw [h1]; exact one_le_exp (by positivity)
  push Not at hd0
  set c := d / ε with hc_def
  have hc : 0 < c := div_pos hd0 hε
  set Z : A → ℝ := fun a => log (r a / q a) with hZ
  have hexpZ : ∀ a, exp (Z a) = r a / q a := fun a => exp_log (div_pos (hr0 a) (hq0 a))
  have key : ∀ s t : ℝ, ε ≤ s → ε ≤ t → |t - s| ≤ d → log (t / s) ≤ c := by
    intro s t hs ht hst
    have hs0 := hε.trans_le hs
    have ht0 := hε.trans_le ht
    refine (log_le_sub_one_of_pos (div_pos ht0 hs0)).trans ?_
    have : t / s - 1 = (t - s) / s := by field_simp
    rw [this]
    exact div_le_div₀ hd0.le ((le_abs_self _).trans hst) hε hs
  have hZu : ∀ a, Z a ≤ c := fun a => key _ _ (hq a) (hr a) (hd a)
  have hZl : ∀ a, -c ≤ Z a := fun a => by
    have := key _ _ (hr a) (hq a) (by rw [abs_sub_comm]; exact hd a)
    have hinv : log (q a / r a) = -Z a := by
      rw [hZ]; simp only []; rw [← log_inv, inv_div]
    linarith [hinv ▸ this]
  have hmean : ∑ a, q a * Z a ≤ 0 := by
    have h1 : ∀ a, q a * Z a ≤ r a - q a := fun a => by
      have h2 := add_one_le_exp (Z a)
      rw [hexpZ] at h2
      have h3 : Z a ≤ r a / q a - 1 := by linarith
      have h4 := mul_le_mul_of_nonneg_left h3 (hq0 a).le
      have h5 : q a * (r a / q a - 1) = r a - q a := by
        have := (hq0 a).ne'; field_simp
      linarith
    refine (sum_le_sum fun a _ => h1 a).trans ?_
    rw [sum_sub_distrib, sr, sq, sub_self]
  have hbound : ∀ a, q a * (r a / q a) ^ m ≤
      q a * cosh ((m : ℝ) * c) + (q a * Z a) * (sinh ((m : ℝ) * c) / c) := by
    intro a
    have h := exp_le_chord (m := (m : ℝ)) hc (hZl a) (hZu a)
    rw [exp_nat_mul, hexpZ] at h
    refine (mul_le_mul_of_nonneg_left h (hq0 a).le).trans (le_of_eq ?_)
    ring
  refine (sum_le_sum fun a _ => hbound a).trans ?_
  rw [sum_add_distrib, ← sum_mul, ← sum_mul, sq, one_mul]
  have hs : 0 ≤ sinh ((m : ℝ) * c) / c :=
    div_nonneg (sinh_nonneg_iff.2 (by positivity)) hc.le
  have h2 := mul_nonpos_of_nonpos_of_nonneg hmean hs
  refine (by linarith : _ ≤ cosh ((m : ℝ) * c)).trans ((cosh_le_exp_half_sq _).trans (le_of_eq ?_))
  congr 1
  rw [hc_def]; field_simp

/-- **Lemma 1.** Moments of the likelihood ratio between two futures. -/
lemma ratio_moment {ε : ℝ} (hε : 0 < ε) {v : ℕ → ℝ} {p : Ker A} (hp : Good ε v p)
    (m h n : ℕ) {x y : ℕ → A} (hxy : Agree h x y) :
    E p y n (fun w => (Pr p x w / Pr p y w) ^ m) ≤
      exp ((m : ℝ) ^ 2 * (∑ j ∈ range n, v (h + j) ^ 2) / (2 * ε ^ 2)) := by
  induction n generalizing p h x y with
  | zero => simp [E, Pr]
  | succ n ih =>
    set K := exp ((m : ℝ) ^ 2 * (∑ j ∈ range n, v (h + 1 + j) ^ 2) / (2 * ε ^ 2)) with hK
    have step : ∀ a, p 0 y a * E (shift p 1) (cons a y) n
          (fun w => (Pr p x (a :: w) / Pr p y (a :: w)) ^ m) ≤
        (p 0 y a * (p 0 x a / p 0 y a) ^ m) * K := by
      intro a
      have hsplit : (fun w => (Pr p x (a :: w) / Pr p y (a :: w)) ^ m) =
          fun w => (p 0 x a / p 0 y a) ^ m *
            (Pr (shift p 1) (cons a x) w / Pr (shift p 1) (cons a y) w) ^ m := by
        funext w; simp only [Pr]; rw [mul_div_mul_comm, mul_pow]
      rw [hsplit, E_smul, ← mul_assoc]
      refine mul_le_mul_of_nonneg_left (ih (hp.shift 1) (h + 1) (hxy.cons a)) ?_
      have h1 := hε.trans_le (hp.pos 0 y a)
      have h2 := hε.trans_le (hp.pos 0 x a)
      positivity
    refine (sum_le_sum fun a _ => step a).trans ?_
    rw [← sum_mul]
    have h1 := one_step (A := A) hε (q := p 0 y) (r := p 0 x) (d := v h)
      (hp.pos 0 y) (hp.pos 0 x) (hp.sum 0 y) (hp.sum 0 x)
      (fun a => hp.var 0 h x y hxy a) m
    refine (mul_le_mul_of_nonneg_right h1 (exp_nonneg _)).trans (le_of_eq ?_)
    rw [← exp_add, sum_range_succ']
    congr 1
    have : ∑ j ∈ range n, v (h + (j + 1)) ^ 2 = ∑ j ∈ range n, v (h + 1 + j) ^ 2 :=
      sum_congr rfl fun j _ => by rw [show h + (j + 1) = h + 1 + j by omega]
    rw [this, add_zero]
    ring

/-- The overlap of two positive laws is large when the second moment of the ratio is small. -/
lemma overlap_ge {U : Type*} [Fintype U] {P Q : U → ℝ} (hP : ∀ u, 0 < P u) (hQ : ∀ u, 0 < Q u)
    (sP : ∑ u, P u = 1) {M : ℝ} (hM : ∑ u, Q u * (P u / Q u) ^ 2 ≤ M) :
    1 / (M + 1) ≤ ∑ u, min (P u) (Q u) := by
  have hsum : ∀ u, 0 < P u + Q u := fun u => add_pos (hP u) (hQ u)
  have hCS := sum_sq_le_sum_mul_sum_of_sq_le_mul univ (r := P)
    (f := fun u => P u * Q u / (P u + Q u)) (g := fun u => P u * (P u + Q u) / Q u)
    (fun u _ => (div_pos (mul_pos (hP u) (hQ u)) (hsum u)).le)
    (fun u _ => (div_pos (mul_pos (hP u) (hsum u)) (hQ u)).le)
    (fun u _ => le_of_eq (by
      have := (hsum u).ne'; have := (hQ u).ne'; field_simp))
  rw [sP, one_pow] at hCS
  have hg : ∑ u, P u * (P u + Q u) / Q u = ∑ u, Q u * (P u / Q u) ^ 2 + 1 := by
    rw [← sP, ← sum_add_distrib]
    refine sum_congr rfl fun u _ => ?_
    have := (hQ u).ne'; field_simp
  have hf : ∑ u, P u * Q u / (P u + Q u) ≤ ∑ u, min (P u) (Q u) := by
    refine sum_le_sum fun u _ => le_min ?_ ?_
    · rw [div_le_iff₀ (hsum u)]; nlinarith [hP u, hQ u]
    · rw [div_le_iff₀ (hsum u)]; nlinarith [hP u, hQ u]
  have hf0 : 0 ≤ ∑ u, P u * Q u / (P u + Q u) :=
    sum_nonneg fun u _ => (div_pos (mul_pos (hP u) (hQ u)) (hsum u)).le
  have h0 : 0 ≤ ∑ u, Q u * (P u / Q u) ^ 2 :=
    sum_nonneg fun u _ => mul_nonneg (hQ u).le (sq_nonneg _)
  have h1 : 1 ≤ (∑ u, P u * Q u / (P u + Q u)) * (M + 1) := by
    refine hCS.trans (mul_le_mul_of_nonneg_left ?_ hf0)
    rw [hg]; linarith
  have hM0 : 0 < M + 1 := by linarith
  rw [div_le_iff₀ hM0]
  exact h1.trans (mul_le_mul_of_nonneg_right hf hM0.le)

/-- Tail of the sum of squared variations for a power law. -/
lemma tail_sum {γ : ℝ} (hγ : 0 < γ) (h n : ℕ) :
    ∑ j ∈ range n, ((h + j : ℕ) + 1 : ℝ) ^ (-(1 + 2 * γ)) ≤
      (1 + 1 / (2 * γ)) * ((h : ℝ) + 1) ^ (-(2 * γ)) := by
  have diff : ∀ k : ℝ, 0 < k →
      (k + 1) ^ (-(1 + 2 * γ)) ≤ (k ^ (-(2 * γ)) - (k + 1) ^ (-(2 * γ))) / (2 * γ) := by
    intro k hk
    rw [le_div_iff₀ (by positivity)]
    have hk1 : 0 < k + 1 := by linarith
    have hb := one_add_mul_self_le_rpow_one_add (s := 1 / k)
      (le_of_lt (lt_trans (by norm_num) (one_div_pos.2 hk))) (p := 1 + 2 * γ) (by linarith)
    have e1 : 1 + 1 / k = (k + 1) / k := by field_simp
    rw [e1, div_rpow hk1.le hk.le, le_div_iff₀ (rpow_pos_of_pos hk _)] at hb
    have e2 : (1 + (1 + 2 * γ) * (1 / k)) * k ^ (1 + 2 * γ)
        = k ^ (2 * γ) * (k + (1 + 2 * γ)) := by
      rw [rpow_add hk, rpow_one]; field_simp
    have e3 : (k + 1) ^ (1 + 2 * γ) = (k + 1) ^ (2 * γ) * (k + 1) := by
      rw [add_comm (1:ℝ) (2*γ), rpow_add hk1, rpow_one]
    rw [e2, e3] at hb
    have a0 := rpow_pos_of_pos hk (2 * γ)
    have b0 := rpow_pos_of_pos hk1 (2 * γ)
    rw [neg_add, rpow_add hk1, rpow_neg_one, rpow_neg hk1.le, rpow_neg hk.le]
    have key : (k + 1) ^ (2 * γ) - k ^ (2 * γ) ≥ 2 * γ * k ^ (2 * γ) / (k + 1) := by
      rw [ge_iff_le, div_le_iff₀ hk1]; nlinarith
    rw [ge_iff_le, div_le_iff₀ hk1] at key
    have e4 : (k ^ (2 * γ))⁻¹ - ((k + 1) ^ (2 * γ))⁻¹ =
        ((k + 1) ^ (2 * γ) - k ^ (2 * γ)) / (k ^ (2 * γ) * (k + 1) ^ (2 * γ)) := by
      field_simp
    have e5 : (k + 1)⁻¹ * ((k + 1) ^ (2 * γ))⁻¹ * (2 * γ) =
        (2 * γ * k ^ (2 * γ) / (k + 1)) / (k ^ (2 * γ) * (k + 1) ^ (2 * γ)) := by
      field_simp
    rw [e4, e5]
    refine div_le_div_of_nonneg_right ?_ (mul_pos a0 b0).le
    rw [div_le_iff₀ hk1]; exact key
  have hh : (0:ℝ) < (h:ℝ) + 1 := by positivity
  have main : ∀ n : ℕ, ∑ j ∈ range (n + 1), ((h + j : ℕ) + 1 : ℝ) ^ (-(1 + 2 * γ)) ≤
      ((h : ℝ) + 1) ^ (-(2 * γ)) +
        (((h : ℝ) + 1) ^ (-(2 * γ)) - ((h + n : ℕ) + 1 : ℝ) ^ (-(2 * γ))) / (2 * γ) := by
    intro n
    induction n with
    | zero =>
      simp only [zero_add, sum_range_one, add_zero, sub_self, zero_div]
      exact rpow_le_rpow_of_exponent_le (by have := (h.cast_nonneg : (0:ℝ) ≤ h); linarith)
        (by linarith)
    | succ n ih =>
      rw [sum_range_succ]
      have hk : (0:ℝ) < ((h + n : ℕ) : ℝ) + 1 := by positivity
      have d := diff _ hk
      have e : ((h + (n + 1) : ℕ) : ℝ) + 1 = (((h + n : ℕ) : ℝ) + 1) + 1 := by push_cast; ring
      rw [e]
      refine (add_le_add ih d).trans (le_of_eq ?_)
      ring
  cases n with
  | zero =>
    simp only [range_zero, sum_empty]
    exact mul_nonneg (by positivity) (rpow_nonneg hh.le _)
  | succ n =>
    refine (main n).trans ?_
    have h0 : 0 ≤ ((h + n : ℕ) + 1 : ℝ) ^ (-(2 * γ)) := rpow_nonneg (by positivity) _
    have : (((h : ℝ) + 1) ^ (-(2 * γ)) - ((h + n : ℕ) + 1 : ℝ) ^ (-(2 * γ))) / (2 * γ) ≤
        ((h : ℝ) + 1) ^ (-(2 * γ)) / (2 * γ) :=
      div_le_div_of_nonneg_right (by linarith) (by positivity)
    refine (add_le_add le_rfl this).trans (le_of_eq ?_)
    ring

end AR
