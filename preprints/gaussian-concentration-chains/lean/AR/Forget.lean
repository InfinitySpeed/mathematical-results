import AR.Compare

/-!
# Forgetting of the past

`fut p x H m φ` is the expectation of `φ` applied to the `m` symbols that follow time `H`.
-/

namespace AR

open Finset Real

variable {A : Type*} [Fintype A]

/-- Expectation of a function of the block of length `m` that starts after `H` symbols. -/
def fut (p : Ker A) (x : ℕ → A) (H m : ℕ) (φ : List A → ℝ) : ℝ :=
  E p x (H + m) (fun w => φ (w.drop H))

/-- A test function with values in `[0,1]`. -/
def Unit01 (φ : List A → ℝ) : Prop := ∀ w, 0 ≤ φ w ∧ φ w ≤ 1

lemma Good.nonneg {ε : ℝ} {v : ℕ → ℝ} {p : Ker A} (hp : Good ε v p) (hε : 0 < ε) :
    ∀ t x a, 0 ≤ p t x a := fun t x a => hε.le.trans (hp.pos t x a)

lemma Good.pos' {ε : ℝ} {v : ℕ → ℝ} {p : Ker A} (hp : Good ε v p) (hε : 0 < ε) :
    ∀ t x a, 0 < p t x a := fun t x a => hε.trans_le (hp.pos t x a)

lemma fut_mem {ε : ℝ} {v : ℕ → ℝ} {p : Ker A} (hp : Good ε v p) (hε : 0 < ε)
    (x H m) {φ : List A → ℝ} (hφ : Unit01 φ) : 0 ≤ fut p x H m φ ∧ fut p x H m φ ≤ 1 := by
  refine ⟨E_nonneg (hp.nonneg hε) x _ fun w _ => (hφ _).1, ?_⟩
  refine (E_mono (hp.nonneg hε) x _ (g := fun _ => (1:ℝ)) fun w _ => (hφ _).2).trans ?_
  rw [E_const hp]

lemma fut_block (p : Ker A) (x ℓ H m) (φ : List A → ℝ) :
    fut p x (ℓ + H) m φ = E p x ℓ (fun u => fut (shift p ℓ) (push u x) H m φ) := by
  unfold fut
  rw [Nat.add_assoc, E_block]
  refine E_congr p x ℓ fun u hu => ?_
  refine E_congr _ _ _ fun w _ => ?_
  rw [← hu, List.drop_length_add_append]

/-- Difference of two expectations of a `[0,1]` function, through the likelihood ratio. -/
lemma E_diff_le {ε : ℝ} {v : ℕ → ℝ} {p : Ker A} (hp : Good ε v p) (hε : 0 < ε)
    (x y n) {f : List A → ℝ} (hf : Unit01 f) :
    E p x n f - E p y n f ≤
      sqrt (E p y n (fun w => (Pr p x w / Pr p y w) ^ 2) - 1) := by
  have hpos := hp.pos' hε
  set L : List A → ℝ := fun w => Pr p x w / Pr p y w with hL
  have hL1 : E p y n L = 1 := by
    have := E_change hpos x y n (fun _ => (1:ℝ))
    rw [E_const hp] at this
    simpa [hL] using this.symm
  have h1 : E p x n f - E p y n f = E p y n (fun w => (L w - 1) * f w) := by
    rw [E_change hpos x y n f, ← E_sub]
    refine E_congr _ _ _ fun w _ => ?_
    simp only [hL]; ring
  have h2 : E p y n (fun w => (L w - 1) * f w) ≤ E p y n (fun w => |L w - 1|) := by
    refine E_mono (hp.nonneg hε) y n fun w _ => ?_
    refine (le_abs_self _).trans ?_
    rw [abs_mul, abs_of_nonneg (hf w).1]
    exact mul_le_of_le_one_right (abs_nonneg _) (hf w).2
  have h3 : (E p y n (fun w => |L w - 1|)) ^ 2 ≤ E p y n (fun w => L w ^ 2) - 1 := by
    set a := E p y n (fun w => |L w - 1|) with ha
    have h4 : 0 ≤ E p y n (fun w => (|L w - 1| - a) ^ 2) :=
      E_nonneg (hp.nonneg hε) y n fun w _ => sq_nonneg _
    have h5 : E p y n (fun w => (|L w - 1| - a) ^ 2) =
        E p y n (fun w => L w ^ 2) - 2 * E p y n L + 1 - 2 * a * a + a ^ 2 := by
      have e : (fun w => (|L w - 1| - a) ^ 2) =
          fun w => ((L w ^ 2 - 2 * L w) + 1) - (2 * a) * |L w - 1| + a ^ 2 := by
        funext w; rw [sub_sq, sq_abs]; ring
      rw [e, E_add, E_sub, E_add, E_sub, E_smul, E_smul, E_const hp, E_const hp, ← ha]
    rw [hL1] at h5
    nlinarith
  rw [h1]
  exact h2.trans (le_sqrt_of_sq_le h3)

/-- Two histories with the same `h` last symbols give close futures, uniformly in the length. -/
lemma fut_agree {ε : ℝ} {v : ℕ → ℝ} {p : Ker A} (hp : Good ε v p) (hε : 0 < ε)
    {h : ℕ} {S : ℝ} (hS : ∀ n, ∑ j ∈ range n, v (h + j) ^ 2 ≤ S)
    {x y : ℕ → A} (hxy : Agree h x y) (H m) {φ : List A → ℝ} (hφ : Unit01 φ) :
    fut p x H m φ - fut p y H m φ ≤ sqrt (exp (2 * S / ε ^ 2) - 1) := by
  refine (E_diff_le hp hε x y (H + m) (f := fun w => φ (w.drop H)) fun w => hφ _).trans ?_
  refine sqrt_le_sqrt (sub_le_sub_right ?_ 1)
  refine (ratio_moment hε hp 2 h (H + m) hxy).trans (exp_le_exp.2 ?_)
  have : ((2:ℕ):ℝ) ^ 2 * (∑ j ∈ range (H + m), v (h + j) ^ 2) / (2 * ε ^ 2)
      = 2 * (∑ j ∈ range (H + m), v (h + j) ^ 2) / ε ^ 2 := by
    push_cast; ring
  rw [this]
  exact div_le_div_of_nonneg_right (by linarith [hS (H + m)]) (sq_nonneg _)

/-- Coupling inequality for two laws on a finite set. -/
lemma coupling_le {U : Type*} [Fintype U] {P Q G H : U → ℝ} (hP : ∀ u, 0 ≤ P u)
    (hQ : ∀ u, 0 ≤ Q u) (sP : ∑ u, P u = 1) (sQ : ∑ u, Q u = 1) {e d : ℝ}
    (he : ∀ u, G u - H u ≤ e) (hd : ∀ u u', G u - H u' ≤ d) :
    ∑ u, P u * G u - ∑ u, Q u * H u ≤
      (∑ u, min (P u) (Q u)) * e + (1 - ∑ u, min (P u) (Q u)) * d := by
  set M : U → ℝ := fun u => min (P u) (Q u) with hM
  set s := ∑ u, M u with hs
  set a : U → ℝ := fun u => P u - M u with ha
  set b : U → ℝ := fun u => Q u - M u with hb
  have ha0 : ∀ u, 0 ≤ a u := fun u => sub_nonneg.2 (min_le_left _ _)
  have hb0 : ∀ u, 0 ≤ b u := fun u => sub_nonneg.2 (min_le_right _ _)
  have sa : ∑ u, a u = 1 - s := by simp only [ha]; rw [sum_sub_distrib, sP]
  have sb : ∑ u, b u = 1 - s := by simp only [hb]; rw [sum_sub_distrib, sQ]
  have split : ∑ u, P u * G u - ∑ u, Q u * H u =
      ∑ u, M u * (G u - H u) + (∑ u, a u * G u - ∑ u, b u * H u) := by
    rw [← sum_sub_distrib, ← sum_sub_distrib, ← sum_add_distrib]
    refine sum_congr rfl fun u _ => ?_
    simp only [ha, hb]; ring
  have part1 : ∑ u, M u * (G u - H u) ≤ s * e := by
    rw [hs, sum_mul]
    exact sum_le_sum fun u _ => mul_le_mul_of_nonneg_left (he u) (le_min (hP u) (hQ u))
  have part2 : ∑ u, a u * G u - ∑ u, b u * H u ≤ (1 - s) * d := by
    have hr : 0 ≤ 1 - s := sa ▸ sum_nonneg fun u _ => ha0 u
    rcases hr.lt_or_eq with hr | hr
    · have key : (1 - s) * (∑ u, a u * G u - ∑ u, b u * H u) ≤ (1 - s) * ((1 - s) * d) := by
        have l : (1 - s) * (∑ u, a u * G u - ∑ u, b u * H u) =
            ∑ u, ∑ u', a u * b u' * (G u - H u') := by
          have l1 : ∑ u, ∑ u', a u * b u' * (G u - H u') =
              (∑ u, a u * G u) * (∑ u', b u') - (∑ u, a u) * (∑ u', b u' * H u') := by
            rw [sum_mul_sum, sum_mul_sum, ← sum_sub_distrib]
            refine sum_congr rfl fun u _ => ?_
            rw [← sum_sub_distrib]
            refine sum_congr rfl fun u' _ => ?_
            ring
          rw [l1, sa, sb]; ring
        have r : (1 - s) * ((1 - s) * d) = ∑ u, ∑ u', a u * b u' * d := by
          have r1 : ∑ u, ∑ u', a u * b u' * d = (∑ u, a u) * (∑ u', b u') * d := by
            rw [sum_mul_sum, sum_mul]
            exact sum_congr rfl fun u _ => by rw [sum_mul]
          rw [r1, sa, sb]; ring
        rw [l, r]
        exact sum_le_sum fun u _ => sum_le_sum fun u' _ =>
          mul_le_mul_of_nonneg_left (hd u u') (mul_nonneg (ha0 u) (hb0 u'))
      exact le_of_mul_le_mul_left key hr
    · have za : ∀ u, a u = 0 := fun u =>
        (sum_eq_zero_iff_of_nonneg fun u _ => ha0 u).1 (by rw [sa, ← hr]) u (mem_univ _)
      have zb : ∀ u, b u = 0 := fun u =>
        (sum_eq_zero_iff_of_nonneg fun u _ => hb0 u).1 (by rw [sb, ← hr]) u (mem_univ _)
      simp [za, zb, ← hr]
  rw [split]
  exact add_le_add part1 part2

/-- **Lemma 2.** Any two histories: after `J` blocks of length `ℓ` they are almost forgotten. -/
lemma forget {ε : ℝ} {v : ℕ → ℝ} {p : Ker A} (hp : Good ε v p) (hε : 0 < ε)
    {ℓ : ℕ} {S S₀ : ℝ} (hS : ∀ n, ∑ j ∈ range n, v (ℓ + j) ^ 2 ≤ S)
    (hS₀ : ∀ n, ∑ j ∈ range n, v (0 + j) ^ 2 ≤ S₀)
    (J : ℕ) (x y : ℕ → A) (m : ℕ) {φ : List A → ℝ} (hφ : Unit01 φ) :
    fut p x (J * ℓ) m φ - fut p y (J * ℓ) m φ ≤
      sqrt (exp (2 * S / ε ^ 2) - 1) + (1 - 1 / (exp (2 * S₀ / ε ^ 2) + 1)) ^ J := by
  set e := sqrt (exp (2 * S / ε ^ 2) - 1) with he
  set c := 1 / (exp (2 * S₀ / ε ^ 2) + 1) with hc
  have hc1 : c ≤ 1 := by
    rw [hc, div_le_one (by positivity)]; linarith [exp_pos (2 * S₀ / ε ^ 2)]
  induction J generalizing p x y with
  | zero =>
    have h1 := (fut_mem hp hε x (0 * ℓ) m hφ).2
    have h2 := (fut_mem hp hε y (0 * ℓ) m hφ).1
    have h3 : 0 ≤ e := sqrt_nonneg _
    rw [pow_zero]; linarith
  | succ J ih =>
    have hl : (J + 1) * ℓ = ℓ + J * ℓ := by ring
    rw [hl, fut_block, fut_block, E_eq_sum, E_eq_sum]
    set P : (Fin ℓ → A) → ℝ := fun u => Pr p x (List.ofFn u) with hPd
    set Q : (Fin ℓ → A) → ℝ := fun u => Pr p y (List.ofFn u) with hQd
    have hP : ∀ u, 0 < P u := fun u => Pr_pos (hp.pos' hε) x _
    have hQ : ∀ u, 0 < Q u := fun u => Pr_pos (hp.pos' hε) y _
    have sP : ∑ u, P u = 1 := by
      have := E_eq_sum p x ℓ (fun _ => (1:ℝ)); rw [E_const hp] at this; simpa using this.symm
    have sQ : ∑ u, Q u = 1 := by
      have := E_eq_sum p y ℓ (fun _ => (1:ℝ)); rw [E_const hp] at this; simpa using this.symm
    have hM : ∑ u, Q u * (P u / Q u) ^ 2 ≤ exp (2 * S₀ / ε ^ 2) := by
      have := E_eq_sum p y ℓ (fun w => (Pr p x w / Pr p y w) ^ 2)
      rw [hPd, hQd, ← this]
      refine (ratio_moment hε hp 2 0 ℓ (agree_zero x y)).trans (exp_le_exp.2 ?_)
      have e2 : ((2:ℕ):ℝ) ^ 2 * (∑ j ∈ range ℓ, v (0 + j) ^ 2) / (2 * ε ^ 2)
          = 2 * (∑ j ∈ range ℓ, v (0 + j) ^ 2) / ε ^ 2 := by
        push_cast; ring
      rw [e2]
      exact div_le_div_of_nonneg_right (by linarith [hS₀ ℓ]) (sq_nonneg _)
    have hov := overlap_ge hP hQ sP hM
    rw [← hc] at hov
    have hsle : ∑ u, min (P u) (Q u) ≤ 1 :=
      sP ▸ sum_le_sum fun u _ => min_le_left _ _
    have key := coupling_le (P := P) (Q := Q)
      (G := fun u => fut (shift p ℓ) (push (List.ofFn u) x) (J * ℓ) m φ)
      (H := fun u => fut (shift p ℓ) (push (List.ofFn u) y) (J * ℓ) m φ)
      (fun u => (hP u).le) (fun u => (hQ u).le) sP sQ (e := e) (d := e + (1 - c) ^ J)
      (fun u => by
        refine fut_agree (hp.shift ℓ) hε hS ?_ _ _ hφ
        have := (agree_zero x y).push (List.ofFn u)
        simpa using this)
      (fun u u' => ih (hp.shift ℓ) _ _)
    refine key.trans ?_
    set s := ∑ u, min (P u) (Q u) with hs
    have h1 : (1 - s) * (1 - c) ^ J ≤ (1 - c) * (1 - c) ^ J :=
      mul_le_mul_of_nonneg_right (by linarith) (pow_nonneg (by linarith) _)
    rw [pow_succ']
    nlinarith

end AR
