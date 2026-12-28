import AR.Param
import AR.Main
import AR.Words

/-!
# The hierarchical chain: the kernel behind the weights of `AR.Hier`, and Theorem C
-/

noncomputable section

namespace AR

open Finset Real Polynomial

variable (B K : ℕ) (β : ℝ)

/-- Length of a block of level `k`. -/
def Nk (k : ℕ) : ℕ := K * (2 * B) ^ k

/-- Mean of the sensor symbols of the level-`(j+1)` block containing time `t`. -/
def Am (j t : ℕ) (x : ℕ → Bool) : ℝ :=
  (∑ i ∈ range (B * Nk B K j), sg (x (t - 1 - (t - t % Nk B K (j + 1) + i)))) / (B * Nk B K j : ℕ)

/-- Contribution of level `j` to the field at time `t`: only followers receive one. -/
def term (j t : ℕ) (x : ℕ → Bool) : ℝ :=
  if B * Nk B K j ≤ t % Nk B K (j + 1) then
    muc B K β j * psi (tau B β (j + 1)) (Am B K j t x)
  else 0

/-- The field at time `t` after the history `x`. -/
def Xf (t : ℕ) (x : ℕ → Bool) : ℝ := ∑ j ∈ range (t + 1), term B K β j t x

/-- The hierarchical kernel. -/
def hker : Ker Bool := fun t x a => (1 + sg a * Xf B K β t x) / 2

/-- Sum of the symbols of a word. -/
def Sg (w : List Bool) : ℝ := (w.map sg).sum

/-- The word of a configuration, oldest symbol first. -/
def flat : ∀ k, Cfg B K k → List Bool
  | 0 => fun c => List.ofFn c
  | k + 1 => fun c =>
    (List.ofFn fun i => flat k (c.1 i)).flatten ++ (List.ofFn fun i => flat k (c.2 i)).flatten

variable {B K β}

lemma Nk_succ (k : ℕ) : Nk B K (k + 1) = B * Nk B K k + B * Nk B K k := by
  unfold Nk; rw [pow_succ]; ring

lemma Sg_append (u v : List Bool) : Sg (u ++ v) = Sg u + Sg v := by
  simp [Sg]

lemma Sg_eq (w : List Bool) : Sg w = ∑ i ∈ range w.length, sg (w.getD i false) := by
  induction w with
  | nil => simp [Sg]
  | cons a w ih =>
    rw [List.length_cons, sum_range_succ']
    simp only [List.getD_cons_succ, List.getD_cons_zero]
    rw [← ih]
    simp [Sg, add_comm]

lemma len_flatten {m L : ℕ} (g : Fin m → List Bool) (h : ∀ i, (g i).length = L) :
    (List.ofFn g).flatten.length = m * L := by
  rw [List.length_flatten, List.map_ofFn, List.sum_ofFn]
  simp [h]

lemma Sg_flatten {m : ℕ} (g : Fin m → List Bool) : Sg (List.ofFn g).flatten = ∑ i, Sg (g i) := by
  unfold Sg
  rw [List.map_flatten, List.sum_flatten, List.map_ofFn, List.map_ofFn, List.sum_ofFn]
  rfl

lemma flat_length : ∀ k (c : Cfg B K k), (flat B K k c).length = Nk B K k := by
  intro k
  induction k with
  | zero =>
    intro c
    have key : ∀ d : Fin K → Bool, (List.ofFn d).length = Nk B K 0 := by
      intro d; simp [Nk]
    exact key c
  | succ k ih =>
    intro c
    change ((List.ofFn fun i => flat B K k (c.1 i)).flatten
      ++ (List.ofFn fun i => flat B K k (c.2 i)).flatten).length = _
    rw [List.length_append, len_flatten _ (fun i => ih _), len_flatten _ (fun i => ih _), Nk_succ]

lemma flat_Sg (hB : 0 < B) (hK : 0 < K) :
    ∀ k (c : Cfg B K k), Sg (flat B K k c) = Nk B K k * Mm B K k c := by
  have K0 : (K:ℝ) ≠ 0 := by exact_mod_cast hK.ne'
  have B0 : (B:ℝ) ≠ 0 := by exact_mod_cast hB.ne'
  intro k
  induction k with
  | zero =>
    intro c
    have key : ∀ d : Fin K → Bool,
        (List.map sg (List.ofFn d)).sum = (Nk B K 0 : ℝ) * (sumT sg K d / K) := by
      intro d
      rw [List.map_ofFn, List.sum_ofFn]
      simp only [Nk, pow_zero, mul_one, sumT, Function.comp]
      field_simp
    exact key c
  | succ k ih =>
    intro c
    change Sg ((List.ofFn fun i => flat B K k (c.1 i)).flatten
      ++ (List.ofFn fun i => flat B K k (c.2 i)).flatten) = _
    rw [Sg_append, Sg_flatten, Sg_flatten, Mm_succ, Nk_succ]
    simp only [ih, ← mul_sum, sumT]
    push_cast
    field_simp
    ring

/-- A block on which the kernel does not look at the block itself. -/
lemma block_const (p : Ker Bool) (x : ℕ → Bool) (n : ℕ) (q : Bool → ℝ)
    (h : ∀ i < n, ∀ u : List Bool, u.length = i → ∀ a, p i (push u x) a = q a)
    (F : List Bool → ℝ) :
    E p x n F = ∑ c : Fin n → Bool, (∏ i, q (c i)) * F (List.ofFn c) := by
  induction n generalizing p x F with
  | zero => simp [E]
  | succ n ih =>
    simp only [E]
    rw [← (Fin.consEquiv fun _ => Bool).sum_comp, Fintype.sum_prod_type]
    refine sum_congr rfl fun a _ => ?_
    have h0 : p 0 x a = q a := h 0 (by omega) [] rfl a
    rw [h0, ih (shift p 1) (cons a x), mul_sum]
    · refine sum_congr rfl fun c _ => ?_
      simp [Fin.consEquiv, Fin.prod_univ_succ, List.ofFn_succ, mul_assoc]
    · intro i hi u hu b
      exact h (i + 1) (by omega) (a :: u) (by simp [hu]) b

/-- Consecutive blocks of equal length with the same weights. -/
lemma block_concat {V : Type*} [Fintype V] (p : Ker Bool) (L : ℕ) (φ : V → List Bool)
    (hφ : ∀ v, (φ v).length = L) (ω : V → ℝ) :
    ∀ (m b : ℕ) (x : ℕ → Bool),
      (∀ i < m, ∀ u : List Bool, u.length = i * L → ∀ G : List Bool → ℝ,
        E (shift p (b + i * L)) (push u x) L G = ∑ v, ω v * G (φ v)) →
      ∀ F : List Bool → ℝ, E (shift p b) x (m * L) F =
        ∑ s : Fin m → V, (∏ i, ω (s i)) * F (List.ofFn fun i => φ (s i)).flatten := by
  intro m
  induction m with
  | zero => intro b x _ F; simp [E]
  | succ m ih =>
    intro b x h F
    have e : (m + 1) * L = L + m * L := by ring
    rw [e, E_block, shift_shift]
    have inner : ∀ u : List Bool, u.length = L →
        E (shift p (L + b)) (push u x) (m * L) (fun w => F (u ++ w))
          = ∑ s : Fin m → V, (∏ i, ω (s i)) * F (u ++ (List.ofFn fun i => φ (s i)).flatten) := by
      intro u hu
      refine ih (L + b) (push u x) (fun i hi u' hu' G => ?_) _
      have len : (u ++ u').length = (i + 1) * L := by
        rw [List.length_append, hu, hu']; ring
      have := h (i + 1) (by omega) (u ++ u') len G
      have e2 : b + (i + 1) * L = L + b + i * L := by ring
      rw [e2, push_append] at this
      exact this
    rw [E_congr _ _ _ inner]
    have first := h 0 (by omega) [] (by simp)
    rw [zero_mul, add_zero] at first
    rw [show push ([] : List Bool) x = x from rfl] at first
    rw [first]
    rw [← (Fin.consEquiv fun _ => V).sum_comp, Fintype.sum_prod_type]
    refine sum_congr rfl fun v _ => ?_
    rw [mul_sum]
    refine sum_congr rfl fun s _ => ?_
    simp [Fin.consEquiv, Fin.prod_univ_succ, List.ofFn_succ, mul_assoc]

lemma lt_Nk (hB : 0 < B) (hK : 0 < K) (j : ℕ) : j < B * Nk B K j := by
  have a : j < 2 ^ j := Nat.lt_two_pow_self
  have b : 2 ^ j ≤ (2 * B) ^ j := Nat.pow_le_pow_left (by omega) j
  have c : (2 * B) ^ j ≤ K * (2 * B) ^ j := Nat.le_mul_of_pos_left _ hK
  have d : Nk B K j ≤ B * Nk B K j := Nat.le_mul_of_pos_left _ hB
  unfold Nk at d ⊢
  omega

lemma Nk_pos (hB : 0 < B) (hK : 0 < K) (j : ℕ) : 0 < Nk B K j :=
  Nat.mul_pos hK (pow_pos (by omega) j)

lemma Nk_dvd {i j : ℕ} (h : i ≤ j) : Nk B K i ∣ Nk B K j :=
  mul_dvd_mul_left K (pow_dvd_pow _ h)

lemma Nk_mono (hB : 0 < B) {i j : ℕ} (h : i ≤ j) : Nk B K i ≤ Nk B K j :=
  Nat.mul_le_mul_left K (Nat.pow_le_pow_right (by omega) h)

lemma Xf_eq (hB : 0 < B) (hK : 0 < K) {t M : ℕ} (h : t < M) (x : ℕ → Bool) :
    Xf B K β t x = ∑ j ∈ range M, term B K β j t x := by
  refine sum_subset (range_subset_range.2 h) fun j _ hj => ?_
  rw [mem_range] at hj
  refine ite_eq_right fun c => ?_
  have a := lt_Nk hB hK j
  have b := Nat.mod_le t (Nk B K (j + 1))
  omega

/-- **The chain realises the weights.** -/
lemma chain_eq (hB : 0 < B) (hK : 0 < K) (M : ℕ) :
    ∀ (k b : ℕ) (x : ℕ → Bool) (h : ℝ), Nk B K k ∣ b → b + Nk B K k ≤ M →
      (∀ i < Nk B K k, ∀ u : List Bool, u.length = i →
        ∑ j ∈ Ico k M, term B K β j (b + i) (push u x) = h) →
      ∀ F : List Bool → ℝ, E (shift (hker B K β) b) x (Nk B K k) F
        = ∑ c : Cfg B K k, (Wt B K β k c).eval h * F (flat B K k c) := by
  intro k
  induction k with
  | zero =>
    intro b x h _ hM hf F
    have N0 : Nk B K 0 = K := by simp [Nk]
    rw [N0] at hM hf ⊢
    rw [block_const (shift (hker B K β) b) x K (fun a => (coinW a).eval h) _ F]
    · refine sum_congr rfl fun c _ => ?_
      change _ = (iidW coinW K c).eval h * F (List.ofFn c)
      unfold iidW
      rw [eval_prod]
    · intro i hi u hu a
      change (1 + sg a * Xf B K β (i + b) (push u x)) / 2 = _
      have e : Xf B K β (i + b) (push u x) = h := by
        rw [Xf_eq hB hK (show i + b < M by omega), range_eq_Ico, add_comm i b]
        exact hf i hi u hu
      rw [e]
      simp [coinW]; ring
  | succ k ih =>
    intro b x h hb hM hf F
    set L := Nk B K k with hL
    have L0 : 0 < L := Nk_pos hB hK k
    have N1 : Nk B K (k + 1) = B * L + B * L := Nk_succ k
    have kM : k < M := by
      have a := lt_Nk hB hK k
      have e : k < Nk B K (k + 1) := by rw [N1, ← hL] at *; omega
      omega
    have Lb : L ∣ b := (Nk_dvd (Nat.le_succ k)).trans hb
    have blt : ∀ i < B, ∀ i' < L, i * L + i' < B * L := by
      intro i hi i' hi'
      have : (i + 1) * L ≤ B * L := Nat.mul_le_mul_right L hi
      rw [add_mul, one_mul] at this
      omega
    have modb : ∀ n < Nk B K (k + 1), (b + n) % Nk B K (k + 1) = n := by
      intro n hn
      obtain ⟨d, hd⟩ := hb
      rw [hd, Nat.mul_add_mod, Nat.mod_eq_of_lt hn]
    have split : ∀ (t : ℕ) (y : ℕ → Bool), ∑ j ∈ Ico k M, term B K β j t y
        = term B K β k t y + ∑ j ∈ Ico (k + 1) M, term B K β j t y :=
      fun t y => sum_eq_sum_Ico_succ_bot kM _
    -- the sensors
    have sens : ∀ G : List Bool → ℝ, E (shift (hker B K β) b) x (B * L) G
        = ∑ s : Fin B → Cfg B K k, (∏ i, (Wt B K β k (s i)).eval h)
            * G (List.ofFn fun i => flat B K k (s i)).flatten := by
      refine block_concat (hker B K β) L (flat B K k) (flat_length k)
        (fun c => (Wt B K β k c).eval h) B b x fun i hi u hu G => ?_
      have iB : (i + 1) * L ≤ B * L := Nat.mul_le_mul_right L hi
      rw [add_mul, one_mul] at iB
      refine ih (b + i * L) (push u x) h (dvd_add Lb (dvd_mul_left L i)) (by omega)
        (fun i' hi' u' hu' => ?_) G
      have lt := blt i hi i' hi'
      have len : (u ++ u').length = i * L + i' := by rw [List.length_append, hu, hu']
      have m := modb (i * L + i') (by omega)
      rw [split, ← push_append, add_assoc]
      have z : term B K β k (b + (i * L + i')) (push (u ++ u') x) = 0 := by
        refine ite_eq_right fun c => ?_
        rw [m, ← hL] at c
        omega
      rw [z, zero_add]
      exact hf _ (by omega) _ len
    -- the followers
    have foll : ∀ s : Fin B → Cfg B K k, ∀ G : List Bool → ℝ,
        E (shift (hker B K β) (B * L + b)) (push (List.ofFn fun i => flat B K k (s i)).flatten x)
          (B * L) G
        = ∑ f : Fin B → Cfg B K k, (∏ i, (Wt B K β k (f i)).eval (h + dlt B K β k s))
            * G (List.ofFn fun i => flat B K k (f i)).flatten := by
      intro s
      set v := (List.ofFn fun i => flat B K k (s i)).flatten with hv
      have vlen : v.length = B * L := len_flatten _ fun i => flat_length k _
      refine block_concat (hker B K β) L (flat B K k) (flat_length k)
        (fun c => (Wt B K β k c).eval (h + dlt B K β k s)) B (B * L + b) (push v x)
        fun i hi u hu G => ?_
      have iB : (i + 1) * L ≤ B * L := Nat.mul_le_mul_right L hi
      rw [add_mul, one_mul] at iB
      refine ih (B * L + b + i * L) (push u (push v x)) _
        (dvd_add (dvd_add (dvd_mul_left L B) Lb) (dvd_mul_left L i)) (by omega)
        (fun i' hi' u' hu' => ?_) G
      have lt := blt i hi i' hi'
      set n := B * L + (i * L + i') with hn
      have et : B * L + b + i * L + i' = b + n := by omega
      have len : (v ++ (u ++ u')).length = n := by
        rw [List.length_append, List.length_append, vlen, hu, hu']
      have m := modb n (by omega)
      have ep : push u' (push u (push v x)) = push (v ++ (u ++ u')) x := by
        rw [push_append, push_append]
      rw [split, et, ep, add_comm h]
      congr 1
      swap
      · exact hf _ (by omega) _ len
      have am : Am B K k (b + n) (push (v ++ (u ++ u')) x) = sumT (Mm B K k) B s / B := by
        unfold Am
        rw [m, ← hL]
        have e1 : ∑ j ∈ range (B * L), sg (push (v ++ (u ++ u')) x (b + n - 1 - (b + n - n + j)))
            = Sg v := by
          rw [Sg_eq, vlen]
          refine sum_congr rfl fun j hj => ?_
          rw [mem_range] at hj
          have r : b + n - 1 - (b + n - n + j) < (v ++ (u ++ u')).length := by
            rw [len]; omega
          rw [push_lt _ _ _ r, len]
          have e : n - 1 - (b + n - 1 - (b + n - n + j)) = j := by omega
          rw [e, List.getD_append _ _ _ _ (by omega)]
        rw [e1, hv, Sg_flatten]
        simp only [flat_Sg hB hK, ← mul_sum, ← hL, sumT]
        have L' : (L:ℝ) ≠ 0 := by exact_mod_cast L0.ne'
        have B' : (B:ℝ) ≠ 0 := by exact_mod_cast hB.ne'
        push_cast
        field_simp
      unfold term dlt
      rw [m, ← hL, ite_eq_left (show B * L ≤ n by omega), am]
    rw [N1, E_block, shift_shift, sens]
    change _ = ∑ c : (Fin B → Cfg B K k) × (Fin B → Cfg B K k),
      (Wt B K β (k + 1) c).eval h * F ((List.ofFn fun i => flat B K k (c.1 i)).flatten
        ++ (List.ofFn fun i => flat B K k (c.2 i)).flatten)
    rw [Fintype.sum_prod_type]
    refine sum_congr rfl fun s _ => ?_
    rw [foll s, mul_sum]
    refine sum_congr rfl fun f _ => ?_
    have ew : (Wt B K β (k + 1) (s, f)).eval h
        = (∏ i, (Wt B K β k (s i)).eval h) * ∏ i, (Wt B K β k (f i)).eval (h + dlt B K β k s) := by
      rw [Wt_succ]
      simp only
      rw [eval_mul, eval_comp, eval_add, eval_X, eval_C]
      unfold iidW
      rw [eval_prod, eval_prod]
    rw [ew]; ring

/-- Expectation over a whole block of level `n`, from any history. -/
lemma chain_top (hB : 0 < B) (hK : 0 < K) (n : ℕ) (x : ℕ → Bool) (F : List Bool → ℝ) :
    E (hker B K β) x (Nk B K n) F
      = ∑ c : Cfg B K n, (Wt B K β n c).eval 0 * F (flat B K n c) := by
  have NM : n ≤ Nk B K n := by
    have a := lt_Nk hB hK n
    have b : n < Nk B K (n + 1) := by rw [Nk_succ]; omega
    rcases n with _ | n
    · exact Nat.zero_le _
    · have c := lt_Nk hB hK n
      have d : B * Nk B K n ≤ Nk B K (n + 1) := by rw [Nk_succ]; omega
      omega
  have := chain_eq (β := β) hB hK (Nk B K n) n 0 x 0 (dvd_zero _) (by omega)
    (fun i hi u _ => sum_eq_zero fun j hj => ?_) F
  · rwa [shift_zero] at this
  rw [mem_Ico] at hj
  refine ite_eq_right fun c => ?_
  have a := Nk_mono (K := K) hB hj.1
  have d : Nk B K j ≤ B * Nk B K j := Nat.le_mul_of_pos_left _ hB
  have e := Nat.mod_le (0 + i) (Nk B K (j + 1))
  omega

end AR
