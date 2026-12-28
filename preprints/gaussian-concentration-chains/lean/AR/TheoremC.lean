import AR.Realise

/-!
# Theorem C: no Gaussian concentration when `β < 1/2`
-/

noncomputable section

namespace AR

open Finset Real Polynomial

variable {B K : ℕ} {β : ℝ}

lemma muc_bounds (par : Par B K β) (k : ℕ) :
    0 < muc B K β k ∧ muc B K β k ≤ 20 / 9 * (qr B β - 1) / qr B β ^ k := by
  have q20 := par.q20
  set q := qr B β with hq
  have q0 : 0 < q := by linarith
  have u0 : 0 < q ^ k := pow_pos q0 k
  have h := (abs_le.1 (inv_all par k).chi_near).1
  rw [← hq] at h
  have p : (0:ℝ) ≤ (1 / 2) ^ k := by positivity
  have h1 : 9 / 10 ≤ chi B K β k / q ^ k := by linarith
  rw [le_div_iff₀ u0] at h1
  have χ0 : 0 < chi B K β k := lt_of_lt_of_le (by positivity) h1
  unfold muc
  rw [← hq]
  refine ⟨div_pos (by linarith) χ0, ?_⟩
  rw [div_le_div_iff₀ χ0 u0]
  have := mul_le_mul_of_nonneg_left h1 (by linarith : 0 ≤ 20 / 9 * (q - 1))
  nlinarith

lemma tau_pos (par : Par B K β) (k : ℕ) : 0 < tau B β k := by
  have q0 : 0 < qr B β := lt_of_lt_of_le (by norm_num) par.q20
  unfold tau; positivity

lemma abs_term_le (par : Par B K β) (j t : ℕ) (x : ℕ → Bool) :
    |term B K β j t x| ≤ (1 / 200) ^ j / 1000 := by
  have q20 := par.q20
  set q := qr B β with hq
  have q0 : 0 < q := by linarith
  have r0 : (0:ℝ) ≤ (1 / 200) ^ j := by positivity
  unfold term
  split_ifs with h
  swap
  · rw [abs_zero]; positivity
  obtain ⟨m0, mle⟩ := muc_bounds par j
  rw [← hq] at mle
  have t0 := tau_pos par (j + 1)
  rw [abs_mul, abs_of_pos m0]
  refine (mul_le_mul mle (abs_psi_le t0 _) (abs_nonneg _)
    (div_nonneg (by linarith) (pow_pos q0 j).le)).trans ?_
  have u1 : 1 ≤ q ^ j := one_le_pow₀ (by linarith)
  have a : 20 / 9 * (q - 1) / q ^ j ≤ 20 / 9 * q :=
    (div_le_self (by linarith) u1).trans (by linarith)
  refine (mul_le_mul_of_nonneg_right a t0.le).trans ?_
  have e : 20 / 9 * q * tau B β (j + 1) = (1 / 200) ^ j / 1800 := by
    unfold tau; rw [← hq, pow_succ]; field_simp; ring
  rw [e]
  linarith

lemma abs_Xf_le (par : Par B K β) (t : ℕ) (x : ℕ → Bool) : |Xf B K β t x| ≤ 1 / 100 := by
  unfold Xf
  refine (abs_sum_le_sum_abs _ _).trans ?_
  refine (sum_le_sum fun j _ => abs_term_le par j t x).trans ?_
  rw [← sum_div, range_eq_Ico]
  have := geom_sum_Ico_le_of_lt_one (m := 0) (n := t + 1) (x := (1 / 200 : ℝ)) (by norm_num)
    (by norm_num)
  have b : ((1:ℝ) / 200) ^ 0 / (1 - 1 / 200) ≤ 2 := by norm_num
  linarith

lemma hker_sum (t : ℕ) (x : ℕ → Bool) : ∑ a, hker B K β t x a = 1 := by
  simp [hker, sg]; ring

lemma hker_floor (par : Par B K β) (t : ℕ) (x : ℕ → Bool) (a : Bool) :
    49 / 100 ≤ hker B K β t x a ∧ hker B K β t x a ≤ 51 / 100 := by
  have := abs_le.1 (abs_Xf_le par t x)
  cases a <;> simp [hker, sg] <;> constructor <;> linarith [this.1, this.2]

lemma hker_diff (t : ℕ) (x y : ℕ → Bool) (a : Bool) :
    |hker B K β t x a - hker B K β t y a| = |Xf B K β t x - Xf B K β t y| / 2 := by
  have e : hker B K β t x a - hker B K β t y a
      = sg a * (Xf B K β t x - Xf B K β t y) / 2 := by unfold hker; ring
  rw [e, abs_div, abs_two, abs_mul]
  have : |sg a| = 1 := by cases a <;> simp [sg]
  rw [this, one_mul]

lemma abs_Am_le (B0 : 0 < B) (K0 : 0 < K) (j t : ℕ) (x : ℕ → Bool) : |Am B K j t x| ≤ 1 := by
  have n0 : (0:ℝ) < (B * Nk B K j : ℕ) := by
    exact_mod_cast Nat.mul_pos B0 (Nk_pos B0 K0 j)
  unfold Am
  rw [abs_div, abs_of_pos n0, div_le_one n0]
  refine (abs_sum_le_sum_abs _ _).trans ?_
  refine (sum_le_sum (g := fun _ => (1:ℝ)) fun i _ => ?_).trans (le_of_eq (by simp))
  unfold sg; split_ifs <;> simp

/-- Attractivity. -/
lemma hker_mono (par : Par B K β) (t : ℕ) {x y : ℕ → Bool} (h : x ≤ y) :
    hker B K β t x true ≤ hker B K β t y true := by
  have X : Xf B K β t x ≤ Xf B K β t y := by
    refine sum_le_sum fun j _ => ?_
    unfold term
    split_ifs
    swap
    · exact le_rfl
    refine mul_le_mul_of_nonneg_left (psi_mono (tau_pos par _).ne' ?_) (muc_bounds par j).1.le
    unfold Am
    refine div_le_div_of_nonneg_right (sum_le_sum fun i _ => ?_) (Nat.cast_nonneg _)
    have := h (t - 1 - (t - t % Nk B K (j + 1) + i))
    revert this
    cases x (t - 1 - (t - t % Nk B K (j + 1) + i)) <;>
      cases y (t - 1 - (t - t % Nk B K (j + 1) + i)) <;> simp [sg]
  simp only [hker, sg, if_true, one_mul]
  linarith

/-- `q ^ -(j+1)` in terms of the block length. -/
lemma qr_inv (B0 : 0 < B) (K0 : 0 < K) (j : ℕ) :
    1 / qr B β ^ (j + 1) = (K:ℝ) ^ β * ((Nk B K (j + 1) : ℕ) : ℝ) ^ (-β) := by
  have B0' : (0:ℝ) < B := by exact_mod_cast B0
  have K0' : (0:ℝ) < K := by exact_mod_cast K0
  have p : (0:ℝ) < 2 * B := by linarith
  have e : qr B β ^ (j + 1) = ((2 * B : ℝ) ^ (j + 1)) ^ β := by
    unfold qr
    rw [← rpow_natCast ((2 * (B:ℝ)) ^ β), ← rpow_mul p.le, ← rpow_natCast (2 * (B:ℝ)),
      ← rpow_mul p.le, mul_comm β]
  have c : ((Nk B K (j + 1) : ℕ) : ℝ) = K * (2 * B : ℝ) ^ (j + 1) := by
    unfold Nk; push_cast; ring
  rw [e, c, mul_rpow K0'.le (pow_pos p _).le, rpow_neg K0'.le, rpow_neg (pow_pos p _).le]
  have a : (K:ℝ) ^ β ≠ 0 := (rpow_pos_of_pos K0' _).ne'
  have b : ((2 * B : ℝ) ^ (j + 1)) ^ β ≠ 0 := (rpow_pos_of_pos (pow_pos p _) _).ne'
  field_simp

/-- Two times are sensor and follower of each other at a single level. -/
lemma level_unique (B0 : 0 < B) (K0 : 0 < K) {s t j j' : ℕ} (hst : s < t) (hj : j < j')
    (h1 : t - t % Nk B K (j + 1) ≤ s)
    (h2 : s < t - t % Nk B K (j' + 1) + B * Nk B K j')
    (h3 : B * Nk B K j' ≤ t % Nk B K (j' + 1)) : False := by
  set N := Nk B K (j + 1) with hN
  set H := B * Nk B K j' with hH
  have H0 : 0 < H := Nat.mul_pos B0 (Nk_pos B0 K0 j')
  have N2 : Nk B K (j' + 1) = H + H := Nk_succ j'
  have dvd : N ∣ H := Dvd.dvd.mul_left (Nk_dvd (by omega)) B
  have same : s / N = t / N := by
    have a := Nat.div_add_mod t N
    have b : t % N < N := Nat.mod_lt _ (Nk_pos B0 K0 _)
    refine Nat.div_eq_of_lt_le ?_ ?_
    · rw [mul_comm]; omega
    · rw [add_mul, one_mul, mul_comm]; omega
  obtain ⟨d, hd⟩ := dvd
  have sameH : s / H = t / H := by
    rw [hd, ← Nat.div_div_eq_div_mul, ← Nat.div_div_eq_div_mul, same]
  set b := t - t % Nk B K (j' + 1) with hb
  have bt : b + t % Nk B K (j' + 1) = t := by
    have := Nat.mod_le t (Nk B K (j' + 1)); omega
  have ml : t % Nk B K (j' + 1) < H + H := by
    rw [← N2]; exact Nat.mod_lt _ (Nk_pos B0 K0 _)
  have bm : b = (H + H) * (t / Nk B K (j' + 1)) := by
    have := Nat.div_add_mod t (Nk B K (j' + 1))
    rw [N2] at this ⊢
    rw [hb, N2]; omega
  set e := t / Nk B K (j' + 1) with he
  have bm' : b = 2 * e * H := by rw [bm]; ring
  have tH : 2 * e + 1 ≤ t / H := by
    rw [Nat.le_div_iff_mul_le H0, add_mul, one_mul, ← bm']; omega
  have sH : s / H < 2 * e + 1 := by
    rw [Nat.div_lt_iff_lt_mul H0, add_mul, one_mul, ← bm']; omega
  omega

/-- The symbol at time `t - 1 - r` matters through level `j` only if it is a sensor of a follower. -/
def Sees (B K j t r : ℕ) : Prop :=
  B * Nk B K j ≤ t % Nk B K (j + 1) ∧ ∃ i < B * Nk B K j, t - 1 - (t - t % Nk B K (j + 1) + i) = r

lemma Sees.facts (B0 : 0 < B) (K0 : 0 < K) {j t r : ℕ} (h : Sees B K j t r) :
    r < Nk B K (j + 1) ∧ (r < t → t - t % Nk B K (j + 1) ≤ t - 1 - r ∧
      t - 1 - r < t - t % Nk B K (j + 1) + B * Nk B K j) := by
  obtain ⟨f, i, hi, e⟩ := h
  have a := Nat.mod_le t (Nk B K (j + 1))
  have b := Nat.mod_lt t (Nk_pos B0 K0 (j + 1))
  omega

lemma term_congr {j t : ℕ} {x y : ℕ → Bool} {r : ℕ} (h : ∀ i, i ≠ r → x i = y i)
    (ns : ¬ Sees B K j t r) : term B K β j t x = term B K β j t y := by
  unfold term
  split_ifs with f
  swap
  · rfl
  have : Am B K j t x = Am B K j t y := by
    unfold Am
    congr 1
    refine sum_congr rfl fun i hi => ?_
    rw [mem_range] at hi
    rw [h _ fun c => ns ⟨f, i, hi, c⟩]
  rw [this]

/-- A single past symbol at distance `r+1` has influence of order `(r+1)^(-1-β)`. -/
lemma hker_influence (par : Par B K β) (h0 : 0 < β) (t : ℕ) (x y : ℕ → Bool) (r : ℕ)
    (h : ∀ i, i ≠ r → x i = y i) (a : Bool) :
    |hker B K β t x a - hker B K β t y a|
      ≤ 5 * qr B β ^ 2 * (K:ℝ) ^ β * ((r:ℝ) + 1) ^ (-(1 + β)) := by
  have B0 : 0 < B := by have := par.B50; omega
  have K0 : 0 < K := par.K1
  have q20 := par.q20
  have K0' : (0:ℝ) < K := by exact_mod_cast K0
  have q0 : 0 < qr B β := by linarith
  have Kβ : (0:ℝ) ≤ (K:ℝ) ^ β := (rpow_pos_of_pos K0' _).le
  set R := 10 * qr B β ^ 2 * (K:ℝ) ^ β * ((r:ℝ) + 1) ^ (-(1 + β)) with hR
  have R0 : 0 ≤ R := by
    have := rpow_nonneg (by positivity : (0:ℝ) ≤ (r:ℝ) + 1) (-(1 + β))
    positivity
  suffices main : |Xf B K β t x - Xf B K β t y| ≤ R by
    rw [hker_diff]
    have e : 5 * qr B β ^ 2 * (K:ℝ) ^ β * ((r:ℝ) + 1) ^ (-(1 + β)) = R / 2 := by rw [hR]; ring
    rw [e]; linarith
  -- if `r ≥ t` then the symbol is not one of those looked at
  have vis : ∀ j, term B K β j t x ≠ term B K β j t y → Sees B K j t r ∧ r < t := by
    intro j ne
    have s : Sees B K j t r := by
      by_contra ns
      exact ne (term_congr h ns)
    refine ⟨s, ?_⟩
    by_contra rt
    obtain ⟨f, i, hi, e⟩ := s
    have a := lt_Nk B0 K0 j
    have m := Nat.mod_le t (Nk B K (j + 1))
    have t0 : t = 0 := by omega
    subst t0
    have : 0 < B * Nk B K j := Nat.mul_pos B0 (Nk_pos B0 K0 j)
    rw [Nat.zero_mod] at f
    omega
  unfold Xf
  rw [← sum_sub_distrib]
  by_cases ex : ∃ j ∈ range (t + 1), term B K β j t x ≠ term B K β j t y
  swap
  · push Not at ex
    rw [sum_eq_zero fun j hj => sub_eq_zero.2 (ex j hj), abs_zero]; exact R0
  obtain ⟨j, hj, ne⟩ := ex
  obtain ⟨sj, rt⟩ := vis j ne
  have others : ∀ j' ∈ range (t + 1), j' ≠ j → term B K β j' t x - term B K β j' t y = 0 := by
    intro j' _ nej
    rw [sub_eq_zero]
    by_contra ne'
    obtain ⟨sj', _⟩ := vis j' ne'
    have F := (sj.facts B0 K0).2 rt
    have F' := (sj'.facts B0 K0).2 rt
    rcases Nat.lt_or_ge j j' with l | l
    · exact level_unique B0 K0 (s := t - 1 - r) (t := t) (by omega) l F.1 F'.2 sj'.1
    · have l' : j' < j := by omega
      exact level_unique B0 K0 (s := t - 1 - r) (t := t) (by omega) l' F'.1 F.2 sj.1
  rw [sum_eq_single_of_mem j hj others]
  -- the one level that sees the symbol
  have n0 : (0:ℝ) < (B * Nk B K j : ℕ) := by exact_mod_cast Nat.mul_pos B0 (Nk_pos B0 K0 j)
  have am : |Am B K j t x - Am B K j t y| ≤ 2 / (B * Nk B K j : ℕ) := by
    unfold Am
    rw [← sub_div, abs_div, abs_of_pos n0, ← sum_sub_distrib]
    refine div_le_div_of_nonneg_right ?_ n0.le
    refine (abs_sum_le_sum_abs _ _).trans ?_
    set idx := fun i => t - 1 - (t - t % Nk B K (j + 1) + i) with hidx
    obtain ⟨f, i0, hi0, e0⟩ := sj
    have z : ∀ i ∈ range (B * Nk B K j), i ≠ i0 → |sg (x (idx i)) - sg (y (idx i))| = 0 := by
      intro i hi ne
      rw [mem_range] at hi
      have a := Nat.mod_le t (Nk B K (j + 1))
      have : idx i ≠ r := by
        rw [← e0]; simp only [hidx]; omega
      rw [h _ this, sub_self, abs_zero]
    rw [sum_eq_single_of_mem i0 (mem_range.2 hi0) z]
    unfold sg; split_ifs <;> norm_num
  have f : B * Nk B K j ≤ t % Nk B K (j + 1) := sj.1
  obtain ⟨m0, mle⟩ := muc_bounds par j
  have dt : |term B K β j t x - term B K β j t y|
      ≤ muc B K β j * (2 / (B * Nk B K j : ℕ)) := by
    unfold term
    rw [ite_eq_left f, ite_eq_left f, ← mul_sub, abs_mul, abs_of_pos m0]
    exact mul_le_mul_of_nonneg_left ((psi_lip (tau_pos par _).ne' _ _).trans am) m0.le
  refine dt.trans ?_
  -- in terms of the distance
  set N : ℝ := ((Nk B K (j + 1) : ℕ) : ℝ) with hN
  have N0 : 0 < N := by rw [hN]; exact_mod_cast Nk_pos B0 K0 (j + 1)
  have half : 2 / (B * Nk B K j : ℕ) = (4 / N : ℝ) := by
    have e : N = 2 * (B * Nk B K j : ℕ) := by rw [hN, Nk_succ]; push_cast; ring
    rw [e]; field_simp; ring
  rw [half]
  have rN : (r:ℝ) + 1 ≤ N := by
    have := (sj.facts B0 K0).1
    rw [hN]; exact_mod_cast this
  have m1 : muc B K β j ≤ 20 / 9 * qr B β ^ 2 * ((K:ℝ) ^ β * N ^ (-β)) := by
    refine mle.trans ?_
    rw [hN, ← qr_inv B0 K0 j]
    have e : 20 / 9 * qr B β ^ 2 * (1 / qr B β ^ (j + 1)) = 20 / 9 * qr B β / qr B β ^ j := by
      rw [pow_succ]; field_simp; ring
    rw [e]
    exact div_le_div_of_nonneg_right (by linarith) (pow_pos q0 j).le
  refine (mul_le_mul_of_nonneg_right m1 (div_nonneg (by norm_num) N0.le)).trans ?_
  have pw : N ^ (-β) / N = N ^ (-(1 + β)) := by
    rw [neg_add, rpow_add N0, rpow_neg_one]; ring
  have mono : N ^ (-(1 + β)) ≤ ((r:ℝ) + 1) ^ (-(1 + β)) :=
    rpow_le_rpow_of_nonpos (by positivity) rN (by linarith)
  have e : 20 / 9 * qr B β ^ 2 * ((K:ℝ) ^ β * N ^ (-β)) * (4 / N)
      = 80 / 9 * qr B β ^ 2 * (K:ℝ) ^ β * N ^ (-(1 + β)) := by
    rw [← pw]; ring
  rw [e, hR]
  have c : 0 ≤ qr B β ^ 2 * (K:ℝ) ^ β := mul_nonneg (sq_nonneg _) Kβ
  refine mul_le_mul ?_ mono (rpow_nonneg N0.le _) (by positivity)
  exact mul_le_mul_of_nonneg_right (mul_le_mul_of_nonneg_right (by norm_num) (sq_nonneg _)) Kβ

/-- Variation of the kernel. -/
lemma hker_variation (par : Par B K β) (h0 : 0 < β) (t k : ℕ) (x y : ℕ → Bool)
    (h : Agree k x y) (a : Bool) :
    |hker B K β t x a - hker B K β t y a|
      ≤ 3 * qr B β ^ 2 * (K:ℝ) ^ β * ((k:ℝ) + 1) ^ (-β) := by
  have B0 : 0 < B := by have := par.B50; omega
  have K0 : 0 < K := par.K1
  have q20 := par.q20
  have K0' : (0:ℝ) < K := by exact_mod_cast K0
  set q := qr B β with hq
  have q0 : 0 < q := by linarith
  have Kβ : (0:ℝ) ≤ (K:ℝ) ^ β := (rpow_pos_of_pos K0' _).le
  -- first level whose block is longer than `k`
  have ex : ∃ j, k < Nk B K (j + 1) := by
    refine ⟨k, ?_⟩
    have a := lt_Nk B0 K0 k
    rw [Nk_succ]; omega
  set j0 := Nat.find ex with hj0
  have big : k + 1 ≤ Nk B K (j0 + 1) := Nat.find_spec ex
  have each : ∀ j, |term B K β j t x - term B K β j t y|
      ≤ if j0 ≤ j then 40 / 9 * (q - 1) * (1 / q) ^ j else 0 := by
    intro j
    split_ifs with hj
    · unfold term
      split_ifs with f
      swap
      · rw [sub_self, abs_zero, one_div, inv_pow]
        exact mul_nonneg (by linarith) (inv_nonneg.2 (pow_nonneg q0.le _))
      obtain ⟨m0, mle⟩ := muc_bounds par j
      rw [← hq] at mle
      rw [← mul_sub, abs_mul, abs_of_pos m0]
      have d : |psi (tau B β (j + 1)) (Am B K j t x)
          - psi (tau B β (j + 1)) (Am B K j t y)| ≤ 2 := by
        refine (psi_lip (tau_pos par _).ne' _ _).trans ?_
        refine (abs_sub _ _).trans ?_
        have a := abs_Am_le B0 K0 j t x
        have b := abs_Am_le B0 K0 j t y
        linarith
      refine (mul_le_mul mle d (abs_nonneg _)
        (div_nonneg (by linarith) (pow_pos q0 j).le)).trans (le_of_eq ?_)
      rw [one_div, inv_pow]; ring
    · have small : Nk B K (j + 1) ≤ k := not_lt.1 (Nat.find_min ex (not_le.1 hj))
      have e : term B K β j t x = term B K β j t y := by
        unfold term
        split_ifs with f
        swap
        · rfl
        have : Am B K j t x = Am B K j t y := by
          unfold Am
          congr 1
          refine sum_congr rfl fun i hi => ?_
          rw [mem_range] at hi
          have a := Nat.mod_le t (Nk B K (j + 1))
          have b := Nat.mod_lt t (Nk_pos B0 K0 (j + 1))
          rw [h _ (by omega)]
        rw [this]
      rw [e, sub_self, abs_zero]
  have X : |Xf B K β t x - Xf B K β t y| ≤ 40 / 9 * q * (1 / q) ^ j0 := by
    unfold Xf
    rw [← sum_sub_distrib]
    refine (abs_sum_le_sum_abs _ _).trans ?_
    refine (sum_le_sum fun j _ => each j).trans ?_
    rw [← sum_filter]
    have sub : (range (t + 1)).filter (fun j => j0 ≤ j) = Ico j0 (t + 1) := by
      ext j; simp only [mem_filter, mem_range, mem_Ico]; omega
    rw [sub, ← mul_sum]
    have x1 : 1 / q < 1 := by rw [div_lt_one q0]; linarith
    have g := geom_sum_Ico_le_of_lt_one (m := j0) (n := t + 1) (x := 1 / q) (by positivity) x1
    refine (mul_le_mul_of_nonneg_left g (by linarith)).trans (le_of_eq ?_)
    have q1 : q - 1 ≠ 0 := by
      intro c; linarith
    field_simp
  have last : 40 / 9 * q * (1 / q) ^ j0
      ≤ 40 / 9 * q ^ 2 * ((K:ℝ) ^ β * ((k:ℝ) + 1) ^ (-β)) := by
    have e : 40 / 9 * q * (1 / q) ^ j0 = 40 / 9 * q ^ 2 * (1 / q ^ (j0 + 1)) := by
      rw [one_div, inv_pow, pow_succ]; field_simp; ring
    rw [e, hq, qr_inv B0 K0 j0]
    have c : ((k:ℝ) + 1) ≤ ((Nk B K (j0 + 1) : ℕ) : ℝ) := by exact_mod_cast big
    have m := rpow_le_rpow_of_nonpos (by positivity) c (by linarith : -β ≤ 0)
    exact mul_le_mul_of_nonneg_left (mul_le_mul_of_nonneg_left m Kβ) (by positivity)
  rw [hker_diff]
  have := X.trans last
  have p : 0 ≤ q ^ 2 * ((K:ℝ) ^ β * ((k:ℝ) + 1) ^ (-β)) := by
    have := rpow_nonneg (by positivity : (0:ℝ) ≤ (k:ℝ) + 1) (-β)
    positivity
  have e : 3 * q ^ 2 * (K:ℝ) ^ β * ((k:ℝ) + 1) ^ (-β)
      = 3 * (q ^ 2 * ((K:ℝ) ^ β * ((k:ℝ) + 1) ^ (-β))) := by ring
  rw [e]
  have e' : 40 / 9 * q ^ 2 * ((K:ℝ) ^ β * ((k:ℝ) + 1) ^ (-β))
      = 40 / 9 * (q ^ 2 * ((K:ℝ) ^ β * ((k:ℝ) + 1) ^ (-β))) := by ring
  rw [e'] at this
  linarith

/-- For every variance proxy `D` some window violates the Gaussian bound. -/
lemma hker_no_gcb (par : Par B K β) (D : ℝ) (x : ℕ → Bool) :
    ∃ (n : ℕ) (c : ℕ → ℝ) (f : List Bool → ℝ), (∀ i, 0 ≤ c i) ∧ Lip n c f ∧
      exp (D * (∑ i ∈ range n, c i ^ 2) / 2)
        < E (hker B K β) x n (fun w => exp (f w - E (hker B K β) x n f)) := by
  by_contra hcon
  push Not at hcon
  have B0 : 0 < B := by have := par.B50; omega
  have K0 : 0 < K := par.K1
  have q20 := par.q20
  have K0' : (0:ℝ) < K := by exact_mod_cast K0
  have B0' : (0:ℝ) < B := by exact_mod_cast B0
  set q := qr B β with hq
  have q0 : 0 < q := by linarith
  set D' := max D 0 with hD'
  have D0 : 0 ≤ D' := le_max_right _ _
  obtain ⟨n, hn⟩ := pow_unbounded_of_one_lt (10 * D') (show 1 < q ^ 2 by nlinarith)
  set N := Nk B K n with hN
  have N0 : (0:ℝ) < N := by rw [hN]; exact_mod_cast Nk_pos B0 K0 n
  set Q : Cfg B K n → ℝ := fun c => (Wt B K β n c).eval 0 with hQ
  set g : Cfg B K n → ℝ := fun c => Sg (flat B K n c) with hg
  have wid0 : 0 ≤ wid B β n := by unfold wid; rw [← hq]; positivity
  have P : Prob (Wt B K β n) 0 := (inv_all par n).prob 0 (by simpa using wid0)
  have Ec : ∀ F : List Bool → ℝ,
      E (hker B K β) x N F = ∑ c, Q c * F (flat B K n c) := fun F => chain_top B0 K0 n x F
  set m := ∑ c, Q c * g c with hm
  -- Gaussian bound for the sum of the symbols
  have mgf : ∀ t : ℝ, ∑ c, Q c * exp (t * (g c - m)) ≤ exp (4 * D' * N * t ^ 2 / 2) := by
    intro t
    have lip : Lip N (fun _ => 2 * |t|) (fun w => t * Sg w) := by
      intro u w hu hw
      rw [← mul_sub, abs_mul, Sg_eq u, Sg_eq w, hu, hw, ← sum_sub_distrib]
      refine (mul_le_mul_of_nonneg_left (abs_sum_le_sum_abs _ _) (abs_nonneg t)).trans ?_
      rw [mul_sum]
      refine sum_le_sum fun i hi => ?_
      rw [mem_range] at hi
      have iu : i < u.length := by omega
      have iw : i < w.length := by omega
      rw [List.getD_eq_getElem _ _ iu, List.getD_eq_getElem _ _ iw,
        List.getElem?_eq_getElem iu, List.getElem?_eq_getElem iw]
      simp only [Option.some.injEq]
      split_ifs with e
      · rw [e, sub_self, abs_zero, mul_zero]
      · have : |sg u[i] - sg w[i]| ≤ 2 := by unfold sg; split_ifs <;> norm_num
        rw [mul_comm 2]
        exact mul_le_mul_of_nonneg_left this (abs_nonneg t)
    have G := hcon N (fun _ => 2 * |t|) (fun w => t * Sg w) (fun _ => by positivity) lip
    rw [E_smul] at G
    have lhs : E (hker B K β) x N (fun w => exp (t * Sg w - t * E (hker B K β) x N Sg))
        = ∑ c, Q c * exp (t * (g c - m)) := by
      rw [Ec Sg, ← hm, Ec]
      exact sum_congr rfl fun c _ => by rw [hg, mul_sub]
    rw [lhs] at G
    refine G.trans (exp_le_exp.2 ?_)
    rw [sum_const, card_range, nsmul_eq_mul, mul_pow, sq_abs]
    have : D ≤ D' := le_max_left _ _
    have p : 0 ≤ (N:ℝ) * (2 ^ 2 * t ^ 2) := by positivity
    have := mul_le_mul_of_nonneg_right this p
    nlinarith
  have Qpos : ∀ c, 0 ≤ Q c := fun c => (P.pos c).le
  have var := var_of_mgf (Q := Q) (g := g) Qpos (P.eval_sum 0)
    (by positivity : (0:ℝ) ≤ 4 * D' * N) mgf
  rw [← hm] at var
  -- but the variance is large
  set T : Cfg B K n → ℝ := fun c => Mm B K n c - m / N with hT
  have gT : ∀ c, g c - m = N * T c := by
    intro c
    simp only [hg, hT]
    rw [flat_Sg B0 K0, ← hN]; field_simp
  have V : Ex (Wt B K β n) (fun c => T c ^ 2) 0 ≤ 4 * D' / N := by
    have e : ∑ c, Q c * (g c - m) ^ 2 = N ^ 2 * Ex (Wt B K β n) (fun c => T c ^ 2) 0 := by
      unfold Ex
      rw [mul_sum]
      refine sum_congr rfl fun c _ => ?_
      rw [gT, hQ]; ring
    rw [e] at var
    rw [le_div_iff₀ N0]
    refine le_of_mul_le_mul_left ?_ N0
    nlinarith
  have D1T : D1 (Wt B K β n) T 0 = chi B K β n := by
    have e : T = fun c => Mm B K n c + -(m / N) * 1 := by
      funext c; simp only [hT]; ring
    have z : D1 (Wt B K β n) (fun _ => (1:ℝ)) 0 = 0 := by
      unfold D1; simp only [mul_one]; exact P.deriv_sum 0
    rw [e, D1_add, D1_smul, z, mul_zero, add_zero]
    rfl
  have fi : fisher (Wt B K β n) 0 ≤ 2 * N := by
    have := (inv_all par n).fi 0 (by simpa using wid0)
    refine this.trans (le_of_eq ?_)
    rw [hN]; unfold Nk; push_cast; ring
  have f0 : 0 ≤ fisher (Wt B K β n) 0 :=
    sum_nonneg fun c _ => div_nonneg (sq_nonneg _) (P.pos c).le
  have E0 : 0 ≤ Ex (Wt B K β n) (fun c => T c ^ 2) 0 := Ex_nonneg P fun _ => sq_nonneg _
  have sc : chi B K β n ^ 2 ≤ 8 * D' := by
    have a := abs_D1_le P T
    rw [D1T] at a
    have b := pow_le_pow_left₀ (abs_nonneg _) a 2
    rw [sq_abs, sq_sqrt (mul_nonneg E0 f0)] at b
    have c := b.trans (mul_le_mul V fi f0 (div_nonneg (by linarith) N0.le))
    refine c.trans (le_of_eq ?_)
    field_simp; ring
  have χb : 9 / 10 * q ^ n ≤ chi B K β n := by
    have h := (abs_le.1 (inv_all par n).chi_near).1
    rw [← hq] at h
    have p : (0:ℝ) ≤ (1 / 2) ^ n := by positivity
    have h1 : 9 / 10 ≤ chi B K β n / q ^ n := by linarith
    rwa [le_div_iff₀ (pow_pos q0 n)] at h1
  have sq := pow_le_pow_left₀ (mul_nonneg (by norm_num) (pow_nonneg q0.le n)) χb 2
  have e : (9 / 10 * q ^ n) ^ 2 = 81 / 100 * (q ^ 2) ^ n := by
    rw [mul_pow, ← pow_mul, ← pow_mul, mul_comm n 2]; ring
  rw [e] at sq
  nlinarith

/-- **Theorem C.** For every `β < 1/2` there is an attractive binary chain, with transition
probabilities in `[0.49, 0.51]`, in which a single symbol at distance `d` has influence
`O(d^(-1-β))` and which satisfies no Gaussian concentration bound, from any initial history. -/
theorem counterexample {β : ℝ} (h0 : 0 < β) (h1 : β < 1 / 2) :
    ∃ (p : Ker Bool) (c C : ℝ),
      (∀ t x, ∑ a, p t x a = 1) ∧
      (∀ t x a, 49 / 100 ≤ p t x a ∧ p t x a ≤ 51 / 100) ∧
      (∀ t x y (r : ℕ), (∀ i, i ≠ r → x i = y i) →
        ∀ a, |p t x a - p t y a| ≤ c * ((r:ℝ) + 1) ^ (-(1 + β))) ∧
      (∀ t x y, x ≤ y → p t x true ≤ p t y true) ∧
      Good (49 / 100) (fun k => C * ((k:ℝ) + 1) ^ (-β)) p ∧
      (∀ (D : ℝ) (x : ℕ → Bool), ∃ (n : ℕ) (w : ℕ → ℝ) (f : List Bool → ℝ),
        (∀ i, 0 ≤ w i) ∧ Lip n w f ∧
          exp (D * (∑ i ∈ range n, w i ^ 2) / 2)
            < E p x n (fun u => exp (f u - E p x n f))) := by
  obtain ⟨B, par⟩ := exists_par h0 h1
  refine ⟨hker B 100000000 β, 5 * qr B β ^ 2 * ((100000000 : ℕ) : ℝ) ^ β,
    3 * qr B β ^ 2 * ((100000000 : ℕ) : ℝ) ^ β, hker_sum, hker_floor par, ?_,
    fun t x y h => hker_mono par t h, ?_, hker_no_gcb par⟩
  · exact fun t x y r h a => hker_influence par h0 t x y r h a
  · exact ⟨fun t x a => (hker_floor par t x a).1, hker_sum,
      fun t k x y h a => hker_variation par h0 t k x y h a⟩

/-- The exponent `1/2` in Theorem A is optimal. -/
theorem exponent_half_optimal {β : ℝ} (h0 : 0 < β) (h1 : β < 1 / 2) :
    ∃ C : ℝ, ∀ D : ℝ, ∃ n, ¬ Bound Bool (49 / 100) (fun k => C * ((k:ℝ) + 1) ^ (-β)) D n := by
  obtain ⟨p, _, C, _, _, _, _, good, no⟩ := counterexample h0 h1
  refine ⟨C, fun D => ?_⟩
  obtain ⟨n, w, f, hw, lip, bad⟩ := no D (fun _ => false)
  exact ⟨n, fun H => absurd (H p good _ w f hw lip) (not_le.2 bad)⟩

end AR
