import AR.Recentre

/-!
# The Gaussian concentration bound
-/

namespace AR

open Finset Real Filter

variable {A : Type*} [Fintype A]

open Classical in
/-- `f` changes by at most `c i` when only the `i`-th symbol of a word of length `n` changes. -/
def Lip (n : ℕ) (c : ℕ → ℝ) (f : List A → ℝ) : Prop :=
  ∀ u w : List A, u.length = n → w.length = n →
    |f u - f w| ≤ ∑ i ∈ range n, if u[i]? = w[i]? then 0 else c i

/-- Gaussian concentration with variance proxy `D` for all windows of length `n`. -/
def Bound (A : Type*) [Fintype A] (ε : ℝ) (v : ℕ → ℝ) (D : ℝ) (n : ℕ) : Prop :=
  ∀ p : Ker A, Good ε v p → ∀ (x : ℕ → A) (c : ℕ → ℝ) (f : List A → ℝ),
    (∀ i, 0 ≤ c i) → Lip n c f →
      E p x n (fun w => exp (f w - E p x n f)) ≤ exp (D * (∑ i ∈ range n, c i ^ 2) / 2)

lemma Bound.mono {ε : ℝ} {v : ℕ → ℝ} {D D' : ℝ} {n : ℕ} (h : Bound A ε v D n) (hD : D ≤ D') :
    Bound A ε v D' n := by
  intro p hp x c f hc hf
  refine (h p hp x c f hc hf).trans (exp_le_exp.2 ?_)
  have : 0 ≤ ∑ i ∈ range n, c i ^ 2 := sum_nonneg fun i _ => sq_nonneg _
  have := mul_le_mul_of_nonneg_right hD this
  linarith

lemma abs_sub_E_le {ε : ℝ} {v : ℕ → ℝ} {p : Ker A} (hp : Good ε v p) (hε : 0 < ε) (x n)
    (f : List A → ℝ) (a B : ℝ) (h : ∀ w : List A, w.length = n → |a - f w| ≤ B) :
    |a - E p x n f| ≤ B := by
  have h0 := hp.nonneg hε
  have u : E p x n (fun w => a - f w) ≤ E p x n (fun _ => B) :=
    E_mono h0 x n fun w hw => (le_abs_self _).trans (h w hw)
  have l : E p x n (fun _ => -B) ≤ E p x n (fun w => a - f w) :=
    E_mono h0 x n fun w hw => (abs_le.1 (h w hw)).1
  rw [E_sub, E_const hp, E_const hp] at u l
  exact abs_le.2 ⟨l, u⟩

open Classical in
lemma Lip.osc {n : ℕ} {c : ℕ → ℝ} {f : List A → ℝ} (hf : Lip n c f) (hc : ∀ i, 0 ≤ c i)
    (u w : List A) (hu : u.length = n) (hw : w.length = n) :
    |f u - f w| ≤ ∑ i ∈ range n, c i := by
  refine (hf u w hu hw).trans (sum_le_sum fun i _ => ?_)
  split
  · exact hc i
  · exact le_rfl

open Classical in
lemma Lip.smul {n : ℕ} {c : ℕ → ℝ} {f : List A → ℝ} (hf : Lip n c f) (t : ℝ) :
    Lip n (fun i => |t| * c i) (fun w => t * f w) := by
  intro u w hu hw
  rw [← mul_sub, abs_mul]
  refine (mul_le_mul_of_nonneg_left (hf u w hu hw) (abs_nonneg t)).trans (le_of_eq ?_)
  rw [mul_sum]
  refine sum_congr rfl fun i _ => ?_
  split
  · rw [mul_zero]
  · rfl

/-- The trivial bound, used for short windows. -/
lemma base {ε : ℝ} {v : ℕ → ℝ} (hε : 0 < ε) (n : ℕ) {D : ℝ} (hD : (n : ℝ) ≤ D) :
    Bound A ε v D n := by
  intro p hp x c f hc hf
  have h0 := hp.nonneg hε
  have hD0 : 0 ≤ D := (Nat.cast_nonneg n).trans hD
  set S := ∑ i ∈ range n, c i with hS
  set m := E p x n f with hm
  have hσ : 0 ≤ ∑ i ∈ range n, c i ^ 2 := sum_nonneg fun i _ => sq_nonneg _
  have hY : ∀ w : List A, w.length = n → |f w - m| ≤ S := fun w hw =>
    abs_sub_E_le hp hε x n f _ _ fun u hu => hf.osc hc w u hw hu
  have hS0 : 0 ≤ S := sum_nonneg fun i _ => hc i
  rcases hS0.lt_or_eq with hSpos | hSz
  · have hmean : E p x n (fun w => f w - m) = 0 := by rw [E_sub, E_const hp, ← hm, sub_self]
    have c1 : E p x n (fun w => exp (f w - m)) ≤
        E p x n (fun w => cosh S + sinh S / S * (f w - m)) := by
      refine E_mono h0 x n fun w hw => ?_
      have b := abs_le.1 (hY w hw)
      have := exp_le_chord (m := 1) hSpos b.1 b.2
      rw [one_mul, one_mul] at this
      refine this.trans (le_of_eq ?_)
      ring
    rw [E_add, E_const hp, E_smul, hmean, mul_zero, add_zero] at c1
    refine c1.trans ((cosh_le_exp_half_sq _).trans (exp_le_exp.2 ?_))
    have h1 : S ^ 2 ≤ n * ∑ i ∈ range n, c i ^ 2 := by
      have := sq_sum_le_card_mul_sum_sq (s := range n) (f := c)
      rwa [card_range] at this
    have h2 := mul_le_mul_of_nonneg_right hD hσ
    linarith
  · have : E p x n (fun w => exp (f w - m)) = 1 := by
      rw [← E_const hp x n 1]
      refine E_congr _ _ _ fun w hw => ?_
      have := hY w hw
      rw [← hSz, abs_nonpos_iff] at this
      rw [this, exp_zero]
    rw [this]
    exact one_le_exp (by positivity)

open Classical in
lemma lip3 {a h m : ℕ} {c : ℕ → ℝ} {f : List A → ℝ} (hf : Lip (a + (h + m)) c f)
    {u u' r r' s s' : List A} (hu : u.length = a) (hu' : u'.length = a) (hr : r.length = h)
    (hr' : r'.length = h) (hs : s.length = m) (hs' : s'.length = m) :
    |f (u ++ (r ++ s)) - f (u' ++ (r' ++ s'))| ≤
      (∑ i ∈ range a, if u[i]? = u'[i]? then 0 else c i) +
      ((∑ i ∈ range h, if r[i]? = r'[i]? then 0 else c (a + i)) +
      ∑ i ∈ range m, if s[i]? = s'[i]? then 0 else c (a + (h + i))) := by
  have e1 : ∀ (u r s : List A), u.length = a → ∀ i < a, (u ++ (r ++ s))[i]? = u[i]? := by
    intro u r s hu i hi
    exact List.getElem?_append_left (by omega)
  have e2 : ∀ (u r s : List A), u.length = a → r.length = h → ∀ i < h,
      (u ++ (r ++ s))[a + i]? = r[i]? := by
    intro u r s hu hr i hi
    rw [List.getElem?_append_right (by omega), hu, Nat.add_sub_cancel_left,
      List.getElem?_append_left (by omega)]
  have e3 : ∀ (u r s : List A), u.length = a → r.length = h → ∀ i,
      (u ++ (r ++ s))[a + (h + i)]? = s[i]? := by
    intro u r s hu hr i
    rw [List.getElem?_append_right (by omega), hu, Nat.add_sub_cancel_left,
      List.getElem?_append_right (by omega), hr, Nat.add_sub_cancel_left]
  refine (hf _ _ (by simp [hu, hr, hs]) (by simp [hu', hr', hs'])).trans (le_of_eq ?_)
  rw [sum_range_add, sum_range_add]
  congr 1
  · refine sum_congr rfl fun i hi => ?_
    rw [mem_range] at hi
    rw [e1 u r s hu i hi, e1 u' r' s' hu' i hi]
  congr 1
  · refine sum_congr rfl fun i hi => ?_
    rw [mem_range] at hi
    rw [e2 u r s hu hr i hi, e2 u' r' s' hu' hr' i hi]
  · refine sum_congr rfl fun i _ => ?_
    rw [e3 u r s hu hr i, e3 u' r' s' hu' hr' i]

open Classical in
/-- One level of the recursion: past block, erased gap, future block. -/
lemma split_step {ε : ℝ} {v : ℕ → ℝ} (hε : 0 < ε) {a h m : ℕ} {D χ : ℝ} (hD : 0 ≤ D)
    (hA : Bound A ε v D a) (hB : Bound A ε v D (h + m))
    (hχ : ∀ p : Ker A, Good ε v p → ∀ x y : ℕ → A,
      ∑ w : Fin m → A, mu p x h (List.ofFn w) ^ 2 / mu p y h (List.ofFn w) - 1 ≤ χ)
    (p : Ker A) (hp : Good ε v p) (x : ℕ → A) (c : ℕ → ℝ) (f : List A → ℝ)
    (hc : ∀ i, 0 ≤ c i) (hf : Lip (a + (h + m)) c f) :
    E p x (a + (h + m)) (fun w => exp (f w - E p x (a + (h + m)) f)) ≤
      exp (D * (∑ i ∈ range (a + (h + m)), c i ^ 2) / 2
        + 2 * sqrt (χ * D * ∑ i ∈ range (a + (h + m)), c i ^ 2)
        + 2 * ∑ i ∈ range h, c (a + i)) := by
  have : Nonempty A := nonempty_of_good hp x
  have h0 := hp.nonneg hε
  obtain ⟨a0⟩ := this
  have : Nonempty A := ⟨a0⟩
  set n := a + (h + m) with hn
  set r : List A := List.replicate h a0 with hr
  have hrl : r.length = h := by simp [hr]
  set Δ := ∑ i ∈ range h, c (a + i) with hΔ
  set σ := ∑ i ∈ range n, c i ^ 2 with hσ
  set σA := ∑ i ∈ range a, c i ^ 2 with hσA
  set σB := ∑ i ∈ range m, c (a + (h + i)) ^ 2 with hσB
  have hσA0 : 0 ≤ σA := sum_nonneg fun i _ => sq_nonneg _
  have hσB0 : 0 ≤ σB := sum_nonneg fun i _ => sq_nonneg _
  have hσsum : σA + σB ≤ σ := by
    have : σ = σA + ((∑ i ∈ range h, c (a + i) ^ 2) + σB) := by
      rw [hσ, hn, sum_range_add, sum_range_add]
    have : 0 ≤ ∑ i ∈ range h, c (a + i) ^ 2 := sum_nonneg fun i _ => sq_nonneg _
    linarith
  -- the function with the gap erased
  set f0 : List A → ℝ := fun w => f (w.take a ++ (r ++ w.drop (a + h))) with hf0
  have erase : ∀ z : List A, z.length = n → |f z - f0 z| ≤ Δ := by
    intro z hz
    have e : z = z.take a ++ ((z.drop a).take h ++ z.drop (a + h)) := by
      rw [← List.drop_drop, List.take_append_drop, List.take_append_drop]
    have l1 : (z.take a).length = a := by rw [List.length_take]; omega
    have l2 : ((z.drop a).take h).length = h := by
      rw [List.length_take, List.length_drop]; omega
    have l3 : (z.drop (a + h)).length = m := by rw [List.length_drop]; omega
    have key := lip3 hf l1 l1 l2 hrl l3 l3
    rw [← e] at key
    refine key.trans ?_
    simp only [ite_true, sum_const_zero, zero_add, add_zero]
    refine sum_le_sum fun i _ => ?_
    split
    · exact hc _
    · exact le_rfl
  set F : List A → List A → ℝ := fun u s => f (u ++ (r ++ s)) with hF
  set c' : ℕ → ℝ := fun i => if i < h then 0 else c (a + i) with hc'
  have hc'0 : ∀ i, 0 ≤ c' i := fun i => by
    simp only [hc']; split
    · exact le_rfl
    · exact hc _
  have hc'sum : ∑ i ∈ range (h + m), c' i ^ 2 = σB := by
    rw [sum_range_add, sum_eq_zero, zero_add, hσB]
    · refine sum_congr rfl fun i _ => ?_
      simp [hc']
    · intro i hi
      rw [mem_range] at hi
      simp [hc', hi]
  set Ψ : List A → List A → ℝ := fun u w => F u (w.drop h) with hΨ
  have lipΨ : ∀ u : List A, u.length = a → Lip (h + m) c' (Ψ u) := by
    intro u hu w w' hw hw'
    have l : ∀ z : List A, z.length = h + m → (z.drop h).length = m := fun z hz => by
      rw [List.length_drop]; omega
    have key := lip3 hf hu hu hrl hrl (l w hw) (l w' hw')
    simp only [ite_true, sum_const_zero, zero_add] at key
    refine key.trans ?_
    rw [sum_range_add]
    refine le_add_of_nonneg_of_le (sum_nonneg fun i _ => ?_) (le_of_eq ?_)
    · split
      · exact le_rfl
      · exact hc'0 _
    refine sum_congr rfl fun i _ => ?_
    simp [hc']
  set u0 : List A := List.replicate a a0 with hu0
  set q := shift p a with hq
  have hq' : Good ε v q := hp.shift a
  set y := push u0 x with hy
  set ν : (Fin m → A) → ℝ := fun s => mu q y h (List.ofFn s) with hν
  set G : List A → ℝ := fun u => ∑ s : Fin m → A, ν s * F u (List.ofFn s) with hG
  set g : List A → ℝ := fun u => E q (push u x) (h + m) (Ψ u) with hg
  have gsum : ∀ u, g u = ∑ s : Fin m → A, mu q (push u x) h (List.ofFn s) * F u (List.ofFn s) :=
    fun u => (sum_mu q (push u x) h m (F u)).symm
  have Gsum : ∀ u, G u = E q y (h + m) (Ψ u) := fun u => sum_mu q y h m (F u)
  have νpos : ∀ s, 0 < ν s := fun s => mu_pos hq' hε y h _
  have νsum : ∑ s, ν s = 1 := sum_mu_one hq' y h m
  set e := sqrt (χ * (D * σB)) with he
  have gG : ∀ u : List A, u.length = a → |g u - G u| ≤ e := by
    intro u hu
    rw [gsum]
    refine mean_diff νpos (sum_mu_one hq' _ h m) νsum (hχ q hq' _ _) ?_
    refine var_of_mgf (fun s => (νpos s).le) νsum (mul_nonneg hD hσB0) fun t => ?_
    have b := hB q hq' y (fun i => |t| * c' i) (fun w => t * Ψ u w)
      (fun i => mul_nonneg (abs_nonneg _) (hc'0 i)) ((lipΨ u hu).smul t)
    rw [E_smul, ← Gsum] at b
    have lhs : E q y (h + m) (fun w => exp (t * Ψ u w - t * G u)) =
        ∑ s, ν s * exp (t * (F u (List.ofFn s) - G u)) := by
      refine (sum_mu q y h m (fun l => exp (t * (F u l - G u)))).symm ▸ ?_
      refine E_congr _ _ _ fun w _ => ?_
      simp only [hΨ, mul_sub]
    rw [lhs] at b
    refine b.trans (le_of_eq ?_)
    congr 1
    have : ∑ i ∈ range (h + m), (|t| * c' i) ^ 2 = t ^ 2 * σB := by
      rw [← hc'sum, mul_sum]
      exact sum_congr rfl fun i _ => by rw [mul_pow, sq_abs]
    rw [this]; ring
  have lipG : Lip a c G := by
    intro u u' hu hu'
    have : G u - G u' = ∑ s, ν s * (F u (List.ofFn s) - F u' (List.ofFn s)) := by
      simp only [hG, ← sum_sub_distrib, mul_sub]
    rw [this]
    refine (abs_sum_le_sum_abs _ _).trans ?_
    set K := ∑ i ∈ range a, if u[i]? = u'[i]? then 0 else c i with hK
    have : ∀ s : Fin m → A, |ν s * (F u (List.ofFn s) - F u' (List.ofFn s))| ≤ ν s * K := by
      intro s
      rw [abs_mul, abs_of_pos (νpos s)]
      refine mul_le_mul_of_nonneg_left ?_ (νpos s).le
      have key := lip3 hf hu hu' hrl hrl (List.length_ofFn (f := s)) (List.length_ofFn (f := s))
      simpa only [ite_true, sum_const_zero, add_zero, zero_add] using key
    refine (sum_le_sum fun s _ => this s).trans ?_
    rw [← sum_mul, νsum, one_mul]
  -- the mean and the exponential moment of the erased function
  have split0 : ∀ u : List A, u.length = a → ∀ w : List A, f0 (u ++ w) = Ψ u w := by
    intro u hu w
    have t1 : (u ++ w).take a = u := by rw [← hu, List.take_left]
    have t2 : (u ++ w).drop (a + h) = w.drop h := by rw [← hu, List.drop_length_add_append]
    simp only [hf0, t1, t2, hΨ, hF]
  have mean0 : E p x n f0 = E p x a g := by
    rw [hn, E_block]
    refine E_congr p x a fun u hu => ?_
    exact E_congr _ _ _ fun w _ => split0 u hu w
  have mom0 : E p x n (fun z => exp (f0 z - E p x n f0)) ≤ exp (D * σ / 2 + 2 * e) := by
    set M := E p x a g with hM
    have step1 : E p x n (fun z => exp (f0 z - E p x n f0)) ≤
        E p x a (fun u => exp (D * σB / 2) * exp (g u - M)) := by
      rw [mean0, hn, E_block]
      refine E_mono h0 x a fun u hu => ?_
      have b := hB q hq' (push u x) c' (Ψ u) hc'0 (lipΨ u hu)
      rw [hc'sum] at b
      have e1 : E q (push u x) (h + m) (fun w => exp (f0 (u ++ w) - M)) =
          exp (g u - M) * E q (push u x) (h + m) (fun w => exp (Ψ u w - g u)) := by
        rw [← E_smul]
        refine E_congr _ _ _ fun w _ => ?_
        rw [split0 u hu, ← exp_add]; ring_nf
      rw [e1, mul_comm (exp (D * σB / 2))]
      exact mul_le_mul_of_nonneg_left b (exp_pos _).le
    rw [E_smul] at step1
    set N := E p x a G with hN
    have MN : N - e ≤ M := by
      have : E p x a (fun u => G u - e) ≤ M :=
        E_mono h0 x a fun u hu => by linarith [(abs_le.1 (gG u hu)).1]
      rwa [E_sub, E_const hp] at this
    have step2 : E p x a (fun u => exp (g u - M)) ≤
        E p x a (fun u => exp (2 * e) * exp (G u - N)) := by
      refine E_mono h0 x a fun u hu => ?_
      rw [← exp_add]
      refine exp_le_exp.2 ?_
      linarith [(abs_le.1 (gG u hu)).2]
    rw [E_smul] at step2
    have step3 := hA p hp x c G hc lipG
    rw [← hN, ← hσA] at step3
    have step4 := step2.trans (mul_le_mul_of_nonneg_left step3 (exp_pos _).le)
    have step5 := step1.trans (mul_le_mul_of_nonneg_left step4 (exp_pos _).le)
    rw [← exp_add, ← exp_add] at step5
    refine step5.trans (exp_le_exp.2 ?_)
    have := mul_le_mul_of_nonneg_left hσsum hD
    linarith
  have meanf : |E p x n f0 - E p x n f| ≤ Δ := by
    rw [← E_sub]
    have := abs_sub_E_le hp hε x n (fun z => f0 z - f z) 0 Δ fun z hz => by
      rw [zero_sub, neg_sub]; exact erase z hz
    rwa [zero_sub, abs_neg] at this
  have final : E p x n (fun z => exp (f z - E p x n f)) ≤
      E p x n (fun z => exp (2 * Δ) * exp (f0 z - E p x n f0)) := by
    refine E_mono h0 x n fun z hz => ?_
    rw [← exp_add]
    refine exp_le_exp.2 ?_
    linarith [(abs_le.1 (erase z hz)).2, (abs_le.1 meanf).2]
  rw [E_smul] at final
  have := final.trans (mul_le_mul_of_nonneg_left mom0 (exp_pos _).le)
  rw [← exp_add] at this
  refine this.trans (exp_le_exp.2 ?_)
  have : e ≤ sqrt (χ * D * σ) := by
    rcases le_or_gt 0 χ with hχ0 | hχ0
    · refine sqrt_le_sqrt ?_
      rw [mul_assoc]
      exact mul_le_mul_of_nonneg_left (mul_le_mul_of_nonneg_left (by linarith) hD) hχ0
    · have : e = 0 := sqrt_eq_zero_of_nonpos
        (mul_nonpos_of_nonpos_of_nonneg hχ0.le (mul_nonneg hD hσB0))
      rw [this]; exact sqrt_nonneg _
  linarith

/-- Among `k` disjoint blocks one carries at most the average weight. -/
lemma exists_light_block {n s h k : ℕ} {c : ℕ → ℝ} (hk : 0 < k) (hfit : s + k * h ≤ n) :
    ∃ j < k, ∑ i ∈ range h, c (s + j * h + i) ^ 2 ≤ (∑ i ∈ range n, c i ^ 2) / k := by
  have total : ∑ j ∈ range k, ∑ i ∈ range h, c (s + j * h + i) ^ 2 ≤ ∑ i ∈ range n, c i ^ 2 := by
    have flat : ∀ k : ℕ, ∑ j ∈ range k, ∑ i ∈ range h, c (s + j * h + i) ^ 2
        = ∑ i ∈ range (k * h), c (s + i) ^ 2 := by
      intro k
      induction k with
      | zero => simp
      | succ k ih =>
        rw [sum_range_succ, ih, Nat.succ_mul, sum_range_add (fun i => c (s + i) ^ 2) (k * h) h]
        simp only [Nat.add_assoc]
    rw [flat]
    have l : ∑ i ∈ range (s + k * h), c i ^ 2 ≤ ∑ i ∈ range n, c i ^ 2 :=
      sum_le_sum_of_subset_of_nonneg (range_mono hfit) fun i _ _ => sq_nonneg _
    rw [sum_range_add (fun i => c i ^ 2) s (k * h)] at l
    have : 0 ≤ ∑ i ∈ range s, c i ^ 2 := sum_nonneg fun i _ => sq_nonneg _
    linarith
  have ne : (range k).Nonempty := nonempty_range_iff.2 hk.ne'
  have : ∑ j ∈ range k, ∑ i ∈ range h, c (s + j * h + i) ^ 2 ≤
      ∑ _j ∈ range k, (∑ i ∈ range n, c i ^ 2) / k := by
    rw [sum_const, card_range, nsmul_eq_mul, mul_div_cancel₀]
    · exact total
    · exact_mod_cast hk.ne'
  obtain ⟨j, hj, hle⟩ := exists_le_of_sum_le ne this
  exact ⟨j, mem_range.1 hj, hle⟩

/-- **Lemma 2, quantitative form.** -/
lemma forget_power {ε C γ : ℝ} (hε : 0 < ε) (hγ : 0 < γ) {v : ℕ → ℝ}
    (hS : ∀ l n, ∑ j ∈ range n, v (l + j) ^ 2 ≤ C * ((l : ℝ) + 1) ^ (-(2 * γ)))
    (hC : 0 ≤ C) :
    ∃ K : ℝ, 0 < K ∧ ∀ p : Ker A, Good ε v p → ∀ (l : ℕ), 1 ≤ l → ∀ (x y : ℕ → A) (m : ℕ)
      (φ : List A → ℝ), Unit01 φ →
      fut p x (l * l) m φ - fut p y (l * l) m φ ≤ K * (l : ℝ) ^ (-γ) := by
  set κ := 2 * C / ε ^ 2 with hκ
  have κ0 : 0 ≤ κ := by positivity
  set c1 := 1 / (exp κ + 1) with hc1
  have c10 : 0 < c1 := by positivity
  have c11 : c1 ≤ 1 := by
    rw [hc1, div_le_one (by positivity)]; linarith [exp_pos κ]
  refine ⟨sqrt (κ * exp κ) + (γ / c1) ^ γ, ?_, fun p hp l hl x y m φ hφ => ?_⟩
  · exact add_pos_of_nonneg_of_pos (sqrt_nonneg _) (rpow_pos_of_pos (div_pos hγ c10) _)
  have lR : (1 : ℝ) ≤ l := by exact_mod_cast hl
  have l0 : (0 : ℝ) < l := by linarith
  have S0 : ∀ n, ∑ j ∈ range n, v (0 + j) ^ 2 ≤ C := fun n => by
    have := hS 0 n
    rwa [Nat.cast_zero, zero_add (1:ℝ), one_rpow, mul_one] at this
  have key := forget hp hε (hS l) S0 l x y m hφ
  have e0 : 2 * C / ε ^ 2 = κ := hκ.symm
  rw [e0, ← hc1] at key
  refine key.trans ?_
  rw [add_mul]
  refine add_le_add ?_ ?_
  · set t := ((l : ℝ) + 1) ^ (-(2 * γ)) with ht
    have t0 : 0 ≤ t := rpow_nonneg (by positivity) _
    have t1 : t ≤ 1 := rpow_le_one_of_one_le_of_nonpos (by linarith) (by linarith)
    have tl : t ≤ ((l : ℝ) ^ (-γ)) ^ 2 := by
      have : ((l : ℝ) ^ (-γ)) ^ 2 = (l : ℝ) ^ (-(2 * γ)) := by
        rw [← rpow_natCast, ← rpow_mul l0.le]; congr 1; push_cast; ring
      rw [this]
      exact rpow_le_rpow_of_nonpos l0 (by linarith) (by linarith)
    have ez : 2 * (C * t) / ε ^ 2 = κ * t := by rw [hκ]; ring
    rw [ez]
    have z0 : 0 ≤ κ * t := mul_nonneg κ0 t0
    have zk : κ * t ≤ κ := mul_le_of_le_one_right κ0 t1
    have h1 : exp (κ * t) - 1 ≤ κ * t * exp κ := by
      have h2 := add_one_le_exp (-(κ * t))
      have h3 := mul_le_mul_of_nonneg_right h2 (exp_pos (κ * t)).le
      rw [← exp_add, neg_add_cancel, exp_zero] at h3
      have h4 := mul_le_mul_of_nonneg_left (exp_le_exp.2 zk) z0
      nlinarith
    have h5 : exp (κ * t) - 1 ≤ (κ * exp κ) * ((l : ℝ) ^ (-γ)) ^ 2 := by
      refine h1.trans ?_
      have := mul_le_mul_of_nonneg_left tl (mul_nonneg κ0 (exp_pos κ).le)
      linarith
    refine (sqrt_le_sqrt h5).trans (le_of_eq ?_)
    rw [sqrt_mul (mul_nonneg κ0 (exp_pos κ).le), sqrt_sq (rpow_nonneg l0.le _)]
  · have h1 : (1 - c1) ^ l ≤ exp (-(c1 * l)) := by
      have h2 := pow_le_pow_left₀ (by linarith : 0 ≤ 1 - c1) (one_sub_le_exp_neg c1) l
      rw [← exp_nat_mul] at h2
      refine h2.trans (le_of_eq ?_)
      congr 1; ring
    refine h1.trans ?_
    set t := c1 * l with ht
    have t0 : 0 < t := mul_pos c10 l0
    have h3 : (t / γ) ^ γ ≤ exp t := by
      have h4 := log_le_sub_one_of_pos (div_pos t0 hγ)
      rw [rpow_def_of_pos (div_pos t0 hγ)]
      refine exp_le_exp.2 ?_
      have h5 := mul_le_mul_of_nonneg_right h4 hγ.le
      have h6 : (t / γ - 1) * γ = t - γ := by field_simp
      linarith
    have h7 : exp (-t) ≤ ((t / γ) ^ γ)⁻¹ := by
      rw [exp_neg]
      exact inv_anti₀ (rpow_pos_of_pos (div_pos t0 hγ) _) h3
    refine h7.trans (le_of_eq ?_)
    rw [← inv_rpow (div_pos t0 hγ).le, inv_div, ht, ← div_div,
      div_rpow (div_pos hγ c10).le l0.le, rpow_neg l0.le, div_eq_mul_inv]

lemma eighth_root (n : ℕ) (hn : 1 ≤ n) :
    ∃ l : ℕ, 1 ≤ l ∧ l ^ 8 ≤ n ∧ n < (l + 1) ^ 8 := by
  refine ⟨Nat.sqrt (Nat.sqrt (Nat.sqrt n)), ?_, ?_, ?_⟩
  · have : ∀ k : ℕ, 1 ≤ k → 1 ≤ Nat.sqrt k := fun k hk => Nat.le_sqrt.2 (by omega)
    exact this _ (this _ (this _ hn))
  · have : ∀ k : ℕ, Nat.sqrt k ^ 2 ≤ k := fun k => Nat.sqrt_le' k
    calc (Nat.sqrt (Nat.sqrt (Nat.sqrt n))) ^ 8
        = (((Nat.sqrt (Nat.sqrt (Nat.sqrt n))) ^ 2) ^ 2) ^ 2 := by ring
      _ ≤ ((Nat.sqrt (Nat.sqrt n)) ^ 2) ^ 2 :=
          Nat.pow_le_pow_left (Nat.pow_le_pow_left (this _) 2) 2
      _ ≤ (Nat.sqrt n) ^ 2 := Nat.pow_le_pow_left (this _) 2
      _ ≤ n := this _
  · set a := Nat.sqrt n with ha
    set b := Nat.sqrt a with hb
    set l := Nat.sqrt b with hl
    have s : ∀ k : ℕ, k < (Nat.sqrt k + 1) ^ 2 := fun k => Nat.lt_succ_sqrt' k
    have h1 : b + 1 ≤ (l + 1) ^ 2 := s b
    have h2 : a + 1 ≤ (b + 1) ^ 2 := s a
    have h3 : n < (a + 1) ^ 2 := s n
    calc n < (a + 1) ^ 2 := h3
      _ ≤ ((b + 1) ^ 2) ^ 2 := Nat.pow_le_pow_left h2 2
      _ ≤ (((l + 1) ^ 2) ^ 2) ^ 2 := Nat.pow_le_pow_left (Nat.pow_le_pow_left h1 2) 2
      _ = (l + 1) ^ 8 := by ring

set_option maxHeartbeats 2000000 in
/-- **Theorem A.** Gaussian concentration under square-summable variation of power type. -/
theorem gaussian_concentration {ε C β : ℝ} (hε : 0 < ε) (hβ : 1 / 2 < β) :
    ∃ D : ℝ, ∀ n, Bound A ε (fun k => C * ((k : ℝ) + 1) ^ (-β)) D n := by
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
  set M3 := exp (9 * T / (2 * ε ^ 2)) with hM3
  have M30 : 0 < M3 := exp_pos _
  set Q := sqrt (sqrt (K1 * M3)) with hQ
  have Q0 : 0 ≤ Q := sqrt_nonneg _
  set K2 := 2 * Q * 2 ^ (γ / 4) + 6 with hK2
  have K20 : 0 < K2 := by
    have : 0 ≤ 2 * Q * (2:ℝ) ^ (γ / 4) :=
      mul_nonneg (mul_nonneg zero_le_two Q0) (rpow_nonneg zero_le_two _)
    rw [hK2]; linarith
  set ω0 := min (γ / 32) (1 / 4) with hω0
  have ω00 : 0 < ω0 := lt_min (by linarith) (by norm_num)
  set ω := ω0 / 4 with hω
  have ω_pos : 0 < ω := by rw [hω]; linarith
  set R := sqrt (sqrt K2) with hR
  have R0 : 0 ≤ R := sqrt_nonneg _
  have R4 : R ^ 4 = K2 := by
    have e : R ^ 4 = (R ^ 2) ^ 2 := by ring
    rw [e, hR, sq_sqrt (sqrt_nonneg _), sq_sqrt K20.le]
  -- beyond `n0` the recursion applies
  have small : ∀ᶠ n : ℕ in atTop, R * (n : ℝ) ^ (-ω) ≤ 1 / 2 := by
    have t : Tendsto (fun n : ℕ => R * (n : ℝ) ^ (-ω)) atTop (nhds (R * 0)) :=
      ((tendsto_rpow_neg_atTop ω_pos).comp tendsto_natCast_atTop_atTop).const_mul R
    rw [mul_zero] at t
    exact t.eventually_le_const (by norm_num)
  obtain ⟨n1, hn1⟩ := eventually_atTop.1 small
  set n0 := max n1 27 with hn0
  set C4 := 400 * R with hC4
  have C40 : 0 ≤ C4 := by positivity
  set q := (4 / 3 : ℝ) ^ ω with hq
  have q1 : 1 < q := one_lt_rpow (by norm_num) ω_pos
  set Bc := C4 / (q - 1) with hBc
  have Bc0 : 0 ≤ Bc := div_nonneg C40 (by linarith)
  have Bcq : C4 + Bc = Bc * q := by
    have : q - 1 ≠ 0 := by linarith
    rw [hBc]; field_simp; ring
  have n0R : (27 : ℝ) ≤ n0 := by exact_mod_cast le_max_right n1 27
  set Kc := Bc + log n0 with hKc
  have logn0 : 0 ≤ log (n0 : ℝ) := log_nonneg (by linarith)
  set D : ℕ → ℝ := fun n => exp (Kc - Bc * (n : ℝ) ^ (-ω)) with hD
  have Dle : ∀ n, D n ≤ exp Kc := fun n => by
    refine exp_le_exp.2 ?_
    have : 0 ≤ Bc * (n : ℝ) ^ (-ω) := mul_nonneg Bc0 (rpow_nonneg (Nat.cast_nonneg _) _)
    linarith
  have all : ∀ n, Bound A ε v (D n) n := by
    intro n
    induction n using Nat.strong_induction_on with
    | _ n ih =>
    rcases le_or_gt n n0 with hsmall | hbig
    · refine base hε n ?_
      rcases Nat.eq_zero_or_pos n with h0 | hpos
      · rw [h0, Nat.cast_zero]; exact (exp_pos _).le
      have npow : (n : ℝ) ^ (-ω) ≤ 1 :=
        rpow_le_one_of_one_le_of_nonpos (by exact_mod_cast hpos) (by linarith)
      have h1 : log (n0 : ℝ) ≤ Kc - Bc * (n : ℝ) ^ (-ω) := by
        have := mul_le_mul_of_nonneg_left npow Bc0
        rw [hKc]; linarith
      have h2 := exp_le_exp.2 h1
      rw [exp_log (by linarith)] at h2
      exact le_trans (by exact_mod_cast hsmall) h2
    -- the recursion step
    have n27 : 27 ≤ n := (le_max_right n1 27).trans hbig.le
    have nR : (27 : ℝ) ≤ n := by exact_mod_cast n27
    have npos : (0 : ℝ) < n := by linarith
    obtain ⟨l, l1, l8, l8'⟩ := eighth_root n (by omega)
    set h := l * l with hh
    have h1 : 1 ≤ h := Nat.one_le_iff_ne_zero.2 (mul_ne_zero (by omega) (by omega))
    have h4n : h ^ 4 ≤ n := by
      have : h ^ 4 = l ^ 8 := by rw [hh]; ring
      omega
    have h3 : 3 * h ≤ n := by
      by_contra hcon
      push Not at hcon
      have e1 : n ^ 4 < (3 * h) ^ 4 := Nat.pow_lt_pow_left hcon (by omega)
      have e2 : (3 * h) ^ 4 ≤ 81 * n := by rw [mul_pow]; omega
      have e3 : 81 * n < n ^ 4 := by
        have : 81 < n ^ 3 := lt_of_lt_of_le (by norm_num) (Nat.pow_le_pow_left n27 3)
        calc 81 * n < n ^ 3 * n := Nat.mul_lt_mul_of_pos_right this (by omega)
          _ = n ^ 4 := by ring
      omega
    set k := n / (3 * h) with hk
    have k1 : 1 ≤ k := (Nat.one_le_div_iff (by omega)).2 h3
    set s := n / 3 with hs
    have kh : k * h ≤ n / 3 := by
      have e : k = n / 3 / h := by rw [hk, Nat.div_div_eq_div_mul]
      rw [e]; exact Nat.div_mul_le_self _ _
    have n6 : n ≤ 6 * h * k := by
      have e1 := Nat.lt_div_mul_add (a := n) (b := 3 * h) (by omega)
      rw [← hk] at e1
      have e2 : 3 * h ≤ k * (3 * h) := Nat.le_mul_of_pos_left _ k1
      have e3 : k * (3 * h) + k * (3 * h) = 6 * h * k := by ring
      omega
    set Dstar := exp (Kc - Bc * (3 * (n : ℝ) / 4) ^ (-ω)) with hDs
    have Dstar1 : 1 ≤ Dstar := by
      refine one_le_exp ?_
      have : (3 * (n : ℝ) / 4) ^ (-ω) ≤ 1 :=
        rpow_le_one_of_one_le_of_nonpos (by linarith) (by linarith)
      have := mul_le_mul_of_nonneg_left this Bc0
      rw [hKc]; linarith
    have smaller : ∀ m : ℕ, 1 ≤ m → 4 * m ≤ 3 * n → Bound A ε v Dstar m := by
      intro m m1 m34
      refine (ih m (by omega)).mono (exp_le_exp.2 ?_)
      have m0 : (0 : ℝ) < m := by exact_mod_cast m1
      have mle : (m : ℝ) ≤ 3 * n / 4 := by
        have : (4 : ℝ) * m ≤ 3 * n := by exact_mod_cast m34
        linarith
      have := rpow_le_rpow_of_nonpos m0 mle (by linarith : -ω ≤ 0)
      have := mul_le_mul_of_nonneg_left this Bc0
      linarith
    set χ := sqrt (K1 * (l : ℝ) ^ (-γ) * M3) with hχd
    set V := R * (n : ℝ) ^ (-ω) with hV
    have V0 : 0 ≤ V := mul_nonneg R0 (rpow_nonneg npos.le _)
    have V12 : V ≤ 1 / 2 := hn1 n ((le_max_left n1 27).trans hbig.le)
    -- the error term is small
    have lR : (0 : ℝ) < l := by exact_mod_cast l1
    have lbig : (n : ℝ) ^ (1 / 8 : ℝ) / 2 ≤ l := by
      have e1 : (n : ℝ) ≤ (2 * (l : ℝ)) ^ 8 := by
        have : n ≤ (2 * l) ^ 8 := l8'.le.trans (Nat.pow_le_pow_left (by omega) 8)
        exact_mod_cast this
      have e2 := rpow_le_rpow npos.le e1 (by norm_num : (0:ℝ) ≤ 1 / 8)
      rw [← rpow_natCast (2 * (l:ℝ)) 8, ← rpow_mul (by positivity)] at e2
      have e3 : ((8 : ℕ) : ℝ) * (1 / 8) = 1 := by norm_num
      rw [e3, rpow_one] at e2
      linarith
    have sqχ : sqrt χ ≤ Q * 2 ^ (γ / 4) * (n : ℝ) ^ (-ω0) := by
      have e1 : sqrt χ = Q * (l : ℝ) ^ (-(γ / 4)) := by
        have e2 : K1 * (l : ℝ) ^ (-γ) * M3 = (K1 * M3) * (((l : ℝ) ^ (-(γ / 4))) ^ 2) ^ 2 := by
          have : (((l : ℝ) ^ (-(γ / 4))) ^ 2) ^ 2 = (l : ℝ) ^ (-γ) := by
            rw [← pow_mul, ← rpow_natCast, ← rpow_mul lR.le]; congr 1; push_cast; ring
          rw [this]; ring
        rw [hχd, e2, sqrt_mul (mul_nonneg K10.le M30.le), sqrt_sq (sq_nonneg _),
          sqrt_mul (sqrt_nonneg _), sqrt_sq (rpow_nonneg lR.le _)]
      have e3 : (l : ℝ) ^ (-(γ / 4)) ≤ 2 ^ (γ / 4) * (n : ℝ) ^ (-(γ / 32)) := by
        have e4 := rpow_le_rpow_of_nonpos (by positivity) lbig (by linarith : -(γ / 4) ≤ 0)
        refine e4.trans (le_of_eq ?_)
        rw [div_rpow (rpow_nonneg npos.le _) zero_le_two, ← rpow_mul npos.le,
          rpow_neg zero_le_two, div_inv_eq_mul, mul_comm]
        congr 2; ring
      have e5 : (n : ℝ) ^ (-(γ / 32)) ≤ (n : ℝ) ^ (-ω0) :=
        rpow_le_rpow_of_exponent_le (by linarith) (neg_le_neg (min_le_left _ _))
      rw [e1, mul_assoc]
      exact mul_le_mul_of_nonneg_left
        (e3.trans (mul_le_mul_of_nonneg_left e5 (rpow_nonneg zero_le_two _))) Q0
    have err : ∀ Δ σ : ℝ, 0 ≤ Δ → 0 ≤ σ → Δ ^ 2 ≤ h * (σ / k) →
        2 * sqrt χ * 1 * sqrt σ + 2 * Δ ≤ V ^ 4 * sqrt σ := by
      intro Δ σ Δ0 σ0 hΔ
      have hn2 : (h : ℝ) ^ 2 ≤ sqrt n := by
        refine le_sqrt_of_sq_le ?_
        have : ((h : ℝ) ^ 2) ^ 2 = ((h ^ 4 : ℕ) : ℝ) := by push_cast; ring
        rw [this]; exact_mod_cast h4n
      have k0 : (0 : ℝ) < k := by exact_mod_cast k1
      have hk6 : (h : ℝ) / k ≤ 6 * (h : ℝ) ^ 2 / n := by
        rw [div_le_div_iff₀ k0 npos]
        have : (n : ℝ) ≤ 6 * h * k := by exact_mod_cast n6
        have := mul_le_mul_of_nonneg_left this (Nat.cast_nonneg h : (0:ℝ) ≤ h)
        nlinarith
      set r := (n : ℝ) ^ (-(1 / 4) : ℝ) with hr
      have r0 : 0 ≤ r := rpow_nonneg npos.le _
      have r2 : r ^ 2 = sqrt n / n := by
        have e := rpow_sub npos (1 / 2 : ℝ) 1
        rw [rpow_one] at e
        rw [hr, ← rpow_natCast, ← rpow_mul npos.le, sqrt_eq_rpow, ← e]
        congr 1; push_cast; ring
      have Δr : Δ ≤ 3 * r * sqrt σ := by
        have b : Δ ^ 2 ≤ (3 * r * sqrt σ) ^ 2 := by
          rw [mul_pow, mul_pow, sq_sqrt σ0, r2]
          have c1 : (h : ℝ) * (σ / k) = ((h : ℝ) / k) * σ := by ring
          have c2 : 6 * (h : ℝ) ^ 2 / n ≤ 6 * (sqrt n / n) := by
            rw [mul_div_assoc']
            exact div_le_div_of_nonneg_right (by linarith) npos.le
          have c3 := mul_le_mul_of_nonneg_right (hk6.trans c2) σ0
          have c4 : 0 ≤ sqrt n / n * σ := mul_nonneg (div_nonneg (sqrt_nonneg _) npos.le) σ0
          nlinarith
        have := sq_le_sq.1 b
        rwa [abs_of_nonneg Δ0, abs_of_nonneg (by positivity)] at this
      have rω : r ≤ (n : ℝ) ^ (-ω0) :=
        rpow_le_rpow_of_exponent_le (by linarith) (neg_le_neg (min_le_right _ _))
      have V4 : V ^ 4 = K2 * (n : ℝ) ^ (-ω0) := by
        have : ((n : ℝ) ^ (-ω)) ^ 4 = (n : ℝ) ^ (-ω0) := by
          rw [← rpow_natCast, ← rpow_mul npos.le]; congr 1; rw [hω]; push_cast; ring
        rw [hV, mul_pow, R4, this]
      have b1 : 2 * sqrt χ + 6 * r ≤ V ^ 4 := by
        rw [V4, hK2]
        have := rpow_nonneg npos.le (-ω0)
        nlinarith
      have b2 := mul_le_mul_of_nonneg_right b1 (sqrt_nonneg σ)
      nlinarith
    -- conclusion
    intro p hp x c f hc hf
    set σ := ∑ i ∈ range n, c i ^ 2 with hσ
    have σ0 : 0 ≤ σ := sum_nonneg fun i _ => sq_nonneg _
    have h0 := hp.nonneg hε
    set μf := E p x n f with hμf
    have Dn : Dstar * (1 + 400 * V) ≤ D n := by
      have e1 : 1 + 400 * V ≤ exp (C4 * (n : ℝ) ^ (-ω)) := by
        have e2 : 400 * V = C4 * (n : ℝ) ^ (-ω) := by rw [hV, hC4]; ring
        rw [e2, add_comm]; exact add_one_le_exp _
      refine (mul_le_mul_of_nonneg_left e1 (exp_pos _).le).trans ?_
      rw [← exp_add]
      refine exp_le_exp.2 (le_of_eq ?_)
      have e3 : (3 * (n : ℝ) / 4) ^ (-ω) = q * (n : ℝ) ^ (-ω) := by
        have e4 : 3 * (n : ℝ) / 4 = (4 / 3 : ℝ)⁻¹ * n := by ring
        rw [e4, mul_rpow (by norm_num) npos.le, inv_rpow (by norm_num),
          rpow_neg (by norm_num : (0:ℝ) ≤ 4 / 3), inv_inv, hq]
      rw [e3]
      have : (C4 + Bc) * (n : ℝ) ^ (-ω) = Bc * q * (n : ℝ) ^ (-ω) := by rw [Bcq]
      linarith
    rcases σ0.lt_or_eq with σpos | σz
    swap
    · have cz : ∀ i ∈ range n, c i = 0 := fun i hi => by
        have := (sum_eq_zero_iff_of_nonneg fun i _ => sq_nonneg (c i)).1 σz.symm i hi
        exact pow_eq_zero_iff two_ne_zero |>.1 this
      have : E p x n (fun w => exp (f w - μf)) = 1 := by
        rw [← E_const hp x n 1]
        refine E_congr _ _ _ fun w hw => ?_
        have : |f w - μf| ≤ 0 := abs_sub_E_le hp hε x n f _ _ fun u hu =>
          (hf.osc hc w u hw hu).trans (le_of_eq (sum_eq_zero cz))
        rw [abs_nonpos_iff] at this
        rw [this, exp_zero]
      rw [this]
      exact one_le_exp (by
        have := (exp_pos (Kc - Bc * (n : ℝ) ^ (-ω))).le
        positivity)
    set sd := sqrt (Dstar * σ) with hsd
    have DS0 : 0 < Dstar := lt_of_lt_of_le one_pos Dstar1
    have sd0 : 0 < sd := sqrt_pos.2 (mul_pos DS0 σpos)
    have sd2 : sd ^ 2 = Dstar * σ := sq_sqrt (mul_nonneg DS0.le σ0)
    have sdσ : sqrt σ ≤ sd := sqrt_le_sqrt (le_mul_of_one_le_left σ0 Dstar1)
    obtain ⟨j, jk, light⟩ := exists_light_block (n := n) (s := s) (h := h) (k := k) (c := c)
      (by omega) (by omega)
    set a := s + j * h with ha
    have jh : j * h + h ≤ k * h := by
      have := Nat.mul_le_mul_right h (Nat.succ_le_of_lt jk)
      rwa [Nat.succ_mul] at this
    set m := n - a - h with hm
    have nsplit : a + (h + m) = n := by omega
    have a1 : 1 ≤ a := by omega
    have a34 : 4 * a ≤ 3 * n := by omega
    have b1 : 1 ≤ h + m := by omega
    have b34 : 4 * (h + m) ≤ 3 * n := by omega
    set Δ := ∑ i ∈ range h, c (a + i) with hΔ
    have Δ0 : 0 ≤ Δ := sum_nonneg fun i _ => hc _
    have Δsq : Δ ^ 2 ≤ h * (σ / k) := by
      have := sq_sum_le_card_mul_sum_sq (s := range h) (f := fun i => c (a + i))
      rw [card_range] at this
      exact this.trans (mul_le_mul_of_nonneg_left light (Nat.cast_nonneg _))
    have χbound : ∀ p : Ker A, Good ε v p → ∀ x y : ℕ → A,
        ∑ w : Fin m → A, mu p x h (List.ofFn w) ^ 2 / mu p y h (List.ofFn w) - 1 ≤ χ := by
      intro p' hp' x' y'
      have : Nonempty A := nonempty_of_good hp' x'
      have S0 : ∀ n, ∑ j ∈ range n, v (0 + j) ^ 2 ≤ T := fun n => by
        have := hS 0 n
        rwa [Nat.cast_zero, zero_add (1:ℝ), one_rpow, mul_one] at this
      exact chi_le hp' hε S0 x' y' h m fun φ hφ => hforget p' hp' l l1 x' y' m φ hφ
    -- sub-Gaussian bound with a linear error
    set Y : List A → ℝ := fun w => (f w - μf) / sd with hY
    have meanY : E p x n Y = 0 := by
      have e : Y = fun w => sd⁻¹ * (f w - μf) := by
        funext w; simp only [hY]; rw [inv_mul_eq_div]
      rw [e, E_smul, E_sub, E_const hp, ← hμf, sub_self, mul_zero]
    have lin : ∀ u : ℝ, E p x n (fun w => exp (u * Y w)) ≤ exp (u ^ 2 / 2 + V ^ 4 * |u|) := by
      intro u
      set t := u / sd with ht
      have key := split_step (A := A) (v := v) hε (a := a) (h := h) (m := m) (D := Dstar) (χ := χ)
        DS0.le (smaller a a1 a34) (smaller (h + m) b1 b34) χbound p hp x
        (fun i => |t| * c i) (fun w => t * f w)
        (fun i => mul_nonneg (abs_nonneg _) (hc i))
      rw [nsplit] at key
      have key := key (hf.smul t)
      rw [E_smul, ← hμf] at key
      have lhs : (fun w => exp (u * Y w)) = fun w => exp (t * f w - t * μf) := by
        funext w; congr 1; simp only [hY, ht]; ring
      rw [lhs]
      refine key.trans (exp_le_exp.2 ?_)
      have s1 : ∑ i ∈ range n, (|t| * c i) ^ 2 = t ^ 2 * σ := by
        rw [hσ, mul_sum]
        exact sum_congr rfl fun i _ => by rw [mul_pow, sq_abs]
      have s2 : ∑ i ∈ range h, |t| * c (a + i) = |t| * Δ := by rw [hΔ, mul_sum]
      rw [s1, s2]
      have tsd : |t| * sd = |u| := by
        rw [ht, abs_div, abs_of_pos sd0, div_mul_cancel₀ _ sd0.ne']
      have q1 : Dstar * (t ^ 2 * σ) = u ^ 2 := by
        have : Dstar * (t ^ 2 * σ) = t ^ 2 * sd ^ 2 := by rw [sd2]; ring
        rw [this, ht, div_pow, div_mul_cancel₀ _ (pow_ne_zero 2 sd0.ne')]
      have q2 : sqrt (χ * Dstar * (t ^ 2 * σ)) = sqrt χ * |u| := by
        rw [mul_assoc, q1, sqrt_mul (sqrt_nonneg _), sqrt_sq_eq_abs]
      rw [q1, q2]
      have E1 := err Δ σ Δ0 σ0 Δsq
      have E2 : 2 * sqrt χ * sd + 2 * Δ ≤ V ^ 4 * sd := by
        have hV4 : 0 ≤ V ^ 4 := pow_nonneg V0 4
        have c1 : 2 * sqrt χ ≤ V ^ 4 := by
          have s0 : 0 < sqrt σ := sqrt_pos.2 σpos
          exact le_of_mul_le_mul_right (by linarith) s0
        have c2 := mul_le_mul_of_nonneg_left sdσ (by linarith : 0 ≤ V ^ 4 - 2 * sqrt χ)
        nlinarith
      have E3 := mul_le_mul_of_nonneg_left E2 (abs_nonneg t)
      have E4 : |t| * (2 * sqrt χ * sd + 2 * Δ) = 2 * (sqrt χ * |u|) + 2 * (|t| * Δ) := by
        rw [← tsd]; ring
      have E5 : |t| * (V ^ 4 * sd) = V ^ 4 * |u| := by rw [← tsd]; ring
      linarith
    have fin := recentre hp hε x n Y meanY V0 V12 lin sd
    have lhs : (fun w => exp (sd * Y w)) = fun w => exp (f w - μf) := by
      funext w; congr 1; simp only [hY]; rw [mul_div_cancel₀ _ sd0.ne']
    rw [lhs] at fin
    refine fin.trans (exp_le_exp.2 ?_)
    rw [sd2]
    have := mul_le_mul_of_nonneg_right Dn σ0
    nlinarith
  exact ⟨exp Kc, fun n => (all n).mono (Dle n)⟩

end AR
