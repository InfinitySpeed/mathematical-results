import AR.Hier

/-!
# The induction step
-/

noncomputable section

namespace AR

open Finset Real Polynomial

variable {B K : ℕ} {β : ℝ}

set_option maxHeartbeats 4000000 in
lemma inv_succ (par : Par B K β) (k : ℕ) (I : Inv B K β k) : Inv B K β (k + 1) := by
  have B50 := par.B50
  have B0 : (0:ℝ) < B := by exact_mod_cast (by omega : 0 < B)
  have K0 : (0:ℝ) < K := by have := par.K1; exact_mod_cast (by omega : 0 < K)
  have q20 := par.q20
  set q := qr B β with hq
  have q0 : 0 < q := by linarith
  set u := q ^ k with hu
  have u0 : 0 < u := pow_pos q0 k
  have u2 : q ^ (2 * k) = u ^ 2 := by rw [hu, ← pow_mul, mul_comm]
  set τ := tau B β (k + 1) with hτ
  have τ0 : 0 < τ := by
    rw [hτ]; unfold tau; rw [← hq]; positivity
  have τk : tau B β k = 200 * τ := by
    rw [hτ]; unfold tau; rw [pow_succ]; ring
  have τe : τ = 1 / (20 * q) * (1 / 200) ^ (k + 1) := by rw [hτ, hq]; rfl
  set χ := chi B K β k with hχ
  -- susceptibility at level k
  have χb : 9 / 10 * u ≤ χ ∧ χ ≤ 11 / 10 * u := by
    have h := abs_le.1 I.chi_near
    rw [← hq, ← hχ, ← hu] at h
    have p : (0:ℝ) ≤ (1 / 2) ^ k := by positivity
    have h1 : 9 / 10 ≤ χ / u := by linarith [h.1]
    have h2 : χ / u ≤ 11 / 10 := by linarith [h.2]
    rw [le_div_iff₀ u0] at h1
    rw [div_le_iff₀ u0] at h2
    exact ⟨h1, h2⟩
  have χ0 : 0 < χ := lt_of_lt_of_le (by positivity) χb.1
  set μ := muc B K β k with hμ
  have μe : μ = 2 * (q - 1) / χ := by rw [hμ, muc, ← hq, ← hχ]
  have μ0 : 0 < μ := by rw [μe]; exact div_pos (by linarith) χ0
  have μχ : μ * χ = 2 * (q - 1) := by rw [μe, div_mul_cancel₀ _ χ0.ne']
  have μu : μ ≤ 20 / 9 * (q - 1) / u := by
    rw [μe, div_le_div_iff₀ χ0 u0]
    have := mul_le_mul_of_nonneg_left χb.1 (by linarith : 0 ≤ 20 / 9 * (q - 1))
    nlinarith
  set Λ := 6 / 5 * u with hΛ
  set H := 4 / q * u ^ 2 / tau B β k with hH
  set ΓS := 3 * u ^ 2 / B + Λ ^ 2 with hΓS
  have Λ0 : 0 ≤ Λ := by positivity
  have H0 : 0 ≤ H := by rw [hH, τk]; positivity
  have ΓS0 : 0 ≤ ΓS := by positivity
  have ΓSle : ΓS ≤ 3 / 2 * u ^ 2 := by
    have : 3 * u ^ 2 / B ≤ 3 * u ^ 2 / 50 := by
      refine div_le_div_of_nonneg_left (by positivity) (by norm_num) ?_
      exact_mod_cast B50
    rw [hΓS, hΛ]; nlinarith [sq_nonneg u]
  set m := μ * Λ with hm
  have m0 : 0 ≤ m := mul_nonneg μ0.le Λ0
  have mle : m ≤ 8 / 3 * (q - 1) := by
    have := mul_le_mul_of_nonneg_right μu Λ0
    refine this.trans (le_of_eq ?_)
    rw [hΛ]; field_simp; ring
  -- the fields stay in the window
  have wid0 : ∀ j, 0 ≤ wid B β j := fun j => by
    unfold wid; rw [← hq]; positivity
  have widk : wid B β (k + 1) + μ * τ ≤ wid B β k := by
    have a : μ * τ ≤ 20 / 9 * (q - 1) / u * τ := mul_le_mul_of_nonneg_right μu τ0.le
    set r : ℝ := (1 / 200) ^ (k + 1) with hr
    have r0 : 0 < r := by positivity
    have e1 : wid B β (k + 1) = 202 / 1000 * (r / 200) / (u * q) := by
      unfold wid; rw [← hq, pow_succ (1/200 : ℝ) (k+1), ← hr, pow_succ q k, ← hu]; ring
    have e2 : wid B β k = 202 / 1000 * r / u := by
      unfold wid; rw [← hq, ← hr, ← hu]
    have e3 : 20 / 9 * (q - 1) / u * τ = (q - 1) / q * (r / u) / 9 := by
      rw [τe]; field_simp
    have f1 : (q - 1) / q * (r / u) / 9 ≤ r / u / 9 := by
      have : (q - 1) / q ≤ 1 := (div_le_one q0).2 (by linarith)
      have := mul_le_mul_of_nonneg_right this (div_nonneg r0.le u0.le)
      linarith
    have f2 : 202 / 1000 * (r / 200) / (u * q) ≤ r / u / 1000 := by
      have e : 202 / 1000 * (r / 200) / (u * q) = r / u * (202 / 200000 / q) := by
        field_simp; ring
      have : 202 / 200000 / q ≤ 1 / 1000 := by
        rw [div_le_iff₀ q0]; linarith
      have := mul_le_mul_of_nonneg_left this (div_nonneg r0.le u0.le)
      rw [e]; linarith
    have ru : 0 ≤ r / u := div_nonneg r0.le u0.le
    have e4 : 202 / 1000 * r / u = 202 / 1000 * (r / u) := by ring
    rw [e1, e2, e4]
    rw [e3] at a
    linarith
  have J : ∀ h, |h| ≤ wid B β (k + 1) → ∀ x : ℝ, |h + μ * psi τ x| ≤ wid B β k := by
    intro h hh x
    refine (abs_add_le _ _).trans (le_trans (add_le_add hh ?_) widk)
    rw [abs_mul, abs_of_pos μ0]
    exact mul_le_mul_of_nonneg_left (abs_psi_le τ0 x) μ0.le
  have J' : ∀ h, |h| ≤ wid B β (k + 1) → |h| ≤ wid B β k := fun h hh => by
    refine le_trans hh (le_trans ?_ widk)
    exact le_add_of_nonneg_right (mul_nonneg μ0.le τ0.le)
  -- the two families of B blocks of level k
  set w := iidW (Wt B K β k) B with hw
  set S : (Fin B → Cfg B K k) → ℝ := fun s => sumT (Mm B K k) B s / B with hS
  have P : ∀ y, |y| ≤ wid B β k → Prob w y := fun y hy => (I.prob y hy).iid B
  have wnorm : ∑ c, w c = 1 := (P 0 (by simpa using wid0 k)).norm
  have knorm : ∑ c, Wt B K β k c = 1 := (I.prob 0 (by simpa using wid0 k)).norm
  have b1S : ∀ y, |y| ≤ wid B β k → B1 w S y Λ := by
    intro y hy
    have b := (iid_bounds (I.prob y hy) (I.b1 y hy) (I.b2 y hy) (by positivity) B).1.div B0
    refine fun g g' a hg ha => (b g g' a hg ha).trans (le_of_eq ?_)
    rw [← hq, ← hu, ← hΛ, mul_div_cancel_left₀ _ B0.ne']
  have b2S : ∀ y, |y| ≤ wid B β k → B2 w S y H ΓS := by
    intro y hy
    have b := (iid_bounds (I.prob y hy) (I.b1 y hy) (I.b2 y hy) (by positivity) B).2.div B0
    refine B2.mono (T := S) b (le_of_eq ?_) ?_
    · rw [← hq, u2, ← hH, mul_div_cancel_left₀ _ B0.ne']
    · rw [← hq, u2, ← hu, ← hΛ, hΓS, div_le_iff₀ (pow_pos B0 2)]
      have : (3 * u ^ 2 / B + Λ ^ 2) * (B:ℝ) ^ 2 = 3 * u ^ 2 * B + Λ ^ 2 * (B:ℝ) ^ 2 := by
        field_simp
      rw [this]
      nlinarith [mul_nonneg B0.le (sq_nonneg Λ)]
  have fiS : ∀ y, |y| ≤ wid B β k → fisher w y ≤ B * (2 * K * (2 * B : ℝ) ^ k) := by
    intro y hy
    rw [hw, iid_fisher (I.prob y hy)]
    exact mul_le_mul_of_nonneg_left (I.fi y hy) B0.le
  set vk := 2 * (9 * q ^ 2 / B) ^ k / K with hvk
  have vk0 : 0 < vk := by rw [hvk]; positivity
  have sgS : ∀ y, |y| ≤ wid B β k → SG w S y (vk / B) := by
    intro y hy
    have b := (iid_SG (I.prob y hy) (I.sg y hy) B).div B0
    rw [← hq, ← hvk] at b
    have e : (B:ℝ) * vk / (B:ℝ) ^ 2 = vk / B := by field_simp
    rw [e] at b
    exact b
  have moS : ∀ y, |y| ≤ wid B β k → Mo w y := fun y hy => iid_Mo (I.prob y hy) (I.mo y hy) B
  have S1 : ∀ s, |S s| ≤ 1 := by
    intro s
    rw [hS]
    simp only
    rw [abs_div, abs_of_pos B0, div_le_one B0]
    refine (abs_sum_le_sum_abs _ _).trans ?_
    refine (sum_le_sum fun i _ => Mm_le par k (s i)).trans (le_of_eq ?_)
    simp
  have Smono : Monotone S := fun a b hab =>
    div_le_div_of_nonneg_right (sum_le_sum fun i _ => Mm_mono k (hab i)) B0.le
  -- mean of a block of level k
  set F : ℝ → ℝ := Ex (Wt B K β k) (Mm B K k) with hF
  have FS : ∀ y, Ex w S y = F y := by
    intro y
    rw [hS, Ex_div, hw, Ex_iid knorm, hF, mul_div_cancel_left₀ _ B0.ne']
  have F'S : ∀ y, D1 w S y = D1 (Wt B K β k) (Mm B K k) y := by
    intro y
    rw [hS, D1_div, hw, D1_iid knorm, mul_div_cancel_left₀ _ B0.ne']
  set F' : ℝ → ℝ := D1 (Wt B K β k) (Mm B K k) with hF'
  have dF : ∀ y, HasDerivAt F (F' y) y := fun y => hasDerivAt_Ex _ _ y
  have F'le : ∀ y, |y| ≤ wid B β k → |F' y| ≤ Λ := by
    intro y hy
    have := I.b1 y hy (fun x => x) (fun _ => 1) 1 (fun x => hasDerivAt_id x) (fun _ => by simp)
    rw [← hq, ← hu, ← hΛ, mul_one] at this
    exact this
  have F''le : ∀ y, |y| ≤ wid B β k → |D2 (Wt B K β k) (Mm B K k) y| ≤ H := by
    intro y hy
    have := I.b2 y hy (fun x => x) (fun _ => 1) (fun _ => 0) 1 0 (fun x => hasDerivAt_id x)
      (fun x => hasDerivAt_const x 1) (fun _ => by simp) (fun _ => by simp)
    rw [← hq, u2, ← hH, mul_one, mul_zero, add_zero] at this
    exact this
  have Flip : ∀ y z, |y| ≤ wid B β k → |z| ≤ wid B β k → |F y - F z| ≤ Λ * |y - z| := by
    intro y z hy hz
    have := Convex.norm_image_sub_le_of_norm_hasDerivWithin_le
      (s := Set.Icc (-wid B β k) (wid B β k)) (C := Λ)
      (fun x _ => (dF x).hasDerivWithinAt)
      (fun x hx => by rw [Real.norm_eq_abs]; exact F'le x (abs_le.2 hx)) (convex_Icc _ _)
      (abs_le.1 hz) (abs_le.1 hy)
    simpa only [Real.norm_eq_abs] using this
  have F0 : F 0 = 0 := by
    obtain ⟨e, e1, e2⟩ := I.flip
    have h1 : ∀ c, (Wt B K β k (e c)).eval 0 = (Wt B K β k c).eval 0 := by
      intro c
      rw [← e1, eval_comp, eval_neg, eval_X, neg_zero]
    have h2 := Ex_equiv e (Wt B K β k) (Mm B K k) 0
    have h3 : Ex (fun c => Wt B K β k (e c)) (fun c => Mm B K k (e c)) 0 = -F 0 := by
      rw [hF]
      unfold Ex
      rw [← sum_neg_distrib]
      refine sum_congr rfl fun c _ => ?_
      show (Wt B K β k (e c)).eval 0 * Mm B K k (e c) = _
      rw [h1, e2, mul_neg]
    rw [h3, ← hF] at h2
    linarith
  -- the weights of level k+1
  set d : (Fin B → Cfg B K k) → ℝ := fun s => μ * psi τ (S s) with hd
  have dlt_eq : ∀ s, dlt B K β k s = d s := fun s => rfl
  have W1 : Wt B K β (k + 1) = fun c : (Fin B → Cfg B K k) × (Fin B → Cfg B K k) =>
      w c.1 * (w c.2).comp (X + C (d c.1)) := Wt_succ B K β k
  have evalW : ∀ (h : ℝ) (s f : Fin B → Cfg B K k),
      (w s * (w f).comp (X + C (d s))).eval h = (w s).eval h * (w f).eval (h + d s) := by
    intro h s f
    rw [eval_mul, eval_comp, eval_add, eval_X, eval_C]
  have prob1 : ∀ h, |h| ≤ wid B β (k + 1) → Prob (Wt B K β (k + 1)) h := by
    intro h hh
    rw [W1]
    refine ⟨?_, fun c => ?_⟩
    · show ∑ c : (Fin B → Cfg B K k) × (Fin B → Cfg B K k),
        w c.1 * (w c.2).comp (X + C (d c.1)) = 1
      rw [Fintype.sum_prod_type]
      simp only [← mul_sum]
      have : ∀ s, ∑ f, (w f).comp (X + C (d s)) = 1 := fun s => by
        rw [← Polynomial.sum_comp, wnorm, one_comp]
      simp only [this, mul_one, wnorm]
    · rw [evalW]
      exact mul_pos ((P h (J' h hh)).pos _) ((P _ (J h hh _)).pos _)
  have M1 : Mm B K (k + 1) = fun c : (Fin B → Cfg B K k) × (Fin B → Cfg B K k) =>
      (S c.1 + S c.2) / 2 := Mm_succ B K k
  -- derivative of the composite expectation
  have D1w : ∀ (T : (Fin B → Cfg B K k) × (Fin B → Cfg B K k) → ℝ) (h : ℝ),
      D1 (Wt B K β (k + 1)) T h =
        D1 w (fun s => ∑ f, (w f).eval (h + d s) * T (s, f)) h +
        (∑ s, (w s).eval h * D1 w (fun f => T (s, f)) (h + d s)) +
        ∑ s, (w s).eval h * 0 := by
    intro T h
    rw [W1]
    show ∑ c : (Fin B → Cfg B K k) × (Fin B → Cfg B K k),
        (w c.1 * (w c.2).comp (X + C (d c.1))).derivative.eval h * T c = _
    simp only [mul_zero, sum_const_zero, add_zero]
    rw [Fintype.sum_prod_type]
    unfold D1
    rw [← sum_add_distrib]
    refine sum_congr rfl fun s _ => ?_
    simp only [mul_sum]
    rw [← sum_add_distrib]
    refine sum_congr rfl fun f _ => ?_
    rw [derivative_mul, derivative_comp]
    simp only [derivative_add, derivative_X, derivative_C, add_zero, one_mul, eval_add, eval_mul,
      eval_comp, eval_X, eval_C]
    ring
  have Exw : ∀ (T : (Fin B → Cfg B K k) × (Fin B → Cfg B K k) → ℝ) (h : ℝ),
      Ex (Wt B K β (k + 1)) T h = Ex w (fun s => Ex w (fun f => T (s, f)) (h + d s)) h := by
    intro T h
    rw [W1]
    show ∑ c : (Fin B → Cfg B K k) × (Fin B → Cfg B K k),
        (w c.1 * (w c.2).comp (X + C (d c.1))).eval h * T c = _
    rw [Fintype.sum_prod_type]
    unfold Ex
    refine sum_congr rfl fun s _ => ?_
    rw [mul_sum]
    refine sum_congr rfl fun f _ => ?_
    rw [evalW]; ring
  -- monotonicity
  have mo1 : ∀ h, |h| ≤ wid B β (k + 1) → Mo (Wt B K β (k + 1)) h := by
    intro h hh
    change ∀ T : (Fin B → Cfg B K k) × (Fin B → Cfg B K k) → ℝ, Monotone T →
      0 ≤ D1 (Wt B K β (k + 1)) T h
    intro T hT
    rw [D1w]
    simp only [mul_zero, sum_const_zero, add_zero]
    have mf : ∀ s : Fin B → Cfg B K k, Monotone (fun f => T (s, f)) := fun s a b hab =>
      hT (show (s, a) ≤ (s, b) from ⟨le_rfl, hab⟩)
    refine add_nonneg (moS h (J' h hh) _ ?_) (sum_nonneg fun s _ => ?_)
    · intro s t hst
      have dm : d s ≤ d t :=
        mul_le_mul_of_nonneg_left (psi_mono τ0.ne' (Smono hst)) μ0.le
      have inner : Ex w (fun f => T (s, f)) (h + d s) ≤ Ex w (fun f => T (s, f)) (h + d t) := by
        have mon : MonotoneOn (Ex w (fun f => T (s, f)))
            (Set.Icc (-wid B β k) (wid B β k)) := by
          refine monotoneOn_of_deriv_nonneg (convex_Icc _ _) ?_ ?_ ?_
          · exact fun y _ => (hasDerivAt_Ex _ _ y).continuousAt.continuousWithinAt
          · exact fun y _ => (hasDerivAt_Ex _ _ y).differentiableAt.differentiableWithinAt
          · intro y hy
            rw [(hasDerivAt_Ex _ _ y).deriv]
            have hy' := interior_subset hy
            exact moS y (abs_le.2 hy') _ (mf s)
        exact mon (abs_le.1 (J h hh (S s))) (abs_le.1 (J h hh (S t))) (by linarith)
      refine inner.trans (Ex_mono (P _ (J h hh (S t))) fun f => ?_)
      exact hT (show (s, f) ≤ (t, f) from ⟨hst, le_rfl⟩)
    · exact mul_nonneg ((P h (J' h hh)).pos s).le (moS _ (J h hh (S s)) _ (mf s))
  -- second derivative
  have b2next : ∀ h, |h| ≤ wid B β (k + 1) → B2 (Wt B K β (k + 1)) (Mm B K (k + 1)) h
      (4 / q * q ^ (2 * (k + 1)) / τ) (3 * q ^ (2 * (k + 1))) := by
    intro h hh g g' g'' a b hg hg' ha hb
    have a0 : 0 ≤ a := (abs_nonneg _).trans (ha 0)
    have b0 : 0 ≤ b := (abs_nonneg _).trans (hb 0)
    have hJ' := J' h hh
    set y : ℝ → ℝ := fun x => h + μ * psi τ x with hy
    have yJ : ∀ x, |y x| ≤ wid B β k := J h hh
    have dy : ∀ x, HasDerivAt y (μ * psi1 τ x) x := fun x =>
      ((hasDerivAt_psi τ0.ne' x).const_mul μ).const_add h
    -- the inner functions
    set g0 : ℝ → (Fin B → Cfg B K k) → ℝ := fun x f => g ((x + S f) / 2) with hg0
    set g1 : ℝ → (Fin B → Cfg B K k) → ℝ := fun x f => g' ((x + S f) / 2) / 2 with hg1
    set g2 : ℝ → (Fin B → Cfg B K k) → ℝ := fun x f => g'' ((x + S f) / 2) / 4 with hg2
    have half : ∀ (s x : ℝ), HasDerivAt (fun x => (x + s) / 2) (1 / 2) x := fun s x =>
      ((hasDerivAt_id x).add_const s).div_const 2
    have dg0 : ∀ f x, HasDerivAt (fun x => g0 x f) (g1 x f) x := by
      intro f x
      refine ((hg _).comp x (half (S f) x)).congr_deriv ?_
      simp only [hg1]; ring
    have dg1 : ∀ f x, HasDerivAt (fun x => g1 x f) (g2 x f) x := by
      intro f x
      refine (((hg' _).comp x (half (S f) x)).div_const 2).congr_deriv ?_
      simp only [hg2]; ring
    set G00 : ℝ → ℝ := fun x => ∑ f, (w f).eval (y x) * g0 x f with hG00
    set G10 : ℝ → ℝ := fun x => ∑ f, (w f).derivative.eval (y x) * g0 x f with hG10
    set G20 : ℝ → ℝ := fun x => ∑ f, (w f).derivative.derivative.eval (y x) * g0 x f with hG20
    set G01 : ℝ → ℝ := fun x => ∑ f, (w f).eval (y x) * g1 x f with hG01
    set G11 : ℝ → ℝ := fun x => ∑ f, (w f).derivative.eval (y x) * g1 x f with hG11
    set G02 : ℝ → ℝ := fun x => ∑ f, (w f).eval (y x) * g2 x f with hG02
    have dP : ∀ (p : ℝ[X]) (x : ℝ),
        HasDerivAt (fun x => p.eval (y x)) (p.derivative.eval (y x) * (μ * psi1 τ x)) x :=
      fun p x => (p.hasDerivAt (y x)).comp x (dy x)
    have dG00 : ∀ x, HasDerivAt G00 (μ * psi1 τ x * G10 x + G01 x) x := by
      intro x
      refine (HasDerivAt.fun_sum fun f _ => (dP (w f) x).mul (dg0 f x)).congr_deriv ?_
      simp only [hG10, hG01, mul_sum]
      rw [← sum_add_distrib]
      exact sum_congr rfl fun f _ => by ring
    have dG10 : ∀ x, HasDerivAt G10 (μ * psi1 τ x * G20 x + G11 x) x := by
      intro x
      refine (HasDerivAt.fun_sum fun f _ => (dP (w f).derivative x).mul (dg0 f x)).congr_deriv ?_
      simp only [hG20, hG11, mul_sum]
      rw [← sum_add_distrib]
      exact sum_congr rfl fun f _ => by ring
    have dG01 : ∀ x, HasDerivAt G01 (μ * psi1 τ x * G11 x + G02 x) x := by
      intro x
      refine (HasDerivAt.fun_sum fun f _ => (dP (w f) x).mul (dg1 f x)).congr_deriv ?_
      simp only [hG11, hG02, mul_sum]
      rw [← sum_add_distrib]
      exact sum_congr rfl fun f _ => by ring
    -- bounds on the inner functions
    have g1le : ∀ x f, |g1 x f| ≤ a / 2 := fun x f => by
      simp only [hg1]; rw [abs_div, abs_two]
      exact div_le_div_of_nonneg_right (ha _) zero_le_two
    have g2le : ∀ x f, |g2 x f| ≤ b / 4 := fun x f => by
      simp only [hg2]; rw [abs_div, abs_of_pos (by norm_num : (0:ℝ) < 4)]
      exact div_le_div_of_nonneg_right (hb _) (by norm_num)
    have sg0 : ∀ x s, HasDerivAt (fun t => g ((x + t) / 2)) (g' ((x + s) / 2) / 2) s := by
      intro x s
      refine ((hg _).comp s (((hasDerivAt_id s).const_add x).div_const 2)).congr_deriv ?_
      simp only [id_eq]; ring
    have sg1 : ∀ x s, HasDerivAt (fun t => g' ((x + t) / 2) / 2) (g'' ((x + s) / 2) / 4) s := by
      intro x s
      refine (((hg' _).comp s (((hasDerivAt_id s).const_add x).div_const 2)).div_const 2
        ).congr_deriv ?_
      simp only [id_eq]; ring
    have G10le : ∀ x, |G10 x| ≤ Λ * (a / 2) := fun x =>
      b1S (y x) (yJ x) (fun t => g ((x + t) / 2)) (fun t => g' ((x + t) / 2) / 2) (a / 2)
        (sg0 x) (fun t => by
          rw [abs_div, abs_two]; exact div_le_div_of_nonneg_right (ha _) zero_le_two)
    have G20le : ∀ x, |G20 x| ≤ H * (a / 2) + ΓS * (b / 4) := fun x =>
      b2S (y x) (yJ x) (fun t => g ((x + t) / 2)) (fun t => g' ((x + t) / 2) / 2)
        (fun t => g'' ((x + t) / 2) / 4) (a / 2) (b / 4) (sg0 x) (sg1 x)
        (fun t => by rw [abs_div, abs_two]; exact div_le_div_of_nonneg_right (ha _) zero_le_two)
        (fun t => by
          rw [abs_div, abs_of_pos (by norm_num : (0:ℝ) < 4)]
          exact div_le_div_of_nonneg_right (hb _) (by norm_num))
    have G01le : ∀ x, |G01 x| ≤ a / 2 := fun x => (P _ (yJ x)).abs_Ex_le (g1le x)
    have G11le : ∀ x, |G11 x| ≤ Λ * (b / 4) := fun x =>
      b1S (y x) (yJ x) (fun t => g' ((x + t) / 2) / 2) (fun t => g'' ((x + t) / 2) / 4) (b / 4)
        (sg1 x) (fun t => by
          rw [abs_div, abs_of_pos (by norm_num : (0:ℝ) < 4)]
          exact div_le_div_of_nonneg_right (hb _) (by norm_num))
    have G02le : ∀ x, |G02 x| ≤ b / 4 := fun x => (P _ (yJ x)).abs_Ex_le (g2le x)
    -- the two functions of the sensors' mean
    set W0' : ℝ → ℝ := fun x => μ * psi1 τ x * G10 x + G01 x with hW0'
    set W0'' : ℝ → ℝ := fun x => μ * psi2 τ x * G10 x
      + μ * psi1 τ x * (μ * psi1 τ x * G20 x + G11 x)
      + (μ * psi1 τ x * G11 x + G02 x) with hW0''
    have dW0' : ∀ x, HasDerivAt W0' (W0'' x) x := fun x =>
      (((hasDerivAt_psi1 τ0.ne' x).const_mul μ).mul (dG10 x)).add (dG01 x)
    set c1 := μ * (Λ * (a / 2)) + a / 2 with hc1
    set c2 := μ * (1 / τ) * (Λ * (a / 2)) + μ * (μ * (H * (a / 2) + ΓS * (b / 4)) + Λ * (b / 4))
      + (μ * (Λ * (b / 4)) + b / 4) with hc2
    have mp : ∀ x, |μ * psi1 τ x| ≤ μ := fun x => by
      rw [abs_mul, abs_of_pos μ0]
      exact mul_le_of_le_one_right μ0.le (abs_psi1_le _ _)
    have prod_le : ∀ {p r P R : ℝ}, |p| ≤ P → |r| ≤ R → |p * r| ≤ P * R := fun hp hr => by
      rw [abs_mul]
      exact mul_le_mul hp hr (abs_nonneg _) ((abs_nonneg _).trans hp)
    have sum_le : ∀ {p r P R : ℝ}, |p| ≤ P → |r| ≤ R → |p + r| ≤ P + R := fun hp hr =>
      (abs_add_le _ _).trans (add_le_add hp hr)
    have W0'le : ∀ x, |W0' x| ≤ c1 := fun x => sum_le (prod_le (mp x) (G10le x)) (G01le x)
    have V'le : ∀ x, |μ * psi1 τ x * G20 x + G11 x|
        ≤ μ * (H * (a / 2) + ΓS * (b / 4)) + Λ * (b / 4) := fun x =>
      sum_le (prod_le (mp x) (G20le x)) (G11le x)
    have W0''le : ∀ x, |W0'' x| ≤ c2 := by
      intro x
      have m2 : |μ * psi2 τ x| ≤ μ * (1 / τ) := by
        rw [abs_mul, abs_of_pos μ0]
        exact mul_le_mul_of_nonneg_left (abs_psi2_le τ0 x) μ0.le
      exact sum_le (sum_le (prod_le m2 (G10le x)) (prod_le (mp x) (V'le x)))
        (sum_le (prod_le (mp x) (G11le x)) (G02le x))
    have t1 : |D2 w (fun s => G00 (S s)) h| ≤ H * c1 + ΓS * c2 :=
      b2S h hJ' G00 W0' W0'' c1 c2 dG00 dW0' W0'le W0''le
    have t2 : |D1 w (fun s => G10 (S s)) h|
        ≤ Λ * (μ * (H * (a / 2) + ΓS * (b / 4)) + Λ * (b / 4)) :=
      b1S h hJ' G10 (fun x => μ * psi1 τ x * G20 x + G11 x) _ dG10 V'le
    have t3 : |∑ s, (w s).eval h * G20 (S s)| ≤ H * (a / 2) + ΓS * (b / 4) :=
      (P h hJ').abs_Ex_le fun s => G20le _
    have split : D2 (Wt B K β (k + 1)) (fun c => g (Mm B K (k + 1) c)) h =
        D2 w (fun s => G00 (S s)) h + 2 * D1 w (fun s => G10 (S s)) h
          + ∑ s, (w s).eval h * G20 (S s) := by
      rw [W1, M1]
      show ∑ c : (Fin B → Cfg B K k) × (Fin B → Cfg B K k),
          (w c.1 * (w c.2).comp (X + C (d c.1))).derivative.derivative.eval h
            * g ((S c.1 + S c.2) / 2) = _
      rw [Fintype.sum_prod_type]
      unfold D2 D1
      rw [mul_sum, ← sum_add_distrib, ← sum_add_distrib]
      refine sum_congr rfl fun s _ => ?_
      have yd : y (S s) = h + d s := rfl
      simp only [hG00, hG10, hG20, hg0, yd, mul_sum]
      rw [← sum_add_distrib, ← sum_add_distrib]
      refine sum_congr rfl fun f _ => ?_
      simp only [derivative_mul, derivative_comp, derivative_add, derivative_X, derivative_C,
        add_zero, one_mul, map_add, eval_add, eval_mul, eval_comp, eval_X, eval_C]
      ring
    rw [split]
    refine (abs_add_three _ _ _).trans ?_
    rw [abs_mul, abs_two]
    refine (add_le_add (add_le_add t1 (mul_le_mul_of_nonneg_left t2 zero_le_two)) t3).trans ?_
    have coef : H * c1 + ΓS * c2
        + 2 * (Λ * (μ * (H * (a / 2) + ΓS * (b / 4)) + Λ * (b / 4)))
        + (H * (a / 2) + ΓS * (b / 4))
        = (H * (1 + 3 * m / 2) + ΓS * (m / (2 * τ) + μ ^ 2 * H / 2)) * a
          + (ΓS * (1 / 2 + m + μ ^ 2 * ΓS / 4) + Λ ^ 2 / 2) * b := by
      rw [hc1, hc2, hm]; field_simp; ring
    rw [coef]
    have μ2 : μ ^ 2 ≤ (20 / 9 * q / u) ^ 2 := by
      refine pow_le_pow_left₀ μ0.le (μu.trans ?_) 2
      exact div_le_div_of_nonneg_right (by linarith) u0.le
    have μΓ : μ ^ 2 * ΓS ≤ 200 / 27 * q ^ 2 := by
      refine (mul_le_mul μ2 ΓSle ΓS0 (sq_nonneg _)).trans (le_of_eq ?_)
      field_simp; ring
    have mq : m ≤ 8 / 3 * q := mle.trans (by linarith)
    have e2k : q ^ (2 * (k + 1)) = u ^ 2 * q ^ 2 := by
      rw [mul_add, pow_add, u2]
    refine add_le_add (mul_le_mul_of_nonneg_right ?_ a0) (mul_le_mul_of_nonneg_right ?_ b0)
    · have He : H = u ^ 2 / (50 * q * τ) := by
        rw [hH, τk]; field_simp; ring
      have goal : 4 / q * q ^ (2 * (k + 1)) / τ = u ^ 2 / τ * (4 * q) := by
        rw [e2k]; field_simp
      rw [goal]
      have x1 : H * (1 + 3 * m / 2) ≤ u ^ 2 / τ * (1 / 10) := by
        have : H * (1 + 3 * m / 2) ≤ H * (5 * q) :=
          mul_le_mul_of_nonneg_left (by linarith) H0
        refine this.trans (le_of_eq ?_)
        rw [He]; field_simp; ring
      have x2 : ΓS * (m / (2 * τ)) ≤ u ^ 2 / τ * (2 * q) := by
        have h1 : m / (2 * τ) ≤ (8 / 3 * q) / (2 * τ) :=
          div_le_div_of_nonneg_right mq (by positivity)
        refine (mul_le_mul ΓSle h1 (div_nonneg m0 (by positivity)) (by positivity)).trans
          (le_of_eq ?_)
        field_simp; ring
      have x3 : ΓS * (μ ^ 2 * H / 2) ≤ u ^ 2 / τ * (2 / 27 * q) := by
        have e : ΓS * (μ ^ 2 * H / 2) = (μ ^ 2 * ΓS) * (H / 2) := by ring
        rw [e]
        refine (mul_le_mul_of_nonneg_right μΓ (by positivity)).trans (le_of_eq ?_)
        rw [He]; field_simp; ring
      have U : 0 ≤ u ^ 2 / τ := div_nonneg (sq_nonneg _) τ0.le
      have := mul_le_mul_of_nonneg_left
        (show (1:ℝ) / 10 + 2 * q + 2 / 27 * q ≤ 4 * q by linarith) U
      rw [mul_add]
      linarith
    · rw [e2k]
      have h1 : 1 / 2 + m + μ ^ 2 * ΓS / 4 ≤ 1 / 2 + 8 / 3 * q + 50 / 27 * q ^ 2 := by
        linarith
      have h2 := mul_le_mul ΓSle h1 (by
        have := mul_nonneg (sq_nonneg μ) ΓS0; linarith) (by positivity)
      have h3 : Λ ^ 2 / 2 = u ^ 2 * (18 / 25) := by rw [hΛ]; ring
      have q2 : 400 ≤ q ^ 2 := by nlinarith
      have h4 : 3 / 2 * (1 / 2 + 8 / 3 * q + 50 / 27 * q ^ 2) + 18 / 25 ≤ 3 * q ^ 2 := by
        nlinarith
      have := mul_le_mul_of_nonneg_left h4 (sq_nonneg u)
      rw [h3]
      nlinarith
  -- symmetry
  have flip1 : ∃ e : Cfg B K (k + 1) ≃ Cfg B K (k + 1),
      (∀ c, (Wt B K β (k + 1) c).comp (-X) = Wt B K β (k + 1) (e c)) ∧
      (∀ c, Mm B K (k + 1) (e c) = -Mm B K (k + 1) c) := by
    obtain ⟨e, e1, e2⟩ := I.flip
    set E1 : (Fin B → Cfg B K k) ≃ (Fin B → Cfg B K k) :=
      Equiv.arrowCongr (Equiv.refl (Fin B)) e with hE1
    have E1a : ∀ s, E1 s = fun i => e (s i) := fun s => rfl
    have wflip : ∀ s, (w s).comp (-X) = w (E1 s) := by
      intro s
      rw [hw, E1a]
      unfold iidW
      rw [Polynomial.prod_comp]
      exact prod_congr rfl fun i _ => e1 _
    have Sflip : ∀ s, S (E1 s) = -S s := by
      intro s
      rw [E1a]
      simp only [hS, sumT, e2, sum_neg_distrib, neg_div]
    have dflip : ∀ s, d (E1 s) = -d s := by
      intro s
      simp only [hd, Sflip, psi_neg, mul_neg]
    refine ⟨Equiv.prodCongr E1 E1, ?_, ?_⟩
    · change ∀ c : (Fin B → Cfg B K k) × (Fin B → Cfg B K k),
        (Wt B K β (k + 1) c).comp (-X) = Wt B K β (k + 1) (E1 c.1, E1 c.2)
      rintro ⟨s, f⟩
      rw [W1]
      simp only
      rw [mul_comp, wflip, comp_assoc, dflip, ← wflip f, comp_assoc]
      congr 2
      simp only [add_comp, X_comp, C_comp, neg_comp, map_neg]
      ring
    · change ∀ c : (Fin B → Cfg B K k) × (Fin B → Cfg B K k),
        Mm B K (k + 1) (E1 c.1, E1 c.2) = -Mm B K (k + 1) c
      rintro ⟨s, f⟩
      rw [M1]
      simp only [Sflip]
      ring
  -- sub-Gaussian bound
  have mle' : 1 + m ≤ 3 * q := by linarith
  have sg1 : ∀ h, |h| ≤ wid B β (k + 1) →
      SG (Wt B K β (k + 1)) (Mm B K (k + 1)) h (2 * (9 * q ^ 2 / B) ^ (k + 1) / K) := by
    intro h hh t
    have hJ' := J' h hh
    set f : ℝ → ℝ := fun x => x + F (h + μ * psi τ x) with hf
    have flipf : ∀ x z, |f x - f z| ≤ (1 + m) * |x - z| := by
      intro x z
      have a := Flip _ _ (J h hh x) (J h hh z)
      have b : |(h + μ * psi τ x) - (h + μ * psi τ z)| ≤ μ * |x - z| := by
        have e : (h + μ * psi τ x) - (h + μ * psi τ z) = μ * (psi τ x - psi τ z) := by ring
        rw [e, abs_mul, abs_of_pos μ0]
        exact mul_le_mul_of_nonneg_left (psi_lip τ0.ne' x z) μ0.le
      have c := a.trans (mul_le_mul_of_nonneg_left b Λ0)
      have e : f x - f z = (x - z) + (F (h + μ * psi τ x) - F (h + μ * psi τ z)) := by
        simp only [hf]; ring
      rw [e]
      refine (abs_add_le _ _).trans ?_
      have : Λ * (μ * |x - z|) = m * |x - z| := by rw [hm]; ring
      linarith
    set mf := Ex w (fun s => f (S s)) h with hmf
    have mean : Ex (Wt B K β (k + 1)) (Mm B K (k + 1)) h = mf / 2 := by
      refine (Exw (Mm B K (k + 1)) h).trans ?_
      rw [M1]
      have e : (fun s => Ex w (fun f' => (S s + S f') / 2) (h + d s))
          = fun s => f (S s) / 2 := by
        funext s
        have p := P _ (J h hh (S s))
        rw [Ex_div, Ex_add, p.Ex_const, FS]
      simp only
      rw [e, Ex_div]
    rw [mean]
    refine le_of_eq_of_le (Exw (fun c => exp (t * (Mm B K (k + 1) c - mf / 2))) h) ?_
    have inner : ∀ s, Ex w (fun f' => exp (t * (Mm B K (k + 1) (s, f') - mf / 2))) (h + d s)
        ≤ exp (t ^ 2 * (vk / B) / 8) * exp (t / 2 * (f (S s) - mf)) := by
      intro s
      have p := sgS _ (J h hh (S s)) (t / 2)
      rw [FS] at p
      have e : (fun f' => exp (t * (Mm B K (k + 1) (s, f') - mf / 2)))
          = fun f' => exp (t / 2 * (f (S s) - mf))
              * exp (t / 2 * (S f' - F (h + d s))) := by
        funext f'
        rw [← exp_add, M1]
        congr 1
        simp only [hf, hd]; ring
      rw [e, Ex_smul, mul_comm (exp (t ^ 2 * (vk / B) / 8))]
      refine mul_le_mul_of_nonneg_left (p.trans (le_of_eq ?_)) (exp_pos _).le
      congr 1; ring
    refine (Ex_mono (P h hJ') inner).trans ?_
    rw [Ex_smul]
    have L := SG.lipschitz (P h hJ') (sgS h hJ') flipf (by linarith) (t / 2)
    rw [← hmf] at L
    refine (mul_le_mul_of_nonneg_left L (exp_pos _).le).trans ?_
    rw [← exp_add]
    refine exp_le_exp.2 ?_
    have next : 2 * (9 * q ^ 2 / B) ^ (k + 1) / K = vk * (9 * q ^ 2 / B) := by
      rw [hvk, pow_succ]; ring
    have l1 : (1 + m) ^ 2 ≤ 9 * q ^ 2 := by
      have := pow_le_pow_left₀ (by linarith : 0 ≤ 1 + m) mle' 2
      nlinarith
    have l2 : 1 ≤ (1 + m) ^ 2 := by nlinarith
    rw [next]
    have X : 0 ≤ t ^ 2 * (vk / B) := mul_nonneg (sq_nonneg _) (div_nonneg vk0.le B0.le)
    have y1 := mul_le_mul_of_nonneg_left (show 1 / 8 + (1 + m) ^ 2 / 4 ≤ 9 * q ^ 2 / 2 by
      linarith) X
    have e1 : t ^ 2 * (vk * (9 * q ^ 2 / B)) / 2 = t ^ 2 * (vk / B) * (9 * q ^ 2 / 2) := by ring
    have e2 : t ^ 2 * (vk / B) / 8 + (t / 2) ^ 2 * (1 + m) ^ 2 * (vk / B)
        = t ^ 2 * (vk / B) * (1 / 8 + (1 + m) ^ 2 / 4) := by ring
    rw [e1, e2]
    exact y1
  -- Fisher information
  have fi1 : ∀ h, |h| ≤ wid B β (k + 1) →
      fisher (Wt B K β (k + 1)) h ≤ 2 * K * (2 * B : ℝ) ^ (k + 1) := by
    intro h hh
    have hJ' := J' h hh
    have key : fisher (Wt B K β (k + 1)) h
        = fisher w h + ∑ s, (w s).eval h * fisher w (h + d s) := by
      rw [W1]
      show ∑ c : (Fin B → Cfg B K k) × (Fin B → Cfg B K k),
          (w c.1 * (w c.2).comp (X + C (d c.1))).derivative.eval h ^ 2
            / (w c.1 * (w c.2).comp (X + C (d c.1))).eval h = _
      rw [Fintype.sum_prod_type]
      unfold fisher
      rw [← sum_add_distrib]
      refine sum_congr rfl fun s _ => ?_
      have p := P _ (J h hh (S s))
      have ps := (P h hJ').pos s
      have each : ∀ f, (w s * (w f).comp (X + C (d s))).derivative.eval h ^ 2
            / (w s * (w f).comp (X + C (d s))).eval h
          = (w s).derivative.eval h ^ 2 / (w s).eval h * (w f).eval (h + d s)
            + 2 * (w s).derivative.eval h * (w f).derivative.eval (h + d s)
            + (w s).eval h * ((w f).derivative.eval (h + d s) ^ 2 / (w f).eval (h + d s)) := by
        intro f
        have pf : 0 < (w f).eval (h + d s) := p.pos f
        rw [derivative_mul, derivative_comp]
        simp only [derivative_add, derivative_X, derivative_C, add_zero, one_mul, eval_add,
          eval_mul, eval_comp, eval_X, eval_C]
        have := ps.ne'; have := pf.ne'
        field_simp; ring
      rw [sum_congr rfl fun f _ => each f]
      simp only [sum_add_distrib, ← mul_sum, p.eval_sum, p.deriv_sum, mul_one, mul_zero, add_zero]
    rw [key]
    have a := fiS h hJ'
    have b : ∑ s, (w s).eval h * fisher w (h + d s) ≤ B * (2 * K * (2 * B : ℝ) ^ k) := by
      have := Ex_mono (P h hJ') (f := fun s => fisher w (h + d s))
        (g := fun _ => B * (2 * K * (2 * B : ℝ) ^ k)) fun s => fiS _ (J h hh (S s))
      rw [(P h hJ').Ex_const] at this
      exact this
    refine (add_le_add a b).trans (le_of_eq ?_)
    rw [pow_succ]; ring
  -- susceptibility at level k+1
  have h00 : |(0:ℝ)| ≤ wid B β (k + 1) := by simpa using wid0 (k + 1)
  have h0k : |(0:ℝ)| ≤ wid B β k := by simpa using wid0 k
  have chi1 : |chi B K β (k + 1) / q ^ (k + 1) - 1| ≤ (1 - (1 / 2) ^ (k + 1)) / 10 := by
    set R : ℝ → ℝ := fun x => F x - χ * x with hR
    set R' : ℝ → ℝ := fun x => F' x - χ with hR'
    have dR : ∀ x, HasDerivAt R (R' x) x := fun x =>
      ((dF x).sub ((hasDerivAt_id x).const_mul χ)).congr_deriv (by simp [hR'])
    have χF : χ = F' 0 := rfl
    have R'le : ∀ x, |x| ≤ wid B β k → |R' x| ≤ H * |x| := by
      intro x hx
      have := abs_le_of_deriv (f := R') (f' := fun y => D2 (Wt B K β k) (Mm B K k) y)
        (C := H) (x := x) (R := wid B β k) (n := 0) H0
        (fun y _ => (hasDerivAt_D1 (Wt B K β k) (Mm B K k) y).sub_const χ)
        (by simp only [hR', χF, sub_self])
        (fun y hy => by simpa using F''le y hy) hx
      simpa using this
    have Rle : ∀ x, |x| ≤ wid B β k → |R x| ≤ H * |x| ^ 2 := by
      intro x hx
      exact abs_le_of_deriv (f := R) (f' := R') (C := H) (x := x) (R := wid B β k) (n := 1) H0
        (fun y _ => dR y) (by simp [hR, F0]) (fun y hy => by simpa using R'le y hy) hx
    have dJ : ∀ s, |d s| ≤ wid B β k := fun s => by
      have := J 0 h00 (S s)
      rwa [zero_add] at this
    have dS : ∀ s, |d s| ≤ μ * |S s| := by
      intro s
      simp only [hd]
      rw [abs_mul, abs_of_pos μ0]
      refine mul_le_mul_of_nonneg_left ?_ μ0.le
      have := psi_lip τ0.ne' (S s) 0
      rwa [psi_zero, sub_zero, sub_zero] at this
    have P0 := P 0 h0k
    have ES : Ex w S 0 = 0 := by rw [FS, F0]
    have vB : 0 < vk / B := div_pos vk0 B0
    set σ2 := vk / B with hσ2
    have mom2 : Ex w (fun s => S s ^ 2) 0 ≤ σ2 := (sgS 0 h0k).var P0 vB.le ES
    have mom4 : Ex w (fun s => S s ^ 4) 0 ≤ 96 * σ2 ^ 2 := by
      have := (sgS 0 h0k).moment P0 vB ES 2
      norm_num [Nat.factorial] at this
      exact this
    have mom6 : Ex w (fun s => S s ^ 6) 0 ≤ 2880 * σ2 ^ 3 := by
      have := (sgS 0 h0k).moment P0 vB ES 3
      norm_num [Nat.factorial] at this
      exact this
    set IS := (B:ℝ) * (2 * K * (2 * B : ℝ) ^ k) with hIS
    have fS : fisher w 0 ≤ IS := fiS 0 h0k
    have IS0 : 0 ≤ IS := by positivity
    have ISe : IS ≤ 2 * K * (2 * B : ℝ) ^ (k + 1) := by
      rw [hIS, pow_succ]
      have : (0:ℝ) ≤ B * (2 * K * (2 * B : ℝ) ^ k) := by positivity
      nlinarith
    set I1 := 2 * K * (2 * B : ℝ) ^ (k + 1) with hI1
    have F00 : 0 ≤ fisher w 0 :=
      sum_nonneg fun s _ => div_nonneg (sq_nonneg _) (P0.pos s).le
    have score : ∀ (T : (Fin B → Cfg B K k) → ℝ) (M : ℝ), Ex w (fun s => T s ^ 2) 0 ≤ M →
        |D1 w T 0| ≤ sqrt (M * I1) := by
      intro T M hM
      refine (abs_D1_le P0 T).trans (sqrt_le_sqrt ?_)
      exact mul_le_mul hM (fS.trans ISe) F00
        ((Ex_nonneg P0 fun _ => sq_nonneg _).trans hM)
    -- the decomposition
    set φ : (Fin B → Cfg B K k) → ℝ := fun s => S s - psi τ (S s) with hφ
    set Rd : (Fin B → Cfg B K k) → ℝ := fun s => R (d s) with hRd
    set ER := ∑ s, (w s).eval 0 * R' (d s) with hER
    have inner1 : (fun s => ∑ f, (w f).eval (0 + d s) * Mm B K (k + 1) (s, f))
        = fun s => (S s + F (d s)) / 2 := by
      funext s
      have p := P _ (dJ s)
      rw [zero_add, M1]
      show Ex w (fun f => (S s + S f) / 2) (d s) = _
      rw [Ex_div, Ex_add, p.Ex_const, FS]
    have inner2 : ∀ s, D1 w (fun f => Mm B K (k + 1) (s, f)) (0 + d s) = F' (d s) / 2 := by
      intro s
      have p := P _ (dJ s)
      rw [zero_add, M1]
      show D1 w (fun f => (S s + S f) / 2) (d s) = _
      rw [D1_div, D1_add, F'S]
      have : D1 w (fun _ => S s) (d s) = 0 := by
        unfold D1; rw [← sum_mul, p.deriv_sum, zero_mul]
      rw [this, zero_add]
    have Fd : (fun s => F (d s)) = fun s => (χ * μ) * S s + (-(χ * μ)) * φ s + Rd s := by
      funext s
      simp only [hRd, hR, hφ, hd]; ring
    have total : chi B K β (k + 1) = q * χ + (ER - 2 * (q - 1) * D1 w φ 0 + D1 w Rd 0) / 2 := by
      show D1 (Wt B K β (k + 1)) (Mm B K (k + 1)) 0 = _
      refine (D1w (Mm B K (k + 1)) 0).trans ?_
      rw [inner1]
      simp only [mul_zero, sum_const_zero, add_zero, inner2]
      have DS : D1 w S 0 = χ := by rw [F'S]; exact χF.symm
      have D1F : D1 w (fun s => F (d s)) 0
          = (χ * μ) * χ - (χ * μ) * D1 w φ 0 + D1 w Rd 0 := by
        rw [Fd, D1_add, D1_add, D1_smul, D1_smul, DS]; ring
      have D1sum : D1 w (fun s => (S s + F (d s)) / 2) 0
          = (χ + D1 w (fun s => F (d s)) 0) / 2 := by
        rw [D1_div, D1_add, DS]
      have E2 : ∑ s, (w s).eval 0 * (F' (d s) / 2) = (χ + ER) / 2 := by
        have e : ∀ s, (w s).eval 0 * (F' (d s) / 2)
            = ((w s).eval 0 * χ + (w s).eval 0 * R' (d s)) / 2 := fun s => by
          simp only [hR']; ring
        rw [sum_congr rfl fun s _ => e s, ← sum_div, sum_add_distrib, ← sum_mul, P0.eval_sum,
          one_mul, ← hER]
      have cm : χ * μ = 2 * (q - 1) := by rw [mul_comm]; exact μχ
      rw [D1sum, D1F, E2, cm]; ring
    -- the three error terms
    have e1 : |ER| ≤ H * (20 / 9 * (q - 1) / u) * sqrt σ2 := by
      have a1 : |ER| ≤ Ex w (fun s => H * μ * |S s|) 0 := by
        refine (abs_sum_le_sum_abs _ _).trans (sum_le_sum fun s _ => ?_)
        rw [abs_mul, abs_of_pos (P0.pos s)]
        refine mul_le_mul_of_nonneg_left ?_ (P0.pos s).le
        refine (R'le _ (dJ s)).trans ?_
        show H * |d s| ≤ H * μ * |S s|
        rw [mul_assoc]
        exact mul_le_mul_of_nonneg_left (dS s) H0
      have a2 : Ex w (fun s => |S s|) 0 ≤ sqrt σ2 := by
        refine le_sqrt_of_sq_le ?_
        have cs : (Ex w (fun s => |S s|) 0) ^ 2 ≤ Ex w (fun s => S s ^ 2) 0 := by
          set e := Ex w (fun s => |S s|) 0 with he
          have h4 : 0 ≤ Ex w (fun s => (|S s| - e) ^ 2) 0 := Ex_nonneg P0 fun _ => sq_nonneg _
          have h5 : (fun s => (|S s| - e) ^ 2)
              = fun s => S s ^ 2 + ((-2 * e) * |S s| + e ^ 2) := by
            funext s; rw [sub_sq, sq_abs]; ring
          rw [h5, Ex_add, Ex_add, Ex_smul, P0.Ex_const, ← he] at h4
          nlinarith
        exact cs.trans mom2
      rw [Ex_smul] at a1
      refine a1.trans (mul_le_mul (mul_le_mul_of_nonneg_left μu H0) a2
        (Ex_nonneg P0 fun _ => abs_nonneg _) ?_)
      exact mul_nonneg H0 (div_nonneg (by linarith) u0.le)
    have e2 : |D1 w φ 0| ≤ sqrt (2880 * σ2 ^ 3 / τ ^ 4 * I1) := by
      refine score φ _ ?_
      have pt : ∀ s, φ s ^ 2 ≤ S s ^ 6 / τ ^ 4 := by
        intro s
        have a := abs_sub_psi_le τ0 (S s)
        have := pow_le_pow_left₀ (abs_nonneg _) a 2
        rw [sq_abs, div_pow, ← pow_mul, ← pow_mul] at this
        have e : |S s| ^ (3 * 2) = S s ^ 6 := Even.pow_abs (by decide) _
        rwa [e] at this
      refine (Ex_mono P0 pt).trans ?_
      rw [Ex_div]
      exact div_le_div_of_nonneg_right mom6 (pow_nonneg τ0.le 4)
    have e3 : |D1 w Rd 0|
        ≤ sqrt (H ^ 2 * (20 / 9 * (q - 1) / u) ^ 4 * (96 * σ2 ^ 2) * I1) := by
      refine score Rd _ ?_
      have pt : ∀ s, Rd s ^ 2 ≤ H ^ 2 * (20 / 9 * (q - 1) / u) ^ 4 * S s ^ 4 := by
        intro s
        have a := Rle _ (dJ s)
        have b : |d s| ≤ (20 / 9 * (q - 1) / u) * |S s| :=
          (dS s).trans (mul_le_mul_of_nonneg_right μu (abs_nonneg _))
        have c := a.trans (mul_le_mul_of_nonneg_left
          (pow_le_pow_left₀ (abs_nonneg _) b 2) H0)
        have := pow_le_pow_left₀ (abs_nonneg _) c 2
        rw [sq_abs] at this
        refine this.trans (le_of_eq ?_)
        have e : |S s| ^ 4 = S s ^ 4 := Even.pow_abs (by decide) _
        rw [← e]; ring
      refine (Ex_mono P0 pt).trans ?_
      rw [Ex_smul]
      exact mul_le_mul_of_nonneg_left mom4 (by positivity)
    have err : |chi B K β (k + 1) - q * χ| ≤ q ^ (k + 1) * (1 / 20 * (1 / 2) ^ k) := by
      have sm := par.small k
      rw [← hq, u2, ← hu, ← hvk, ← hσ2, ← hτ, ← hI1] at sm
      have He : 4 * u ^ 2 / (q * tau B β k) = H := by rw [hH]; ring
      rw [He] at sm
      refine le_trans ?_ sm
      rw [total, add_sub_cancel_left, abs_div, abs_two]
      refine div_le_div_of_nonneg_right ?_ zero_le_two
      refine (abs_add_le _ _).trans (add_le_add ((abs_sub _ _).trans (add_le_add e1 ?_)) e3)
      rw [abs_mul, abs_of_nonneg (by linarith : (0:ℝ) ≤ 2 * (q - 1))]
      exact mul_le_mul_of_nonneg_left e2 (by linarith)
    have prev := I.chi_near
    rw [← hq, ← hχ, ← hu] at prev
    have qk : q ^ (k + 1) = u * q := by rw [pow_succ]
    have step : |chi B K β (k + 1) / q ^ (k + 1) - χ / u| ≤ 1 / 20 * (1 / 2) ^ k := by
      have e : chi B K β (k + 1) / q ^ (k + 1) - χ / u
          = (chi B K β (k + 1) - q * χ) / q ^ (k + 1) := by
        rw [qk]; field_simp
      rw [e, abs_div, abs_of_pos (pow_pos q0 _), div_le_iff₀ (pow_pos q0 _), mul_comm (1 / 20 * (1 / 2) ^ k : ℝ)]
      exact err
    have := abs_sub_le (chi B K β (k + 1) / q ^ (k + 1)) (χ / u) 1
    refine this.trans ((add_le_add step prev).trans (le_of_eq ?_))
    rw [pow_succ]; ring
  -- first derivative, by monotonicity
  have b1next : ∀ h, |h| ≤ wid B β (k + 1) →
      B1 (Wt B K β (k + 1)) (Mm B K (k + 1)) h (6 / 5 * q ^ (k + 1)) := by
    intro h hh g g' a hg ha
    have a0 : 0 ≤ a := (abs_nonneg _).trans (ha 0)
    set M := Mm B K (k + 1) with hM
    have mono : ∀ σ : ℝ, σ = 1 ∨ σ = -1 → Monotone (fun c => a * M c + σ * g (M c)) := by
      intro σ hσ
      have : Monotone (fun x => a * x + σ * g x) := by
        refine monotone_of_hasDerivAt_nonneg
          (fun x => ((hasDerivAt_id x).const_mul a).add ((hg x).const_mul σ)) fun x => ?_
        have := abs_le.1 (ha x)
        show 0 ≤ a * 1 + σ * g' x
        rcases hσ with h1 | h1 <;> rw [h1] <;> linarith [this.1, this.2]
      exact this.comp (Mm_mono (k + 1))
    have D1M : D1 (Wt B K β (k + 1)) M h ≤ 6 / 5 * q ^ (k + 1) := by
      have dD : ∀ t, |t| ≤ wid B β (k + 1) → |D2 (Wt B K β (k + 1)) M t|
          ≤ 4 / q * q ^ (2 * (k + 1)) / τ := by
        intro t ht
        have := b2next t ht (fun x => x) (fun _ => 1) (fun _ => 0) 1 0 (fun x => hasDerivAt_id x)
          (fun x => hasDerivAt_const x 1) (fun _ => by simp) (fun _ => by simp)
        rw [mul_one, mul_zero, add_zero] at this
        exact this
      have Hn0 : 0 ≤ 4 / q * q ^ (2 * (k + 1)) / τ := by positivity
      have := abs_le_of_deriv (f := fun t => D1 (Wt B K β (k + 1)) M t - chi B K β (k + 1))
        (f' := fun t => D2 (Wt B K β (k + 1)) M t) (C := 4 / q * q ^ (2 * (k + 1)) / τ)
        (x := h) (R := wid B β (k + 1)) (n := 0) Hn0
        (fun t _ => (hasDerivAt_D1 _ _ t).sub_const _) (by simp [chi, hM])
        (fun t ht => by simpa using dD t ht) hh
      simp only [zero_add, pow_one] at this
      have b := (le_abs_self _).trans (this.trans (mul_le_mul_of_nonneg_left hh Hn0))
      have c : 4 / q * q ^ (2 * (k + 1)) / τ * wid B β (k + 1)
          = 80 * 202 / 1000 / 200 * q ^ (k + 1) := by
        unfold wid
        rw [← hq, τe, mul_add 2 k 1, pow_add q, u2, pow_succ q k, ← hu,
          pow_succ (1/200 : ℝ) (k+1)]
        field_simp; ring
      have d1 : chi B K β (k + 1) ≤ 11 / 10 * q ^ (k + 1) := by
        have h1 := (abs_le.1 chi1).2
        have h2 : (0:ℝ) ≤ (1 / 2) ^ (k + 1) := by positivity
        have h3 : chi B K β (k + 1) / q ^ (k + 1) ≤ 11 / 10 := by linarith
        rwa [div_le_iff₀ (pow_pos q0 _)] at h3
      have := pow_pos q0 (k + 1)
      linarith
    have key : |D1 (Wt B K β (k + 1)) (fun c => g (M c)) h| ≤ a * D1 (Wt B K β (k + 1)) M h := by
      have p := mo1 h hh _ (mono 1 (Or.inl rfl))
      have n := mo1 h hh _ (mono (-1) (Or.inr rfl))
      rw [D1_add, D1_smul, D1_smul] at p n
      rw [abs_le]
      constructor <;> linarith
    refine key.trans ?_
    rw [mul_comm]
    exact mul_le_mul_of_nonneg_right D1M a0
  exact ⟨chi1, prob1, b1next, b2next, fi1, sg1, mo1, flip1⟩

lemma inv_all (par : Par B K β) (k : ℕ) : Inv B K β k := by
  induction k with
  | zero => exact inv_zero par
  | succ k ih => exact inv_succ par k ih

end AR
