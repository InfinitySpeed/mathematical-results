import AR.Chi

/-!
# From a sub-Gaussian bound with a small linear term to a nearly optimal one
-/

namespace AR

open Finset Real

variable {A : Type*} [Fintype A]

lemma exp_taylor3 (x : ℝ) : exp x ≤ 1 + x + x ^ 2 / 2 + |x| ^ 3 * exp |x| := by
  have h := Complex.norm_exp_sub_sum_le_norm_mul_exp (x : ℂ) 3
  have e : Complex.exp (x : ℂ) - ∑ m ∈ range 3, (x : ℂ) ^ m / (m.factorial : ℂ)
      = ((exp x - (1 + x + x ^ 2 / 2) : ℝ) : ℂ) := by
    simp [sum_range_succ, Nat.factorial]
  rw [e, Complex.norm_real, Complex.norm_real, Real.norm_eq_abs, Real.norm_eq_abs] at h
  have := (le_abs_self _).trans h
  linarith

lemma cube_exp_le (t : ℝ) (ht : 0 ≤ t) : t ^ 3 * exp (t / 2) ≤ 48 * exp t := by
  have h := pow_div_factorial_le_exp (t / 2) (by positivity) 3
  have e : (t / 2) ^ 3 / ((3 : ℕ).factorial : ℝ) = t ^ 3 / 48 := by
    simp [Nat.factorial]; ring
  rw [e] at h
  have h2 : exp t = exp (t / 2) * exp (t / 2) := by rw [← exp_add]; ring_nf
  rw [h2]
  have := mul_le_mul_of_nonneg_right h (exp_pos (t / 2)).le
  linarith

/-- **Lemma 4.** A small linear error term only changes the variance proxy by a factor. -/
lemma recentre {ε : ℝ} {v : ℕ → ℝ} {p : Ker A} (hp : Good ε v p) (hε : 0 < ε) (x n)
    (Y : List A → ℝ) (hY : E p x n Y = 0) {V : ℝ} (hV0 : 0 ≤ V) (hV : V ≤ 1 / 2)
    (h : ∀ u : ℝ, E p x n (fun w => exp (u * Y w)) ≤ exp (u ^ 2 / 2 + V ^ 4 * |u|)) (u : ℝ) :
    E p x n (fun w => exp (u * Y w)) ≤ exp ((1 + 400 * V) * u ^ 2 / 2) := by
  have h0 := hp.nonneg hε
  rcases le_or_gt V |u| with hu | hu
  · refine (h u).trans (exp_le_exp.2 ?_)
    have h1 : V ^ 4 * |u| ≤ V ^ 3 * u ^ 2 := by
      rw [← sq_abs u]
      have := mul_le_mul_of_nonneg_left hu (mul_nonneg (pow_nonneg hV0 3) (abs_nonneg u))
      nlinarith
    have h2 : V ^ 3 ≤ V := by
      have : V ^ 2 ≤ 1 := by nlinarith
      nlinarith
    have h3 := mul_le_mul_of_nonneg_right h2 (sq_nonneg u)
    have h4 := mul_nonneg hV0 (sq_nonneg u)
    nlinarith
  · have hVpos : 0 < V := (abs_nonneg u).trans_lt hu
    have h16 : V ^ 4 ≤ 1 / 16 := by
      have := pow_le_pow_left₀ hV0 hV 4
      norm_num at this ⊢
      exact this
    have h5 : V ^ 5 ≤ 1 / 32 := by
      have := pow_le_pow_left₀ hV0 hV 5
      norm_num at this ⊢
      exact this
    -- second moment
    have second : E p x n (fun w => Y w ^ 2) ≤ 1 + 2 * V := by
      set M := E p x n (fun w => Y w ^ 2) with hM
      set z := V ^ 2 / 2 + V ^ 5 with hz
      have z0 : 0 ≤ z := by positivity
      have z1 : z ≤ 1 := by nlinarith
      have up : exp z ≤ 1 + z + z ^ 2 := by
        have := abs_exp_sub_one_sub_id_le (x := z) (by rwa [abs_of_nonneg z0])
        have := (le_abs_self _).trans this
        linarith
      have low : 1 + V ^ 2 * M / 2 ≤ exp z := by
        have a := h V
        have b := h (-V)
        rw [abs_of_nonneg hV0] at a
        rw [abs_neg, abs_of_nonneg hV0, neg_sq] at b
        have e : V ^ 2 / 2 + V ^ 4 * V = z := by rw [hz]; ring
        rw [e] at a b
        have c : E p x n (fun w => 1 + V ^ 2 / 2 * Y w ^ 2) ≤
            E p x n (fun w => 1 / 2 * (exp (V * Y w) + exp (-V * Y w))) := by
          refine E_mono h0 x n fun w _ => ?_
          have c : 1 + (V * Y w) ^ 2 / 2 ≤ cosh (V * Y w) := by
            have s := sinh_sq (V * Y w / 2)
            have c2 := cosh_two_mul (V * Y w / 2)
            rw [show 2 * (V * Y w / 2) = V * Y w by ring] at c2
            have s2 : |V * Y w / 2| ≤ |sinh (V * Y w / 2)| := by
              rw [abs_sinh]; exact self_le_sinh_iff.2 (abs_nonneg _)
            have s3 := sq_le_sq.2 s2
            rw [c2, cosh_sq]
            nlinarith
          rw [cosh_eq, ← neg_mul] at c
          rw [mul_pow] at c
          linarith
        rw [E_add, E_const hp, E_smul, E_smul, E_add, ← hM] at c
        linarith
      have q : V ^ 2 * M ≤ V ^ 2 * (1 + 2 * V) := by
        have e : 2 * (z + z ^ 2) = V ^ 2 * (1 + 2 * V ^ 3 + 2 * V ^ 2 * (1 / 2 + V ^ 3) ^ 2) := by
          rw [hz]; ring
        have b1 : V ^ 2 ≤ 1 / 4 := by nlinarith
        have b2 : V ^ 3 ≤ 1 / 8 := by
          have := pow_le_pow_left₀ hV0 hV 3
          norm_num at this ⊢
          exact this
        have b3 : (1 / 2 + V ^ 3) ^ 2 ≤ 2 / 5 := by
          have := pow_le_pow_left₀ (by positivity : (0:ℝ) ≤ 1 / 2 + V ^ 3)
            (by linarith : 1 / 2 + V ^ 3 ≤ 5 / 8) 2
          norm_num at this ⊢
          linarith
        have b4 : 2 * V ^ 3 ≤ V / 2 := by nlinarith
        have b5 : 2 * V ^ 2 * (1 / 2 + V ^ 3) ^ 2 ≤ V := by
          have := mul_le_mul_of_nonneg_left b3 (by positivity : (0:ℝ) ≤ 2 * V ^ 2)
          nlinarith
        have : V ^ 2 * (1 + 2 * V ^ 3 + 2 * V ^ 2 * (1 / 2 + V ^ 3) ^ 2) ≤ V ^ 2 * (1 + 2 * V) :=
          mul_le_mul_of_nonneg_left (by linarith) (sq_nonneg _)
        linarith
      exact le_of_mul_le_mul_left q (pow_pos hVpos 2)
    -- third order
    have third : E p x n (fun w => |Y w| ^ 3 * exp (|Y w| / 2)) ≤ 192 := by
      have c : E p x n (fun w => |Y w| ^ 3 * exp (|Y w| / 2)) ≤
          E p x n (fun w => 48 * (exp (1 * Y w) + exp (-1 * Y w))) := by
        refine E_mono h0 x n fun w _ => ?_
        refine (cube_exp_le _ (abs_nonneg _)).trans (mul_le_mul_of_nonneg_left ?_ (by norm_num))
        rw [one_mul, neg_one_mul]
        exact exp_abs_le _
      rw [E_smul, E_add] at c
      have a := h 1
      have b := h (-1)
      rw [abs_one] at a
      rw [abs_neg, abs_one, neg_one_sq] at b
      have two : exp (1 ^ 2 / 2 + V ^ 4 * 1) ≤ 2 := by
        have e : (1:ℝ) ^ 2 / 2 + V ^ 4 * 1 = 1 / 2 + V ^ 4 := by ring
        rw [e]
        refine (exp_le_exp.2 (by linarith : 1 / 2 + V ^ 4 ≤ 0.6931471803)).trans ?_
        have := log_two_gt_d9
        calc exp 0.6931471803 ≤ exp (log 2) := exp_le_exp.2 (by linarith)
          _ = 2 := exp_log two_pos
      have two' : exp (1 / 2 + V ^ 4 * 1) ≤ 2 := by
        rw [one_pow] at two; exact two
      linarith
    have key : E p x n (fun w => exp (u * Y w)) ≤ 1 + u ^ 2 / 2 * (1 + 2 * V) + |u| ^ 3 * 192 := by
      have c : E p x n (fun w => exp (u * Y w)) ≤
          E p x n (fun w => 1 + u * Y w + u ^ 2 / 2 * Y w ^ 2 +
            |u| ^ 3 * (|Y w| ^ 3 * exp (|Y w| / 2))) := by
        refine E_mono h0 x n fun w _ => ?_
        refine (exp_taylor3 _).trans ?_
        have e1 : |u * Y w| ^ 3 = |u| ^ 3 * |Y w| ^ 3 := by rw [abs_mul, mul_pow]
        have e2 : exp |u * Y w| ≤ exp (|Y w| / 2) := by
          refine exp_le_exp.2 ?_
          rw [abs_mul]
          have := mul_le_mul_of_nonneg_right (hu.le.trans hV) (abs_nonneg (Y w))
          linarith
        have := mul_le_mul_of_nonneg_left e2 (by positivity : (0:ℝ) ≤ |u| ^ 3 * |Y w| ^ 3)
        rw [e1, mul_pow]
        nlinarith
      rw [E_add, E_add, E_add, E_const hp, E_smul, E_smul, E_smul, hY] at c
      have a := mul_le_mul_of_nonneg_left second (by positivity : (0:ℝ) ≤ u ^ 2 / 2)
      have b := mul_le_mul_of_nonneg_left third (by positivity : (0:ℝ) ≤ |u| ^ 3)
      linarith
    refine key.trans (le_trans ?_ (add_one_le_exp _))
    have : |u| ^ 3 ≤ V * u ^ 2 := by
      rw [pow_succ, sq_abs, mul_comm]
      exact mul_le_mul_of_nonneg_right hu.le (sq_nonneg _)
    have := mul_nonneg hV0 (sq_nonneg u)
    nlinarith

end AR
