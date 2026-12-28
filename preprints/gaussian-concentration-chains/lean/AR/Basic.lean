import Mathlib

/-!
# Chains with complete connections on a finite alphabet

A history is a sequence `x : ℕ → A`, where `x 0` is the most recent symbol.
A kernel `p t x a` is the probability of the symbol `a` at time `t` after the history `x`.
`E p x n f` is the expectation of `f` over the next `n` symbols, listed oldest first.
-/

namespace AR

open Finset

variable {A : Type*}

/-- Append one symbol to a history. -/
def cons (a : A) (x : ℕ → A) : ℕ → A
  | 0 => a
  | n + 1 => x n

/-- Append a word (oldest symbol first) to a history. -/
def push : List A → (ℕ → A) → (ℕ → A)
  | [], x => x
  | a :: u, x => push u (cons a x)

abbrev Ker (A : Type*) := ℕ → (ℕ → A) → A → ℝ

/-- The kernel seen `k` steps later. -/
def shift (p : Ker A) (k : ℕ) : Ker A := fun t => p (t + k)

/-- The two histories have the same `h` most recent symbols. -/
def Agree (h : ℕ) (x y : ℕ → A) : Prop := ∀ i < h, x i = y i

lemma Agree.cons {h : ℕ} {x y : ℕ → A} (hxy : Agree h x y) (a : A) :
    Agree (h + 1) (AR.cons a x) (AR.cons a y) := by
  intro i hi
  cases i with
  | zero => rfl
  | succ i => exact hxy i (by omega)

lemma Agree.push {h : ℕ} {x y : ℕ → A} (hxy : Agree h x y) (u : List A) :
    Agree (h + u.length) (AR.push u x) (AR.push u y) := by
  induction u generalizing h x y with
  | nil => simpa [AR.push] using hxy
  | cons a u ih =>
    have := ih (hxy.cons a)
    simpa [AR.push, Nat.add_assoc, Nat.add_comm 1] using this

lemma agree_zero (x y : ℕ → A) : Agree 0 x y := fun i hi => by omega

variable [Fintype A]

/-- Kernels with floor `ε` and variation bounded by `v`. -/
structure Good (ε : ℝ) (v : ℕ → ℝ) (p : Ker A) : Prop where
  pos : ∀ t x a, ε ≤ p t x a
  sum : ∀ t x, ∑ a, p t x a = 1
  var : ∀ t k x y, Agree k x y → ∀ a, |p t x a - p t y a| ≤ v k

lemma Good.shift {ε : ℝ} {v : ℕ → ℝ} {p : Ker A} (hp : Good ε v p) (k : ℕ) :
    Good ε v (shift p k) :=
  ⟨fun t x a => hp.pos _ x a, fun t x => hp.sum _ x, fun t j x y h a => hp.var _ j x y h a⟩

/-- Expectation of `f` over the next `n` symbols. -/
def E : Ker A → (ℕ → A) → ℕ → (List A → ℝ) → ℝ
  | _, _, 0, f => f []
  | p, x, n + 1, f => ∑ a, p 0 x a * E (shift p 1) (cons a x) n (fun w => f (a :: w))

/-- Probability of the word `w`. -/
def Pr : Ker A → (ℕ → A) → List A → ℝ
  | _, _, [] => 1
  | p, x, a :: w => p 0 x a * Pr (shift p 1) (cons a x) w

lemma shift_zero (p : Ker A) : shift p 0 = p := by
  funext t; simp [shift]

lemma shift_shift (p : Ker A) (i j : ℕ) : shift (shift p i) j = shift p (j + i) := by
  funext t; simp [shift, Nat.add_assoc]

lemma E_const {ε : ℝ} {v : ℕ → ℝ} {p : Ker A} (hp : Good ε v p) (x n) (c : ℝ) :
    E p x n (fun _ => c) = c := by
  induction n generalizing p x with
  | zero => rfl
  | succ n ih =>
    simp only [E, ih (hp.shift 1)]
    rw [← Finset.sum_mul, hp.sum, one_mul]

lemma E_add (p : Ker A) (x n) (f g : List A → ℝ) :
    E p x n (fun w => f w + g w) = E p x n f + E p x n g := by
  induction n generalizing p x f g with
  | zero => rfl
  | succ n ih =>
    simp only [E]
    rw [← Finset.sum_add_distrib]
    refine Finset.sum_congr rfl fun a _ => ?_
    rw [ih, mul_add]

lemma E_smul (p : Ker A) (x n) (c : ℝ) (f : List A → ℝ) :
    E p x n (fun w => c * f w) = c * E p x n f := by
  induction n generalizing p x f with
  | zero => rfl
  | succ n ih =>
    simp only [E]
    rw [Finset.mul_sum]
    refine Finset.sum_congr rfl fun a _ => ?_
    rw [ih]; ring

lemma E_sub (p : Ker A) (x n) (f g : List A → ℝ) :
    E p x n (fun w => f w - g w) = E p x n f - E p x n g := by
  have h := E_add p x n f (fun w => (-1) * g w)
  rw [E_smul] at h
  simp only [neg_one_mul, ← sub_eq_add_neg] at h
  exact h

/-- Monotonicity, only words of length `n` matter. -/
lemma E_mono {p : Ker A} (hp : ∀ t x a, 0 ≤ p t x a) (x n) {f g : List A → ℝ}
    (h : ∀ w : List A, w.length = n → f w ≤ g w) : E p x n f ≤ E p x n g := by
  induction n generalizing p x f g with
  | zero => exact h [] rfl
  | succ n ih =>
    simp only [E]
    refine Finset.sum_le_sum fun a _ => mul_le_mul_of_nonneg_left ?_ (hp _ _ _)
    exact ih (p := shift p 1) (fun t x a => hp _ x a) _ fun w hw => h _ (by simp [hw])

lemma E_congr (p : Ker A) (x n) {f g : List A → ℝ}
    (h : ∀ w : List A, w.length = n → f w = g w) : E p x n f = E p x n g := by
  induction n generalizing p x f g with
  | zero => exact h [] rfl
  | succ n ih =>
    simp only [E]
    refine Finset.sum_congr rfl fun a _ => ?_
    rw [ih (shift p 1) _ (f := fun w => f (a :: w)) (g := fun w => g (a :: w))
      fun w hw => h _ (by simp [hw])]

lemma E_nonneg {p : Ker A} (hp : ∀ t x a, 0 ≤ p t x a) (x n) {f : List A → ℝ}
    (h : ∀ w : List A, w.length = n → 0 ≤ f w) : 0 ≤ E p x n f := by
  have := E_mono hp x n (f := fun _ => 0) (g := f) h
  have h0 : E p x n (fun _ => (0:ℝ)) = 0 := by
    have := E_smul p x n 0 (fun _ => (0:ℝ))
    simpa using this
  linarith

/-- Cutting the future into two consecutive blocks. -/
lemma E_block (p : Ker A) (x m n) (f : List A → ℝ) :
    E p x (m + n) f =
      E p x m (fun u => E (shift p m) (push u x) n (fun w => f (u ++ w))) := by
  induction m generalizing p x f with
  | zero => simp [E, push, shift_zero]
  | succ m ih =>
    rw [Nat.succ_add]
    simp only [E]
    refine Finset.sum_congr rfl fun a _ => ?_
    rw [ih]
    simp only [push, List.cons_append, shift_shift]

/-- `E` as a finite sum over words. -/
lemma E_eq_sum (p : Ker A) (x n) (f : List A → ℝ) :
    E p x n f = ∑ w : Fin n → A, Pr p x (List.ofFn w) * f (List.ofFn w) := by
  induction n generalizing p x f with
  | zero => simp [E, Pr]
  | succ n ih =>
    simp only [E]
    rw [← (Fin.consEquiv fun _ => A).sum_comp, Fintype.sum_prod_type]
    refine Finset.sum_congr rfl fun a _ => ?_
    rw [ih, Finset.mul_sum]
    refine Finset.sum_congr rfl fun w _ => ?_
    simp [Fin.consEquiv, List.ofFn_succ, Pr, mul_assoc]

lemma Pr_pos {p : Ker A} (hp : ∀ t x a, 0 < p t x a) (x) (w : List A) : 0 < Pr p x w := by
  induction w generalizing p x with
  | nil => simp [Pr]
  | cons a w ih => exact mul_pos (hp _ _ _) (ih (p := shift p 1) (fun t x a => hp _ x a) _)

/-- Change of history. -/
lemma E_change {p : Ker A} (hp : ∀ t x a, 0 < p t x a) (x y n) (f : List A → ℝ) :
    E p x n f = E p y n (fun w => Pr p x w / Pr p y w * f w) := by
  rw [E_eq_sum, E_eq_sum]
  refine Finset.sum_congr rfl fun w _ => ?_
  have := (Pr_pos hp y (List.ofFn w)).ne'
  field_simp

end AR
