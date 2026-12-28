import AR.Main

/-!
# Finite families of configurations with polynomial weights in an external field
-/

noncomputable section

namespace AR

open Finset Real Polynomial

variable {U V : Type*} [Fintype U] [Fintype V]

/-- Expectation of `T` under the weights `w` at field `h`. -/
def Ex (w : U → ℝ[X]) (T : U → ℝ) (h : ℝ) : ℝ := ∑ u, (w u).eval h * T u

/-- First derivative in the field. -/
def D1 (w : U → ℝ[X]) (T : U → ℝ) (h : ℝ) : ℝ := ∑ u, (w u).derivative.eval h * T u

/-- Second derivative in the field. -/
def D2 (w : U → ℝ[X]) (T : U → ℝ) (h : ℝ) : ℝ := ∑ u, (w u).derivative.derivative.eval h * T u

lemma hasDerivAt_Ex (w : U → ℝ[X]) (T : U → ℝ) (h : ℝ) : HasDerivAt (Ex w T) (D1 w T h) h := by
  unfold Ex D1
  exact HasDerivAt.fun_sum fun u _ => ((w u).hasDerivAt h).mul_const _

lemma hasDerivAt_D1 (w : U → ℝ[X]) (T : U → ℝ) (h : ℝ) : HasDerivAt (D1 w T) (D2 w T h) h := by
  unfold D1 D2
  exact HasDerivAt.fun_sum fun u _ => ((w u).derivative.hasDerivAt h).mul_const _

/-- Total mass one and positivity at `h`. -/
structure Prob (w : U → ℝ[X]) (h : ℝ) : Prop where
  norm : ∑ u, w u = 1
  pos : ∀ u, 0 < (w u).eval h

lemma Prob.eval_sum {w : U → ℝ[X]} {h : ℝ} (hw : Prob w h) (y : ℝ) : ∑ u, (w u).eval y = 1 := by
  rw [← eval_finsetSum, hw.norm, eval_one]

lemma Prob.deriv_sum {w : U → ℝ[X]} {h : ℝ} (hw : Prob w h) (y : ℝ) :
    ∑ u, (w u).derivative.eval y = 0 := by
  rw [← eval_finsetSum, ← derivative_sum, hw.norm, derivative_one, eval_zero]

lemma Prob.Ex_const {w : U → ℝ[X]} {h : ℝ} (hw : Prob w h) (c : ℝ) :
    Ex w (fun _ => c) h = c := by
  rw [Ex, ← sum_mul, hw.eval_sum, one_mul]

lemma Prob.abs_Ex_le {w : U → ℝ[X]} {h : ℝ} (hw : Prob w h) {T : U → ℝ} {a : ℝ}
    (hT : ∀ u, |T u| ≤ a) : |Ex w T h| ≤ a := by
  refine (abs_sum_le_sum_abs _ _).trans ?_
  refine (sum_le_sum fun u _ => ?_).trans (le_of_eq (show ∑ u, (w u).eval h * a = a by
    rw [← sum_mul, hw.eval_sum, one_mul]))
  rw [abs_mul, abs_of_pos (hw.pos u)]
  exact mul_le_mul_of_nonneg_left (hT u) (hw.pos u).le

/-- Bound on the first derivative of `E g(T)`. -/
def B1 (w : U → ℝ[X]) (T : U → ℝ) (h Λ : ℝ) : Prop :=
  ∀ (g g' : ℝ → ℝ) (a : ℝ), (∀ x, HasDerivAt g (g' x) x) → (∀ x, |g' x| ≤ a) →
    |D1 w (fun u => g (T u)) h| ≤ Λ * a

/-- Bound on the second derivative of `E g(T)`. -/
def B2 (w : U → ℝ[X]) (T : U → ℝ) (h H Γ : ℝ) : Prop :=
  ∀ (g g' g'' : ℝ → ℝ) (a b : ℝ), (∀ x, HasDerivAt g (g' x) x) →
    (∀ x, HasDerivAt g' (g'' x) x) → (∀ x, |g' x| ≤ a) → (∀ x, |g'' x| ≤ b) →
    |D2 w (fun u => g (T u)) h| ≤ H * a + Γ * b

/-- Fisher information of the family at `h`. -/
def fisher (w : U → ℝ[X]) (h : ℝ) : ℝ := ∑ u, (w u).derivative.eval h ^ 2 / (w u).eval h

/-- Sub-Gaussian Laplace transform with variance proxy `v`. -/
def SG (w : U → ℝ[X]) (T : U → ℝ) (h v : ℝ) : Prop :=
  ∀ t : ℝ, Ex w (fun u => exp (t * (T u - Ex w T h))) h ≤ exp (t ^ 2 * v / 2)

/-- Increasing statistics have increasing expectations. -/
def Mo [Preorder U] (w : U → ℝ[X]) (h : ℝ) : Prop := ∀ T : U → ℝ, Monotone T → 0 ≤ D1 w T h

lemma abs_D1_le {w : U → ℝ[X]} {h : ℝ} (hw : Prob w h) (T : U → ℝ) :
    |D1 w T h| ≤ sqrt (Ex w (fun u => T u ^ 2) h * fisher w h) := by
  refine abs_le_sqrt ?_
  rw [mul_comm]
  refine sum_sq_le_sum_mul_sum_of_sq_le_mul univ
    (fun u _ => div_nonneg (sq_nonneg _) (hw.pos u).le)
    (fun u _ => mul_nonneg (hw.pos u).le (sq_nonneg _)) (fun u _ => le_of_eq ?_)
  have := (hw.pos u).ne'; field_simp

/-! ## Transport along a bijection -/

lemma Ex_equiv (e : V ≃ U) (w : U → ℝ[X]) (T : U → ℝ) (h : ℝ) :
    Ex (fun v => w (e v)) (fun v => T (e v)) h = Ex w T h :=
  e.sum_comp fun u => (w u).eval h * T u

lemma D1_equiv (e : V ≃ U) (w : U → ℝ[X]) (T : U → ℝ) (h : ℝ) :
    D1 (fun v => w (e v)) (fun v => T (e v)) h = D1 w T h :=
  e.sum_comp fun u => (w u).derivative.eval h * T u

lemma D2_equiv (e : V ≃ U) (w : U → ℝ[X]) (T : U → ℝ) (h : ℝ) :
    D2 (fun v => w (e v)) (fun v => T (e v)) h = D2 w T h :=
  e.sum_comp fun u => (w u).derivative.derivative.eval h * T u

lemma fisher_equiv (e : V ≃ U) (w : U → ℝ[X]) (h : ℝ) :
    fisher (fun v => w (e v)) h = fisher w h :=
  e.sum_comp fun u => (w u).derivative.eval h ^ 2 / (w u).eval h

lemma Prob.equiv {w : U → ℝ[X]} {h : ℝ} (hw : Prob w h) (e : V ≃ U) :
    Prob (fun v => w (e v)) h :=
  ⟨(e.sum_comp w).trans hw.norm, fun v => hw.pos _⟩

/-! ## Independent pair -/

/-- Weights of an independent pair. -/
def prodW (w₁ : U → ℝ[X]) (w₂ : V → ℝ[X]) : U × V → ℝ[X] := fun p => w₁ p.1 * w₂ p.2

lemma Prob.prod {w₁ : U → ℝ[X]} {w₂ : V → ℝ[X]} {h : ℝ} (h1 : Prob w₁ h) (h2 : Prob w₂ h) :
    Prob (prodW w₁ w₂) h := by
  refine ⟨?_, fun p => ?_⟩
  · simp only [prodW, Fintype.sum_prod_type, ← mul_sum, h2.norm, mul_one, h1.norm]
  · rw [prodW, eval_mul]; exact mul_pos (h1.pos _) (h2.pos _)

lemma D1_prod (w₁ : U → ℝ[X]) (w₂ : V → ℝ[X]) (T : U × V → ℝ) (h : ℝ) :
    D1 (prodW w₁ w₂) T h = (∑ v, (w₂ v).eval h * D1 w₁ (fun u => T (u, v)) h) +
      ∑ u, (w₁ u).eval h * D1 w₂ (fun v => T (u, v)) h := by
  have e1 : ∑ v, (w₂ v).eval h * D1 w₁ (fun u => T (u, v)) h
      = ∑ u, ∑ v, (w₁ u).derivative.eval h * (w₂ v).eval h * T (u, v) := by
    rw [sum_comm]
    refine sum_congr rfl fun v _ => ?_
    rw [D1, mul_sum]; exact sum_congr rfl fun u _ => by ring
  have e2 : ∑ u, (w₁ u).eval h * D1 w₂ (fun v => T (u, v)) h
      = ∑ u, ∑ v, (w₁ u).eval h * (w₂ v).derivative.eval h * T (u, v) := by
    refine sum_congr rfl fun u _ => ?_
    rw [D1, mul_sum]; exact sum_congr rfl fun v _ => by ring
  rw [e1, e2, D1, Fintype.sum_prod_type, ← sum_add_distrib]
  refine sum_congr rfl fun u _ => ?_
  rw [← sum_add_distrib]
  refine sum_congr rfl fun v _ => ?_
  simp only [prodW, derivative_mul, eval_add, eval_mul]; ring

lemma D2_prod (w₁ : U → ℝ[X]) (w₂ : V → ℝ[X]) (T : U × V → ℝ) (h : ℝ) :
    D2 (prodW w₁ w₂) T h = (∑ v, (w₂ v).eval h * D2 w₁ (fun u => T (u, v)) h) +
      2 * D1 w₁ (fun u => ∑ v, (w₂ v).derivative.eval h * T (u, v)) h +
      ∑ u, (w₁ u).eval h * D2 w₂ (fun v => T (u, v)) h := by
  have e1 : ∑ v, (w₂ v).eval h * D2 w₁ (fun u => T (u, v)) h
      = ∑ u, ∑ v, (w₁ u).derivative.derivative.eval h * (w₂ v).eval h * T (u, v) := by
    rw [sum_comm]
    refine sum_congr rfl fun v _ => ?_
    rw [D2, mul_sum]; exact sum_congr rfl fun u _ => by ring
  have e2 : 2 * D1 w₁ (fun u => ∑ v, (w₂ v).derivative.eval h * T (u, v)) h
      = ∑ u, ∑ v, 2 * ((w₁ u).derivative.eval h * (w₂ v).derivative.eval h * T (u, v)) := by
    rw [D1, mul_sum]
    refine sum_congr rfl fun u _ => ?_
    rw [mul_sum, mul_sum]; exact sum_congr rfl fun v _ => by ring
  have e3 : ∑ u, (w₁ u).eval h * D2 w₂ (fun v => T (u, v)) h
      = ∑ u, ∑ v, (w₁ u).eval h * (w₂ v).derivative.derivative.eval h * T (u, v) := by
    refine sum_congr rfl fun u _ => ?_
    rw [D2, mul_sum]; exact sum_congr rfl fun v _ => by ring
  rw [e1, e2, e3, D2, Fintype.sum_prod_type, ← sum_add_distrib, ← sum_add_distrib]
  refine sum_congr rfl fun u _ => ?_
  rw [← sum_add_distrib, ← sum_add_distrib]
  refine sum_congr rfl fun v _ => ?_
  simp only [prodW, derivative_mul, map_add, eval_add, eval_mul]; ring

lemma abs_avg_le {w : U → ℝ[X]} {h : ℝ} (hw : Prob w h) {F : U → ℝ} {a : ℝ}
    (hF : ∀ u, |F u| ≤ a) : |∑ u, (w u).eval h * F u| ≤ a := hw.abs_Ex_le hF

lemma B1.prod {w₁ : U → ℝ[X]} {w₂ : V → ℝ[X]} {T₁ : U → ℝ} {T₂ : V → ℝ} {h Λ₁ Λ₂ : ℝ}
    (p1 : Prob w₁ h) (p2 : Prob w₂ h) (b1 : B1 w₁ T₁ h Λ₁) (b2 : B1 w₂ T₂ h Λ₂) :
    B1 (prodW w₁ w₂) (fun p => T₁ p.1 + T₂ p.2) h (Λ₁ + Λ₂) := by
  intro g g' a hg ha
  rw [D1_prod, add_mul]
  refine (abs_add_le _ _).trans (add_le_add ?_ ?_)
  · refine abs_avg_le p2 fun v => ?_
    exact b1 (fun x => g (x + T₂ v)) (fun x => g' (x + T₂ v)) a
      (fun x => (hg _).comp_add_const x _) fun x => ha _
  · refine abs_avg_le p1 fun u => ?_
    exact b2 (fun x => g (T₁ u + x)) (fun x => g' (T₁ u + x)) a
      (fun x => (hg _).comp_const_add _ x) fun x => ha _

lemma B2.prod {w₁ : U → ℝ[X]} {w₂ : V → ℝ[X]} {T₁ : U → ℝ} {T₂ : V → ℝ}
    {h Λ₁ Λ₂ H₁ H₂ Γ₁ Γ₂ : ℝ} (p1 : Prob w₁ h) (p2 : Prob w₂ h) (b1 : B1 w₁ T₁ h Λ₁)
    (b2 : B1 w₂ T₂ h Λ₂) (c1 : B2 w₁ T₁ h H₁ Γ₁) (c2 : B2 w₂ T₂ h H₂ Γ₂) (hΛ : 0 ≤ Λ₂) :
    B2 (prodW w₁ w₂) (fun p => T₁ p.1 + T₂ p.2) h (H₁ + H₂) (Γ₁ + Γ₂ + 2 * Λ₁ * Λ₂) := by
  intro g g' g'' a b hg hg' ha hb
  rw [D2_prod]
  have t1 : |∑ v, (w₂ v).eval h * D2 w₁ (fun u => g (T₁ u + T₂ v)) h| ≤ H₁ * a + Γ₁ * b := by
    refine abs_avg_le p2 fun v => ?_
    exact c1 (fun x => g (x + T₂ v)) (fun x => g' (x + T₂ v)) (fun x => g'' (x + T₂ v)) a b
      (fun x => (hg _).comp_add_const x _) (fun x => (hg' _).comp_add_const x _)
      (fun x => ha _) fun x => hb _
  have t3 : |∑ u, (w₁ u).eval h * D2 w₂ (fun v => g (T₁ u + T₂ v)) h| ≤ H₂ * a + Γ₂ * b := by
    refine abs_avg_le p1 fun u => ?_
    exact c2 (fun x => g (T₁ u + x)) (fun x => g' (T₁ u + x)) (fun x => g'' (T₁ u + x)) a b
      (fun x => (hg _).comp_const_add _ x) (fun x => (hg' _).comp_const_add _ x)
      (fun x => ha _) fun x => hb _
  have t2 : |D1 w₁ (fun u => ∑ v, (w₂ v).derivative.eval h * g (T₁ u + T₂ v)) h|
      ≤ Λ₁ * (Λ₂ * b) := by
    refine b1 (fun x => ∑ v, (w₂ v).derivative.eval h * g (x + T₂ v))
      (fun x => ∑ v, (w₂ v).derivative.eval h * g' (x + T₂ v)) (Λ₂ * b) (fun x => ?_) fun x => ?_
    · exact HasDerivAt.fun_sum fun v _ => ((hg _).comp_add_const x _).const_mul _
    · exact b2 (fun y => g' (x + y)) (fun y => g'' (x + y)) b
        (fun y => (hg' _).comp_const_add _ y) fun y => hb _
  simp only
  refine (abs_add_three _ _ _).trans ?_
  rw [abs_mul, abs_two]
  linarith

lemma fisher_prod {w₁ : U → ℝ[X]} {w₂ : V → ℝ[X]} {h : ℝ} (p1 : Prob w₁ h) (p2 : Prob w₂ h) :
    fisher (prodW w₁ w₂) h = fisher w₁ h + fisher w₂ h := by
  have key : ∀ u v, (prodW w₁ w₂ (u, v)).derivative.eval h ^ 2 / (prodW w₁ w₂ (u, v)).eval h
      = (w₁ u).derivative.eval h ^ 2 / (w₁ u).eval h * (w₂ v).eval h
        + 2 * ((w₁ u).derivative.eval h * (w₂ v).derivative.eval h)
        + (w₁ u).eval h * ((w₂ v).derivative.eval h ^ 2 / (w₂ v).eval h) := by
    intro u v
    simp only [prodW, derivative_mul, eval_add, eval_mul]
    have := (p1.pos u).ne'; have := (p2.pos v).ne'
    field_simp; ring
  have : fisher (prodW w₁ w₂) h = ∑ u, ∑ v,
      ((w₁ u).derivative.eval h ^ 2 / (w₁ u).eval h * (w₂ v).eval h
        + 2 * ((w₁ u).derivative.eval h * (w₂ v).derivative.eval h)
        + (w₁ u).eval h * ((w₂ v).derivative.eval h ^ 2 / (w₂ v).eval h)) := by
    rw [fisher, Fintype.sum_prod_type]
    exact sum_congr rfl fun u _ => sum_congr rfl fun v _ => key u v
  rw [this]
  simp only [sum_add_distrib, ← mul_sum, p1.eval_sum, p2.eval_sum, p2.deriv_sum, mul_one,
    mul_zero, sum_const_zero, add_zero]
  rw [← sum_mul, p1.eval_sum, one_mul, fisher, fisher]

lemma Ex_prod_mul (w₁ : U → ℝ[X]) (w₂ : V → ℝ[X]) (f : U → ℝ) (g : V → ℝ) (h : ℝ) :
    Ex (prodW w₁ w₂) (fun p => f p.1 * g p.2) h = Ex w₁ f h * Ex w₂ g h := by
  rw [Ex, Ex, Ex, sum_mul_sum, Fintype.sum_prod_type]
  refine sum_congr rfl fun u _ => sum_congr rfl fun v _ => ?_
  simp only [prodW, eval_mul]; ring

lemma Ex_add (w : U → ℝ[X]) (f g : U → ℝ) (h : ℝ) :
    Ex w (fun u => f u + g u) h = Ex w f h + Ex w g h := by
  simp only [Ex, mul_add, sum_add_distrib]

lemma Ex_smul (w : U → ℝ[X]) (c : ℝ) (f : U → ℝ) (h : ℝ) :
    Ex w (fun u => c * f u) h = c * Ex w f h := by
  simp only [Ex, mul_sum]; exact sum_congr rfl fun u _ => by ring

lemma Ex_mono {w : U → ℝ[X]} {h : ℝ} (hw : Prob w h) {f g : U → ℝ} (hfg : ∀ u, f u ≤ g u) :
    Ex w f h ≤ Ex w g h :=
  sum_le_sum fun u _ => mul_le_mul_of_nonneg_left (hfg u) (hw.pos u).le

lemma Ex_nonneg {w : U → ℝ[X]} {h : ℝ} (hw : Prob w h) {f : U → ℝ} (hf : ∀ u, 0 ≤ f u) :
    0 ≤ Ex w f h := sum_nonneg fun u _ => mul_nonneg (hw.pos u).le (hf u)

lemma Ex_prod_sum {w₁ : U → ℝ[X]} {w₂ : V → ℝ[X]} {T₁ : U → ℝ} {T₂ : V → ℝ} {h : ℝ}
    (p1 : Prob w₁ h) (p2 : Prob w₂ h) :
    Ex (prodW w₁ w₂) (fun p => T₁ p.1 + T₂ p.2) h = Ex w₁ T₁ h + Ex w₂ T₂ h := by
  rw [Ex_add]
  have a := Ex_prod_mul w₁ w₂ T₁ (fun _ => 1) h
  have b := Ex_prod_mul w₁ w₂ (fun _ => 1) T₂ h
  simp only [mul_one, one_mul, p1.Ex_const, p2.Ex_const] at a b
  rw [a, b]

lemma SG.prod {w₁ : U → ℝ[X]} {w₂ : V → ℝ[X]} {T₁ : U → ℝ} {T₂ : V → ℝ} {h v₁ v₂ : ℝ}
    (p1 : Prob w₁ h) (p2 : Prob w₂ h) (s1 : SG w₁ T₁ h v₁) (s2 : SG w₂ T₂ h v₂) :
    SG (prodW w₁ w₂) (fun p => T₁ p.1 + T₂ p.2) h (v₁ + v₂) := by
  intro t
  rw [Ex_prod_sum p1 p2]
  have e : (fun p : U × V => exp (t * (T₁ p.1 + T₂ p.2 - (Ex w₁ T₁ h + Ex w₂ T₂ h))))
      = fun p => exp (t * (T₁ p.1 - Ex w₁ T₁ h)) * exp (t * (T₂ p.2 - Ex w₂ T₂ h)) := by
    funext p; rw [← exp_add]; congr 1; ring
  rw [e, Ex_prod_mul _ _ (fun u => exp (t * (T₁ u - Ex w₁ T₁ h)))
    (fun v => exp (t * (T₂ v - Ex w₂ T₂ h)))]
  have e2 : exp (t ^ 2 * (v₁ + v₂) / 2) = exp (t ^ 2 * v₁ / 2) * exp (t ^ 2 * v₂ / 2) := by
    rw [← exp_add]; congr 1; ring
  rw [e2]
  exact mul_le_mul (s1 t) (s2 t) (Ex_nonneg p2 fun _ => (exp_pos _).le) (exp_pos _).le

lemma Mo.prod [Preorder U] [Preorder V] {w₁ : U → ℝ[X]} {w₂ : V → ℝ[X]} {h : ℝ}
    (p1 : Prob w₁ h) (p2 : Prob w₂ h) (m1 : Mo w₁ h) (m2 : Mo w₂ h) : Mo (prodW w₁ w₂) h := by
  intro T hT
  rw [D1_prod]
  refine add_nonneg (sum_nonneg fun v _ => mul_nonneg (p2.pos v).le (m1 _ ?_))
    (sum_nonneg fun u _ => mul_nonneg (p1.pos u).le (m2 _ ?_))
  · exact fun a b hab => hT (show (a, v) ≤ (b, v) from ⟨hab, le_rfl⟩)
  · exact fun a b hab => hT (show (u, a) ≤ (u, b) from ⟨le_rfl, hab⟩)

/-! ## Independent copies -/

/-- Weights of `n` independent copies. -/
def iidW (w : U → ℝ[X]) (n : ℕ) : (Fin n → U) → ℝ[X] := fun c => ∏ i, w (c i)

lemma iidW_succ (w : U → ℝ[X]) (n : ℕ) (c : Fin (n + 1) → U) :
    iidW w (n + 1) c = prodW w (iidW w n) ((Fin.consEquiv fun _ => U).symm c) := by
  simp [iidW, prodW, Fin.prod_univ_succ, Fin.consEquiv, Fin.tail]

lemma Prob.iid {w : U → ℝ[X]} {h : ℝ} (hw : Prob w h) (n : ℕ) : Prob (iidW w n) h := by
  refine ⟨?_, fun c => ?_⟩
  · unfold iidW
    rw [← Fintype.prod_sum (fun _ : Fin n => w)]
    simp [hw.norm]
  · rw [iidW, eval_prod]; exact prod_pos fun i _ => hw.pos _

/-- Sum of the statistic over the copies. -/
def sumT (T : U → ℝ) (n : ℕ) : (Fin n → U) → ℝ := fun c => ∑ i, T (c i)

lemma sumT_succ (T : U → ℝ) (n : ℕ) (c : Fin (n + 1) → U) :
    sumT T (n + 1) c = T ((Fin.consEquiv fun _ => U).symm c).1
      + sumT T n ((Fin.consEquiv fun _ => U).symm c).2 := by
  simp [sumT, Fin.sum_univ_succ, Fin.consEquiv, Fin.tail]

lemma iid_step (w : U → ℝ[X]) (T : U → ℝ) (n : ℕ) :
    iidW w (n + 1) = (fun c => prodW w (iidW w n) ((Fin.consEquiv fun _ => U).symm c)) ∧
    sumT T (n + 1) = fun c => (fun p : U × (Fin n → U) => T p.1 + sumT T n p.2)
      ((Fin.consEquiv fun _ => U).symm c) :=
  ⟨funext (iidW_succ w n), funext (sumT_succ T n)⟩

lemma iidW_zero (w : U → ℝ[X]) (c : Fin 0 → U) : iidW w 0 c = 1 := by simp [iidW]

lemma iid_bounds {w : U → ℝ[X]} {T : U → ℝ} {h Λ H Γ : ℝ} (hw : Prob w h) (b1 : B1 w T h Λ)
    (b2 : B2 w T h H Γ) (hΛ : 0 ≤ Λ) (n : ℕ) :
    B1 (iidW w n) (sumT T n) h (n * Λ) ∧
    B2 (iidW w n) (sumT T n) h (n * H) (n * Γ + n * (n - 1) * Λ ^ 2) := by
  induction n with
  | zero =>
    have z1 : ∀ c : Fin 0 → U, (iidW w 0 c).derivative = 0 := fun c => by
      rw [iidW_zero, derivative_one]
    constructor
    · intro g g' a _ _
      simp [D1, z1]
    · intro g g' g'' a b _ _ _ _
      simp [D2, z1]
  | succ n ih =>
    obtain ⟨e1, e2⟩ := iid_step w T n
    constructor
    · intro g g' a hg ha
      have := B1.prod hw (hw.iid n) b1 ih.1 g g' a hg ha
      rw [← D1_equiv (Fin.consEquiv fun _ => U).symm] at this
      rw [e1, e2]
      refine this.trans (le_of_eq ?_)
      push_cast; ring
    · intro g g' g'' a b hg hg' ha hb
      have := B2.prod hw (hw.iid n) b1 ih.1 b2 ih.2 (mul_nonneg (Nat.cast_nonneg n) hΛ)
        g g' g'' a b hg hg' ha hb
      rw [← D2_equiv (Fin.consEquiv fun _ => U).symm] at this
      rw [e1, e2]
      refine this.trans (le_of_eq ?_)
      push_cast; ring

lemma iid_fisher {w : U → ℝ[X]} {h : ℝ} (hw : Prob w h) (n : ℕ) :
    fisher (iidW w n) h = n * fisher w h := by
  induction n with
  | zero => simp [fisher, iidW_zero]
  | succ n ih =>
    have e : iidW w (n + 1) = fun c => prodW w (iidW w n) ((Fin.consEquiv fun _ => U).symm c) :=
      funext (iidW_succ w n)
    rw [e, fisher_equiv, fisher_prod hw (hw.iid n), ih]
    push_cast; ring

lemma iid_SG {w : U → ℝ[X]} {T : U → ℝ} {h v : ℝ} (hw : Prob w h) (s : SG w T h v) (n : ℕ) :
    SG (iidW w n) (sumT T n) h (n * v) := by
  induction n with
  | zero =>
    intro t
    have p := hw.iid 0
    have c : sumT T 0 = fun _ => (0:ℝ) := funext fun c => by simp [sumT]
    have e : (fun u : Fin 0 → U => exp (t * (sumT T 0 u - Ex (iidW w 0) (sumT T 0) h)))
        = fun _ => 1 := by
      funext u
      rw [c, p.Ex_const, sub_self, mul_zero, exp_zero]
    rw [e, p.Ex_const]
    simp
  | succ n ih =>
    intro t
    obtain ⟨e1, e2⟩ := iid_step w T n
    have := SG.prod hw (hw.iid n) s ih t
    set e := (Fin.consEquiv fun _ : Fin (n+1) => U).symm with he
    rw [e1, e2, Ex_equiv e (prodW w (iidW w n)) (fun p => T p.1 + sumT T n p.2)]
    have r := Ex_equiv e (prodW w (iidW w n)) (fun p => exp (t * (T p.1 + sumT T n p.2
      - Ex (prodW w (iidW w n)) (fun p => T p.1 + sumT T n p.2) h))) h
    refine r.le.trans (this.trans (le_of_eq ?_))
    congr 1; push_cast; ring

lemma iid_Mo [Preorder U] {w : U → ℝ[X]} {h : ℝ} (hw : Prob w h) (m : Mo w h) (n : ℕ) :
    Mo (iidW w n) h := by
  induction n with
  | zero =>
    intro T _
    simp [D1, iidW_zero]
  | succ n ih =>
    intro T hT
    set e := Fin.consEquiv fun _ : Fin (n+1) => U with he
    have key := Mo.prod hw (hw.iid n) m ih (fun p => T (e p)) (by
      rintro ⟨a, c⟩ ⟨b, d⟩ ⟨h1, h2⟩
      refine hT fun i => ?_
      refine Fin.cases ?_ (fun j => ?_) i
      · simpa [he, Fin.consEquiv] using h1
      · simpa [he, Fin.consEquiv] using h2 j)
    have r := D1_equiv e.symm (prodW w (iidW w n)) (fun p => T (e p)) h
    simp only [Equiv.apply_symm_apply] at r
    have e1 : iidW w (n + 1) = fun c => prodW w (iidW w n) (e.symm c) := funext (iidW_succ w n)
    rw [e1, r]
    exact key

end AR
