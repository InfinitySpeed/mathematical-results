import AR.Step

/-!
# Admissible parameters exist when `β < 1/2`
-/

noncomputable section

namespace AR

open Finset Real Filter

set_option maxHeartbeats 1000000 in
lemma small_of {B K : ℕ} {β : ℝ} (B50 : 50 ≤ B) (K8 : 100000000 ≤ K) (q20 : 20 ≤ qr B β)
    (κ : qr B β ^ 2 / B ≤ 1 / 100000000) : Small B K β := by
  intro k
  have B0 : (0:ℝ) < B := by exact_mod_cast (by omega : 0 < B)
  have K0 : (0:ℝ) < K := by exact_mod_cast (by omega : 0 < K)
  set q := qr B β with hq
  have q0 : 0 < q := by linarith
  set u := q ^ k with hu
  have u0 : 0 < u := pow_pos q0 k
  have u2 : q ^ (2 * k) = u ^ 2 := by rw [hu, ← pow_mul, mul_comm]
  set a := 9 * q ^ 2 / B with ha
  have a0 : 0 ≤ a := by positivity
  have ale : a ≤ 9 / 100000000 := by
    have e : a = 9 * (q ^ 2 / B) := by rw [ha]; ring
    rw [e]; linarith
  set sK := sqrt K with hsK
  have sK4 : 10000 ≤ sK := by
    have h : (10000:ℝ) ^ 2 ≤ K := by
      have : (100000000:ℝ) ≤ K := by exact_mod_cast K8
      calc (10000:ℝ) ^ 2 = 100000000 := by norm_num
        _ ≤ K := this
    exact le_sqrt_of_sq_le h
  have sK0 : 0 < sK := by linarith
  have sK2 : sK ^ 2 = K := sq_sqrt K0.le
  have KsK : 1 / (K:ℝ) ≤ 1 / sK := by
    refine one_div_le_one_div_of_le sK0 ?_
    rw [← sK2]; nlinarith
  have tk : tau B β k = (1 / 200) ^ k / (20 * q) := by
    unfold tau; rw [← hq]; ring
  have tk1 : tau B β (k + 1) = (1 / 200) ^ (k + 1) / (20 * q) := by
    unfold tau; rw [← hq]; ring
  set P : ℝ := 200 ^ k with hP
  have P0 : 0 < P := by positivity
  have rP : ((1:ℝ) / 200) ^ k = 1 / P := by rw [hP, div_pow, one_pow]
  have rP1 : ((1:ℝ) / 200) ^ (k + 1) = 1 / (200 * P) := by
    rw [hP, div_pow, one_pow, pow_succ, mul_comm]
  set H := 4 * u ^ 2 / (q * tau B β k) with hH
  have He : H = 80 * u ^ 2 * P := by
    rw [hH, tk, rP]; field_simp; ring
  have H0 : 0 ≤ H := by rw [He]; positivity
  set μ := 20 / 9 * (q - 1) / u with hμ
  have μ0 : 0 ≤ μ := div_nonneg (by linarith) u0.le
  set s := 2 * a ^ k / K / B with hs
  have s0 : 0 ≤ s := by positivity
  set I := 2 * (K:ℝ) * (2 * B : ℝ) ^ (k + 1) with hI
  have I0 : 0 ≤ I := by positivity
  set b : ℝ := (2 * B : ℝ) ^ k with hb
  have b0 : 0 ≤ b := by positivity
  have Ie : I = 4 * K * B * b := by rw [hI, hb, pow_succ]; ring
  set t := q ^ (k + 1) * (1 / 2) ^ k with ht
  have t0 : 0 ≤ t := by positivity
  have te : t = q * u * (1 / 2) ^ k := by rw [ht, pow_succ, ← hu]; ring
  have half : (0:ℝ) ≤ (1 / 2) ^ k := by positivity
  -- first term
  have T1 : H * μ * sqrt s ≤ t * (356 / sK) := by
    have sq : sqrt s ≤ 2 / sK * (1 / 400) ^ k := by
      refine (sqrt_le_left (by positivity)).2 ?_
      have a1 : a ^ k ≤ ((1:ℝ) / 400) ^ (2 * k) := by
        rw [pow_mul]
        exact pow_le_pow_left₀ a0 (ale.trans (by norm_num)) k
      have e : (2 / sK * (1 / 400) ^ k) ^ 2 = 4 * (1 / 400) ^ (2 * k) / K := by
        rw [mul_pow, div_pow, sK2, ← pow_mul, mul_comm k 2]; ring
      rw [e, hs, div_div]
      have B1 : (1:ℝ) ≤ B := by exact_mod_cast (by omega : 1 ≤ B)
      refine div_le_div₀ (by positivity) ?_ K0 (le_mul_of_one_le_right K0.le B1)
      exact (mul_le_mul_of_nonneg_left a1 zero_le_two).trans
        (mul_le_mul_of_nonneg_right (by norm_num) (by positivity))
    have m1 : H * μ = 1600 / 9 * (q - 1) * u * P := by
      rw [He, hμ]; field_simp; ring
    have m2 : P * (1 / 400 : ℝ) ^ k = (1 / 2) ^ k := by
      rw [hP, ← mul_pow]; norm_num
    refine (mul_le_mul_of_nonneg_left sq (mul_nonneg H0 μ0)).trans ?_
    have e : H * μ * (2 / sK * (1 / 400) ^ k)
        = 3200 / 9 * (q - 1) * u * (1 / 2) ^ k / sK := by
      rw [m1, ← m2]; ring
    have e' : t * (356 / sK) = 356 * q * u * (1 / 2) ^ k / sK := by rw [te]; ring
    rw [e, e']
    refine div_le_div_of_nonneg_right ?_ sK0.le
    refine mul_le_mul_of_nonneg_right (mul_le_mul_of_nonneg_right ?_ u0.le) half
    linarith
  -- second term
  have T2 : 2 * (q - 1) * sqrt (2880 * s ^ 3 / tau B β (k + 1) ^ 4 * I) ≤ t * (100 / sK) := by
    set r := 5000000000 * q ^ 2 / (K * B) * (q / 2) ^ k with hr
    have r0 : 0 ≤ r := by positivity
    have sq : sqrt (2880 * s ^ 3 / tau B β (k + 1) ^ 4 * I) ≤ r := by
      refine (sqrt_le_left r0).2 ?_
      have e : 2880 * s ^ 3 / tau B β (k + 1) ^ 4 * I
          = (2880 * 32 * 160000 * 1600000000) * q ^ 4 / (K ^ 2 * B ^ 2)
            * (a ^ (3 * k) * P ^ 4 * b) := by
        rw [tk1, rP1, hs, Ie, pow_mul']; field_simp; ring
      have e' : r ^ 2 = 5000000000 ^ 2 * q ^ 4 / (K ^ 2 * B ^ 2) * ((q / 2) ^ 2) ^ k := by
        rw [hr, mul_pow, ← pow_mul (q / 2), mul_comm k 2, pow_mul (q / 2)]; ring
      have e'' : a ^ (3 * k) * P ^ 4 * b = (a ^ 3 * 200 ^ 4 * (2 * B)) ^ k := by
        rw [hP, hb, ← pow_mul (200:ℝ) k 4, mul_comm k 4, pow_mul (200:ℝ), pow_mul a,
          ← mul_pow, ← mul_pow]
      have base : a ^ 3 * 200 ^ 4 * (2 * B) ≤ (q / 2) ^ 2 := by
        have e : a ^ 3 * 200 ^ 4 * (2 * B)
            = 729 * 200 ^ 4 * 2 * (q ^ 2 / B) ^ 2 * q ^ 2 := by
          rw [ha]; field_simp; ring
        have h2 : (q ^ 2 / B) ^ 2 ≤ (1 / 100000000) ^ 2 :=
          pow_le_pow_left₀ (by positivity) κ 2
        rw [e]
        refine (mul_le_mul_of_nonneg_right (mul_le_mul_of_nonneg_left h2
          (by norm_num : (0:ℝ) ≤ 729 * 200 ^ 4 * 2)) (sq_nonneg q)).trans ?_
        have := sq_nonneg q
        norm_num
        linarith
      rw [e, e', e'']
      refine mul_le_mul (div_le_div_of_nonneg_right
        (mul_le_mul_of_nonneg_right (by norm_num) (by positivity)) (by positivity))
        (pow_le_pow_left₀ (by positivity) base k) (by positivity) (by positivity)
    refine (mul_le_mul_of_nonneg_left sq (by linarith)).trans ?_
    have m : (q / 2) ^ k = u * (1 / 2) ^ k := by rw [hu, ← mul_pow]; ring
    have c : 2 * (q - 1) * (5000000000 * q ^ 2 / (K * B)) ≤ q * (100 / sK) := by
      have e : 2 * (q - 1) * (5000000000 * q ^ 2 / (K * B))
          = (q - 1) * (10000000000 * (q ^ 2 / B)) * (1 / K) := by ring
      have e' : q * (100 / sK) = q * 100 * (1 / sK) := by ring
      rw [e, e']
      have x : 10000000000 * (q ^ 2 / B) ≤ 100 := by linarith
      refine mul_le_mul (mul_le_mul (by linarith) x (by positivity) q0.le) KsK
        (by positivity) (by positivity)
    have e : 2 * (q - 1) * r
        = (2 * (q - 1) * (5000000000 * q ^ 2 / (K * B))) * (u * (1 / 2) ^ k) := by
      rw [hr, m]; ring
    have e' : t * (100 / sK) = (q * (100 / sK)) * (u * (1 / 2) ^ k) := by rw [te]; ring
    rw [e, e']
    exact mul_le_mul_of_nonneg_right c (mul_nonneg u0.le half)
  -- third term
  have T3 : sqrt (H ^ 2 * μ ^ 4 * (96 * s ^ 2) * I) ≤ t * (2 / sK) := by
    set r := 16000 * q ^ 2 / (sK * sqrt B) * (q / 2) ^ k with hr
    have sB : 0 < sqrt B := sqrt_pos.2 B0
    have sB2 : sqrt B ^ 2 = B := sq_sqrt B0.le
    have r0 : 0 ≤ r := by positivity
    have sq : sqrt (H ^ 2 * μ ^ 4 * (96 * s ^ 2) * I) ≤ r := by
      refine (sqrt_le_left r0).2 ?_
      have e : H ^ 2 * μ ^ 4 * (96 * s ^ 2) * I
          = 6400 * (20 / 9) ^ 4 * 96 * 16 * (q - 1) ^ 4 / (K * B)
            * (P ^ 2 * a ^ (2 * k) * b) := by
        rw [He, hμ, hs, Ie, pow_mul']; field_simp; ring
      have e' : r ^ 2 = 16000 ^ 2 * q ^ 4 / (K * B) * ((q / 2) ^ 2) ^ k := by
        rw [hr, mul_pow, div_pow, mul_pow sK, sK2, sB2, ← pow_mul (q / 2), mul_comm k 2,
          pow_mul (q / 2)]
        ring
      have e'' : P ^ 2 * a ^ (2 * k) * b = (200 ^ 2 * a ^ 2 * (2 * B)) ^ k := by
        rw [hP, hb, ← pow_mul (200:ℝ) k 2, mul_comm k 2, pow_mul (200:ℝ), pow_mul a,
          ← mul_pow, ← mul_pow]
      have base : 200 ^ 2 * a ^ 2 * (2 * B) ≤ (q / 2) ^ 2 := by
        have e : 200 ^ 2 * a ^ 2 * (2 * B) = 200 ^ 2 * 81 * 2 * (q ^ 2 / B) * q ^ 2 := by
          rw [ha]; field_simp; ring
        rw [e]
        refine (mul_le_mul_of_nonneg_right (mul_le_mul_of_nonneg_left κ
          (by norm_num : (0:ℝ) ≤ 200 ^ 2 * 81 * 2)) (sq_nonneg q)).trans ?_
        have := sq_nonneg q
        norm_num
        linarith
      rw [e, e', e'']
      have num : 6400 * (20 / 9) ^ 4 * 96 * 16 * (q - 1) ^ 4 ≤ 16000 ^ 2 * q ^ 4 :=
        mul_le_mul (by norm_num) (pow_le_pow_left₀ (by linarith) (by linarith) 4)
          (pow_nonneg (by linarith) 4) (by norm_num)
      exact mul_le_mul (div_le_div_of_nonneg_right num (by positivity))
        (pow_le_pow_left₀ (by positivity) base k) (by positivity) (by positivity)
    refine sq.trans ?_
    have m : (q / 2) ^ k = u * (1 / 2) ^ k := by rw [hu, ← mul_pow]; ring
    have c : 16000 * q ^ 2 / (sK * sqrt B) ≤ q * (2 / sK) := by
      have x : q / sqrt B ≤ 1 / 10000 := by
        refine le_of_pow_le_pow_left₀ two_ne_zero (by norm_num) ?_
        rw [div_pow, sB2]
        refine κ.trans (by norm_num)
      have e : 16000 * q ^ 2 / (sK * sqrt B) = q * (16000 * (q / sqrt B)) / sK := by
        field_simp
      have e' : q * (2 / sK) = q * 2 / sK := by ring
      rw [e, e']
      refine div_le_div_of_nonneg_right (mul_le_mul_of_nonneg_left ?_ q0.le) sK0.le
      linarith
    have e' : t * (2 / sK) = (q * (2 / sK)) * (u * (1 / 2) ^ k) := by rw [te]; ring
    rw [hr, m, e']
    exact mul_le_mul_of_nonneg_right c (mul_nonneg u0.le half)
  rw [u2, ← hH]
  have fin : (356 / sK + 100 / sK + 2 / sK) / 2 ≤ 1 / 20 := by
    have e : (356 / sK + 100 / sK + 2 / sK) / 2 = 229 / sK := by ring
    rw [e, div_le_iff₀ sK0]; linarith
  have := mul_le_mul_of_nonneg_left fin t0
  have e : q ^ (k + 1) * (1 / 20 * (1 / 2) ^ k) = t * (1 / 20) := by rw [ht]; ring
  rw [e]
  refine le_trans ?_ this
  have sum := add_le_add (add_le_add T1 T2) T3
  refine (div_le_div_of_nonneg_right sum zero_le_two).trans (le_of_eq ?_)
  ring

/-- For `β < 1/2` some branching number `B` meets all the requirements. -/
lemma exists_par {β : ℝ} (h0 : 0 < β) (h1 : β < 1 / 2) : ∃ B : ℕ, Par B 100000000 β := by
  have cast : Tendsto (fun B : ℕ => 2 * (B:ℝ)) atTop atTop :=
    tendsto_natCast_atTop_atTop.const_mul_atTop two_pos
  have big : ∀ᶠ B : ℕ in atTop, 20 ≤ qr B β :=
    ((tendsto_rpow_atTop h0).comp cast).eventually_ge_atTop 20
  have lim : Tendsto (fun B : ℕ => qr B β ^ 2 / B) atTop (nhds 0) := by
    have z := ((tendsto_rpow_neg_atTop (by linarith : 0 < 1 - 2 * β)).comp cast).const_mul 2
    rw [mul_zero] at z
    refine z.congr' ?_
    filter_upwards [eventually_gt_atTop 0] with B hB
    have B0 : (0:ℝ) < B := by exact_mod_cast hB
    have p : (0:ℝ) < 2 * B := by linarith
    have e : qr B β ^ 2 = (2 * B : ℝ) ^ (2 * β) := by
      unfold qr
      rw [← rpow_natCast, ← rpow_mul p.le]
      congr 1; push_cast; ring
    simp only [Function.comp]
    rw [e, neg_sub, rpow_sub p, rpow_one]
    field_simp
  have small : ∀ᶠ B : ℕ in atTop, qr B β ^ 2 / B ≤ 1 / 100000000 :=
    lim.eventually (ge_mem_nhds (by norm_num))
  obtain ⟨B, hB⟩ := (big.and (small.and (eventually_ge_atTop 50))).exists
  exact ⟨B, hB.2.2, by norm_num, hB.1, small_of hB.2.2 le_rfl hB.1 hB.2.1⟩

end AR
