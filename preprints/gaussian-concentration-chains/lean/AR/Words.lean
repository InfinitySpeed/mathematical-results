import AR.Main

/-!
# Binary autoregressive kernels on words

`p w` is the probability that the next symbol is `true` after the past `w` (oldest first).
`Ep p pre n F` is the expectation of `F` over the next `n` symbols after the past `pre`.
-/

noncomputable section

namespace AR

open Finset Real

/-- Probability of the symbol `a` after the past `w`. -/
def pr (p : List Bool → ℝ) (w : List Bool) : Bool → ℝ
  | true => p w
  | false => 1 - p w

/-- Expectation over the next `n` symbols. -/
def Ep (p : List Bool → ℝ) : List Bool → ℕ → (List Bool → ℝ) → ℝ
  | _, 0, F => F []
  | pre, n + 1, F =>
    p pre * Ep p (pre ++ [true]) n (fun w => F (true :: w))
      + (1 - p pre) * Ep p (pre ++ [false]) n (fun w => F (false :: w))

/-- Kernels with floor `ε` in which the symbol at distance `d` has influence at most
`c * d ^ (-α)`. -/
structure Cls (ε c α : ℝ) (p : List Bool → ℝ) : Prop where
  lo : ∀ w, ε ≤ p w
  hi : ∀ w, p w ≤ 1 - ε
  infl : ∀ w w' : List Bool, w.length = w'.length → ∀ i < w.length,
    (∀ j, j ≠ i → w[j]? = w'[j]?) → |p w - p w'| ≤ c * ((w.length - i : ℕ) : ℝ) ^ (-α)

variable {ε c α : ℝ} {p q : List Bool → ℝ}

lemma Ep_add (p : List Bool → ℝ) (pre n) (F G : List Bool → ℝ) :
    Ep p pre n (fun w => F w + G w) = Ep p pre n F + Ep p pre n G := by
  induction n generalizing pre F G with
  | zero => rfl
  | succ n ih => simp only [Ep, ih]; ring

lemma Ep_smul (p : List Bool → ℝ) (pre n) (a : ℝ) (F : List Bool → ℝ) :
    Ep p pre n (fun w => a * F w) = a * Ep p pre n F := by
  induction n generalizing pre F with
  | zero => rfl
  | succ n ih => simp only [Ep, ih]; ring

lemma Ep_const (p : List Bool → ℝ) (pre n) (a : ℝ) : Ep p pre n (fun _ => a) = a := by
  induction n generalizing pre with
  | zero => rfl
  | succ n ih => simp only [Ep, ih]; ring

lemma Ep_sum {ι : Type*} (p : List Bool → ℝ) (pre n) (s : Finset ι) (F : ι → List Bool → ℝ) :
    Ep p pre n (fun w => ∑ i ∈ s, F i w) = ∑ i ∈ s, Ep p pre n (F i) := by
  classical
  induction s using Finset.induction with
  | empty => simp [Ep_const]
  | insert a s h ih => simp only [sum_insert h, Ep_add, ih]

lemma Ep_mono (h : ∀ w, 0 ≤ p w) (h' : ∀ w, p w ≤ 1) (pre n) {F G : List Bool → ℝ}
    (le : ∀ w : List Bool, w.length = n → F w ≤ G w) : Ep p pre n F ≤ Ep p pre n G := by
  induction n generalizing pre F G with
  | zero => exact le [] rfl
  | succ n ih =>
    refine add_le_add (mul_le_mul_of_nonneg_left (ih _ fun w hw => le _ (by simp [hw])) (h _))
      (mul_le_mul_of_nonneg_left (ih _ fun w hw => le _ (by simp [hw])) ?_)
    linarith [h' pre]

lemma Ep_congr (pre n) {F G : List Bool → ℝ}
    (h : ∀ w : List Bool, w.length = n → F w = G w) : Ep p pre n F = Ep p pre n G := by
  induction n generalizing pre F G with
  | zero => exact h [] rfl
  | succ n ih =>
    simp only [Ep]
    rw [ih (pre ++ [true]) (fun w hw => h (true :: w) (by simp [hw])),
      ih (pre ++ [false]) (fun w hw => h (false :: w) (by simp [hw]))]

lemma Ep_nonneg (h : ∀ w, 0 ≤ p w) (h' : ∀ w, p w ≤ 1) (pre n) {F : List Bool → ℝ}
    (le : ∀ w : List Bool, w.length = n → 0 ≤ F w) : 0 ≤ Ep p pre n F := by
  have := Ep_mono h h' pre n le
  rwa [Ep_const] at this

lemma Ep_append (p : List Bool → ℝ) (pre m n) (F : List Bool → ℝ) :
    Ep p pre (m + n) F = Ep p pre m (fun u => Ep p (pre ++ u) n (fun v => F (u ++ v))) := by
  induction m generalizing pre F with
  | zero => simp [Ep]
  | succ m ih =>
    rw [Nat.succ_add]
    simp only [Ep, ih, List.append_assoc, List.cons_append, List.nil_append]

lemma Ep_comm (p q : List Bool → ℝ) (a b : List Bool) (m n : ℕ) (F : List Bool → List Bool → ℝ) :
    Ep p a m (fun u => Ep q b n (fun v => F u v))
      = Ep q b n (fun v => Ep p a m (fun u => F u v)) := by
  induction m generalizing a F with
  | zero => rfl
  | succ m ih =>
    simp only [Ep]
    rw [ih, ih, ← Ep_smul, ← Ep_smul, ← Ep_add]

/-- Change of kernel and past: Cauchy-Schwarz, one step at a time. -/
lemma Ep_change (hε : 0 < ε) (hp : ∀ w, ε ≤ p w) (hp' : ∀ w, p w ≤ 1 - ε)
    (hq : ∀ w, 0 ≤ q w) (hq' : ∀ w, q w ≤ 1) :
    ∀ (n : ℕ) (a b : List Bool) (δ : ℕ → ℝ),
      (∀ w : List Bool, w.length < n → |q (b ++ w) - p (a ++ w)| ≤ δ w.length) →
      ∀ F : List Bool → ℝ, (∀ w, 0 ≤ F w) →
        Ep q b n F ^ 2 ≤ exp (∑ i ∈ range n, 2 * δ i ^ 2 / ε) * Ep p a n (fun w => F w ^ 2) := by
  have p0 : ∀ w, 0 ≤ p w := fun w => hε.le.trans (hp w)
  have p1 : ∀ w, p w ≤ 1 := fun w => (hp' w).trans (by linarith)
  intro n
  induction n with
  | zero => intro a b δ _ F _; simp [Ep]
  | succ n ih =>
    intro a b δ h F F0
    set C := exp (∑ i ∈ range n, 2 * δ (i + 1) ^ 2 / ε) with hC
    have C0 : 0 ≤ C := (exp_pos _).le
    have next : ∀ s : Bool,
        Ep q (b ++ [s]) n (fun w => F (s :: w)) ^ 2
          ≤ C * Ep p (a ++ [s]) n (fun w => F (s :: w) ^ 2) := by
      intro s
      refine ih (a ++ [s]) (b ++ [s]) (fun i => δ (i + 1)) (fun w hw => ?_) _ (fun w => F0 _)
      have := h (s :: w) (by simp; omega)
      simpa using this
    set X := Ep q (b ++ [true]) n (fun w => F (true :: w)) with hX
    set Y := Ep q (b ++ [false]) n (fun w => F (false :: w)) with hY
    set U := Ep p (a ++ [true]) n (fun w => F (true :: w) ^ 2) with hU
    set V := Ep p (a ++ [false]) n (fun w => F (false :: w) ^ 2) with hV
    have U0 : 0 ≤ U := Ep_nonneg p0 p1 _ _ fun w _ => sq_nonneg _
    have V0 : 0 ≤ V := Ep_nonneg p0 p1 _ _ fun w _ => sq_nonneg _
    have X2 : X ^ 2 ≤ C * U := next true
    have Y2 : Y ^ 2 ≤ C * V := next false
    have d := h [] (by simp)
    simp only [List.append_nil, List.length_nil] at d
    set x := p a with hx
    set y := q b with hy
    have x0 : 0 < x := lt_of_lt_of_le hε (hp a)
    have x1 : 0 < 1 - x := by have := hp' a; linarith
    have chi : y ^ 2 / x + (1 - y) ^ 2 / (1 - x) ≤ exp (2 * δ 0 ^ 2 / ε) := by
      have e : y ^ 2 / x + (1 - y) ^ 2 / (1 - x)
          = 1 + (y - x) ^ 2 / x + (y - x) ^ 2 / (1 - x) := by
        have := x0.ne'; have := x1.ne'
        field_simp; ring
      have d2 : (y - x) ^ 2 ≤ δ 0 ^ 2 := by
        rw [← sq_abs]; exact pow_le_pow_left₀ (abs_nonneg _) d 2
      have a1 : (y - x) ^ 2 / x ≤ δ 0 ^ 2 / ε := div_le_div₀ (sq_nonneg _) d2 hε (hp a)
      have a2 : (y - x) ^ 2 / (1 - x) ≤ δ 0 ^ 2 / ε :=
        div_le_div₀ (sq_nonneg _) d2 hε (by have := hp' a; linarith)
      have := add_one_le_exp (2 * δ 0 ^ 2 / ε)
      have e2 : 2 * δ 0 ^ 2 / ε = δ 0 ^ 2 / ε + δ 0 ^ 2 / ε := by ring
      linarith
    have cs : (y * X + (1 - y) * Y) ^ 2
        ≤ (y ^ 2 / x + (1 - y) ^ 2 / (1 - x)) * (x * X ^ 2 + (1 - x) * Y ^ 2) := by
      have e : (y ^ 2 / x + (1 - y) ^ 2 / (1 - x)) * (x * X ^ 2 + (1 - x) * Y ^ 2)
          - (y * X + (1 - y) * Y) ^ 2
          = (y * (1 - x) * Y - (1 - y) * x * X) ^ 2 / (x * (1 - x)) := by
        have := x0.ne'; have := x1.ne'
        field_simp; ring
      have : 0 ≤ (y * (1 - x) * Y - (1 - y) * x * X) ^ 2 / (x * (1 - x)) :=
        div_nonneg (sq_nonneg _) (mul_pos x0 x1).le
      linarith
    have m : x * X ^ 2 + (1 - x) * Y ^ 2 ≤ C * (x * U + (1 - x) * V) := by
      have := add_le_add (mul_le_mul_of_nonneg_left X2 x0.le)
        (mul_le_mul_of_nonneg_left Y2 x1.le)
      refine this.trans (le_of_eq ?_); ring
    have tot : exp (∑ i ∈ range (n + 1), 2 * δ i ^ 2 / ε) = exp (2 * δ 0 ^ 2 / ε) * C := by
      rw [sum_range_succ', add_comm, exp_add]
    show (y * X + (1 - y) * Y) ^ 2 ≤ _ * (x * U + (1 - x) * V)
    rw [tot, mul_assoc]
    have W0 : 0 ≤ x * X ^ 2 + (1 - x) * Y ^ 2 :=
      add_nonneg (mul_nonneg x0.le (sq_nonneg _)) (mul_nonneg x1.le (sq_nonneg _))
    exact cs.trans (mul_le_mul chi m W0 (exp_pos _).le)

/-- Two words of the same length differ in value by at most the sum of the influences of the
positions where they differ. -/
lemma Cls.lip (h : Cls ε c α p) (w w' : List Bool) (e : w.length = w'.length) :
    |p w - p w'| ≤ ∑ i ∈ range w.length,
      if w[i]? = w'[i]? then 0 else c * ((w.length - i : ℕ) : ℝ) ^ (-α) := by
  classical
  set n := w.length with hn
  set H : ℕ → List Bool := fun i => w'.take i ++ w.drop i with hH
  have len : ∀ i ≤ n, (H i).length = n := by
    intro i hi
    simp only [hH, List.length_append, List.length_take, List.length_drop]
    omega
  have get : ∀ i ≤ n, ∀ j, (H i)[j]? = if j < i then w'[j]? else w[j]? := by
    intro i hi j
    have l : (w'.take i).length = i := by rw [List.length_take]; omega
    simp only [hH]
    split_ifs with c1
    · rw [List.getElem?_append_left (by omega), List.getElem?_take, ite_eq_left c1]
    · rw [List.getElem?_append_right (by omega), List.getElem?_drop, l]
      congr 1; omega
  have H0 : H 0 = w := by simp [hH]
  have Hn : H n = w' := by
    simp only [hH]
    rw [List.take_of_length_le (by omega), List.drop_of_length_le (by omega), List.append_nil]
  have tel : ∀ k ≤ n, |p w - p (H k)| ≤ ∑ i ∈ range k,
      if w[i]? = w'[i]? then 0 else c * ((n - i : ℕ) : ℝ) ^ (-α) := by
    intro k
    induction k with
    | zero => intro _; simp [H0]
    | succ k ih =>
      intro hk
      rw [sum_range_succ]
      refine (abs_sub_le _ (p (H k)) _).trans (add_le_add (ih (by omega)) ?_)
      split_ifs with same
      · have : H k = H (k + 1) := by
          apply List.ext_getElem?
          intro j
          rw [get k (by omega), get (k + 1) hk]
          rcases Nat.lt_trichotomy j k with l | l | l
          · rw [ite_eq_left l, ite_eq_left (by omega)]
          · subst l
            rw [ite_eq_right (lt_irrefl _), ite_eq_left (by omega), same]
          · rw [ite_eq_right (by omega), ite_eq_right (by omega)]
        rw [this, sub_self, abs_zero]
      · have := h.infl (H k) (H (k + 1)) (by rw [len k (by omega), len (k + 1) hk]) k
          (by rw [len k (by omega)]; omega) (fun j hj => by
            rw [get k (by omega), get (k + 1) hk]
            rcases Nat.lt_or_ge j k with l | l
            · rw [ite_eq_left l, ite_eq_left (by omega)]
            · rw [ite_eq_right (by omega), ite_eq_right (by omega)])
        rwa [len k (by omega)] at this
  have := tel n le_rfl
  rwa [Hn] at this

/-- The kernel on histories attached to `p`. -/
def wker (p : List Bool → ℝ) : Ker Bool := fun t x a => pr p (List.ofFn fun i : Fin t => x (t - 1 - i)) a

lemma ofFn_cons (a : Bool) (x : ℕ → Bool) (t : ℕ) :
    (List.ofFn fun i : Fin (t + 1) => cons a x (t + 1 - 1 - i))
      = (List.ofFn fun i : Fin t => x (t - 1 - i)) ++ [a] := by
  rw [List.ofFn_succ', List.concat_eq_append]
  congr 1
  · congr 1
    funext i
    have e : t + 1 - 1 - (Fin.castSucc i : ℕ) = (t - 1 - i) + 1 := by
      have := i.isLt
      simp only [Fin.val_castSucc]; omega
    rw [e]; rfl
  · simp [cons]

/-- `Ep` is the expectation of `AR.E` for the kernel on histories. -/
lemma E_wker (p : List Bool → ℝ) (t : ℕ) (x : ℕ → Bool) (n : ℕ) (F : List Bool → ℝ) :
    E (shift (wker p) t) x n F = Ep p (List.ofFn fun i : Fin t => x (t - 1 - i)) n F := by
  induction n generalizing t x F with
  | zero => rfl
  | succ n ih =>
    simp only [E, Ep, Fintype.sum_bool, shift_shift]
    rw [ih, ih]
    have k : ∀ a, shift (wker p) t 0 x a = pr p (List.ofFn fun i : Fin t => x (t - 1 - i)) a := by
      intro a; simp [shift, wker]
    rw [k, k, add_comm 1 t, ofFn_cons, ofFn_cons]
    rfl

lemma push_append (u v : List Bool) (x : ℕ → Bool) : push (u ++ v) x = push v (push u x) := by
  induction u generalizing x with
  | nil => rfl
  | cons a u ih => simp only [List.cons_append, push, ih]

lemma push_ge (w : List Bool) (x : ℕ → Bool) (r : ℕ) : push w x (w.length + r) = x r := by
  induction w generalizing x r with
  | nil => simp [push]
  | cons a w ih =>
    have e : (a :: w).length + r = w.length + (r + 1) := by simp only [List.length_cons]; omega
    rw [push, e, ih]
    rfl

lemma push_lt (w : List Bool) (x : ℕ → Bool) (r : ℕ) (h : r < w.length) :
    push w x r = w.getD (w.length - 1 - r) false := by
  induction w generalizing x r with
  | nil => simp at h
  | cons a w ih =>
    simp only [List.length_cons] at h ⊢
    rw [push]
    rcases Nat.lt_or_ge r w.length with h' | h'
    · rw [ih _ _ h']
      have e : w.length + 1 - 1 - r = (w.length - 1 - r) + 1 := by omega
      rw [e, List.getD_cons_succ]
    · have r' : r = w.length := by omega
      have := push_ge w (cons a x) 0
      rw [add_zero] at this
      have e : w.length + 1 - 1 - w.length = 0 := by omega
      rw [r', this, e, List.getD_cons_zero]
      rfl

lemma ofFn_push (w : List Bool) (x : ℕ → Bool) :
    (List.ofFn fun i : Fin w.length => push w x (w.length - 1 - i)) = w := by
  refine List.ext_getElem (by simp) fun i h1 h2 => ?_
  rw [List.getElem_ofFn, push_lt _ _ _ (by simp; omega)]
  have e : w.length - 1 - (w.length - 1 - i) = i := by omega
  simp only [e]
  rw [List.getD_eq_getElem _ _ h2]

/-- Variation constant of the class. -/
def Cv (c α : ℝ) : ℝ := c * (1 + 1 / (α - 1))

lemma Cv_nonneg (hc : 0 ≤ c) (hα : 1 < α) : 0 ≤ Cv c α := by
  have : 0 < α - 1 := by linarith
  unfold Cv; positivity

lemma Cls.variation (h : Cls ε c α p) (hc : 0 ≤ c) (hα : 1 < α) (k : ℕ) (w w' : List Bool)
    (e : w.length = w'.length) (same : ∀ i < w.length, w.length - i ≤ k → w[i]? = w'[i]?) :
    |p w - p w'| ≤ Cv c α * ((k : ℝ) + 1) ^ (-(α - 1)) := by
  set n := w.length with hn
  set f : ℕ → ℝ := fun d => c * ((k + d + 1 : ℕ) : ℝ) ^ (-α) with hf
  have f0 : ∀ d, 0 ≤ f d := fun d => mul_nonneg hc (rpow_nonneg (Nat.cast_nonneg _) _)
  have a : |p w - p w'| ≤ ∑ i ∈ range (n - k), c * ((n - i : ℕ) : ℝ) ^ (-α) := by
    refine (h.lip w w' e).trans ?_
    rw [← hn]
    have z : ∀ i ∈ range n, i ∉ range (n - k) →
        (if w[i]? = w'[i]? then 0 else c * ((n - i : ℕ) : ℝ) ^ (-α)) = 0 := by
      intro i hi hi'
      rw [mem_range] at hi hi'
      rw [ite_eq_left (same i hi (by omega))]
    rw [← sum_subset (range_subset_range.2 (Nat.sub_le n k)) z]
    refine sum_le_sum fun i _ => ?_
    split_ifs
    · exact mul_nonneg hc (rpow_nonneg (Nat.cast_nonneg _) _)
    · exact le_rfl
  have b : ∑ i ∈ range (n - k), c * ((n - i : ℕ) : ℝ) ^ (-α) = ∑ d ∈ range (n - k), f d := by
    rw [← sum_range_reflect f (n - k)]
    refine sum_congr rfl fun i hi => ?_
    rw [mem_range] at hi
    have : n - i = k + (n - k - 1 - i) + 1 := by omega
    simp only [hf, this]
  have hγ : 0 < (α - 1) / 2 := by linarith
  have t := tail_sum hγ k (n - k)
  have e1 : ∀ d : ℕ, c * (((k + d : ℕ) : ℝ) + 1) ^ (-(1 + 2 * ((α - 1) / 2))) = f d := by
    intro d
    have : -(1 + 2 * ((α - 1) / 2)) = -α := by ring
    rw [this]; simp only [hf]; push_cast; ring_nf
  have e2 : (1:ℝ) + 1 / (2 * ((α - 1) / 2)) = 1 + 1 / (α - 1) := by ring
  have e3 : -(2 * ((α - 1) / 2)) = -(α - 1) := by ring
  rw [e2, e3] at t
  refine a.trans (b.le.trans ?_)
  rw [sum_congr rfl fun d _ => (e1 d).symm, ← mul_sum]
  unfold Cv
  rw [mul_assoc]
  exact mul_le_mul_of_nonneg_left t hc

lemma Cls.good (h : Cls ε c α p) (hc : 0 ≤ c) (hα : 1 < α) :
    Good ε (fun k => Cv c α * ((k : ℝ) + 1) ^ (-(α - 1))) (wker p) := by
  refine ⟨fun t x a => ?_, fun t x => ?_, fun t k x y hxy a => ?_⟩
  · cases a
    · simp only [wker, pr]; linarith [h.hi (List.ofFn fun i : Fin t => x (t - 1 - i))]
    · exact h.lo _
  · simp only [wker, Fintype.sum_bool, pr]; ring
  · have key : |p (List.ofFn fun i : Fin t => x (t - 1 - i))
        - p (List.ofFn fun i : Fin t => y (t - 1 - i))|
        ≤ Cv c α * ((k : ℝ) + 1) ^ (-(α - 1)) := by
      refine h.variation hc hα k _ _ (by simp) fun i hi hd => ?_
      rw [List.length_ofFn] at hi hd
      rw [List.getElem?_eq_getElem (by simpa using hi), List.getElem?_eq_getElem (by simpa using hi)]
      simp only [List.getElem_ofFn]
      rw [hxy (t - 1 - i) (by omega)]
    cases a
    · simp only [wker, pr]
      rw [sub_sub_sub_cancel_left, abs_sub_comm]; exact key
    · exact key

end AR
