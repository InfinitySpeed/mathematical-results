import AR.Main

/-!
# Consequences: tail bound, stationary regime, non-vacuity
-/

namespace AR

open Finset Real Filter

variable {A : Type*} [Fintype A]

/-- Gaussian tail bound implied by `Bound`. -/
theorem tail_bound {ε : ℝ} {v : ℕ → ℝ} {D : ℝ} {n : ℕ} (hB : Bound A ε v D n) (hε : 0 < ε)
    {p : Ker A} (hp : Good ε v p) (x : ℕ → A) (c : ℕ → ℝ) (f : List A → ℝ) (hc : ∀ i, 0 ≤ c i)
    (hf : Lip n c f) (hD : 0 < D) (hσ : 0 < ∑ i ∈ range n, c i ^ 2) {t : ℝ} (ht : 0 ≤ t) :
    E p x n (fun w => if t ≤ f w - E p x n f then 1 else 0) ≤
      exp (-(t ^ 2 / (2 * D * ∑ i ∈ range n, c i ^ 2))) := by
  set σ := ∑ i ∈ range n, c i ^ 2 with hσd
  set m := E p x n f with hm
  set l := t / (D * σ) with hl
  have l0 : 0 ≤ l := div_nonneg ht (mul_nonneg hD.le hσ.le)
  have key := hB p hp x (fun i => |l| * c i) (fun w => l * f w)
    (fun i => mul_nonneg (abs_nonneg _) (hc i)) (hf.smul l)
  rw [E_smul, ← hm] at key
  have s1 : ∑ i ∈ range n, (|l| * c i) ^ 2 = l ^ 2 * σ := by
    rw [hσd, mul_sum]
    exact sum_congr rfl fun i _ => by rw [mul_pow, sq_abs]
  rw [s1] at key
  have mk : E p x n (fun w => if t ≤ f w - m then 1 else 0) ≤
      E p x n (fun w => exp (-(l * t)) * exp (l * f w - l * m)) := by
    refine E_mono (hp.nonneg hε) x n fun w _ => ?_
    rw [← exp_add]
    split
    · rename_i h
      refine one_le_exp ?_
      have := mul_le_mul_of_nonneg_left h l0
      linarith
    · exact (exp_pos _).le
  rw [E_smul] at mk
  refine (mk.trans (mul_le_mul_of_nonneg_left key (exp_pos _).le)).trans (le_of_eq ?_)
  rw [← exp_add]
  congr 1
  rw [hl]; field_simp; ring

/-- **Stationary regime.** For a time-homogeneous kernel the finite-time laws converge to a law
independent of the initial history, and that law satisfies the same concentration bound. -/
theorem stationary_concentration {ε C β : ℝ} (hε : 0 < ε) (hβ : 1 / 2 < β) :
    ∃ D : ℝ, ∀ g : (ℕ → A) → A → ℝ,
      Good ε (fun k => C * ((k : ℝ) + 1) ^ (-β)) (fun _ => g) → ∀ n : ℕ,
      ∃ ν : (Fin n → A) → ℝ,
        (∀ (x : ℕ → A) (w : Fin n → A),
          Tendsto (fun M => mu (fun _ => g) x M (List.ofFn w)) atTop (nhds (ν w))) ∧
        ∀ (c : ℕ → ℝ) (f : List A → ℝ), (∀ i, 0 ≤ c i) → Lip n c f →
          ∑ w, ν w * exp (f (List.ofFn w) - ∑ w', ν w' * f (List.ofFn w')) ≤
            exp (D * (∑ i ∈ range n, c i ^ 2) / 2) := by
  obtain ⟨D, hD⟩ := gaussian_concentration (A := A) (C := C) hε hβ
  refine ⟨D, fun g hg n => ?_⟩
  set p : Ker A := fun _ => g with hpd
  set v : ℕ → ℝ := fun k => C * ((k : ℝ) + 1) ^ (-β) with hv
  set γ := β - 1 / 2 with hγd
  have hγ : 0 < γ := by rw [hγd]; linarith
  set T := C ^ 2 * (1 + 1 / (2 * γ)) with hT
  have T0 : 0 ≤ T := mul_nonneg (sq_nonneg _) (by positivity)
  have hS : ∀ l n, ∑ j ∈ range n, v (l + j) ^ 2 ≤ T * ((l : ℝ) + 1) ^ (-(2 * γ)) := by
    intro l n
    have e : ∀ j, v (l + j) ^ 2 = C ^ 2 * (((l + j : ℕ) : ℝ) + 1) ^ (-(1 + 2 * γ)) := by
      intro j
      have pos : (0:ℝ) ≤ ((l + j : ℕ) : ℝ) + 1 := by positivity
      simp only [hv]
      rw [mul_pow, ← rpow_natCast ((((l + j : ℕ) : ℝ) + 1) ^ (-β)), ← rpow_mul pos]
      congr 2
      rw [hγd]; push_cast; ring
    simp only [e, ← mul_sum]
    rw [hT, mul_assoc]
    exact mul_le_mul_of_nonneg_left (tail_sum hγ l n) (sq_nonneg _)
  obtain ⟨K1, K10, hforget⟩ := forget_power (A := A) hε hγ hS T0
  have shiftp : ∀ j, shift p j = p := fun _ => rfl
  -- the finite-time laws form a Cauchy sequence, uniformly in the initial history
  have close : ∀ (l : ℕ), 1 ≤ l → ∀ M, l * l ≤ M → ∀ (x y : ℕ → A) (w : Fin n → A),
      |mu p x M (List.ofFn w) - mu p y (l * l) (List.ofFn w)| ≤ K1 * (l : ℝ) ^ (-γ) := by
    intro l l1 M hM x y w
    classical
    set φ : List A → ℝ := fun z => if z = List.ofFn w then 1 else 0 with hφd
    have hφ : Unit01 φ := fun z => by
      simp only [hφd]; split <;> constructor <;> norm_num
    have ind : ∀ (z : ℕ → A) (M : ℕ), fut p z M n φ = mu p z M (List.ofFn w) := by
      intro z M
      rw [← sum_mu, sum_eq_single w]
      · simp [hφd]
      · intro w' _ hw'
        simp only [hφd, List.ofFn_inj, if_neg hw', mul_zero]
      · simp
    obtain ⟨j, rfl⟩ := Nat.exists_eq_add_of_le' hM
    rw [← ind, ← ind, fut_block, shiftp]
    rw [abs_sub_comm]
    refine abs_sub_E_le hg hε x j _ _ _ fun u _ => ?_
    refine abs_le.2 ⟨?_, hforget p hg l l1 y (push u x) n φ hφ⟩
    have := hforget p hg l l1 (push u x) y n φ hφ
    linarith
  have small : Tendsto (fun l : ℕ => K1 * (l : ℝ) ^ (-γ)) atTop (nhds 0) := by
    have := ((tendsto_rpow_neg_atTop hγ).comp tendsto_natCast_atTop_atTop).const_mul K1
    rwa [mul_zero] at this
  have cauchy : ∀ (x : ℕ → A) (w : Fin n → A),
      CauchySeq (fun M => mu p x M (List.ofFn w)) := by
    intro x w
    rw [Metric.cauchySeq_iff']
    intro δ δ0
    obtain ⟨l, hl, l1⟩ := ((small.eventually_lt_const δ0).and (eventually_ge_atTop 1)).exists
    refine ⟨l * l, fun M hM => ?_⟩
    rw [Real.dist_eq]
    exact (close l l1 M hM x x w).trans_lt hl
  by_cases hne : Nonempty (ℕ → A)
  swap
  · have : IsEmpty A := ⟨fun a => hne ⟨fun _ => a⟩⟩
    have := hg.sum 0
    exact ⟨fun _ => 0, fun x => (hne ⟨x⟩).elim, fun c f _ _ => by
      simp only [zero_mul, sum_const_zero]; exact (exp_pos _).le⟩
  obtain ⟨x0⟩ := hne
  have lim : ∀ w : Fin n → A, ∃ a, Tendsto (fun M => mu p x0 M (List.ofFn w)) atTop (nhds a) :=
    fun w => cauchySeq_tendsto_of_complete (cauchy x0 w)
  choose ν hν using lim
  have indep : ∀ (x : ℕ → A) (w : Fin n → A),
      Tendsto (fun M => mu p x M (List.ofFn w)) atTop (nhds (ν w)) := by
    intro x w
    have d : Tendsto (fun M => mu p x M (List.ofFn w) - mu p x0 M (List.ofFn w)) atTop
        (nhds 0) := by
      rw [Metric.tendsto_atTop]
      intro δ δ0
      obtain ⟨l, hl, l1⟩ :=
        ((small.eventually_lt_const (half_pos δ0)).and (eventually_ge_atTop 1)).exists
      refine ⟨l * l, fun M hM => ?_⟩
      rw [Real.dist_eq, sub_zero]
      have h1 := close l l1 M hM x x0 w
      have h2 := close l l1 M hM x0 x0 w
      rw [abs_sub_comm] at h2
      have := abs_sub_le (mu p x M (List.ofFn w)) (mu p x0 (l * l) (List.ofFn w))
        (mu p x0 M (List.ofFn w))
      linarith
    have := d.add (hν w)
    simpa using this
  refine ⟨ν, indep, fun c f hc hf => ?_⟩
  -- pass to the limit in the finite-time bound
  have finite : ∀ M, ∑ w : Fin n → A, mu p x0 M (List.ofFn w) *
      exp (f (List.ofFn w) - ∑ w' : Fin n → A, mu p x0 M (List.ofFn w') * f (List.ofFn w')) ≤
      exp (D * (∑ i ∈ range n, c i ^ 2) / 2) := by
    intro M
    set c' : ℕ → ℝ := fun i => if i < M then 0 else c (i - M) with hc'
    have c'0 : ∀ i, 0 ≤ c' i := fun i => by
      simp only [hc']; split
      · exact le_rfl
      · exact hc _
    have c'sum : ∑ i ∈ range (M + n), c' i ^ 2 = ∑ i ∈ range n, c i ^ 2 := by
      rw [sum_range_add, sum_eq_zero, zero_add]
      · refine sum_congr rfl fun i _ => ?_
        simp [hc']
      · intro i hi
        rw [mem_range] at hi
        simp [hc', hi]
    have lip : Lip (M + n) c' (fun z => f (z.drop M)) := by
      classical
      intro u w hu hw
      refine (hf _ _ (by rw [List.length_drop]; omega) (by rw [List.length_drop]; omega)).trans ?_
      rw [sum_range_add]
      refine le_add_of_nonneg_of_le (sum_nonneg fun i _ => ?_) (le_of_eq ?_)
      · split
        · exact le_rfl
        · exact c'0 _
      refine sum_congr rfl fun i _ => ?_
      simp [hc', List.getElem?_drop]
    have b := hD (M + n) p hg x0 c' _ c'0 lip
    rw [c'sum] at b
    have m1 : E p x0 (M + n) (fun z => f (z.drop M)) =
        ∑ w' : Fin n → A, mu p x0 M (List.ofFn w') * f (List.ofFn w') := (sum_mu p x0 M n f).symm
    rw [m1] at b
    set m := ∑ w' : Fin n → A, mu p x0 M (List.ofFn w') * f (List.ofFn w') with hm
    have := sum_mu p x0 M n (fun z => exp (f z - m))
    rw [this]
    exact b
  have conv : Tendsto (fun M => ∑ w : Fin n → A, mu p x0 M (List.ofFn w) *
      exp (f (List.ofFn w) - ∑ w' : Fin n → A, mu p x0 M (List.ofFn w') * f (List.ofFn w')))
      atTop (nhds (∑ w, ν w * exp (f (List.ofFn w) - ∑ w', ν w' * f (List.ofFn w')))) := by
    refine tendsto_finsetSum _ fun w _ => (hν w).mul ?_
    refine (continuous_exp.tendsto _).comp (tendsto_const_nhds.sub ?_)
    exact tendsto_finsetSum _ fun w' _ => (hν w').mul_const _
  exact le_of_tendsto' conv finite

/-- The hypotheses are not vacuous: the fair coin satisfies them. -/
example (β : ℝ) : Good (A := Bool) (1 / 2) (fun k => 1 * ((k : ℝ) + 1) ^ (-β))
    (fun _ _ _ => 1 / 2) where
  pos _ _ _ := le_rfl
  sum _ _ := by simp
  var _ k _ _ _ _ := by
    have := rpow_nonneg (by positivity : (0:ℝ) ≤ (k:ℝ) + 1) (-β)
    simpa using this

end AR
