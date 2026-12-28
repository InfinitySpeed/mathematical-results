import AR.Words

/-!
# The synthetic past predicts the true past
-/

noncomputable section

namespace AR

open Finset Real

variable {ε c α : ℝ} {p : List Bool → ℝ}

/-- The kernel that forgets everything at each multiple of `ℓ`. -/
def reset (ℓ : ℕ) (p : List Bool → ℝ) (w : List Bool) : ℝ :=
  p (List.replicate (w.length - w.length % ℓ) false ++ w.drop (w.length - w.length % ℓ))

lemma Cls.reset (h : Cls ε c α p) (hc : 0 ≤ c) (ℓ : ℕ) : Cls ε c α (AR.reset ℓ p) := by
  refine ⟨fun w => h.lo _, fun w => h.hi _, fun w w' e i hi same => ?_⟩
  unfold AR.reset
  rw [← e]
  set k := w.length - w.length % ℓ with hk
  have kle : k ≤ w.length := Nat.sub_le _ _
  have len : ∀ u : List Bool, u.length = w.length →
      (List.replicate k false ++ u.drop k).length = w.length := by
    intro u hu
    rw [List.length_append, List.length_replicate, List.length_drop, hu]; omega
  have get : ∀ (u : List Bool) j, (List.replicate k false ++ u.drop k)[j]?
      = if j < k then some false else u[j]? := by
    intro u j
    split_ifs with c1
    · rw [List.getElem?_append_left (by simpa using c1), List.getElem?_replicate, ite_eq_left c1]
    · rw [List.getElem?_append_right (by simpa using not_lt.1 c1), List.getElem?_drop,
        List.length_replicate]
      congr 1; omega
  have := h.infl (List.replicate k false ++ w.drop k) (List.replicate k false ++ w'.drop k)
    (by rw [len w rfl, len w' e.symm]) i (by rw [len w rfl]; exact hi) (fun j hj => by
      rw [get, get, same j hj])
  rwa [len w rfl] at this

/-- Two-sided Gaussian tail for a window that starts after the past `pre`. -/
lemma Ep_tail {v : ℕ → ℝ} {D σ t : ℝ} {m : ℕ} (hB : Bound Bool ε v D m) (hg : Good ε v (wker p))
    (p0 : ∀ w, 0 ≤ p w) (p1 : ∀ w, p w ≤ 1) (pre : List Bool) (d : ℕ → ℝ) (f : List Bool → ℝ)
    (hd : ∀ i, 0 ≤ d i) (hf : Lip m d f) (hσ : ∑ i ∈ range m, d i ^ 2 ≤ σ) (σ0 : 0 < σ)
    (D0 : 0 < D) (t0 : 0 ≤ t) :
    Ep p pre m (fun w => if t ≤ |f w - Ep p pre m f| then 1 else 0)
      ≤ 2 * exp (-(t ^ 2 / (2 * D * σ))) := by
  set μ := Ep p pre m f with hμ
  set l := t / (D * σ) with hl
  have l0 : 0 ≤ l := div_nonneg t0 (mul_nonneg D0.le σ0.le)
  have Ew : ∀ F : List Bool → ℝ,
      E (shift (wker p) pre.length) (push pre fun _ => false) m F = Ep p pre m F := by
    intro F
    rw [E_wker, ofFn_push]
  have one : ∀ s : ℝ, |s| = l →
      Ep p pre m (fun w => exp (s * (f w - μ))) ≤ exp (D * (l ^ 2 * σ) / 2) := by
    intro s hs
    have key := hB _ (hg.shift pre.length) (push pre fun _ => false) (fun i => |s| * d i)
      (fun w => s * f w) (fun i => mul_nonneg (abs_nonneg _) (hd i)) (hf.smul s)
    rw [E_smul, Ew, Ew, ← hμ] at key
    have e : (fun w => exp (s * (f w - μ))) = fun w => exp (s * f w - s * μ) := by
      funext w; rw [mul_sub]
    rw [e]
    refine key.trans (exp_le_exp.2 ?_)
    have s1 : ∑ i ∈ range m, (|s| * d i) ^ 2 = l ^ 2 * ∑ i ∈ range m, d i ^ 2 := by
      rw [mul_sum]
      exact sum_congr rfl fun i _ => by rw [mul_pow, hs]
    rw [s1]
    exact div_le_div_of_nonneg_right (mul_le_mul_of_nonneg_left
      (mul_le_mul_of_nonneg_left hσ (sq_nonneg _)) D0.le) zero_le_two
  have pt : ∀ w : List Bool, w.length = m → (if t ≤ |f w - μ| then (1:ℝ) else 0)
      ≤ exp (-(l * t)) * exp (l * (f w - μ)) + exp (-(l * t)) * exp (-l * (f w - μ)) := by
    intro w _
    split_ifs with h
    swap
    · positivity
    rw [← exp_add, ← exp_add]
    rcases le_abs.1 h with h | h
    · refine le_add_of_le_of_nonneg (one_le_exp ?_) (exp_pos _).le
      have := mul_le_mul_of_nonneg_left h l0
      linarith
    · refine le_add_of_nonneg_of_le (exp_pos _).le (one_le_exp ?_)
      have := mul_le_mul_of_nonneg_left h l0
      nlinarith
  refine (Ep_mono p0 p1 pre m pt).trans ?_
  rw [Ep_add, Ep_smul, Ep_smul]
  have a := one l (abs_of_nonneg l0)
  have b := one (-l) (by rw [abs_neg, abs_of_nonneg l0])
  refine (add_le_add (mul_le_mul_of_nonneg_left a (exp_pos _).le)
    (mul_le_mul_of_nonneg_left b (exp_pos _).le)).trans (le_of_eq ?_)
  rw [← two_mul, ← exp_add]
  congr 2
  rw [hl]; field_simp; ring

lemma periodic_sum {ℓ : ℕ} (hℓ : 0 < ℓ) (f : ℕ → ℝ) (f0 : ∀ r, 0 ≤ f r) (a m : ℕ) :
    ∑ i ∈ range m, f ((a + i) % ℓ) ≤ ((m / ℓ : ℕ) + 2 : ℝ) * ∑ r ∈ range ℓ, f r := by
  have full : ∀ K, ∑ k ∈ range (K * ℓ), f (k % ℓ) = K * ∑ r ∈ range ℓ, f r := by
    intro K
    induction K with
    | zero => simp
    | succ K ih =>
      rw [add_mul, one_mul, sum_range_add, ih]
      have : ∑ x ∈ range ℓ, f ((K * ℓ + x) % ℓ) = ∑ r ∈ range ℓ, f r := by
        refine sum_congr rfl fun r hr => ?_
        rw [Nat.mul_add_mod_self_right, Nat.mod_eq_of_lt (mem_range.1 hr)]
      rw [this]; push_cast; ring
  have shift : ∑ i ∈ range m, f ((a + i) % ℓ) = ∑ i ∈ range m, f ((a % ℓ + i) % ℓ) :=
    sum_congr rfl fun i _ => by rw [Nat.mod_add_mod]
  have le : a % ℓ + m ≤ (m / ℓ + 2) * ℓ := by
    have x := Nat.mod_lt a hℓ
    have y := Nat.lt_div_mul_add (a := m) hℓ
    rw [add_mul]; omega
  have sub : ∑ i ∈ range m, f ((a % ℓ + i) % ℓ) ≤ ∑ k ∈ range (a % ℓ + m), f (k % ℓ) := by
    rw [sum_range_add (fun k => f (k % ℓ)) (a % ℓ) m]
    exact le_add_of_nonneg_left (sum_nonneg fun _ _ => f0 _)
  rw [shift]
  refine sub.trans ?_
  refine (sum_le_sum_of_subset_of_nonneg (range_subset_range.2 le) fun _ _ _ => f0 _).trans ?_
  rw [full]; push_cast; exact le_rfl

/-- The dyadic sum that produces the term `ℓ ^ (-b)`. -/
lemma dyadic_sum {ℓ h0 : ℝ} (hℓ : 0 < ℓ) (h00 : 0 < h0) (I : ℕ) :
    ∑ i ∈ range I, (if ℓ < 2 ^ i * h0 then sqrt (ℓ / (2 ^ i * h0)) else 0) ≤ 5 := by
  have inv : ∀ I : ℕ, ∑ i ∈ range I, (if ℓ < 2 ^ i * h0 then sqrt (ℓ / (2 ^ i * h0)) else 0)
      ≤ 5 - 5 * min 1 (sqrt (ℓ / (2 ^ I * h0))) := by
    intro I
    induction I with
    | zero =>
      have := min_le_left 1 (sqrt (ℓ / (2 ^ 0 * h0)))
      simp only [sum_range_zero]; linarith
    | succ I ih =>
      rw [sum_range_succ]
      set s := sqrt (ℓ / (2 ^ I * h0)) with hs
      have s0 : 0 ≤ s := sqrt_nonneg _
      have next : sqrt (ℓ / (2 ^ (I + 1) * h0)) ≤ 3 / 4 * s := by
        refine (sqrt_le_left (by positivity)).2 ?_
        rw [mul_pow, hs, sq_sqrt (by positivity)]
        have e : ℓ / (2 ^ (I + 1) * h0) = 1 / 2 * (ℓ / (2 ^ I * h0)) := by
          rw [pow_succ]; field_simp
        rw [e]
        exact mul_le_mul_of_nonneg_right (by norm_num) (by positivity)
      have m1 := min_le_right 1 (sqrt (ℓ / (2 ^ (I + 1) * h0)))
      have m2 := min_le_left 1 (sqrt (ℓ / (2 ^ (I + 1) * h0)))
      split_ifs with c
      · have s1 : s ≤ 1 := by
          rw [hs, sqrt_le_one]
          exact (div_le_one (by positivity)).2 c.le
        rw [min_eq_right s1] at ih
        linarith
      · have s1 : 1 ≤ s := by
          rw [hs, one_le_sqrt]
          exact (one_le_div (by positivity)).2 (not_lt.1 c)
        rw [min_eq_left s1] at ih
        linarith
  have m : 0 ≤ min 1 (sqrt (ℓ / (2 ^ I * h0))) := le_min zero_le_one (sqrt_nonneg _)
  linarith [inv I]

set_option maxHeartbeats 4000000 in
/-- **The prediction lemma.** The kernel evaluated on the synthetic past, followed by the true
recent symbols, is close to the kernel evaluated on the true past. -/
theorem predict (hε : 0 < ε) (hc : 0 ≤ c) (hα : 3 / 2 < α) (hα2 : α ≤ 2) {B : ℝ} (hB : 0 ≤ B) :
    ∃ Cs : ℝ, 0 ≤ Cs ∧ ∀ p, Cls ε c α p → ∀ (n ℓ : ℕ), 3 ≤ n → 1 ≤ ℓ → ∀ d j : ℕ,
      Ep p [] (d + j) (fun X => Ep (reset ℓ p) [] (d + j) (fun Z =>
        if Cs * (sqrt (log n) * ((j:ℝ) + 1) ^ (-(α - 1 / 2)) + (ℓ:ℝ) ^ (-(α - 1 / 2)))
            < |p X - p (Z.take d ++ X.drop d)| then 1 else 0))
        ≤ 4 * (d + j) * exp (-(B * log n) / 2) := by
  have α1 : 1 < α := by linarith
  set b := α - 1 / 2 with hbdef
  have b1 : 1 ≤ b := by rw [hbdef]; linarith
  set v : ℕ → ℝ := fun k => Cv c α * ((k : ℝ) + 1) ^ (-(α - 1)) with hv
  have Cv0 : 0 ≤ Cv c α := Cv_nonneg hc α1
  have v0 : ∀ k, 0 ≤ v k := fun k => mul_nonneg Cv0 (rpow_nonneg (by positivity) _)
  obtain ⟨D1, hD1⟩ := gaussian_concentration (A := Bool) (C := Cv c α) (β := α - 1) hε (by linarith)
  set D := max D1 1 with hDdef
  have D0 : 0 < D := lt_of_lt_of_le one_pos (le_max_right _ _)
  have bound : ∀ m, Bound Bool ε v D m := fun m => (hD1 m).mono (le_max_left _ _)
  set S := Cv c α ^ 2 * (1 + 1 / (2 * (α - 3 / 2))) with hSdef
  have γ0 : 0 < α - 3 / 2 := by linarith
  have S0 : 0 ≤ S := by positivity
  have sumv : ∀ N, ∑ k ∈ range N, v k ^ 2 ≤ S := by
    intro N
    have e : ∀ k, v k ^ 2 = Cv c α ^ 2 * (((0 + k : ℕ) : ℝ) + 1) ^ (-(1 + 2 * (α - 3 / 2))) := by
      intro k
      have pos : (0:ℝ) ≤ (k:ℝ) + 1 := by positivity
      simp only [hv, zero_add]
      rw [mul_pow, ← rpow_natCast (((k:ℝ) + 1) ^ (-(α - 1))), ← rpow_mul pos]
      congr 2; push_cast; ring
    rw [sum_congr rfl fun k _ => e k, ← mul_sum, hSdef]
    refine mul_le_mul_of_nonneg_left ?_ (sq_nonneg _)
    have := tail_sum γ0 0 N
    simpa using this
  set c1 := c + 1 with hc1
  have c10 : 0 < c1 := by linarith
  set K1 := 2 * S / ε with hK1
  set K2 := 10 * S / ε with hK2
  have K10 : 0 ≤ K1 := by positivity
  have K20 : 0 ≤ K2 := by positivity
  set Cw := sqrt (8 * D * c1 ^ 2 * (B + K1 + K2 + 1)) with hCw
  have Cw0 : 0 ≤ Cw := sqrt_nonneg _
  have Cw2 : Cw ^ 2 = 8 * D * c1 ^ 2 * (B + K1 + K2 + 1) := by
    rw [hCw, sq_sqrt]; positivity
  refine ⟨5 * Cw, by positivity, fun p hp n ℓ hn hℓ d j => ?_⟩
  set q := reset ℓ p with hq
  have hq' : Cls ε c α q := hp.reset hc ℓ
  have p0 : ∀ w, 0 ≤ p w := fun w => hε.le.trans (hp.lo w)
  have p1 : ∀ w, p w ≤ 1 := fun w => (hp.hi w).trans (by linarith)
  have q0 : ∀ w, 0 ≤ q w := fun w => hε.le.trans (hq'.lo w)
  have q1 : ∀ w, q w ≤ 1 := fun w => (hq'.hi w).trans (by linarith)
  have good : Good ε v (wker p) := hp.good hc α1
  set L := log n with hLdef
  have L1 : 1 ≤ L := by
    rw [hLdef, le_log_iff_exp_le (by positivity)]
    have : (3:ℝ) ≤ n := by exact_mod_cast hn
    linarith [exp_one_lt_d9]
  have sL : 0 ≤ sqrt L := sqrt_nonneg _
  have ℓ0 : (0:ℝ) < ℓ := by exact_mod_cast hℓ
  set t := d + j with ht
  -- the windows
  set h : ℕ → ℝ := fun i => 2 ^ i * ((j:ℝ) + 1) with hh
  set e : ℕ → ℝ := fun i => if (ℓ:ℝ) < h i then sqrt (h i / ℓ) else 0 with hee
  set Δ : ℕ → ℝ := fun i => Cw * (h i) ^ (-b) * (2 * sqrt L + e i) with hΔ
  have h0 : ∀ i, 0 < h i := fun i => by simp only [hh]; positivity
  have e0 : ∀ i, 0 ≤ e i := fun i => by
    simp only [hee]; split_ifs
    · exact sqrt_nonneg _
    · exact le_rfl
  have Δ0 : ∀ i, 0 ≤ Δ i := fun i => by
    have := e0 i
    have := rpow_nonneg (h0 i).le (-b)
    simp only [hΔ]; positivity
  have sumΔ : ∑ i ∈ range t, Δ i
      ≤ 5 * Cw * (sqrt L * ((j:ℝ) + 1) ^ (-b) + (ℓ:ℝ) ^ (-b)) := by
    have j0 : (0:ℝ) < (j:ℝ) + 1 := by positivity
    have one : ∑ i ∈ range t, (h i) ^ (-b) ≤ 2 * ((j:ℝ) + 1) ^ (-b) := by
      have each : ∀ i, (h i) ^ (-b) ≤ (1 / 2) ^ i * ((j:ℝ) + 1) ^ (-b) := by
        intro i
        simp only [hh]
        rw [mul_rpow (by positivity) j0.le]
        refine mul_le_mul_of_nonneg_right ?_ (rpow_nonneg j0.le _)
        have two : (1:ℝ) ≤ 2 ^ i := one_le_pow₀ one_le_two
        refine (rpow_le_rpow_of_exponent_le two (by linarith : -b ≤ -1)).trans (le_of_eq ?_)
        rw [rpow_neg_one, one_div, inv_pow]
      refine (sum_le_sum fun i _ => each i).trans ?_
      rw [← sum_mul]
      exact mul_le_mul_of_nonneg_right (sum_geometric_two_le t) (rpow_nonneg j0.le _)
    have two : ∑ i ∈ range t, (h i) ^ (-b) * e i ≤ 5 * (ℓ:ℝ) ^ (-b) := by
      have each : ∀ i, (h i) ^ (-b) * e i
          ≤ (ℓ:ℝ) ^ (-b) * (if (ℓ:ℝ) < h i then sqrt (ℓ / h i) else 0) := by
        intro i
        simp only [hee]
        split_ifs with c2
        swap
        · simp
        set r := (ℓ:ℝ) / h i with hr
        have r0 : 0 < r := div_pos ℓ0 (h0 i)
        have r1 : r ≤ 1 := (div_le_one (h0 i)).2 c2.le
        have hi : h i = ℓ / r := by
          rw [hr]; have := (h0 i).ne'; have := ℓ0.ne'; field_simp
        have inv : h i / ℓ = r⁻¹ := by rw [hr, inv_div]
        have lhs : (h i) ^ (-b) * sqrt (h i / ℓ) = (ℓ:ℝ) ^ (-b) * r ^ (b - 1 / 2) := by
          rw [inv, hi, div_rpow ℓ0.le r0.le, sqrt_eq_rpow, inv_rpow r0.le, ← rpow_neg r0.le,
            div_eq_mul_inv, ← rpow_neg r0.le, neg_neg, mul_assoc, ← rpow_add r0]
          congr 2
        rw [lhs, sqrt_eq_rpow]
        refine mul_le_mul_of_nonneg_left ?_ (rpow_nonneg ℓ0.le _)
        exact rpow_le_rpow_of_exponent_ge r0 r1 (by linarith)
      refine (sum_le_sum fun i _ => each i).trans ?_
      rw [← mul_sum, mul_comm (5:ℝ)]
      exact mul_le_mul_of_nonneg_left (dyadic_sum ℓ0 j0 t) (rpow_nonneg ℓ0.le _)
    have split : ∑ i ∈ range t, Δ i = Cw * (2 * sqrt L * ∑ i ∈ range t, (h i) ^ (-b)
        + ∑ i ∈ range t, (h i) ^ (-b) * e i) := by
      rw [mul_sum, ← sum_add_distrib, mul_sum]
      exact sum_congr rfl fun i _ => by simp only [hΔ]; ring
    rw [split]
    have x := mul_le_mul_of_nonneg_left one (mul_nonneg zero_le_two sL)
    have y : 0 ≤ Cw * (sqrt L * ((j:ℝ) + 1) ^ (-b)) :=
      mul_nonneg Cw0 (mul_nonneg sL (rpow_nonneg j0.le _))
    have z := mul_le_mul_of_nonneg_left (add_le_add x two) Cw0
    refine z.trans ?_
    nlinarith
  -- reduction to the windows
  set bd : ℕ → ℕ := fun i => t + 1 - 2 ^ i * (j + 1) with hbd
  set H : ℕ → List Bool → List Bool → List Bool :=
    fun i X Z => Z.take (bd i) ++ X.drop (bd i) with hH
  have bd0 : bd 0 = d := by simp only [hbd, pow_zero, one_mul]; omega
  have bdt : bd t = 0 := by
    have a : t + 1 ≤ 2 ^ t := Nat.lt_two_pow_self
    have b' : 2 ^ t ≤ 2 ^ t * (j + 1) := Nat.le_mul_of_pos_right _ (by omega)
    simp only [hbd]; omega
  have window : ∀ i, Ep p [] t (fun X => Ep q [] t (fun Z =>
      if Δ i < |p (H (i + 1) X Z) - p (H i X Z)| then 1 else 0))
        ≤ 4 * exp (-(B * L) / 2) := by
    intro i
    have rhs0 : (0:ℝ) ≤ 4 * exp (-(B * L) / 2) := by positivity
    by_cases empty : bd i = 0
    · have e' : bd (i + 1) = 0 := by
        have : 2 ^ i * (j + 1) ≤ 2 ^ (i + 1) * (j + 1) :=
          Nat.mul_le_mul_right _ (Nat.pow_le_pow_right two_pos (Nat.le_succ i))
        simp only [hbd] at empty ⊢; omega
      have z : ∀ X Z : List Bool,
          (if Δ i < |p (H (i + 1) X Z) - p (H i X Z)| then (1:ℝ) else 0) = 0 := by
        intro X Z
        refine ite_eq_right ?_
        simp only [hH, empty, e', sub_self, abs_zero]
        exact not_lt.2 (Δ0 i)
      simp only [z, Ep_const]
      exact rhs0
    set b' := bd (i + 1) with hb'
    set bb := bd i with hbb
    have dbl : 2 ^ (i + 1) * (j + 1) = 2 ^ i * (j + 1) + 2 ^ i * (j + 1) := by
      rw [pow_succ]; ring
    have pos : 0 < 2 ^ i * (j + 1) := Nat.mul_pos (pow_pos two_pos i) (Nat.succ_pos j)
    have le1 : b' ≤ bb := by simp only [hb', hbb, hbd]; omega
    have bbt : bb ≤ t := by simp only [hbb, hbd]; omega
    set m := bb - b' with hm
    set g := t - bb with hg
    have mh : m ≤ 2 ^ i * (j + 1) := by simp only [hm, hb', hbb, hbd]; omega
    have gh : g + 1 = 2 ^ i * (j + 1) := by
      simp only [hg, hbb, hbd] at empty ⊢; omega
    have et : t = b' + m + g := by omega
    have eb : bb = b' + m := by omega
    have hr : ((g:ℝ) + 1) = h i := by
      simp only [hh]; exact_mod_cast gh
    have mr : (m:ℝ) ≤ h i := by
      simp only [hh]; exact_mod_cast mh
    set F : ℕ → List Bool := fun k => List.replicate k false with hF
    set μ : List Bool → List Bool → ℝ :=
      fun z0 w => Ep p (F b') m (fun y => p (z0 ++ y ++ w)) with hμ
    set IX : List Bool → List Bool → List Bool → ℝ :=
      fun z0 y w => if Δ i / 2 ≤ |p (z0 ++ y ++ w) - μ z0 w| then 1 else 0 with hIX
    have IX0 : ∀ z0 y w, 0 ≤ IX z0 y w := fun _ _ _ => by
      simp only [hIX]; split_ifs <;> norm_num
    -- the tail bound on a window started from the zero past
    set σ := c1 ^ 2 * (h i) ^ (-(2 * b)) with hσ
    have σ0 : 0 < σ := mul_pos (pow_pos c10 2) (rpow_pos_of_pos (h0 i) _)
    set τ := 2 * exp (-((Δ i / 2) ^ 2 / (2 * D * σ))) with hτ
    have τ0 : 0 ≤ τ := by positivity
    have tail : ∀ (z0 w : List Bool), z0.length = b' → w.length = g →
        Ep p (F b') m (fun y => IX z0 y w) ≤ τ := by
      intro z0 w hz hw
      set dl : ℕ → ℝ := fun k => c * ((m + g - k : ℕ) : ℝ) ^ (-α) with hdl
      have dl0 : ∀ k, 0 ≤ dl k := fun k => mul_nonneg hc (rpow_nonneg (Nat.cast_nonneg _) _)
      have lip : Lip m dl (fun y => p (z0 ++ y ++ w)) := by
        intro u u' hu hu'
        have len : (z0 ++ u ++ w).length = b' + m + g := by
          simp only [List.length_append, hz, hu, hw]
        refine (hp.lip (z0 ++ u ++ w) (z0 ++ u' ++ w)
          (by simp only [List.length_append, hz, hu, hu', hw])).trans (le_of_eq ?_)
        rw [len, sum_range_add, sum_range_add]
        have A : ∀ k ∈ range b', (if (z0 ++ u ++ w)[k]? = (z0 ++ u' ++ w)[k]? then 0
            else c * ((b' + m + g - k : ℕ) : ℝ) ^ (-α)) = 0 := by
          intro k hk
          rw [mem_range] at hk
          refine ite_eq_left ?_
          rw [List.append_assoc, List.append_assoc, List.getElem?_append_left (by omega),
            List.getElem?_append_left (by omega)]
        have C : ∀ k ∈ range g, (if (z0 ++ u ++ w)[b' + m + k]? = (z0 ++ u' ++ w)[b' + m + k]?
            then 0 else c * ((b' + m + g - (b' + m + k) : ℕ) : ℝ) ^ (-α)) = 0 := by
          intro k _
          refine ite_eq_left ?_
          rw [List.getElem?_append_right (by simp only [List.length_append, hz, hu]; omega),
            List.getElem?_append_right (by simp only [List.length_append, hz, hu']; omega)]
          simp only [List.length_append, hz, hu, hu']
        rw [sum_eq_zero A, sum_eq_zero C, zero_add, add_zero]
        refine sum_congr rfl fun k hk => ?_
        rw [mem_range] at hk
        have r : ∀ x : List Bool, x.length = m → (z0 ++ x ++ w)[b' + k]? = x[k]? := by
          intro x hx
          rw [List.append_assoc, List.getElem?_append_right (by omega),
            List.getElem?_append_left (by omega), hz]
          congr 1; omega
        have e2 : b' + m + g - (b' + k) = m + g - k := by omega
        rw [r u hu, r u' hu', e2]
        simp only [hdl]
      have var : ∑ k ∈ range m, dl k ^ 2 ≤ σ := by
        have each : ∀ k ∈ range m, dl k ^ 2 ≤ c1 ^ 2 * ((h i) ^ (-α)) ^ 2 := by
          intro k hk
          rw [mem_range] at hk
          have far : h i ≤ ((m + g - k : ℕ) : ℝ) := by
            rw [← hr]; exact_mod_cast (by omega : g + 1 ≤ m + g - k)
          have mono := rpow_le_rpow_of_nonpos (h0 i) far (by linarith : -α ≤ 0)
          rw [← mul_pow]
          exact pow_le_pow_left₀ (dl0 k) (mul_le_mul (by linarith) mono
            (rpow_nonneg (Nat.cast_nonneg _) _) c10.le) 2
        refine (sum_le_sum each).trans ?_
        rw [sum_const, card_range, nsmul_eq_mul]
        have pw : h i * ((h i) ^ (-α)) ^ 2 = (h i) ^ (-(2 * b)) := by
          have x : (h i) * ((h i) ^ (-α)) ^ 2 = (h i) ^ (1 : ℝ) * (h i) ^ (-α * 2) := by
            rw [rpow_one, rpow_mul (h0 i).le, rpow_two]
          rw [x, ← rpow_add (h0 i)]
          congr 1; rw [hbdef]; ring
        rw [hσ, ← pw]
        have := mul_le_mul_of_nonneg_right mr
          (mul_nonneg (sq_nonneg c1) (sq_nonneg ((h i) ^ (-α))))
        refine this.trans (le_of_eq ?_); ring
      exact Ep_tail (bound m) good p0 p1 (F b') dl _ dl0 lip var σ0 D0 (by
        have := Δ0 i; positivity)
    -- the size of the tail
    have big : B * L + K1 * ((m:ℝ) / ℓ) + K2 ≤ (Δ i / 2) ^ 2 / (2 * D * σ) := by
      have mℓ : (m:ℝ) / ℓ ≤ e i ^ 2 + 1 := by
        simp only [hee]
        split_ifs with c2
        · rw [sq_sqrt (div_nonneg (h0 i).le ℓ0.le)]
          have := div_le_div_of_nonneg_right mr ℓ0.le
          linarith
        · have : (m:ℝ) / ℓ ≤ 1 := (div_le_one ℓ0).2 (mr.trans (not_lt.1 c2))
          linarith
      have pw : (h i) ^ (-(2 * b)) = ((h i) ^ (-b)) ^ 2 := by
        rw [← rpow_two, ← rpow_mul (h0 i).le]; congr 1; ring
      have hb0 : 0 < (h i) ^ (-b) := rpow_pos_of_pos (h0 i) _
      have val : (Δ i / 2) ^ 2 / (2 * D * σ) = Cw ^ 2 * (2 * sqrt L + e i) ^ 2 / (8 * D * c1 ^ 2) := by
        rw [hσ, pw]; simp only [hΔ]
        have := hb0.ne'; have := D0.ne'; have := c10.ne'
        field_simp; ring
      have val' : Cw ^ 2 * (2 * sqrt L + e i) ^ 2 / (8 * D * c1 ^ 2)
          = (B + K1 + K2 + 1) * (2 * sqrt L + e i) ^ 2 := by
        rw [Cw2]; have := D0.ne'; have := c10.ne'; field_simp
      rw [val, val']
      have sq : 4 * L + e i ^ 2 ≤ (2 * sqrt L + e i) ^ 2 := by
        have s2 : sqrt L ^ 2 = L := sq_sqrt (by linarith)
        nlinarith [mul_nonneg sL (e0 i)]
      have tot : (0:ℝ) ≤ B + K1 + K2 + 1 := by positivity
      refine le_trans ?_ (mul_le_mul_of_nonneg_left sq tot)
      set Q := 4 * L + e i ^ 2 with hQ
      have Q1 : 1 ≤ Q := by have := sq_nonneg (e i); linarith
      have x1 : B * L ≤ B * Q :=
        mul_le_mul_of_nonneg_left (by have := sq_nonneg (e i); linarith) hB
      have x2 : K1 * ((m:ℝ) / ℓ) ≤ K1 * Q :=
        mul_le_mul_of_nonneg_left (mℓ.trans (by linarith)) K10
      have x3 : K2 ≤ K2 * Q := le_mul_of_one_le_right K20 Q1
      have e3 : (B + K1 + K2 + 1) * Q = B * Q + K1 * Q + K2 * Q + Q := by ring
      linarith
    have τle : τ ≤ 2 * exp (-(B * L + K1 * ((m:ℝ) / ℓ) + K2)) :=
      mul_le_mul_of_nonneg_left (exp_le_exp.2 (neg_le_neg big)) zero_le_two
    have root : ∀ x : ℝ, 0 ≤ x → x ≤ 2 * exp (-(B * L)) → sqrt x ≤ 2 * exp (-(B * L) / 2) := by
      intro x _ hx
      refine (sqrt_le_left (by positivity)).2 (hx.trans ?_)
      have : (2 * exp (-(B * L) / 2)) ^ 2 = 4 * exp (-(B * L)) := by
        rw [mul_pow, ← exp_nat_mul]; norm_num; ring_nf
      rw [this]
      exact mul_le_mul_of_nonneg_right (by norm_num) (exp_pos _).le
    -- part due to the true past
    set sv := exp (2 * S / ε) with hsv
    have expv : ∀ N, exp (∑ k ∈ range N, 2 * v k ^ 2 / ε) ≤ sv := by
      intro N
      refine exp_le_exp.2 ?_
      rw [← sum_div, ← mul_sum]
      exact div_le_div_of_nonneg_right (mul_le_mul_of_nonneg_left (sumv N) zero_le_two) hε.le
    have partX : ∀ (z0 hx : List Bool), z0.length = b' → hx.length = b' →
        Ep p hx m (fun y => Ep p (hx ++ y) g (fun w => IX z0 y w))
          ≤ 2 * exp (-(B * L) / 2) := by
      intro z0 hx hz hhx
      set Hy : List Bool → ℝ := fun y => Ep p (F (b' + m)) g (fun w => IX z0 y w) with hHy
      have Hy0 : ∀ y, 0 ≤ Hy y := fun y => Ep_nonneg p0 p1 _ _ fun w _ => IX0 _ _ _
      set G : List Bool → ℝ := fun y => Ep p (hx ++ y) g (fun w => IX z0 y w) with hG
      have G0 : ∀ y, 0 ≤ G y := fun y => Ep_nonneg p0 p1 _ _ fun w _ => IX0 _ _ _
      have sqI : ∀ y w, IX z0 y w ^ 2 = IX z0 y w := fun y w => by
        simp only [hIX]; split_ifs <;> norm_num
      have inner : ∀ y : List Bool, y.length = m → G y ≤ sqrt (sv * Hy y) := by
        intro y hy
        refine le_sqrt_of_sq_le ?_
        have ch := Ep_change hε hp.lo hp.hi p0 p1 g (F (b' + m)) (hx ++ y) v (fun w hw => by
          have lens : (hx ++ y ++ w).length = (F (b' + m) ++ w).length := by
            simp only [List.length_append, hF, List.length_replicate, hhx, hy]
          refine hp.variation hc α1 w.length _ _ lens fun k hk near => ?_
          have l1 : (hx ++ y).length = b' + m := by rw [List.length_append, hhx, hy]
          have l2 : (F (b' + m)).length = b' + m := by simp [hF]
          rw [List.length_append, l1] at hk near
          rw [List.getElem?_append_right (by omega), List.getElem?_append_right (by omega), l1, l2])
          (fun w => IX z0 y w) (fun w => IX0 _ _ _)
        simp only [sqI] at ch
        exact ch.trans (mul_le_mul_of_nonneg_right (expv g) (Hy0 y))
      have step1 : Ep p hx m G ≤ Ep p hx m (fun y => sqrt (sv * Hy y)) := Ep_mono p0 p1 _ _ inner
      have step2 := Ep_change hε hp.lo hp.hi p0 p1 m (F b') hx v (fun w hw => by
          have lens : (hx ++ w).length = (F b' ++ w).length := by
            simp only [List.length_append, hF, List.length_replicate, hhx]
          refine hp.variation hc α1 w.length _ _ lens fun k hk near => ?_
          have l2 : (F b').length = b' := by simp [hF]
          rw [List.length_append, hhx] at hk near
          rw [List.getElem?_append_right (by omega), List.getElem?_append_right (by omega), hhx, l2])
          (fun y => sqrt (sv * Hy y)) (fun y => sqrt_nonneg _)
      have sq2 : (fun y => sqrt (sv * Hy y) ^ 2) = fun y => sv * Hy y := by
        funext y; exact sq_sqrt (mul_nonneg (exp_pos _).le (Hy0 y))
      rw [sq2, Ep_smul] at step2
      have avg : Ep p (F b') m Hy ≤ τ := by
        simp only [hHy]
        rw [Ep_comm]
        have le : ∀ w : List Bool, w.length = g → Ep p (F b') m (fun y => IX z0 y w) ≤ τ :=
          fun w hw => tail z0 w hz hw
        refine (Ep_mono p0 p1 _ _ le).trans (le_of_eq (Ep_const _ _ _ _))
      have all : Ep p hx m G ^ 2 ≤ sv * (sv * τ) := by
        have a := pow_le_pow_left₀ (Ep_nonneg p0 p1 _ _ fun y _ => G0 y) step1 2
        refine a.trans (step2.trans ?_)
        exact mul_le_mul (expv m) (mul_le_mul_of_nonneg_left avg (exp_pos _).le)
          (mul_nonneg (exp_pos _).le (Ep_nonneg p0 p1 _ _ fun y _ => Hy0 y)) (exp_pos _).le
      refine (le_sqrt_of_sq_le all).trans (root _ (by positivity) ?_)
      have svv : sv * sv = exp (4 * S / ε) := by rw [hsv, ← exp_add]; congr 1; ring
      rw [← mul_assoc, svv]
      refine (mul_le_mul_of_nonneg_left τle (exp_pos _).le).trans ?_
      rw [mul_left_comm, ← exp_add]
      refine mul_le_mul_of_nonneg_left (exp_le_exp.2 ?_) zero_le_two
      have a : 0 ≤ K1 * ((m:ℝ) / ℓ) := mul_nonneg K10 (div_nonneg (Nat.cast_nonneg _) ℓ0.le)
      have b2 : 4 * S / ε ≤ K2 := by
        rw [hK2]; exact div_le_div_of_nonneg_right (by linarith) hε.le
      linarith
    -- part due to the synthetic past
    have partZ : ∀ (z0 w : List Bool), z0.length = b' → w.length = g →
        Ep q z0 m (fun zW => IX z0 zW w) ≤ 2 * exp (-(B * L) / 2) := by
      intro z0 w hz hw
      set δ : ℕ → ℝ := fun k => v (min k ((b' + k) % ℓ)) with hδ
      have sqI : ∀ y, IX z0 y w ^ 2 = IX z0 y w := fun y => by
        simp only [hIX]; split_ifs <;> norm_num
      have ch := Ep_change hε hp.lo hp.hi q0 q1 m (F b') z0 δ (fun u hu => by
          simp only [hq, reset]
          set x := z0 ++ u with hx
          have xl : x.length = b' + u.length := by rw [hx, List.length_append, hz]
          have l2 : (F b').length = b' := by simp [hF]
          set cut := x.length - x.length % ℓ with hcut
          have cutle : cut ≤ x.length := Nat.sub_le _ _
          have lens : (List.replicate cut false ++ x.drop cut).length = (F b' ++ u).length := by
            simp only [List.length_append, List.length_replicate, List.length_drop, l2]; omega
          refine hp.variation hc α1 (min u.length ((b' + u.length) % ℓ)) _ _ lens fun k hk near => ?_
          have kl : (List.replicate cut false ++ x.drop cut).length = b' + u.length := by
            rw [lens, List.length_append, l2]
          rw [kl] at hk near
          have m1 : (b' + u.length) - k ≤ u.length := near.trans (min_le_left _ _)
          have m2 : (b' + u.length) - k ≤ (b' + u.length) % ℓ := near.trans (min_le_right _ _)
          have ck : cut ≤ k := by rw [hcut, xl]; omega
          rw [List.getElem?_append_right (by simpa using ck), List.getElem?_drop,
            List.length_replicate]
          have e3 : cut + (k - cut) = k := by omega
          rw [e3, hx, List.getElem?_append_right (by omega),
            List.getElem?_append_right (by omega), hz, l2])
        (fun zW => IX z0 zW w) (fun zW => IX0 _ _ _)
      simp only [sqI] at ch
      have sumδ : ∑ k ∈ range m, δ k ^ 2 ≤ S * ((m:ℝ) / ℓ + 3) := by
        have each : ∀ k ∈ range m, δ k ^ 2 ≤ v k ^ 2 + v ((b' + k) % ℓ) ^ 2 := by
          intro k _
          simp only [hδ]
          rcases le_total k ((b' + k) % ℓ) with l | l
          · rw [min_eq_left l]; exact le_add_of_nonneg_right (sq_nonneg _)
          · rw [min_eq_right l]; exact le_add_of_nonneg_left (sq_nonneg _)
        refine (sum_le_sum each).trans ?_
        rw [sum_add_distrib]
        have per := periodic_sum (ℓ := ℓ) hℓ (fun r => v r ^ 2) (fun r => sq_nonneg _) b' m
        have dv : ((m / ℓ : ℕ) : ℝ) ≤ (m:ℝ) / ℓ := Nat.cast_div_le
        have x := per.trans (mul_le_mul (add_le_add_left dv 2) (sumv ℓ)
          (sum_nonneg fun _ _ => sq_nonneg _) (by positivity))
        have y := add_le_add (sumv m) x
        refine y.trans (le_of_eq ?_); ring
      have expδ : exp (∑ k ∈ range m, 2 * δ k ^ 2 / ε)
          ≤ exp (K1 * ((m:ℝ) / ℓ) + 6 * S / ε) := by
        refine exp_le_exp.2 ?_
        rw [← sum_div, ← mul_sum]
        have e4 : K1 * ((m:ℝ) / ℓ) + 6 * S / ε = 2 * (S * ((m:ℝ) / ℓ + 3)) / ε := by
          rw [hK1]; ring
        rw [e4]
        exact div_le_div_of_nonneg_right (mul_le_mul_of_nonneg_left sumδ zero_le_two) hε.le
      have av : Ep p (F b') m (fun zW => IX z0 zW w) ≤ τ := tail z0 w hz hw
      have all := ch.trans (mul_le_mul expδ av
        (Ep_nonneg p0 p1 _ _ fun y _ => IX0 _ _ _) (exp_pos _).le)
      refine (le_sqrt_of_sq_le all).trans (root _ (by positivity) ?_)
      refine (mul_le_mul_of_nonneg_left τle (exp_pos _).le).trans ?_
      rw [mul_left_comm, ← exp_add]
      refine mul_le_mul_of_nonneg_left (exp_le_exp.2 ?_) zero_le_two
      have b2 : 6 * S / ε ≤ K2 := by
        rw [hK2]; exact div_le_div_of_nonneg_right (by linarith) hε.le
      linarith
    -- put the two parts together
    have shorten : ∀ X : List Bool, Ep q [] t (fun Z =>
          if Δ i < |p (H (i + 1) X Z) - p (H i X Z)| then 1 else 0)
        = Ep q [] b' (fun z0 => Ep q z0 m (fun zW =>
          if Δ i < |p (z0 ++ X.drop b') - p (z0 ++ zW ++ X.drop bb)| then 1 else 0)) := by
      intro X
      have tbb : t = bb + g := by omega
      rw [tbb, Ep_append]
      have drop : ∀ Z0 : List Bool, Z0.length = bb → Ep q ([] ++ Z0) g (fun u =>
            if Δ i < |p (H (i + 1) X (Z0 ++ u)) - p (H i X (Z0 ++ u))| then 1 else 0)
          = (fun Z0 => if Δ i < |p (Z0.take b' ++ X.drop b') - p (Z0 ++ X.drop bb)| then (1:ℝ)
              else 0) Z0 := by
        intro Z0 hZ
        have e5 : ∀ u : List Bool, H (i + 1) X (Z0 ++ u) = Z0.take b' ++ X.drop b' := by
          intro u
          simp only [hH, ← hb']
          rw [List.take_append_of_le_length (by omega)]
        have e6 : ∀ u : List Bool, H i X (Z0 ++ u) = Z0 ++ X.drop bb := by
          intro u
          simp only [hH, ← hbb]
          rw [List.take_left' hZ]
        simp only [e5, e6, Ep_const]
      rw [Ep_congr _ _ drop, eb, Ep_append]
      refine Ep_congr _ _ fun z0 hz => ?_
      rw [List.nil_append]
      refine Ep_congr _ _ fun zW _ => ?_
      rw [List.take_left' hz]
    simp only [shorten]
    rw [Ep_comm]
    have each : ∀ z0 : List Bool, z0.length = b' → Ep p [] t (fun X => Ep q z0 m (fun zW =>
        if Δ i < |p (z0 ++ X.drop b') - p (z0 ++ zW ++ X.drop bb)| then 1 else 0))
          ≤ 4 * exp (-(B * L) / 2) := by
      intro z0 hz
      rw [et, Ep_append, Ep_append]
      -- name the three pieces of the true word
      have pt : ∀ hx : List Bool, hx.length = b' → ∀ y : List Bool, y.length = m →
          ∀ w : List Bool, w.length = g →
          Ep q z0 m (fun zW => if Δ i < |p (z0 ++ (hx ++ y ++ w).drop b')
              - p (z0 ++ zW ++ (hx ++ y ++ w).drop bb)| then 1 else 0)
            ≤ IX z0 y w + Ep q z0 m (fun zW => IX z0 zW w) := by
        intro hx hhx y hy w _
        have d1 : (hx ++ y ++ w).drop b' = y ++ w := by
          rw [List.append_assoc, List.drop_left' hhx]
        have d2 : (hx ++ y ++ w).drop bb = w := by
          rw [List.drop_left' (by rw [List.length_append, hhx, hy, eb])]
        rw [d1, d2, ← List.append_assoc]
        have le : ∀ zW : List Bool, zW.length = m →
            (if Δ i < |p (z0 ++ y ++ w) - p (z0 ++ zW ++ w)| then (1:ℝ) else 0)
              ≤ IX z0 y w + IX z0 zW w := by
          intro zW _
          split_ifs with c2
          swap
          · exact add_nonneg (IX0 _ _ _) (IX0 _ _ _)
          have tri := abs_sub_le (p (z0 ++ y ++ w)) (μ z0 w) (p (z0 ++ zW ++ w))
          rw [abs_sub_comm (μ z0 w)] at tri
          simp only [hIX]
          split_ifs with c3 c4 c4
          · norm_num
          · norm_num
          · norm_num
          · push Not at c3 c4
            linarith
        refine (Ep_mono q0 q1 _ _ le).trans (le_of_eq ?_)
        rw [Ep_add, Ep_const]
      have le3 : Ep p [] (b' + m) (fun u => Ep p ([] ++ u) g (fun w => Ep q z0 m (fun zW =>
            if Δ i < |p (z0 ++ (u ++ w).drop b') - p (z0 ++ zW ++ (u ++ w).drop bb)| then 1
            else 0)))
          ≤ Ep p [] b' (fun hx => Ep p hx m (fun y => Ep p (hx ++ y) g (fun w =>
            IX z0 y w + Ep q z0 m (fun zW => IX z0 zW w)))) := by
        rw [Ep_append]
        refine Ep_mono p0 p1 _ _ fun hx hhx => ?_
        rw [List.nil_append]
        refine Ep_mono p0 p1 _ _ fun y hy => ?_
        rw [List.nil_append]
        exact Ep_mono p0 p1 _ _ fun w hw => pt hx hhx y hy w hw
      rw [Ep_append] at le3
      refine le3.trans ?_
      have le4 : ∀ hx : List Bool, hx.length = b' → Ep p hx m (fun y => Ep p (hx ++ y) g (fun w =>
          IX z0 y w + Ep q z0 m (fun zW => IX z0 zW w))) ≤ 4 * exp (-(B * L) / 2) := by
        intro hx hhx
        have a := partX z0 hx hz hhx
        have b2 : Ep p hx m (fun y => Ep p (hx ++ y) g (fun w => Ep q z0 m (fun zW => IX z0 zW w)))
            ≤ 2 * exp (-(B * L) / 2) := by
          refine (Ep_mono p0 p1 _ _ fun y _ => (Ep_mono p0 p1 _ _ fun w hw => partZ z0 w hz hw)).trans
            (le_of_eq ?_)
          simp only [Ep_const]
        simp only [Ep_add]
        linarith
      exact (Ep_mono p0 p1 _ _ le4).trans (le_of_eq (Ep_const _ _ _ _))
    exact (Ep_mono q0 q1 _ _ each).trans (le_of_eq (Ep_const _ _ _ _))
  -- union over the windows
  have union : ∀ X Z : List Bool, X.length = t → Z.length = t →
      (if 5 * Cw * (sqrt L * ((j:ℝ) + 1) ^ (-b) + (ℓ:ℝ) ^ (-b))
          < |p X - p (Z.take d ++ X.drop d)| then (1:ℝ) else 0)
        ≤ ∑ i ∈ range t, if Δ i < |p (H (i + 1) X Z) - p (H i X Z)| then 1 else 0 := by
    intro X Z _ _
    have nn : ∀ i ∈ range t, (0:ℝ) ≤ if Δ i < |p (H (i + 1) X Z) - p (H i X Z)| then 1 else 0 :=
      fun i _ => by split_ifs <;> norm_num
    split_ifs with c2
    swap
    · exact sum_nonneg nn
    by_cases ex : ∃ i ∈ range t, Δ i < |p (H (i + 1) X Z) - p (H i X Z)|
    · obtain ⟨i, hi, lt⟩ := ex
      refine le_trans ?_ (single_le_sum nn hi)
      rw [ite_eq_left lt]
    exfalso
    push Not at ex
    have tel : |p X - p (Z.take d ++ X.drop d)| ≤ ∑ i ∈ range t,
        |p (H (i + 1) X Z) - p (H i X Z)| := by
      have s := sum_range_sub (fun i => p (H i X Z)) t
      have a : H t X Z = X := by simp [hH, bdt]
      have b2 : H 0 X Z = Z.take d ++ X.drop d := by simp [hH, bd0]
      rw [a, b2] at s
      rw [← s]
      exact abs_sum_le_sum_abs _ _
    exact absurd c2 (not_lt.2 (tel.trans ((sum_le_sum ex).trans sumΔ)))
  have le : ∀ X : List Bool, X.length = t → Ep q [] t (fun Z =>
        if 5 * Cw * (sqrt L * ((j:ℝ) + 1) ^ (-b) + (ℓ:ℝ) ^ (-b))
            < |p X - p (Z.take d ++ X.drop d)| then (1:ℝ) else 0)
      ≤ ∑ i ∈ range t, Ep q [] t (fun Z =>
        if Δ i < |p (H (i + 1) X Z) - p (H i X Z)| then 1 else 0) := by
    intro X hX
    rw [← Ep_sum]
    exact Ep_mono q0 q1 _ _ fun Z hZ => union X Z hX hZ
  refine (Ep_mono p0 p1 _ _ le).trans ?_
  rw [Ep_sum]
  refine (sum_le_sum fun i _ => window i).trans (le_of_eq ?_)
  rw [sum_const, card_range, nsmul_eq_mul, ht]; push_cast; ring

end AR
