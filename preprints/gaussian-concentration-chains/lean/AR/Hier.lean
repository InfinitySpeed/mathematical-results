import AR.Levels

/-!
# The hierarchical example: induction on the levels
-/

noncomputable section

namespace AR

open Finset Real Polynomial

variable (B K : ℕ) (β : ℝ)

/-- Branching number. -/
def Qr : ℝ := 2 * B
/-- Growth factor per level. -/
def qr : ℝ := (2 * B : ℝ) ^ β
/-- Truncation scale at level `k`. -/
def tau (k : ℕ) : ℝ := 1 / (20 * qr B β) * (1 / 200) ^ k
/-- Half-width of the field window at level `k`. -/
def wid (k : ℕ) : ℝ := 202 / 1000 * (1 / 200) ^ (k + 1) / qr B β ^ k

/-- Configurations of a block of level `k`. -/
def Cfg : ℕ → Type
  | 0 => Fin K → Bool
  | k + 1 => (Fin B → Cfg k) × (Fin B → Cfg k)

instance cfgFintype : ∀ k, Fintype (Cfg B K k)
  | 0 => inferInstanceAs (Fintype (Fin K → Bool))
  | k + 1 =>
    let _ := cfgFintype k
    inferInstanceAs (Fintype ((Fin B → Cfg B K k) × (Fin B → Cfg B K k)))

instance cfgPreorder : ∀ k, Preorder (Cfg B K k)
  | 0 => inferInstanceAs (Preorder (Fin K → Bool))
  | k + 1 =>
    let _ := cfgPreorder k
    inferInstanceAs (Preorder ((Fin B → Cfg B K k) × (Fin B → Cfg B K k)))

/-- The symbol `±1`. -/
def sg (b : Bool) : ℝ := if b then 1 else -1

/-- Mean of the symbols of a block. -/
def Mm : ∀ k, Cfg B K k → ℝ
  | 0 => fun c => sumT sg K c / K
  | k + 1 => fun c => (sumT (Mm k) B c.1 / B + sumT (Mm k) B c.2 / B) / 2

/-- One symbol with mean `h`. -/
def coinW (b : Bool) : ℝ[X] := C (1 / 2) * (1 + C (sg b) * X)

/-- Weights of a block of level `k` under an external field. -/
def Wt : ∀ k, Cfg B K k → ℝ[X]
  | 0 => iidW coinW K
  | k + 1 => fun c =>
    iidW (Wt k) B c.1 *
      (iidW (Wt k) B c.2).comp (X + C (2 * (qr B β - 1) / D1 (Wt k) (Mm B K k) 0 *
        psi (tau B β (k + 1)) (sumT (Mm B K k) B c.1 / B)))

/-- Susceptibility of level `k`. -/
def chi (k : ℕ) : ℝ := D1 (Wt B K β k) (Mm B K k) 0

/-- Coupling constant of level `k+1`. -/
def muc (k : ℕ) : ℝ := 2 * (qr B β - 1) / chi B K β k

/-- Field sent by the sensors to the followers. -/
def dlt (k : ℕ) (s : Fin B → Cfg B K k) : ℝ :=
  muc B K β k * psi (tau B β (k + 1)) (sumT (Mm B K k) B s / B)

lemma Wt_succ (k : ℕ) : Wt B K β (k + 1) = fun c : (Fin B → Cfg B K k) × (Fin B → Cfg B K k) =>
    iidW (Wt B K β k) B c.1 * (iidW (Wt B K β k) B c.2).comp (X + C (dlt B K β k c.1)) := rfl

lemma Mm_succ (k : ℕ) : Mm B K (k + 1) = fun c : (Fin B → Cfg B K k) × (Fin B → Cfg B K k) =>
    (sumT (Mm B K k) B c.1 / B + sumT (Mm B K k) B c.2 / B) / 2 := rfl

/-- What is known at level `k`. -/
structure Inv (k : ℕ) : Prop where
  chi_near : |chi B K β k / qr B β ^ k - 1| ≤ (1 - (1 / 2) ^ k) / 10
  prob : ∀ h, |h| ≤ wid B β k → Prob (Wt B K β k) h
  b1 : ∀ h, |h| ≤ wid B β k → B1 (Wt B K β k) (Mm B K k) h (6 / 5 * qr B β ^ k)
  b2 : ∀ h, |h| ≤ wid B β k → B2 (Wt B K β k) (Mm B K k) h
    (4 / qr B β * qr B β ^ (2 * k) / tau B β k) (3 * qr B β ^ (2 * k))
  fi : ∀ h, |h| ≤ wid B β k → fisher (Wt B K β k) h ≤ 2 * K * (2 * B : ℝ) ^ k
  sg : ∀ h, |h| ≤ wid B β k → SG (Wt B K β k) (Mm B K k) h (2 * (9 * qr B β ^ 2 / B) ^ k / K)
  mo : ∀ h, |h| ≤ wid B β k → Mo (Wt B K β k) h
  flip : ∃ e : Cfg B K k ≃ Cfg B K k,
    (∀ c, (Wt B K β k c).comp (-X) = Wt B K β k (e c)) ∧ (∀ c, Mm B K k (e c) = -Mm B K k c)

/-- Requirement on the parameters: the error made at each level is summable. -/
def Small : Prop :=
  ∀ k : ℕ,
    (4 * qr B β ^ (2 * k) / (qr B β * tau B β k) * (20 / 9 * (qr B β - 1) / qr B β ^ k)
        * sqrt (2 * (9 * qr B β ^ 2 / B) ^ k / K / B)
      + 2 * (qr B β - 1) * sqrt (2880 * (2 * (9 * qr B β ^ 2 / B) ^ k / K / B) ^ 3
          / tau B β (k + 1) ^ 4 * (2 * K * (2 * B : ℝ) ^ (k + 1)))
      + sqrt ((4 * qr B β ^ (2 * k) / (qr B β * tau B β k)) ^ 2
          * (20 / 9 * (qr B β - 1) / qr B β ^ k) ^ 4
          * (96 * (2 * (9 * qr B β ^ 2 / B) ^ k / K / B) ^ 2) * (2 * K * (2 * B : ℝ) ^ (k + 1)))) / 2
      ≤ qr B β ^ (k + 1) * (1 / 20 * (1 / 2) ^ k)

structure Par : Prop where
  B50 : 50 ≤ B
  K1 : 1 ≤ K
  q20 : 20 ≤ qr B β
  small : Small B K β

variable {B K β}

lemma Mm_le (par : Par B K β) : ∀ k (c : Cfg B K k), |Mm B K k c| ≤ 1 := by
  have B0 : (0:ℝ) < B := by have := par.B50; exact_mod_cast (by omega : 0 < B)
  have K0 : (0:ℝ) < K := by have := par.K1; exact_mod_cast (by omega : 0 < K)
  have bound : ∀ {U : Type} (T : U → ℝ) (n : ℕ), (0:ℝ) < n → (∀ u, |T u| ≤ 1) →
      ∀ c : Fin n → U, |sumT T n c / n| ≤ 1 := by
    intro U T n n0 hT c
    rw [abs_div, abs_of_pos n0, div_le_one n0]
    refine (abs_sum_le_sum_abs _ _).trans ?_
    refine (sum_le_sum fun i _ => hT (c i)).trans (le_of_eq ?_)
    simp
  intro k
  induction k with
  | zero =>
    intro c
    exact bound AR.sg K K0 (fun b => by cases b <;> simp [AR.sg]) c
  | succ k ih =>
    intro c
    have a := abs_le.1 (bound (Mm B K k) B B0 ih c.1)
    have b := abs_le.1 (bound (Mm B K k) B B0 ih c.2)
    rw [Mm_succ]
    refine abs_le.2 ⟨?_, ?_⟩ <;> simp only <;> linarith [a.1, a.2, b.1, b.2]

lemma Mm_mono : ∀ k, Monotone (Mm B K k) := by
  have bound : ∀ {U : Type} [Preorder U] (T : U → ℝ) (n : ℕ), Monotone T →
      Monotone (fun c : Fin n → U => sumT T n c / n) := by
    intro U _ T n hT c d hcd
    exact div_le_div_of_nonneg_right (sum_le_sum fun i _ => hT (hcd i)) (Nat.cast_nonneg n)
  intro k
  induction k with
  | zero =>
    refine bound AR.sg K fun a b hab => ?_
    cases a <;> cases b <;> simp_all [AR.sg]
    exact absurd hab (by decide)
  | succ k ih =>
    intro c d hcd
    have a := bound (Mm B K k) B ih hcd.1
    have b := bound (Mm B K k) B ih hcd.2
    rw [Mm_succ]
    simp only
    exact div_le_div_of_nonneg_right (add_le_add a b) zero_le_two

lemma coin_norm : ∑ b, coinW b = 1 := by
  simp only [coinW, Fintype.sum_bool, AR.sg, if_true, Bool.false_eq_true, if_false, map_neg,
    map_one]
  rw [← mul_add]
  have : (1 + 1 * X + (1 + -1 * X) : ℝ[X]) = C 2 := by
    rw [show (2:ℝ) = 1 + 1 by norm_num, map_add, map_one]; ring
  rw [this, ← map_mul]
  norm_num

lemma coin_prob {h : ℝ} (hh : |h| < 1) : Prob coinW h := by
  refine ⟨coin_norm, fun b => ?_⟩
  have := abs_lt.1 hh
  cases b <;> simp [coinW, AR.sg] <;> linarith [this.1, this.2]

lemma coin_D1 (T : Bool → ℝ) (h : ℝ) : D1 coinW T h = (T true - T false) / 2 := by
  simp [D1, coinW, Fintype.sum_bool, AR.sg, derivative_mul]; ring

lemma coin_D2 (T : Bool → ℝ) (h : ℝ) : D2 coinW T h = 0 := by
  simp [D2, coinW, Fintype.sum_bool, AR.sg, derivative_mul]

lemma coin_Ex (h : ℝ) : Ex coinW AR.sg h = h := by
  simp [Ex, coinW, Fintype.sum_bool, AR.sg]; ring

lemma inv_zero (par : Par B K β) : Inv B K β 0 := by
  have K0 : (0:ℝ) < K := by have := par.K1; exact_mod_cast (by omega : 0 < K)
  have q0 : (0:ℝ) < qr B β := lt_of_lt_of_le (by norm_num) par.q20
  have w0 : wid B β 0 ≤ 1 / 2 := by norm_num [wid]
  have small : ∀ h : ℝ, |h| ≤ wid B β 0 → |h| ≤ 1 / 2 := fun h hh => hh.trans w0
  have coinP : ∀ h : ℝ, |h| ≤ wid B β 0 → Prob coinW h := fun h hh =>
    coin_prob (lt_of_le_of_lt (small h hh) (by norm_num))
  have cB1 : ∀ h, B1 coinW AR.sg h 1 := by
    intro h g g' a hg ha
    rw [coin_D1]
    have m := Convex.norm_image_sub_le_of_norm_hasDerivWithin_le (s := Set.univ) (C := a)
      (fun z _ => (hg z).hasDerivWithinAt) (fun z _ => by rw [Real.norm_eq_abs]; exact ha z)
      convex_univ (Set.mem_univ (-1)) (Set.mem_univ 1)
    rw [Real.norm_eq_abs, Real.norm_eq_abs] at m
    norm_num at m
    simp only [AR.sg, if_true, Bool.false_eq_true, if_false, one_mul]
    rw [abs_div, abs_two]; linarith
  have cB2 : ∀ h, B2 coinW AR.sg h 0 0 := by
    intro h g g' g'' a b _ _ _ _
    rw [coin_D2]; simp
  have D0 : ∀ h, D1 (Wt B K β 0) (Mm B K 0) h = 1 := by
    intro h
    show D1 (iidW coinW K) (fun c => sumT AR.sg K c / K) h = 1
    rw [D1_div, D1_iid coin_norm, coin_D1]
    have e : (AR.sg true - AR.sg false) / 2 = 1 := by norm_num [AR.sg]
    rw [e, mul_one, div_self K0.ne']
  have chi0 : chi B K β 0 = 1 := D0 0
  refine ⟨?_, ?_, ?_, ?_, ?_, ?_, ?_, ?_⟩
  · rw [chi0]; simp
  · exact fun h hh => (coinP h hh).iid K
  · intro h hh
    have b := (iid_bounds (coinP h hh) (cB1 h) (cB2 h) zero_le_one K).1.div K0
    refine fun g g' a hg ha => (b g g' a hg ha).trans ?_
    have a0 : 0 ≤ a := (abs_nonneg _).trans (ha 0)
    refine mul_le_mul_of_nonneg_right ?_ a0
    rw [mul_one, div_self K0.ne']; norm_num
  · intro h hh
    have b := (iid_bounds (coinP h hh) (cB1 h) (cB2 h) zero_le_one K).2.div K0
    refine B2.mono (T := Mm B K 0) b ?_ ?_
    · have : 0 ≤ 4 / qr B β * qr B β ^ (2 * 0) / tau B β 0 := by
        unfold tau; positivity
      simpa using this
    · simp only [mul_zero, zero_add, one_pow, mul_one, pow_zero]
      rw [div_le_iff₀ (pow_pos K0 2)]
      nlinarith
  · intro h hh
    show fisher (iidW coinW K) h ≤ _
    rw [iid_fisher (coinP h hh)]
    have h12 := small h hh
    have := abs_le.1 h12
    have f : fisher coinW h ≤ 2 := by
      have e : fisher coinW h = 1 / (1 - h ^ 2) := by
        have a : (1:ℝ) + h ≠ 0 := by linarith [this.1]
        have b : (1:ℝ) - h ≠ 0 := by linarith [this.2]
        have c : (1:ℝ) - h ^ 2 ≠ 0 := by
          have : (1:ℝ) - h ^ 2 = (1 - h) * (1 + h) := by ring
          rw [this]; exact mul_ne_zero b a
        have d : (1:ℝ) + -h ≠ 0 := by rwa [← sub_eq_add_neg]
        simp [fisher, coinW, Fintype.sum_bool, AR.sg, derivative_mul]
        field_simp
        ring
      rw [e, div_le_iff₀ (by nlinarith)]
      nlinarith
    simpa [mul_comm] using mul_le_mul_of_nonneg_left f K0.le
  · intro h hh
    have c : SG coinW AR.sg h 2 := by
      have s : SG coinW (fun _ => (0:ℝ)) h 0 := by
        intro t
        have e : Ex coinW (fun _ => (0:ℝ)) h = 0 := (coinP h hh).Ex_const 0
        simp [e, (coinP h hh).Ex_const]
      intro t
      have p := coinP h hh
      set m := Ex coinW AR.sg h with hm
      have me : m = h := coin_Ex h
      have h12 := abs_le.1 (small h hh)
      -- symmetrisation: the difference of two copies takes the values -2, 0, 2
      have j : ∀ x : Bool, exp (t * (AR.sg x - m)) ≤
          ∑ y, (coinW y).eval h * exp (t * (AR.sg x - AR.sg y)) := by
        intro x
        have := convexOn_exp.map_sum_le (t := univ) (w := fun y => (coinW y).eval h)
          (p := fun y => t * (AR.sg x - AR.sg y)) (fun y _ => (p.pos y).le) (p.eval_sum h)
          (fun _ _ => Set.mem_univ _)
        simp only [smul_eq_mul] at this
        refine le_trans (le_of_eq ?_) this
        congr 1
        simp [me, coinW, Fintype.sum_bool, AR.sg]; ring
      have tot := Ex_mono p j
      refine tot.trans ?_
      have c2 : cosh (2 * t) ≤ 2 * exp (t ^ 2 * 2 / 2) - 1 := by
        have a := cosh_le_exp_half_sq t
        have b := cosh_two_mul t
        have c := sinh_sq t
        have d : cosh t ^ 2 ≤ exp (t ^ 2 * 2 / 2) := by
          have := pow_le_pow_left₀ (cosh_pos t).le a 2
          rw [← exp_nat_mul] at this
          refine this.trans (le_of_eq ?_)
          congr 1; push_cast; ring
        rw [b, c]; linarith
      have val : Ex coinW (fun x => ∑ y, (coinW y).eval h * exp (t * (AR.sg x - AR.sg y))) h
          = (1 + h ^ 2) / 2 + (1 - h ^ 2) / 2 * cosh (2 * t) := by
        have e1 : t * (1 - -1) = 2 * t := by ring
        have e2 : t * (-1 - 1) = -(2 * t) := by ring
        simp only [Ex, Fintype.sum_bool, AR.sg, if_true, Bool.false_eq_true, if_false, sub_self,
          mul_zero, exp_zero, e1, e2]
        rw [cosh_eq]
        simp [coinW, AR.sg]; ring
      rw [val]
      have c1 : 1 ≤ cosh (2 * t) := one_le_cosh _
      have c3 : (1 + h ^ 2) / 2 + (1 - h ^ 2) / 2 * cosh (2 * t) ≤ (1 + cosh (2 * t)) / 2 := by
        nlinarith [mul_nonneg (sq_nonneg h) (sub_nonneg.2 c1)]
      linarith
    have b := (iid_SG (coinP h hh) c K).div K0
    have e : (K:ℝ) * 2 / (K:ℝ) ^ 2 = 2 * (9 * qr B β ^ 2 / B) ^ 0 / K := by
      rw [pow_zero]; field_simp
    rw [e] at b
    exact b
  · intro h hh
    have m : Mo coinW h := by
      intro T hT
      rw [coin_D1]
      have : T false ≤ T true := hT (by decide)
      linarith
    exact iid_Mo (coinP h hh) m K
  · refine ⟨Equiv.arrowCongr (Equiv.refl (Fin K)) Equiv.boolNot, fun c => ?_, fun c => ?_⟩
    · show (iidW coinW K c).comp (-X) = iidW coinW K (fun i => !(c i))
      unfold iidW
      rw [Polynomial.prod_comp]
      refine prod_congr rfl fun i _ => ?_
      rcases hc : c i <;> simp [hc, coinW, AR.sg, mul_comp, add_comp]
    · show sumT AR.sg K (fun i => !(c i)) / K = -(sumT AR.sg K c / K)
      rw [← neg_div]
      congr 1
      unfold AR.sumT
      rw [← sum_neg_distrib]
      refine sum_congr rfl fun i _ => ?_
      rcases hc : c i <;> simp [hc, AR.sg]

end AR
