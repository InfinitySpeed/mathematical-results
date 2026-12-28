import AR.Family

/-!
# The hierarchical weights and the induction on levels
-/

noncomputable section

namespace AR

open Finset Real Polynomial

variable {U V : Type*} [Fintype U] [Fintype V]

/-! ## More closure properties -/

lemma Ex_pair {w₁ : U → ℝ[X]} {w₂ : V → ℝ[X]} (n1 : ∑ u, w₁ u = 1) (n2 : ∑ v, w₂ v = 1)
    (T₁ : U → ℝ) (T₂ : V → ℝ) (y : ℝ) :
    Ex (prodW w₁ w₂) (fun p => T₁ p.1 + T₂ p.2) y = Ex w₁ T₁ y + Ex w₂ T₂ y := by
  have s1 : ∑ u, (w₁ u).eval y = 1 := by rw [← eval_finsetSum, n1, eval_one]
  have s2 : ∑ v, (w₂ v).eval y = 1 := by rw [← eval_finsetSum, n2, eval_one]
  have a := Ex_prod_mul w₁ w₂ T₁ (fun _ => 1) y
  have b := Ex_prod_mul w₁ w₂ (fun _ => 1) T₂ y
  have c1 : Ex w₁ (fun _ => 1) y = 1 := by simp only [Ex, mul_one]; exact s1
  have c2 : Ex w₂ (fun _ => 1) y = 1 := by simp only [Ex, mul_one]; exact s2
  simp only [mul_one, one_mul, c1, c2] at a b
  rw [Ex_add, a, b]

lemma norm_iid {w : U → ℝ[X]} (n1 : ∑ u, w u = 1) (n : ℕ) : ∑ c, iidW w n c = 1 := by
  unfold iidW
  rw [← Fintype.prod_sum (fun _ : Fin n => w)]
  simp [n1]

lemma Ex_iid {w : U → ℝ[X]} (n1 : ∑ u, w u = 1) (T : U → ℝ) (y : ℝ) (n : ℕ) :
    Ex (iidW w n) (sumT T n) y = n * Ex w T y := by
  induction n with
  | zero => simp [Ex, sumT]
  | succ n ih =>
    obtain ⟨e1, e2⟩ := iid_step w T n
    rw [e1, e2]
    have r := Ex_equiv (Fin.consEquiv fun _ : Fin (n+1) => U).symm (prodW w (iidW w n))
      (fun p => T p.1 + sumT T n p.2) y
    rw [r, Ex_pair n1 (norm_iid n1 n), ih]
    push_cast; ring

lemma D1_iid {w : U → ℝ[X]} (n1 : ∑ u, w u = 1) (T : U → ℝ) (y : ℝ) (n : ℕ) :
    D1 (iidW w n) (sumT T n) y = n * D1 w T y := by
  have a := hasDerivAt_Ex (iidW w n) (sumT T n) y
  have e : Ex (iidW w n) (sumT T n) = fun t => (n:ℝ) * Ex w T t :=
    funext fun t => Ex_iid n1 T t n
  rw [e] at a
  exact a.unique ((hasDerivAt_Ex w T y).const_mul _)

lemma Ex_div (w : U → ℝ[X]) (T : U → ℝ) (c y : ℝ) :
    Ex w (fun u => T u / c) y = Ex w T y / c := by
  simp only [Ex, sum_div]; exact sum_congr rfl fun u _ => by ring

lemma D1_div (w : U → ℝ[X]) (T : U → ℝ) (c y : ℝ) :
    D1 w (fun u => T u / c) y = D1 w T y / c := by
  simp only [D1, sum_div]; exact sum_congr rfl fun u _ => by ring

lemma D1_add (w : U → ℝ[X]) (f g : U → ℝ) (y : ℝ) :
    D1 w (fun u => f u + g u) y = D1 w f y + D1 w g y := by
  simp only [D1, mul_add, sum_add_distrib]

lemma D1_smul (w : U → ℝ[X]) (c : ℝ) (f : U → ℝ) (y : ℝ) :
    D1 w (fun u => c * f u) y = c * D1 w f y := by
  simp only [D1, mul_sum]; exact sum_congr rfl fun u _ => by ring

lemma B1.div {w : U → ℝ[X]} {T : U → ℝ} {h Λ c : ℝ} (b : B1 w T h Λ) (hc : 0 < c) :
    B1 w (fun u => T u / c) h (Λ / c) := by
  intro g g' a hg ha
  have := b (fun x => g (x / c)) (fun x => g' (x / c) * (1 / c)) (a / c)
    (fun x => (hg _).comp x ((hasDerivAt_id x).div_const c)) fun x => by
      rw [abs_mul, abs_of_pos (one_div_pos.2 hc), mul_one_div]
      exact div_le_div_of_nonneg_right (ha _) hc.le
  refine this.trans (le_of_eq ?_)
  field_simp

lemma B2.div {w : U → ℝ[X]} {T : U → ℝ} {h H Γ c : ℝ} (b : B2 w T h H Γ) (hc : 0 < c) :
    B2 w (fun u => T u / c) h (H / c) (Γ / c ^ 2) := by
  intro g g' g'' a d hg hg' ha hd
  have := b (fun x => g (x / c)) (fun x => g' (x / c) * (1 / c))
    (fun x => g'' (x / c) * (1 / c) * (1 / c)) (a / c) (d / c ^ 2)
    (fun x => (hg _).comp x ((hasDerivAt_id x).div_const c))
    (fun x => ((hg' _).comp x ((hasDerivAt_id x).div_const c)).mul_const _) (fun x => by
      rw [abs_mul, abs_of_pos (one_div_pos.2 hc), mul_one_div]
      exact div_le_div_of_nonneg_right (ha _) hc.le) (fun x => by
      rw [abs_mul, abs_mul, abs_of_pos (one_div_pos.2 hc), mul_one_div, mul_one_div, div_div, ← sq]
      exact div_le_div_of_nonneg_right (hd _) (sq_nonneg _))
  refine this.trans (le_of_eq ?_)
  field_simp

lemma B2.mono {w : U → ℝ[X]} {T : U → ℝ} {h H Γ H' Γ' : ℝ} (b : B2 w T h H Γ) (hH : H ≤ H')
    (hΓ : Γ ≤ Γ') : B2 w T h H' Γ' := by
  intro g g' g'' a d hg hg' ha hd
  have a0 : 0 ≤ a := (abs_nonneg _).trans (ha 0)
  have d0 : 0 ≤ d := (abs_nonneg _).trans (hd 0)
  exact (b g g' g'' a d hg hg' ha hd).trans
    (add_le_add (mul_le_mul_of_nonneg_right hH a0) (mul_le_mul_of_nonneg_right hΓ d0))

lemma SG.div {w : U → ℝ[X]} {T : U → ℝ} {h v c : ℝ} (s : SG w T h v) (hc : 0 < c) :
    SG w (fun u => T u / c) h (v / c ^ 2) := by
  intro t
  have e : (fun u => exp (t * (T u / c - Ex w (fun u => T u / c) h)))
      = fun u => exp (t / c * (T u - Ex w T h)) := by
    funext u; rw [Ex_div]; congr 1; ring
  rw [e]
  refine (s (t / c)).trans (le_of_eq ?_)
  congr 1; field_simp

/-- Lipschitz images of a sub-Gaussian statistic are sub-Gaussian. -/
lemma SG.lipschitz {w : U → ℝ[X]} {T : U → ℝ} {h v L : ℝ} (hw : Prob w h) (s : SG w T h v)
    {f : ℝ → ℝ} (hf : ∀ x y, |f x - f y| ≤ L * |x - y|) (hL : 0 ≤ L) (t : ℝ) :
    Ex w (fun u => exp (t * (f (T u) - Ex w (fun u => f (T u)) h))) h ≤
      exp (t ^ 2 * L ^ 2 * v) := by
  set m := Ex w (fun u => f (T u)) h with hm
  set μ := Ex w T h with hμ
  have sum1 := hw.eval_sum h
  have jensen : ∀ x : U, exp (t * (f (T x) - m)) ≤
      ∑ y, (w y).eval h * exp (t * (f (T x) - f (T y))) := by
    intro x
    have := convexOn_exp.map_sum_le (t := univ) (w := fun y => (w y).eval h)
      (p := fun y => t * (f (T x) - f (T y))) (fun y _ => (hw.pos y).le) sum1
      (fun _ _ => Set.mem_univ _)
    simp only [smul_eq_mul] at this
    refine le_trans (le_of_eq ?_) this
    congr 1
    have e : ∑ y, (w y).eval h * (t * (f (T x) - f (T y)))
        = t * f (T x) * ∑ y, (w y).eval h - t * ∑ y, (w y).eval h * f (T y) := by
      rw [mul_sum, mul_sum, ← sum_sub_distrib]
      exact sum_congr rfl fun y _ => by ring
    rw [e, sum1, hm, Ex]; ring
  have step1 : Ex w (fun u => exp (t * (f (T u) - m))) h ≤
      ∑ x, ∑ y, (w x).eval h * (w y).eval h * exp (t * (f (T x) - f (T y))) := by
    refine sum_le_sum fun x _ => ?_
    refine (mul_le_mul_of_nonneg_left (jensen x) (hw.pos x).le).trans (le_of_eq ?_)
    rw [mul_sum]; exact sum_congr rfl fun y _ => by ring
  have swap : ∀ F : U → U → ℝ, ∑ x, ∑ y, (w x).eval h * (w y).eval h * F x y
      = ∑ x, ∑ y, (w x).eval h * (w y).eval h * F y x := by
    intro F
    rw [sum_comm]
    exact sum_congr rfl fun x _ => sum_congr rfl fun y _ => by ring
  have cosh_le : ∀ a b : ℝ, |a| ≤ |b| → cosh a ≤ cosh b := fun a b hab => cosh_le_cosh.2 hab
  have sym : ∀ F : U → U → ℝ, (∀ x y, F y x = -F x y) →
      ∑ x, ∑ y, (w x).eval h * (w y).eval h * exp (F x y)
        = ∑ x, ∑ y, (w x).eval h * (w y).eval h * cosh (F x y) := by
    intro F hF
    have s2 := swap (fun x y => exp (F x y))
    have e : ∑ x, ∑ y, (w x).eval h * (w y).eval h * cosh (F x y)
        = (∑ x, ∑ y, (w x).eval h * (w y).eval h * exp (F x y)
          + ∑ x, ∑ y, (w x).eval h * (w y).eval h * exp (F y x)) / 2 := by
      rw [← sum_add_distrib, sum_div]
      refine sum_congr rfl fun x _ => ?_
      rw [← sum_add_distrib, sum_div]
      refine sum_congr rfl fun y _ => ?_
      rw [cosh_eq, hF x y]; ring
    rw [e, ← s2]; ring
  rw [sym _ (fun x y => by ring)] at step1
  have step2 : ∑ x, ∑ y, (w x).eval h * (w y).eval h * cosh (t * (f (T x) - f (T y))) ≤
      ∑ x, ∑ y, (w x).eval h * (w y).eval h * cosh (t * L * (T x - T y)) := by
    refine sum_le_sum fun x _ => sum_le_sum fun y _ => ?_
    refine mul_le_mul_of_nonneg_left (cosh_le _ _ ?_) (mul_pos (hw.pos x) (hw.pos y)).le
    rw [abs_mul, abs_mul, abs_mul, abs_of_nonneg hL, mul_assoc]
    exact mul_le_mul_of_nonneg_left (hf _ _) (abs_nonneg _)
  rw [← sym (fun x y => t * L * (T x - T y)) (fun x y => by ring)] at step2
  have fac : ∑ x, ∑ y, (w x).eval h * (w y).eval h * exp (t * L * (T x - T y))
      = Ex w (fun u => exp (t * L * (T u - μ))) h
        * Ex w (fun u => exp (-(t * L) * (T u - μ))) h := by
    rw [Ex, Ex, sum_mul_sum]
    refine sum_congr rfl fun x _ => sum_congr rfl fun y _ => ?_
    have : exp (t * L * (T x - T y))
        = exp (t * L * (T x - μ)) * exp (-(t * L) * (T y - μ)) := by
      rw [← exp_add]; congr 1; ring
    rw [this]; ring
  refine (step1.trans (step2.trans (le_of_eq fac))).trans ?_
  have a := s (t * L)
  have b := s (-(t * L))
  rw [neg_sq] at b
  refine (mul_le_mul a b (Ex_nonneg hw fun _ => (exp_pos _).le) (exp_pos _).le).trans
    (le_of_eq ?_)
  rw [← exp_add]; congr 1; ring

lemma SG.var {w : U → ℝ[X]} {T : U → ℝ} {h v : ℝ} (hw : Prob w h) (s : SG w T h v)
    (hv : 0 ≤ v) (m0 : Ex w T h = 0) : Ex w (fun u => T u ^ 2) h ≤ v := by
  have := var_of_mgf (Q := fun u => (w u).eval h) (g := T) (fun u => (hw.pos u).le)
    (hw.eval_sum h) (σ := v) hv (fun t => ?_)
  · have e : ∑ u', (w u').eval h * T u' = 0 := m0
    simp only [e, sub_zero] at this
    exact this
  · have := s t
    rw [m0] at this
    have e : ∑ u', (w u').eval h * T u' = 0 := m0
    simp only [e, sub_zero] at this ⊢
    refine this.trans (le_of_eq ?_)
    congr 1; ring

lemma SG.moment {w : U → ℝ[X]} {T : U → ℝ} {h v : ℝ} (hw : Prob w h) (s : SG w T h v)
    (hv : 0 < v) (m0 : Ex w T h = 0) (n : ℕ) :
    Ex w (fun u => T u ^ (2 * n)) h ≤ 4 * (2 * n).factorial * v ^ n := by
  set t := (sqrt v)⁻¹ with ht
  have t0 : 0 < t := inv_pos.2 (sqrt_pos.2 hv)
  have t2 : t ^ 2 = v⁻¹ := by rw [ht, inv_pow, sq_sqrt hv.le]
  have pt : ∀ u, T u ^ (2 * n) ≤ (2 * n).factorial * v ^ n *
      (exp (t * (T u - 0)) + exp (-t * (T u - 0))) := by
    intro u
    have a := pow_div_factorial_le_exp |t * T u| (abs_nonneg _) (2 * n)
    have b := exp_abs_le (t * T u)
    have c := a.trans b
    rw [div_le_iff₀ (by positivity), pow_mul, sq_abs, mul_pow, t2, mul_pow, inv_pow] at c
    rw [sub_zero, neg_mul, pow_mul]
    have vn : 0 < v ^ n := pow_pos hv n
    have d := mul_le_mul_of_nonneg_left c vn.le
    rw [← mul_assoc, mul_inv_cancel₀ vn.ne', one_mul] at d
    refine d.trans (le_of_eq ?_)
    ring
  have m := Ex_mono hw pt
  rw [Ex_smul, Ex_add] at m
  have a := s t
  have b := s (-t)
  rw [m0] at a b
  rw [neg_sq] at b
  have e : exp (t ^ 2 * v / 2) ≤ 2 := by
    rw [t2, inv_mul_cancel₀ hv.ne']
    refine (exp_le_exp.2 (by norm_num : (1:ℝ) / 2 ≤ 0.6931471803)).trans ?_
    have := log_two_gt_d9
    calc exp 0.6931471803 ≤ exp (log 2) := exp_le_exp.2 (by linarith)
      _ = 2 := exp_log two_pos
  refine m.trans ?_
  have c : 0 ≤ ((2 * n).factorial : ℝ) * v ^ n := by positivity
  have := mul_le_mul_of_nonneg_left (add_le_add (a.trans e) (b.trans e)) c
  linarith

/-! ## The truncation function -/

/-- `τ tanh (x/τ)`. -/
def psi (τ x : ℝ) : ℝ := τ * (sinh (x / τ) / cosh (x / τ))
def psi1 (τ x : ℝ) : ℝ := 1 - (sinh (x / τ) / cosh (x / τ)) ^ 2
def psi2 (τ x : ℝ) : ℝ :=
  -(2 * (sinh (x / τ) / cosh (x / τ)) * (psi1 τ x / τ))

lemma th_abs_le (u : ℝ) : |sinh u / cosh u| ≤ 1 := by
  rw [abs_div, abs_of_pos (cosh_pos u), div_le_one (cosh_pos u), abs_le]
  have a := cosh_sub_sinh u
  have b := cosh_add_sinh u
  have := exp_pos u
  have := exp_pos (-u)
  constructor <;> linarith

lemma hasDerivAt_th (u : ℝ) :
    HasDerivAt (fun u => sinh u / cosh u) (1 - (sinh u / cosh u) ^ 2) u := by
  have h := (hasDerivAt_sinh u).div (hasDerivAt_cosh u) (cosh_pos u).ne'
  refine h.congr_deriv ?_
  have := (cosh_pos u).ne'
  field_simp

lemma hasDerivAt_psi {τ : ℝ} (hτ : τ ≠ 0) (x : ℝ) : HasDerivAt (psi τ) (psi1 τ x) x := by
  have h := ((hasDerivAt_th (x / τ)).comp x ((hasDerivAt_id x).div_const τ)).const_mul τ
  refine h.congr_deriv ?_
  unfold psi1; field_simp

lemma hasDerivAt_psi1 {τ : ℝ} (hτ : τ ≠ 0) (x : ℝ) : HasDerivAt (psi1 τ) (psi2 τ x) x := by
  have h := (((hasDerivAt_th (x / τ)).comp x ((hasDerivAt_id x).div_const τ)).pow 2).const_sub 1
  refine h.congr_deriv ?_
  have e : τ⁻¹ * x = x / τ := by rw [inv_mul_eq_div]
  have e' : x * τ⁻¹ = x / τ := by rw [div_eq_mul_inv]
  simp only [psi2, psi1, Function.comp, id_eq, e, e', ← div_eq_mul_inv]
  push_cast; ring

lemma psi1_mem (τ x : ℝ) : 0 ≤ psi1 τ x ∧ psi1 τ x ≤ 1 := by
  have h := th_abs_le (x / τ)
  have : (sinh (x / τ) / cosh (x / τ)) ^ 2 ≤ 1 := by
    rw [← sq_abs]; exact pow_le_one₀ (abs_nonneg _) h
  unfold psi1
  exact ⟨by linarith, by linarith [sq_nonneg (sinh (x / τ) / cosh (x / τ))]⟩

lemma abs_psi1_le (τ x : ℝ) : |psi1 τ x| ≤ 1 := by
  rw [abs_of_nonneg (psi1_mem τ x).1]; exact (psi1_mem τ x).2

lemma abs_psi2_le {τ : ℝ} (hτ : 0 < τ) (x : ℝ) : |psi2 τ x| ≤ 1 / τ := by
  unfold psi2 psi1
  set s := sinh (x / τ) / cosh (x / τ) with hs
  have h : |s| ≤ 1 := th_abs_le _
  have e : |-(2 * s * ((1 - s ^ 2) / τ))| = 2 * |s| * |1 - s ^ 2| / τ := by
    have e1 : -(2 * s * ((1 - s ^ 2) / τ)) = -(2 * s * (1 - s ^ 2) / τ) := by ring
    rw [e1, abs_neg, abs_div, abs_of_pos hτ, abs_mul, abs_mul, abs_two]
  rw [e]
  refine div_le_div_of_nonneg_right ?_ hτ.le
  have h2 : s ^ 2 ≤ 1 := by rw [← sq_abs]; exact pow_le_one₀ (abs_nonneg _) h
  rw [abs_of_nonneg (by linarith : 0 ≤ 1 - s ^ 2), ← sq_abs s]
  have a0 := abs_nonneg s
  nlinarith [sq_nonneg (|s| - 1 / 2), sq_nonneg (|s| - 1)]

lemma abs_psi_le {τ : ℝ} (hτ : 0 < τ) (x : ℝ) : |psi τ x| ≤ τ := by
  unfold psi
  rw [abs_mul, abs_of_pos hτ]
  exact mul_le_of_le_one_right hτ.le (th_abs_le _)

lemma psi_lip {τ : ℝ} (hτ : τ ≠ 0) (x y : ℝ) : |psi τ x - psi τ y| ≤ |x - y| := by
  have := Convex.norm_image_sub_le_of_norm_hasDerivWithin_le (s := Set.univ) (C := 1)
    (fun z _ => (hasDerivAt_psi hτ z).hasDerivWithinAt)
    (fun z _ => by rw [Real.norm_eq_abs]; exact abs_psi1_le τ z) convex_univ
    (Set.mem_univ y) (Set.mem_univ x)
  simpa using this

lemma psi_mono {τ : ℝ} (hτ : τ ≠ 0) : Monotone (psi τ) :=
  monotone_of_hasDerivAt_nonneg (fun x => hasDerivAt_psi hτ x) fun x => (psi1_mem τ x).1

lemma psi_neg (τ x : ℝ) : psi τ (-x) = -psi τ x := by
  unfold psi; rw [neg_div, sinh_neg, cosh_neg]; ring

lemma psi_zero (τ : ℝ) : psi τ 0 = 0 := by simp [psi]

lemma th_le_abs (u : ℝ) : |sinh u / cosh u| ≤ |u| := by
  have := Convex.norm_image_sub_le_of_norm_hasDerivWithin_le (s := Set.univ) (C := 1)
    (fun z _ => (hasDerivAt_th z).hasDerivWithinAt)
    (fun z _ => by
      rw [Real.norm_eq_abs]
      have h2 : (sinh z / cosh z) ^ 2 ≤ 1 := by
        rw [← sq_abs]; exact pow_le_one₀ (abs_nonneg _) (th_abs_le z)
      rw [abs_of_nonneg (by linarith)]
      linarith [sq_nonneg (sinh z / cosh z)]) convex_univ (Set.mem_univ 0) (Set.mem_univ u)
  simp only [sinh_zero, cosh_zero, zero_div, sub_zero, one_mul, Real.norm_eq_abs] at this
  exact this

/-- Mean value bound for a function vanishing at `0` with a derivative bounded by `C |x|ⁿ`. -/
lemma abs_le_of_deriv {f f' : ℝ → ℝ} {C x R : ℝ} {n : ℕ} (hC : 0 ≤ C)
    (hf : ∀ y, |y| ≤ R → HasDerivAt f (f' y) y) (h0 : f 0 = 0)
    (hb : ∀ y, |y| ≤ R → |f' y| ≤ C * |y| ^ n) (hx : |x| ≤ R) : |f x| ≤ C * |x| ^ (n + 1) := by
  have sub : ∀ y ∈ Set.uIcc 0 x, |y| ≤ |x| := fun y hy => by
    have := Set.abs_sub_left_of_mem_uIcc hy
    simpa using this
  have := Convex.norm_image_sub_le_of_norm_hasDerivWithin_le (s := Set.uIcc 0 x)
    (C := C * |x| ^ n) (fun y hy => (hf y ((sub y hy).trans hx)).hasDerivWithinAt)
    (fun y hy => by
      rw [Real.norm_eq_abs]
      exact (hb y ((sub y hy).trans hx)).trans
        (mul_le_mul_of_nonneg_left (pow_le_pow_left₀ (abs_nonneg _) (sub y hy) n) hC))
    (convex_uIcc 0 x) Set.left_mem_uIcc Set.right_mem_uIcc
  rw [h0, sub_zero, sub_zero, Real.norm_eq_abs, Real.norm_eq_abs] at this
  refine this.trans (le_of_eq ?_)
  rw [pow_succ, mul_assoc]

lemma abs_sub_psi_le {τ : ℝ} (hτ : 0 < τ) (x : ℝ) : |x - psi τ x| ≤ |x| ^ 3 / τ ^ 2 := by
  have := abs_le_of_deriv (f := fun y => y - psi τ y) (f' := fun y => 1 - psi1 τ y)
    (C := 1 / τ ^ 2) (R := |x|) (x := x) (n := 2) (by positivity)
    (fun y _ => (hasDerivAt_id y).sub (hasDerivAt_psi hτ.ne' y)) (by simp [psi_zero])
    (fun y _ => by
      unfold psi1
      rw [sub_sub_cancel, abs_pow]
      refine (pow_le_pow_left₀ (abs_nonneg _) (th_le_abs _) 2).trans (le_of_eq ?_)
      rw [abs_div, abs_of_pos hτ]; ring) le_rfl
  refine this.trans (le_of_eq ?_)
  ring

end AR
