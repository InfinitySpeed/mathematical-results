import AR.Decoder
import AR.Corollaries
import Mathlib.MeasureTheory.Integral.Marginal
import Mathlib.Analysis.SpecialFunctions.Log.Base
import Mathlib.Analysis.SpecialFunctions.Pow.Asymptotics

/-!
# Exact sampling in `n ^ o(1)` rounds with `n` queries per round
-/

noncomputable section

namespace AR

open Finset Real MeasureTheory Filter
open scoped ENNReal

/-- The uniform law on `[0, 1]`. -/
def unif : Measure ℝ := volume.restrict (Set.Icc 0 1)

instance : IsProbabilityMeasure unif := ⟨by simp [unif]⟩

/-- `n + 1` rows of `n` uniform variables. -/
abbrev Om (n : ℕ) := Fin (n + 1) × Fin n → ℝ

def prob (n : ℕ) : Measure (Om n) := Measure.pi fun _ => unif

instance (n : ℕ) : IsProbabilityMeasure (prob n) := by unfold prob; infer_instance

/-- The variable in row `k`, position `j`. -/
def uni {n : ℕ} (ω : Om n) (k j : ℕ) : ℝ :=
  if h : k < n + 1 ∧ j < n then ω (⟨k, h.1⟩, ⟨j, h.2⟩) else 0

lemma measurable_uni (n k j : ℕ) : Measurable fun ω : Om n => uni ω k j := by
  unfold uni
  split_ifs
  · exact measurable_pi_apply _
  · exact measurable_const

lemma uni_update {n : ℕ} (ω : Om n) (c : Fin (n + 1) × Fin n) (t : ℝ) (k j : ℕ) :
    uni (Function.update ω c t) k j
      = if c.1.val = k ∧ c.2.val = j then t else uni ω k j := by
  unfold uni
  by_cases h : k < n + 1 ∧ j < n
  · rw [dite_eq_left h, dite_eq_left h, Function.update_apply]
    congr 1
    apply propext
    constructor
    · rintro rfl; exact ⟨rfl, rfl⟩
    · rintro ⟨a, b⟩
      exact Prod.ext (Fin.ext a.symm) (Fin.ext b.symm)
  · rw [dite_eq_right h, dite_eq_right h, ite_eq_right]
    rintro ⟨rfl, rfl⟩
    exact h ⟨c.1.isLt, c.2.isLt⟩

/-- Positions `a, ..., a + m - 1` of row `k`. -/
def coords (n k a m : ℕ) : Finset (Fin (n + 1) × Fin n) :=
  univ.filter fun c => c.1.val = k ∧ a ≤ c.2.val ∧ c.2.val < a + m

lemma mem_coords {n k a m : ℕ} {c : Fin (n + 1) × Fin n} :
    c ∈ coords n k a m ↔ c.1.val = k ∧ a ≤ c.2.val ∧ c.2.val < a + m := by
  simp [coords]

lemma coords_zero (n k a : ℕ) : coords n k a 0 = ∅ := by
  ext c; simp only [mem_coords, notMem_empty, iff_false]; omega

lemma uni_update_off {n k k' a m j : ℕ} (ω : Om n) {c : Fin (n + 1) × Fin n}
    (hc : c ∈ coords n k a m) (t : ℝ) (h : k' ≠ k ∨ j < a ∨ a + m ≤ j) :
    uni (Function.update ω c t) k' j = uni ω k' j := by
  rw [uni_update, ite_eq_right]
  rw [mem_coords] at hc
  omega

/-- A bound on every partial integral is a bound on the integral. -/
lemma of_marginal {n : ℕ} (f : Om n → ℝ≥0∞) (hf : Measurable f)
    (S : Finset (Fin (n + 1) × Fin n)) (δ : ℝ≥0∞)
    (h : ∀ x, (∫⋯∫⁻_S, f ∂(fun _ => unif)) x ≤ δ) : ∫⁻ ω, f ω ∂prob n ≤ δ := by
  have e : ∫⁻ ω, f ω ∂prob n = (∫⋯∫⁻_univ, f ∂(fun _ => unif)) (fun _ => 0) := by
    rw [lmarginal_univ]; rfl
  have u : (univ : Finset (Fin (n + 1) × Fin n)) = Sᶜ ∪ S := by
    rw [union_comm, union_compl]
  rw [e, u, lmarginal_union (fun _ => unif) f hf disjoint_compl_left]
  refine (lmarginal_mono (s := Sᶜ) (μ := fun _ => unif) (g := fun _ => δ) h _).trans
    (le_of_eq ?_)
  simp [lmarginal, lintegral_const]

lemma measurable_seqFrom {n : ℕ} (g : List Bool → ℝ) (k s m : ℕ) :
    ∀ (pre : List Bool) (F : Om n → List Bool → ℝ≥0∞), (∀ w, Measurable fun ω => F ω w) →
      Measurable fun ω : Om n => F ω (seqFrom g (fun j => uni ω k (s + j)) pre m) := by
  induction m with
  | zero => intro pre F hF; exact hF []
  | succ m ih =>
    intro pre F hF
    have e : (fun ω : Om n => F ω (seqFrom g (fun j => uni ω k (s + j)) pre (m + 1)))
        = fun ω => if uni ω k (s + pre.length) < g pre
          then F ω (true :: seqFrom g (fun j => uni ω k (s + j)) (pre ++ [true]) m)
          else F ω (false :: seqFrom g (fun j => uni ω k (s + j)) (pre ++ [false]) m) := by
      funext ω
      by_cases c : uni ω k (s + pre.length) < g pre
      · simp only [seqFrom, decide_eq_true c, ite_eq_left c]
      · simp only [seqFrom, decide_eq_false c, ite_eq_right c]
    rw [e]
    exact Measurable.ite (measurableSet_lt (measurable_uni _ _ _) measurable_const)
      (ih _ (fun ω w => F ω (true :: w)) fun w => hF _)
      (ih _ (fun ω w => F ω (false :: w)) fun w => hF _)

lemma unif_Iio {a : ℝ} (a0 : 0 ≤ a) (a1 : a ≤ 1) :
    unif (Set.Iio a) = ENNReal.ofReal a ∧ unif (Set.Iio a)ᶜ = ENNReal.ofReal (1 - a) := by
  have h : unif (Set.Iio a) = ENNReal.ofReal a := by
    rw [unif, Measure.restrict_apply measurableSet_Iio]
    have e : Set.Iio a ∩ Set.Icc 0 1 = Set.Ico 0 a := by
      ext x
      simp only [Set.mem_inter_iff, Set.mem_Iio, Set.mem_Icc, Set.mem_Ico]
      constructor
      · rintro ⟨h1, h2, _⟩; exact ⟨h2, h1⟩
      · rintro ⟨h1, h2⟩; exact ⟨h2, h1, (h2.trans_le a1).le⟩
    rw [e, Real.volume_Ico, sub_zero]
  refine ⟨h, ?_⟩
  rw [prob_compl_eq_one_sub measurableSet_Iio, h, ENNReal.ofReal_sub _ a0, ENNReal.ofReal_one]

/-- **The law of the decoding by thresholds** is the law of the autoregressive process. -/
lemma law {n : ℕ} (g : List Bool → ℝ) (g0 : ∀ w, 0 ≤ g w) (g1 : ∀ w, g w ≤ 1) (k s : ℕ)
    (hk : k < n + 1) (m : ℕ) : ∀ (pre : List Bool) (F : Om n → List Bool → ℝ),
    (∀ ω w, 0 ≤ F ω w) → (∀ w, Measurable fun ω => F ω w) →
    (∀ c ∈ coords n k (s + pre.length) m, ∀ (ω : Om n) (t : ℝ),
      F (Function.update ω c t) = F ω) →
    s + pre.length + m ≤ n → ∀ x : Om n,
      (∫⋯∫⁻_(coords n k (s + pre.length) m),
        (fun ω => ENNReal.ofReal (F ω (seqFrom g (fun j => uni ω k (s + j)) pre m)))
          ∂(fun _ => unif)) x = ENNReal.ofReal (Ep g pre m (F x)) := by
  induction m with
  | zero =>
    intro pre F _ _ _ _ x
    simp only [coords_zero, lmarginal_empty, seqFrom, Ep]
  | succ m ih =>
    intro pre F F0 Fm inv le x
    set a := s + pre.length with ha
    have an : a < n := by omega
    set c0 : Fin (n + 1) × Fin n := (⟨k, hk⟩, ⟨a, an⟩) with hc0
    have ins : coords n k a (m + 1) = insert c0 (coords n k (a + 1) m) := by
      ext c
      simp only [mem_insert, mem_coords, hc0, Prod.ext_iff, Fin.ext_iff]
      omega
    have nm : c0 ∉ coords n k (a + 1) m := by
      simp only [mem_coords, hc0]; omega
    have c0m : c0 ∈ coords n k a (m + 1) := by rw [ins]; exact mem_insert_self _ _
    have fm : Measurable fun ω : Om n => ENNReal.ofReal
        (F ω (seqFrom g (fun j => uni ω k (s + j)) pre (m + 1))) :=
      measurable_seqFrom g k s (m + 1) pre (fun ω w => ENNReal.ofReal (F ω w))
        fun w => (Fm w).ennreal_ofReal
    rw [ins, lmarginal_insert (μ := fun _ => unif) _ fm nm]
    set val : Bool → ℝ≥0∞ := fun b =>
      ENNReal.ofReal (Ep g (pre ++ [b]) m (fun w => F x (b :: w))) with hval
    have step : ∀ t : ℝ, (∫⋯∫⁻_(coords n k (a + 1) m),
          (fun ω => ENNReal.ofReal (F ω (seqFrom g (fun j => uni ω k (s + j)) pre (m + 1))))
            ∂(fun _ => unif)) (Function.update x c0 t)
        = if t < g pre then val true else val false := by
      intro t
      set b := decide (t < g pre) with hb
      have same : (∫⋯∫⁻_(coords n k (a + 1) m),
            (fun ω => ENNReal.ofReal (F ω (seqFrom g (fun j => uni ω k (s + j)) pre (m + 1))))
              ∂(fun _ => unif)) (Function.update x c0 t)
          = (∫⋯∫⁻_(coords n k (a + 1) m),
            (fun ω => ENNReal.ofReal
              (F ω (b :: seqFrom g (fun j => uni ω k (s + j)) (pre ++ [b]) m)))
              ∂(fun _ => unif)) (Function.update x c0 t) := by
        unfold lmarginal
        refine lintegral_congr fun y => ?_
        have u : uni (Function.updateFinset (Function.update x c0 t) (coords n k (a + 1) m) y)
            k (s + pre.length) = t := by
          rw [← ha]
          unfold uni
          rw [dite_eq_left ⟨hk, an⟩]
          change Function.updateFinset (Function.update x c0 t) _ y c0 = t
          rw [Function.updateFinset, dite_eq_right nm, Function.update_self]
        simp only [seqFrom, u, ← hb]
      rw [same]
      have e : a + 1 = s + (pre ++ [b]).length := by
        rw [List.length_append, List.length_singleton, ha, add_assoc]
      have inv' : ∀ c ∈ coords n k (s + (pre ++ [b]).length) m, ∀ (ω : Om n) (t : ℝ),
          (fun w => F (Function.update ω c t) (b :: w)) = fun w => F ω (b :: w) := by
        intro c hc ω t
        rw [← e] at hc
        rw [inv c (by rw [ins]; exact mem_insert_of_mem hc)]
      rw [e, ih (pre ++ [b]) (fun ω w => F ω (b :: w)) (fun ω w => F0 _ _) (fun w => Fm _) inv'
        (by rw [← e]; omega), inv c0 c0m]
      by_cases cd : t < g pre
      · rw [ite_eq_left cd, show b = true from decide_eq_true cd]
      · rw [ite_eq_right cd, show b = false from decide_eq_false cd]
    simp only [step]
    have split : ∫⁻ t, (if t < g pre then val true else val false) ∂unif
        = val true * ENNReal.ofReal (g pre) + val false * ENNReal.ofReal (1 - g pre) := by
      rw [← lintegral_add_compl _ (measurableSet_Iio (a := g pre))]
      obtain ⟨u1, u2⟩ := unif_Iio (g0 pre) (g1 pre)
      have e1 : Set.EqOn (fun t => if t < g pre then val true else val false)
          (fun _ => val true) (Set.Iio (g pre)) := fun t ht => ite_eq_left ht
      have e2 : Set.EqOn (fun t => if t < g pre then val true else val false)
          (fun _ => val false) (Set.Iio (g pre))ᶜ := fun t ht => ite_eq_right ht
      rw [setLIntegral_congr_fun measurableSet_Iio e1,
        setLIntegral_congr_fun measurableSet_Iio.compl e2, setLIntegral_const,
        setLIntegral_const, u1, u2]
    rw [split]
    have e0 : ∀ b, 0 ≤ Ep g (pre ++ [b]) m (fun w => F x (b :: w)) := fun b =>
      Ep_nonneg g0 g1 _ _ fun w _ => F0 _ _
    simp only [hval, Ep]
    rw [ENNReal.ofReal_add (mul_nonneg (g0 _) (e0 true))
      (mul_nonneg (by linarith [g1 pre]) (e0 false)), ENNReal.ofReal_mul (g0 _),
      ENNReal.ofReal_mul (by linarith [g1 pre] : 0 ≤ 1 - g pre), mul_comm (ENNReal.ofReal (g pre)),
      mul_comm (ENNReal.ofReal (1 - g pre))]

/-- The output of the thresholds on row `0` has exactly the law of the model. -/
theorem output_law {n : ℕ} (p : List Bool → ℝ) (p0 : ∀ w, 0 ≤ p w) (p1 : ∀ w, p w ≤ 1)
    (F : List Bool → ℝ) (F0 : ∀ w, 0 ≤ F w) :
    ∫⁻ ω, ENNReal.ofReal (F (seqFrom p (uni ω 0) [] n)) ∂prob n = ENNReal.ofReal (Ep p [] n F) := by
  have l := law (n := n) p p0 p1 0 0 (Nat.succ_pos n) n [] (fun _ => F) (fun _ => F0)
    (fun _ => measurable_const) (fun _ _ _ _ => rfl) (by simp)
  simp only [List.length_nil, add_zero, zero_add] at l
  have fm : Measurable fun ω : Om n => ENNReal.ofReal (F (seqFrom p (uni ω 0) [] n)) := by
    have := measurable_seqFrom (n := n) p 0 0 n [] (fun _ w => ENNReal.ofReal (F w))
      fun _ => measurable_const
    simpa only [zero_add] using this
  refine le_antisymm (of_marginal _ fm _ _ fun x => (l x).le) ?_
  have all : coords n 0 0 n ∪ (coords n 0 0 n)ᶜ = univ := union_compl _
  have e : ∫⁻ ω, ENNReal.ofReal (F (seqFrom p (uni ω 0) [] n)) ∂prob n
      = (∫⋯∫⁻_univ, (fun ω => ENNReal.ofReal (F (seqFrom p (uni ω 0) [] n)))
          ∂(fun _ : Fin (n + 1) × Fin n => unif)) (fun _ => 0) := by
    rw [lmarginal_univ]; rfl
  rw [e, ← all, union_comm, lmarginal_union (fun _ => unif) _ fm disjoint_compl_left]
  have c : (∫⋯∫⁻_(coords n 0 0 n), (fun ω => ENNReal.ofReal (F (seqFrom p (uni ω 0) [] n)))
      ∂(fun _ => unif)) = fun _ => ENNReal.ofReal (Ep p [] n F) := funext l
  rw [c]
  simp [lmarginal, lintegral_const]

/-! ### The size of the candidate sets -/

section

variable (f : List Bool → ℝ) (u th : ℕ → ℝ) (z : List Bool) (a : ℕ)

lemma length_of_mem_Gs : ∀ j, ∀ w ∈ Gs f u th z a j, w.length = j := by
  intro j
  induction j with
  | zero => intro w hw; simp only [Gs, mem_singleton] at hw; rw [hw]; rfl
  | succ j ih =>
    intro w hw
    simp only [Gs, mem_biUnion, mem_image] at hw
    obtain ⟨v, hv, b, _, rfl⟩ := hw
    rw [List.length_append, ih v hv]; rfl

lemma passes_of_mem_Gs : ∀ j, ∀ w ∈ Gs f u th z a j, Passes f u th z a w := by
  intro j
  induction j with
  | zero =>
    intro w hw
    simp only [Gs, mem_singleton] at hw
    rw [hw]; intro i hi; simp at hi
  | succ j ih =>
    intro w hw
    simp only [Gs, mem_biUnion, mem_image, mem_filter, mem_univ, true_and] at hw
    obtain ⟨v, hv, b, hb, rfl⟩ := hw
    have pv := ih v hv
    intro i hi
    rw [List.length_append, List.length_singleton] at hi
    rcases Nat.lt_succ_iff_lt_or_eq.1 hi with h | h
    · rw [List.take_append_of_le_length h.le, List.getD_eq_getElem?_getD,
        List.getElem?_append_left h, ← List.getD_eq_getElem?_getD]
      exact pv i h
    · rw [h, List.take_left' rfl, List.getD_eq_getElem?_getD,
        List.getElem?_append_right le_rfl, Nat.sub_self]
      exact hb

open Classical in
lemma card_Gs (j : ℕ) : (Gs f u th z a j).card
    = ∑ v : Fin j → Bool, if Passes f u th z a (List.ofFn v) then 1 else 0 := by
  have e : Gs f u th z a j
      = (univ.filter fun v : Fin j → Bool => Passes f u th z a (List.ofFn v)).image List.ofFn := by
    ext w
    simp only [mem_image, mem_filter, mem_univ, true_and]
    constructor
    · intro hw
      have l := length_of_mem_Gs f u th z a j w hw
      subst l
      refine ⟨w.get, ?_, List.ofFn_get w⟩
      rw [List.ofFn_get]; exact passes_of_mem_Gs f u th z a _ w hw
    · rintro ⟨v, hv, rfl⟩
      exact mem_Gs _ (List.length_ofFn) hv
  rw [e, card_image_of_injective _ List.ofFn_injective, card_filter]

lemma Gs_nonempty (th0 : ∀ j, 0 ≤ th j) : ∀ j, (Gs f u th z a j).Nonempty := by
  intro j
  induction j with
  | zero => exact ⟨[], by simp [Gs]⟩
  | succ j ih =>
    obtain ⟨w, hw⟩ := ih
    have : ∃ b, admits f u th z a w b := by
      by_cases c : u (a + w.length) < f (z.take a ++ w) + th w.length
      · exact ⟨true, c⟩
      · refine ⟨false, ?_⟩
        show f (z.take a ++ w) - th w.length ≤ u (a + w.length)
        linarith [not_lt.1 c, th0 w.length]
    obtain ⟨b, hb⟩ := this
    refine ⟨w ++ [b], ?_⟩
    simp only [Gs, mem_biUnion, mem_image, mem_filter, mem_univ, true_and]
    exact ⟨w, hw, b, hb, rfl⟩

open Classical in
lemma Gs_congr (u' : ℕ → ℝ) : ∀ j, (∀ i < j, u (a + i) = u' (a + i)) →
    Gs f u th z a j = Gs f u' th z a j := by
  intro j
  induction j with
  | zero => intro _; rfl
  | succ j ih =>
    intro h
    have e := ih fun i hi => h i (by omega)
    simp only [Gs, e]
    refine biUnion_congr rfl fun w hw => ?_
    have l := length_of_mem_Gs f u' th z a j w hw
    congr 1
    refine filter_congr fun b _ => ?_
    unfold admits
    rw [l, h j (Nat.lt_succ_self j)]

open Classical in
lemma card_Gs_succ (th0 : ∀ j, 0 ≤ th j) (j : ℕ) :
    (Gs f u th z a (j + 1)).card = (Gs f u th z a j).card
      + ∑ w ∈ Gs f u th z a j, if u (a + j) ∈
          Set.Ico (f (z.take a ++ w) - th j) (f (z.take a ++ w) + th j) then 1 else 0 := by
  have dj : (↑(Gs f u th z a j) : Set (List Bool)).PairwiseDisjoint
      (fun w => (univ.filter fun b => admits f u th z a w b).image fun b => w ++ [b]) := by
    intro v _ w _ ne
    rw [Function.onFun, disjoint_left]
    intro x hx hx'
    obtain ⟨b, _, rfl⟩ := mem_image.1 hx
    obtain ⟨c, _, e⟩ := mem_image.1 hx'
    exact ne (List.append_inj_left' e rfl).symm
  rw [Gs, card_biUnion dj, card_eq_sum_ones (Gs f u th z a j), ← sum_add_distrib]
  refine sum_congr rfl fun w hw => ?_
  have l := length_of_mem_Gs f u th z a j w hw
  rw [card_image_of_injective _ (fun b c e => by simpa using e), card_filter,
    Fintype.sum_bool]
  have t : admits f u th z a w true ↔ u (a + j) < f (z.take a ++ w) + th j := by
    unfold admits; rw [l]; rfl
  have fl : admits f u th z a w false ↔ f (z.take a ++ w) - th j ≤ u (a + j) := by
    unfold admits; rw [l]; rfl
  simp only [t, fl, Set.mem_Ico]
  have := th0 j
  by_cases c1 : u (a + j) < f (z.take a ++ w) + th j
  · by_cases c2 : f (z.take a ++ w) - th j ≤ u (a + j)
    · rw [ite_eq_left c1, ite_eq_left c2, ite_eq_left (And.intro c2 c1)]
    · rw [ite_eq_left c1, ite_eq_right c2, ite_eq_right (fun h => c2 h.1)]
  · have c2 : f (z.take a ++ w) - th j ≤ u (a + j) := by linarith [not_lt.1 c1]
    rw [ite_eq_right c1, ite_eq_left c2, ite_eq_right (fun h => c1 h.2)]

end

lemma pow_convex {N W : ℝ} (N0 : 0 < N) (W0 : 0 ≤ W) (WN : W ≤ N) (r : ℕ) :
    (N + W) ^ r ≤ N ^ r + (2 ^ r - 1) * N ^ r / N * W := by
  set x := W / N with hx
  have x0 : 0 ≤ x := div_nonneg W0 N0.le
  have x1 : x ≤ 1 := (div_le_one N0).2 WN
  have cv := (convexOn_pow (𝕜 := ℝ) r).2 (show (1:ℝ) ∈ Set.Ici 0 by simp)
    (show (2:ℝ) ∈ Set.Ici 0 by simp) (sub_nonneg.2 x1) x0 (by ring)
  simp only [smul_eq_mul, mul_one, one_pow] at cv
  have e : 1 - x + x * 2 = 1 + x := by ring
  rw [e] at cv
  have m := mul_le_mul_of_nonneg_left cv (pow_nonneg N0.le r)
  have l : N ^ r * (1 + x) ^ r = (N + W) ^ r := by
    rw [← mul_pow, mul_add, mul_one, hx, mul_div_cancel₀ _ N0.ne']
  have rr : N ^ r * (1 - x + x * 2 ^ r) = N ^ r + (2 ^ r - 1) * N ^ r / N * W := by
    rw [hx]; field_simp; ring
  rwa [l, rr] at m

lemma unif_Ico (a b : ℝ) : unif (Set.Ico a b) ≤ ENNReal.ofReal (b - a) := by
  rw [unif, ← Real.volume_Ico]
  exact Measure.restrict_apply_le _ _

lemma measurable_card_Gs {n : ℕ} (f : List Bool → ℝ) (th : ℕ → ℝ) (z : List Bool)
    (a k s j : ℕ) : Measurable fun ω : Om n =>
      (Gs f (fun i => uni ω k (s + i)) th z a j).card := by
  classical
  simp only [card_Gs]
  refine Finset.measurable_sum _ fun v _ => Measurable.ite ?_ measurable_const measurable_const
  have e : {ω : Om n | Passes f (fun i => uni ω k (s + i)) th z a (List.ofFn v)}
      = ⋂ i, ⋂ (_ : i < (List.ofFn v).length), {ω : Om n |
        admits f (fun i => uni ω k (s + i)) th z a ((List.ofFn v).take i)
          ((List.ofFn v).getD i false)} := by
    ext ω; simp only [Passes, Set.mem_setOf_eq, Set.mem_iInter]
  rw [e]
  refine MeasurableSet.iInter fun i => MeasurableSet.iInter fun _ => ?_
  unfold admits
  generalize (List.ofFn v).getD i false = b
  cases b
  · exact measurableSet_le measurable_const (measurable_uni _ _ _)
  · exact measurableSet_lt (measurable_uni _ _ _) measurable_const

/-- Moments of the number of candidates. -/
lemma moment {n : ℕ} (f : List Bool → ℝ) (th : ℕ → ℝ) (th0 : ∀ j, 0 ≤ th j) (z : List Bool)
    (a k s r : ℕ) (hk : k < n + 1) (len : ℕ) : s + a + len ≤ n → ∀ x : Om n,
    (∫⋯∫⁻_(coords n k (s + a) len),
      (fun ω => ((Gs f (fun i => uni ω k (s + i)) th z a len).card : ℝ≥0∞) ^ r)
        ∂(fun _ => unif)) x
      ≤ ∏ i ∈ range len, ENNReal.ofReal (1 + (2 ^ r - 1) * (2 * th i)) := by
  induction len with
  | zero => intro _ x; simp [coords_zero, Gs]
  | succ j ih =>
    intro le x
    have an : s + a + j < n := by omega
    set c0 : Fin (n + 1) × Fin n := (⟨k, hk⟩, ⟨s + a + j, an⟩) with hc0
    have ins : coords n k (s + a) (j + 1) = insert c0 (coords n k (s + a) j) := by
      ext c
      simp only [mem_insert, mem_coords, hc0, Prod.ext_iff, Fin.ext_iff]
      omega
    have nm : c0 ∉ coords n k (s + a) j := by simp only [mem_coords, hc0]; omega
    have fm : ∀ l, Measurable fun ω : Om n =>
        ((Gs f (fun i => uni ω k (s + i)) th z a l).card : ℝ≥0∞) ^ r := fun l =>
      ((measurable_from_nat (f := fun c : ℕ => (c : ℝ≥0∞))).comp
        (measurable_card_Gs f th z a k s l)).pow_const r
    set q := ENNReal.ofReal (1 + (2 ^ r - 1) * (2 * th j)) with hq
    have one : ∀ ω : Om n, ∫⁻ t, ((Gs f (fun i => uni (Function.update ω c0 t) k (s + i)) th z a
          (j + 1)).card : ℝ≥0∞) ^ r ∂unif
        ≤ q * ((Gs f (fun i => uni ω k (s + i)) th z a j).card : ℝ≥0∞) ^ r := by
      intro ω
      set u : ℕ → ℝ := fun i => uni ω k (s + i) with hu
      set G := Gs f u th z a j with hG
      set N : ℝ := (G.card : ℝ) with hN
      have N0 : 0 < N := by
        rw [hN]; exact_mod_cast card_pos.2 (Gs_nonempty f u th z a th0 j)
      set I : List Bool → Set ℝ := fun w =>
        Set.Ico (f (z.take a ++ w) - th j) (f (z.take a ++ w) + th j) with hI
      set κ := (2 ^ r - 1) * N ^ r / N with hκ
      have two : (1:ℝ) ≤ 2 ^ r := one_le_pow₀ one_le_two
      have κ0 : 0 ≤ κ := div_nonneg (mul_nonneg (by linarith) (pow_nonneg N0.le _)) N0.le
      have pt : ∀ t : ℝ, ((Gs f (fun i => uni (Function.update ω c0 t) k (s + i)) th z a
            (j + 1)).card : ℝ≥0∞) ^ r
          ≤ ENNReal.ofReal (N ^ r)
            + ENNReal.ofReal κ * ∑ w ∈ G, (I w).indicator (fun _ => (1:ℝ≥0∞)) t := by
        intro t
        set u' : ℕ → ℝ := fun i => uni (Function.update ω c0 t) k (s + i) with hu'
        have same : ∀ i < j, u' (a + i) = u (a + i) := by
          intro i hi
          simp only [hu', hu, uni_update, hc0]
          rw [ite_eq_right]; omega
        have last : u' (a + j) = t := by
          simp only [hu', uni_update, hc0]
          rw [ite_eq_left]; exact ⟨trivial, by omega⟩
        have eG : Gs f u' th z a j = G := Gs_congr f u' th z a u j same
        rw [card_Gs_succ f u' th z a th0, eG, last]
        set W := ∑ w ∈ G, if t ∈ I w then (1:ℕ) else 0 with hW
        have WG : W ≤ G.card := by
          rw [card_eq_sum_ones]
          exact sum_le_sum fun w _ => by split_ifs <;> omega
        have ind : (∑ w ∈ G, (I w).indicator (fun _ => (1:ℝ≥0∞)) t) = ENNReal.ofReal (W : ℝ) := by
          rw [ENNReal.ofReal_natCast, hW, Nat.cast_sum]
          refine sum_congr rfl fun w _ => ?_
          rw [Set.indicator_apply]
          split_ifs <;> simp
        rw [ind, ← ENNReal.ofReal_mul κ0, ← ENNReal.ofReal_add (pow_nonneg N0.le _)
          (mul_nonneg κ0 (Nat.cast_nonneg _)), ← ENNReal.ofReal_natCast,
          ← ENNReal.ofReal_pow (Nat.cast_nonneg _)]
        refine ENNReal.ofReal_le_ofReal ?_
        rw [Nat.cast_add]
        exact pow_convex N0 (Nat.cast_nonneg _) (by rw [hN]; exact_mod_cast WG) r
      refine (lintegral_mono pt).trans ?_
      have mI : ∀ w, Measurable ((I w).indicator fun _ => (1:ℝ≥0∞)) := fun w =>
        measurable_const.indicator measurableSet_Ico
      rw [lintegral_add_left measurable_const, lintegral_const, measure_univ, mul_one,
        lintegral_const_mul _ (Finset.measurable_sum _ fun w _ => mI w),
        lintegral_finsetSum _ fun w _ => mI w]
      have each : ∀ w ∈ G, ∫⁻ t, (I w).indicator (fun _ => (1:ℝ≥0∞)) t ∂unif
          ≤ ENNReal.ofReal (2 * th j) := by
        intro w _
        rw [lintegral_indicator_const measurableSet_Ico, one_mul]
        refine (unif_Ico _ _).trans (ENNReal.ofReal_le_ofReal (le_of_eq ?_))
        ring
      have s1 := sum_le_sum each
      rw [sum_const, nsmul_eq_mul, ← ENNReal.ofReal_natCast, ← hN,
        ← ENNReal.ofReal_mul N0.le] at s1
      refine (add_le_add_right (mul_le_mul_right s1 _) _).trans (le_of_eq ?_)
      have th2 : 0 ≤ 2 * th j := mul_nonneg zero_le_two (th0 j)
      have q0 : 0 ≤ 1 + (2 ^ r - 1) * (2 * th j) :=
        add_nonneg zero_le_one (mul_nonneg (by linarith) th2)
      have cast : ((G.card : ℝ≥0∞)) ^ r = ENNReal.ofReal (N ^ r) := by
        rw [ENNReal.ofReal_pow N0.le, hN, ENNReal.ofReal_natCast]
      rw [← ENNReal.ofReal_mul κ0, ← ENNReal.ofReal_add (pow_nonneg N0.le _)
        (mul_nonneg κ0 (mul_nonneg N0.le th2)), cast, hq, ← ENNReal.ofReal_mul q0]
      congr 1
      rw [hκ]; field_simp
    rw [ins, lmarginal_insert' (μ := fun _ => unif) _ (fm (j + 1)) nm, prod_range_succ, mul_comm]
    refine (lmarginal_mono (s := coords n k (s + a) j) (μ := fun _ => unif)
      (g := fun ω => q * ((Gs f (fun i => uni ω k (s + i)) th z a j).card : ℝ≥0∞) ^ r) one x).trans ?_
    have pull : (∫⋯∫⁻_(coords n k (s + a) j),
          (fun ω => q * ((Gs f (fun i => uni ω k (s + i)) th z a j).card : ℝ≥0∞) ^ r)
            ∂(fun _ => unif)) x
        = q * (∫⋯∫⁻_(coords n k (s + a) j),
          (fun ω => ((Gs f (fun i => uni ω k (s + i)) th z a j).card : ℝ≥0∞) ^ r)
            ∂(fun _ => unif)) x := by
      unfold lmarginal
      exact lintegral_const_mul' _ _ ENNReal.ofReal_ne_top
    rw [pull]
    exact mul_le_mul_right (ih (by omega) x) _

/-! ### The two bad events -/

variable {ε c α : ℝ} {p : List Bool → ℝ}

/-- The synthetic past fails to predict. -/
lemma prob_pred {n : ℕ} (g : List Bool → ℝ) (g0 : ∀ w, 0 ≤ g w) (g1 : ∀ w, g w ≤ 1)
    (k s ℓ a j : ℕ) (hk : k + 1 < n + 1) (le : s + (a + j) ≤ n) (δ τ : ℝ)
    (bound : Ep g [] (a + j) (fun X => Ep (reset ℓ g) [] (a + j) (fun Z =>
      if τ < |g X - g (Z.take a ++ X.drop a)| then 1 else 0)) ≤ δ) :
    prob n {ω | τ < |g (seqFrom g (fun i => uni ω k (s + i)) [] (a + j))
        - g ((seqFrom (reset ℓ g) (fun i => uni ω (k + 1) (s + i)) [] (a + j)).take a
            ++ (seqFrom g (fun i => uni ω k (s + i)) [] (a + j)).drop a)|}
      ≤ ENNReal.ofReal δ := by
  set t := a + j with ht
  set q := reset ℓ g with hq
  have q0 : ∀ w, 0 ≤ q w := fun w => g0 _
  have q1 : ∀ w, q w ≤ 1 := fun w => g1 _
  set H : List Bool → List Bool → ℝ := fun X Z =>
    if τ < |g X - g (Z.take a ++ X.drop a)| then 1 else 0 with hH
  have H0 : ∀ X Z, 0 ≤ H X Z := fun X Z => by simp only [hH]; split_ifs <;> norm_num
  set X : Om n → List Bool := fun ω => seqFrom g (fun i => uni ω k (s + i)) [] t with hX
  set Z : Om n → List Bool := fun ω => seqFrom q (fun i => uni ω (k + 1) (s + i)) [] t with hZ
  set E : Set (Om n) := {ω | τ < |g (X ω) - g ((Z ω).take a ++ (X ω).drop a)|} with hE
  have ind : E.indicator 1 = fun ω => ENNReal.ofReal (H (X ω) (Z ω)) := by
    funext ω
    rw [Set.indicator_apply]
    by_cases cc : τ < |g (X ω) - g ((Z ω).take a ++ (X ω).drop a)|
    · rw [ite_eq_left (show ω ∈ E from cc)]
      simp only [hH, ite_eq_left cc, ENNReal.ofReal_one, Pi.one_apply]
    · rw [ite_eq_right (show ω ∉ E from cc)]
      simp only [hH, ite_eq_right cc, ENNReal.ofReal_zero]
  have mZ : ∀ x : List Bool, Measurable fun ω : Om n => ENNReal.ofReal (H x (Z ω)) := fun x =>
    measurable_seqFrom q (k + 1) s t [] (fun _ w => ENNReal.ofReal (H x w))
      fun _ => measurable_const
  have mf : Measurable fun ω : Om n => ENNReal.ofReal (H (X ω) (Z ω)) :=
    measurable_seqFrom g k s t [] (fun ω w => ENNReal.ofReal (H w (Z ω))) fun w => mZ w
  have mE : MeasurableSet E := by
    have : E = (fun ω => ENNReal.ofReal (H (X ω) (Z ω))) ⁻¹' {1} := by
      ext ω
      simp only [Set.mem_preimage, Set.mem_singleton_iff, ← congrFun ind ω, Set.indicator_apply,
        Pi.one_apply]
      split_ifs with cc <;> simp [cc]
    rw [this]; exact mf (measurableSet_singleton _)
  rw [← lintegral_indicator_one mE, ind]
  have dj : Disjoint (coords n k s t) (coords n (k + 1) s t) := by
    rw [disjoint_left]
    intro c h1 h2
    rw [mem_coords] at h1 h2
    omega
  refine of_marginal _ mf (coords n k s t ∪ coords n (k + 1) s t) _ fun x => ?_
  rw [lmarginal_union (fun _ => unif) _ mf dj]
  -- integrate the synthetic past first
  have inner : (∫⋯∫⁻_(coords n (k + 1) s t), (fun ω => ENNReal.ofReal (H (X ω) (Z ω)))
      ∂(fun _ => unif)) = fun x => ENNReal.ofReal (Ep q [] t (H (X x))) := by
    funext y
    have m1 : ∀ w, Measurable fun ω : Om n => H (X ω) w := by
      intro w
      have m2 : Measurable fun ω : Om n => ENNReal.ofReal (H (X ω) w) :=
        measurable_seqFrom g k s t [] (fun _ v => ENNReal.ofReal (H v w))
          fun _ => measurable_const
      have e : (fun ω : Om n => H (X ω) w) = fun ω => (ENNReal.ofReal (H (X ω) w)).toReal := by
        funext ω; rw [ENNReal.toReal_ofReal (H0 _ _)]
      rw [e]; exact m2.ennreal_toReal
    have inv : ∀ c ∈ coords n (k + 1) (s + ([] : List Bool).length) t, ∀ (ω : Om n) (v : ℝ),
        H (X (Function.update ω c v)) = H (X ω) := by
      intro c hc ω v
      have : X (Function.update ω c v) = X ω := by
        simp only [hX]
        congr 1
        funext i
        exact uni_update_off ω hc v (Or.inl (by omega))
      rw [this]
    have l := law (n := n) q q0 q1 (k + 1) s hk t [] (fun ω w => H (X ω) w) (fun _ _ => H0 _ _)
      m1 inv (by simpa using le) y
    simpa only [List.length_nil, add_zero] using l
  rw [inner]
  have l := law (n := n) g g0 g1 k s (by omega) t [] (fun _ w => Ep q [] t (H w))
    (fun _ _ => Ep_nonneg q0 q1 _ _ fun _ _ => H0 _ _) (fun _ => measurable_const)
    (fun _ _ _ _ => rfl) (by simpa using le) x
  simp only [List.length_nil, add_zero] at l
  rw [l]
  exact ENNReal.ofReal_le_ofReal bound

/-- There are too many candidates. -/
lemma prob_many {n : ℕ} (g q : List Bool → ℝ) (th : ℕ → ℝ) (th0 : ∀ j, 0 ≤ th j)
    (k s m a len M r : ℕ) (hk : k < n + 1) (le : s + a + len ≤ n) (M0 : 0 < M) :
    prob n {ω | M < (Gs g (fun i => uni ω k (s + i)) th
        (seqFrom q (fun i => uni ω (k + 1) (s + i)) [] m) a len).card}
      ≤ ((M : ℝ≥0∞) ^ r)⁻¹ * ∏ i ∈ range len, ENNReal.ofReal (1 + (2 ^ r - 1) * (2 * th i)) := by
  set Z : Om n → List Bool := fun ω => seqFrom q (fun i => uni ω (k + 1) (s + i)) [] m with hZ
  set cd : Om n → List Bool → ℕ := fun ω z => (Gs g (fun i => uni ω k (s + i)) th z a len).card
    with hcd
  set E : Set (Om n) := {ω | M < cd ω (Z ω)} with hE
  have mcd : ∀ z, Measurable fun ω => cd ω z := fun z => measurable_card_Gs g th z a k s len
  have mf : Measurable fun ω : Om n => (if M < cd ω (Z ω) then (1:ℝ≥0∞) else 0) :=
    measurable_seqFrom q (k + 1) s m [] (fun ω z => if M < cd ω z then (1:ℝ≥0∞) else 0)
      fun z => Measurable.ite (measurableSet_lt measurable_const (mcd z)) measurable_const
        measurable_const
  have ind : E.indicator 1 = fun ω : Om n => (if M < cd ω (Z ω) then (1:ℝ≥0∞) else 0) := by
    funext ω
    rw [Set.indicator_apply]
    rfl
  have mE : MeasurableSet E := by
    have : E = (fun ω : Om n => (if M < cd ω (Z ω) then (1:ℝ≥0∞) else 0)) ⁻¹' {1} := by
      ext ω
      simp only [Set.mem_preimage, Set.mem_singleton_iff, hE, Set.mem_setOf_eq]
      split_ifs with cc <;> simp [cc]
    rw [this]; exact mf (measurableSet_singleton _)
  rw [← lintegral_indicator_one mE, ind]
  refine of_marginal _ mf (coords n k (s + a) len) _ fun x => ?_
  have pt : ∀ y : ∀ i : coords n k (s + a) len, ℝ,
      (if M < cd (Function.updateFinset x (coords n k (s + a) len) y)
          (Z (Function.updateFinset x (coords n k (s + a) len) y)) then (1:ℝ≥0∞) else 0)
        ≤ ((M : ℝ≥0∞) ^ r)⁻¹
          * (cd (Function.updateFinset x (coords n k (s + a) len) y) (Z x) : ℝ≥0∞) ^ r := by
    intro y
    set ω := Function.updateFinset x (coords n k (s + a) len) y with hω
    have same : Z ω = Z x := by
      simp only [hZ]
      congr 1
      funext i
      unfold uni
      split_ifs with h
      swap
      · rfl
      rw [hω, Function.updateFinset, dite_eq_right]
      rw [mem_coords]
      simp only
      omega
    rw [same]
    split_ifs with cc
    swap
    · exact zero_le
    have M1 : ((M : ℝ≥0∞) ^ r) ≠ 0 := pow_ne_zero _ (by exact_mod_cast M0.ne')
    have M2 : ((M : ℝ≥0∞) ^ r) ≠ ⊤ := ENNReal.pow_ne_top (ENNReal.natCast_ne_top _)
    rw [← ENNReal.inv_mul_cancel M1 M2]
    exact mul_le_mul_right (pow_le_pow_left' (by exact_mod_cast cc.le) r) _
  unfold lmarginal
  refine (lintegral_mono pt).trans ?_
  rw [lintegral_const_mul' _ _ (ENNReal.inv_ne_top.2 (pow_ne_zero _ (by exact_mod_cast M0.ne')))]
  refine mul_le_mul_right ?_ _
  exact moment g th th0 (Z x) a k s r hk len le x

/-! ### Choice of the parameters -/

def thr (Cs b : ℝ) (n ℓ j : ℕ) : ℝ := Cs * (sqrt (log n) * ((j:ℝ) + 1) ^ (-b) + (ℓ:ℝ) ^ (-b))

def elen (b : ℝ) (M m : ℕ) : ℕ := ⌈((m / M : ℕ) : ℝ) ^ (1 / b)⌉₊

def Msize (κ : ℝ) (n : ℕ) : ℕ := ⌈exp (κ * (log n / log (log n)))⌉₊

/-- The algorithm. It does not depend on the kernel. -/
def alg (Cs b κ : ℝ) (n : ℕ) (ω : Om n) : PA (List Bool) ℝ (List Bool) :=
  dec (Msize κ n) (elen b (Msize κ n)) (thr Cs b n) (uni ω) 0 0 n

lemma thr_nonneg {Cs : ℝ} (h : 0 ≤ Cs) (b : ℝ) (n ℓ j : ℕ) : 0 ≤ thr Cs b n ℓ j :=
  mul_nonneg h (add_nonneg (mul_nonneg (sqrt_nonneg _) (rpow_nonneg (by positivity) _))
    (rpow_nonneg (Nat.cast_nonneg _) _))

lemma elen_spec {b : ℝ} (b1 : 1 < b) {M m : ℕ} (M2 : 2 ≤ M) (big : M * M < m)
    (hM : (4:ℝ) ^ (b / (b - 1)) ≤ (M:ℝ) * M) : 1 ≤ elen b M m ∧ 2 * elen b M m ≤ m := by
  have b0 : 0 < b := by linarith
  have LM : M ≤ m / M := (Nat.le_div_iff_mul_le (by omega)).2 big.le
  set L := m / M with hL
  set x := (L:ℝ) ^ (1 / b) with hx
  have L1 : (1:ℝ) ≤ L := by exact_mod_cast (by omega : 1 ≤ L)
  have x1 : 1 ≤ x := one_le_rpow L1 (by positivity)
  have e : elen b M m = ⌈x⌉₊ := rfl
  have up : ((elen b M m : ℕ) : ℝ) < x + 1 := by rw [e]; exact Nat.ceil_lt_add_one (by linarith)
  have pos : 1 ≤ elen b M m := by rw [e]; exact Nat.one_le_ceil_iff.2 (by linarith)
  refine ⟨pos, ?_⟩
  have m0 : (0:ℝ) < m := by exact_mod_cast (by omega : 0 < m)
  have Lm : (L:ℝ) ≤ m := by exact_mod_cast Nat.div_le_self m M
  have xm : x ≤ (m:ℝ) ^ (1 / b) :=
    rpow_le_rpow (by positivity) Lm (by positivity)
  have four : (4:ℝ) ≤ (m:ℝ) ^ (1 - 1 / b) := by
    have h1 : (4:ℝ) ^ (b / (b - 1)) ≤ m :=
      hM.trans (by exact_mod_cast big.le)
    have h2 := rpow_le_rpow (by positivity) h1 (show 0 ≤ 1 - 1 / b by
      rw [sub_nonneg, div_le_one b0]; exact b1.le)
    rw [← rpow_mul (by norm_num)] at h2
    have e1 : b / (b - 1) * (1 - 1 / b) = 1 := by
      have : b - 1 ≠ 0 := by linarith
      field_simp
    rwa [e1, rpow_one] at h2
  have prod : (m:ℝ) ^ (1 - 1 / b) * (m:ℝ) ^ (1 / b) = m := by
    rw [← rpow_add m0]
    have : 1 - 1 / b + 1 / b = 1 := by ring
    rw [this, rpow_one]
  have tot : (2 * elen b M m : ℝ) ≤ m := by
    have a := mul_le_mul_of_nonneg_right four (rpow_nonneg m0.le (1 / b))
    rw [prod] at a
    linarith
  exact_mod_cast tot

lemma sum_thr {Cs b : ℝ} (Cs0 : 0 ≤ Cs) (b1 : 1 < b) (n M m len : ℕ) (L1 : 1 ≤ log n)
    (M0 : 0 < m / M) (le : len ≤ m / M) :
    ∑ j ∈ range len, 2 * thr Cs b n (elen b M m) j
      ≤ 2 * Cs * (2 + 1 / (b - 1)) * sqrt (log n) := by
  have b0 : 0 < b := by linarith
  set L := m / M with hL
  set ℓ := elen b M m with hℓ
  have Lr : (0:ℝ) < L := by exact_mod_cast M0
  have s1 : 1 ≤ sqrt (log n) := one_le_sqrt.2 L1
  have S1 : ∑ j ∈ range len, ((j:ℝ) + 1) ^ (-b) ≤ 1 + 1 / (b - 1) := by
    have γ0 : 0 < (b - 1) / 2 := by linarith
    have t := tail_sum γ0 0 len
    have e1 : -(1 + 2 * ((b - 1) / 2)) = -b := by ring
    have e2 : 2 * ((b - 1) / 2) = b - 1 := by ring
    rw [e1, e2] at t
    simpa using t
  have S2 : (len:ℝ) * (ℓ:ℝ) ^ (-b) ≤ 1 := by
    have low : (L:ℝ) ^ (1 / b) ≤ ℓ := Nat.le_ceil _
    have p0 : (0:ℝ) < (L:ℝ) ^ (1 / b) := rpow_pos_of_pos Lr _
    have h1 := rpow_le_rpow_of_nonpos p0 low (by linarith : -b ≤ 0)
    rw [← rpow_mul Lr.le] at h1
    have e1 : 1 / b * -b = -1 := by field_simp
    rw [e1, rpow_neg_one] at h1
    have l : (len:ℝ) ≤ L := by exact_mod_cast le
    refine (mul_le_mul l h1 (rpow_nonneg (Nat.cast_nonneg _) _) Lr.le).trans (le_of_eq ?_)
    exact mul_inv_cancel₀ Lr.ne'
  have e : ∑ j ∈ range len, 2 * thr Cs b n ℓ j = 2 * Cs * (sqrt (log n)
      * (∑ j ∈ range len, ((j:ℝ) + 1) ^ (-b)) + (len:ℝ) * (ℓ:ℝ) ^ (-b)) := by
    simp only [thr]
    rw [← mul_sum, ← mul_sum, sum_add_distrib, ← mul_sum, sum_const, card_range, nsmul_eq_mul]
    ring
  rw [e, mul_assoc (2 * Cs) (2 + 1 / (b - 1))]
  refine mul_le_mul_of_nonneg_left ?_ (by positivity)
  have a := mul_le_mul_of_nonneg_left S1 (sqrt_nonneg (log n))
  have one : (1:ℝ) * 1 ≤ 1 * sqrt (log n) := mul_le_mul_of_nonneg_left s1 zero_le_one
  have expand : (2 + 1 / (b - 1)) * sqrt (log n)
      = sqrt (log n) * (1 + 1 / (b - 1)) + sqrt (log n) := by ring
  linarith

/-- Everything that is needed of `n` being large. -/
lemma eventually_large (κ K M0 : ℝ) (κ0 : 0 < κ) :
    ∀ᶠ n : ℕ in atTop, 3 ≤ n ∧ 1 ≤ log n ∧ 0 < log (log n) ∧ K ≤ (log n) ^ (1 / 4 : ℝ)
      ∧ M0 ≤ exp (κ * (log n / log (log n))) ∧ log (log n) ≤ log n / log (log n)
      ∧ 100 ≤ exp (log n / log (log n)) := by
  have ln : Tendsto (fun n : ℕ => log n) atTop atTop :=
    tendsto_log_atTop.comp tendsto_natCast_atTop_atTop
  have real : ∀ᶠ y : ℝ in atTop, 1 < y ∧ K ≤ y ^ (1 / 4 : ℝ)
      ∧ M0 ≤ exp (κ * (y / log y)) ∧ log y ≤ y / log y ∧ 100 ≤ exp (y / log y) := by
    have small : ∀ᶠ y : ℝ in atTop, log y ≤ y ^ (1 / 2 : ℝ) := by
      have := (isLittleO_log_rpow_atTop (show (0:ℝ) < 1 / 2 by norm_num)).def one_pos
      filter_upwards [this, eventually_ge_atTop (1:ℝ)] with y h y1
      rw [one_mul, Real.norm_of_nonneg (log_nonneg y1),
        Real.norm_of_nonneg (rpow_nonneg (by linarith) _)] at h
      exact h
    have sq : ∀ᶠ y : ℝ in atTop, log y ≤ y / log y := by
      filter_upwards [small, eventually_gt_atTop (1:ℝ)] with y h y1
      have l0 : 0 < log y := log_pos y1
      rw [le_div_iff₀ l0]
      have h2 := mul_le_mul h h l0.le (rpow_nonneg (by linarith) _)
      rwa [← rpow_add (by linarith : (0:ℝ) < y), show (1/2 : ℝ) + 1/2 = 1 by norm_num,
        rpow_one] at h2
    have big : Tendsto (fun y : ℝ => y / log y) atTop atTop := by
      have h : Tendsto (fun y : ℝ => y ^ (1 / 2 : ℝ)) atTop atTop :=
        tendsto_rpow_atTop (by norm_num)
      refine tendsto_atTop_mono' atTop ?_ h
      filter_upwards [small, eventually_gt_atTop (1:ℝ)] with y hs y1
      have l0 : 0 < log y := log_pos y1
      rw [le_div_iff₀ l0]
      have h2 := mul_le_mul_of_nonneg_left hs (rpow_nonneg (by linarith : (0:ℝ) ≤ y) (1 / 2))
      rwa [← rpow_add (by linarith : (0:ℝ) < y), show (1/2 : ℝ) + 1/2 = 1 by norm_num,
        rpow_one] at h2
    have e1 : Tendsto (fun y : ℝ => exp (κ * (y / log y))) atTop atTop :=
      tendsto_exp_atTop.comp (big.const_mul_atTop κ0)
    have e2 : Tendsto (fun y : ℝ => exp (y / log y)) atTop atTop := tendsto_exp_atTop.comp big
    filter_upwards [eventually_gt_atTop (1:ℝ),
      (tendsto_rpow_atTop (show (0:ℝ) < 1 / 4 by norm_num)).eventually_ge_atTop K,
      e1.eventually_ge_atTop M0, sq, e2.eventually_ge_atTop 100] with y a b c d e
    exact ⟨a, b, c, d, e⟩
  filter_upwards [ln.eventually real, eventually_ge_atTop 3] with n h n3
  obtain ⟨a, b, c, d, e⟩ := h
  exact ⟨n3, a.le, log_pos a, b, c, d, e⟩

/-- **Exact sampling in few parallel rounds.** For every kernel of the class with `α > 3/2`, the
algorithm returns exactly the sequential sample, never sends more than `n` queries in a round, and
except with probability `n ^ (-A)` uses at most `exp (C log n / log log n)` rounds. -/
theorem parallel_decoding (ε c α A : ℝ) (hε : 0 < ε) (hc : 0 ≤ c) (hα : 3 / 2 < α) (hA : 0 ≤ A) :
    ∃ C : ℝ, ∃ n0 : ℕ, ∀ n ≥ n0, ∃ prog : Om n → PA (List Bool) ℝ (List Bool),
      ∀ p, Cls ε c α p →
        (∀ ω, (prog ω).run p = seqFrom p (uni ω 0) [] n) ∧
        (∀ ω, (prog ω).width p ≤ n) ∧
        prob n {ω | exp (C * log n / log (log n)) < ((prog ω).rounds p : ℝ)}
          ≤ ENNReal.ofReal ((n:ℝ) ^ (-A)) := by
  set α' := min α 2 with hα'
  have α1 : 3 / 2 < α' := lt_min hα (by norm_num)
  have α2 : α' ≤ 2 := min_le_right _ _
  set b := α' - 1 / 2 with hb
  have b1 : 1 < b := by rw [hb]; linarith
  set A' := A + 12 with hA'
  have A'0 : 0 < A' := by rw [hA']; linarith
  have l2 : 0 < log 2 := log_pos one_lt_two
  set κ := 4 * log 2 * A' with hκ
  have κ0 : 0 < κ := by positivity
  obtain ⟨Cs, Cs0, pred⟩ := predict (ε := ε) (c := c) (α := α') hε hc α1 α2 (B := 2 * A')
    (by positivity)
  set Λ0 := 2 * Cs * (2 + 1 / (b - 1)) with hΛ0
  have Λ00 : 0 ≤ Λ0 := by
    have : 0 < b - 1 := by linarith
    rw [hΛ0]; positivity
  obtain ⟨n0, hn0⟩ := eventually_atTop.1
    (eventually_large κ (2 * Λ0) (max 2 ((4:ℝ) ^ (b / (b - 1)))) κ0)
  refine ⟨2 * κ + 3, n0, fun n hn => ⟨alg Cs b κ n, fun p hpα => ?_⟩⟩
  obtain ⟨n3, L1, LL0, big4, bigM, LLT, big100⟩ := hn0 n hn
  have hp : Cls ε c α' p := by
    refine ⟨hpα.lo, hpα.hi, fun w w' e i hi same => (hpα.infl w w' e i hi same).trans ?_⟩
    refine mul_le_mul_of_nonneg_left (rpow_le_rpow_of_exponent_le ?_ ?_) hc
    · exact_mod_cast (by omega : 1 ≤ w.length - i)
    · exact neg_le_neg (min_le_left _ _)
  set L := log n with hL
  set LL := log L with hLL
  set T := L / LL with hT
  set M := Msize κ n with hM
  have Mlow : exp (κ * T) ≤ M := Nat.le_ceil _
  have M2r : (2:ℝ) ≤ M := (le_max_left _ _).trans (bigM.trans Mlow)
  have M2 : 2 ≤ M := by exact_mod_cast M2r
  have M0 : 0 < M := by omega
  have M4 : (4:ℝ) ^ (b / (b - 1)) ≤ (M:ℝ) * M := by
    refine ((le_max_right _ _).trans (bigM.trans Mlow)).trans ?_
    exact le_mul_of_one_le_left (by positivity) (by linarith)
  have el : ∀ m, M * M < m → 1 ≤ elen b M m ∧ 2 * elen b M m ≤ m := fun m h =>
    elen_spec b1 M2 h M4
  have p0 : ∀ w, 0 ≤ p w := fun w => hε.le.trans (hp.lo w)
  have p1 : ∀ w, p w ≤ 1 := fun w => (hp.hi w).trans (by linarith)
  refine ⟨fun ω => ?_, fun ω => ?_, ?_⟩
  · have := dec_correct p M (by omega) (elen b M) (thr Cs b n) (uni ω) 0 0 n
    rw [show alg Cs b κ n ω = dec M (elen b M) (thr Cs b n) (uni ω) 0 0 n from rfl, this]
    unfold word
    have e1 : shiftK p 0 = p := by funext w; simp [shiftK]
    simp only [e1, zero_add]
  · exact dec_width p M M2 (elen b M) (thr Cs b n) (uni ω) n 0 0
  -- the probability of being slow
  have n1 : (1:ℝ) ≤ n := by exact_mod_cast (by omega : 1 ≤ n)
  have npos : (0:ℝ) < n := by linarith
  have eL : exp L = n := exp_log npos
  set δ : ℝ := 4 * (n:ℝ) ^ (1 - A') with hδ
  have δ0 : 0 ≤ δ := by positivity
  set I := range n ×ˢ range (n + 1) ×ˢ range (n + 1) ×ˢ range (n + 1) ×ˢ range (n + 1) with hI
  set BP : ℕ × ℕ × ℕ × ℕ × ℕ → Set (Om n) := fun x =>
    {ω | (x.2.1 + x.2.2.1 ≤ n ∧ x.2.2.2.1 + x.2.2.2.2 < x.2.2.1 ∧ M * M < x.2.2.1) ∧
      thr Cs b n (elen b M x.2.2.1) x.2.2.2.2
      < |shiftK p x.2.1 (seqFrom (shiftK p x.2.1) (fun i => uni ω x.1 (x.2.1 + i)) []
            (x.2.2.2.1 + x.2.2.2.2))
        - shiftK p x.2.1 ((seqFrom (reset (elen b M x.2.2.1) (shiftK p x.2.1))
              (fun i => uni ω (x.1 + 1) (x.2.1 + i)) [] (x.2.2.2.1 + x.2.2.2.2)).take x.2.2.2.1
            ++ (seqFrom (shiftK p x.2.1) (fun i => uni ω x.1 (x.2.1 + i)) []
              (x.2.2.2.1 + x.2.2.2.2)).drop x.2.2.2.1)|} with hBP
  set BG : ℕ × ℕ × ℕ × ℕ × ℕ → Set (Om n) := fun x =>
    {ω | x.2.1 + x.2.2.1 ≤ n ∧ x.2.2.2.1 + x.2.2.2.2 ≤ x.2.2.1 ∧ x.2.2.2.2 ≤ x.2.2.1 / M ∧
      0 < x.2.2.1 / M ∧
      M < (Gs (shiftK p x.2.1) (fun i => uni ω x.1 (x.2.1 + i)) (thr Cs b n (elen b M x.2.2.1))
        (seqFrom (reset (elen b M x.2.2.1) (shiftK p x.2.1))
          (fun i => uni ω (x.1 + 1) (x.2.1 + i)) [] x.2.2.1) x.2.2.2.1 x.2.2.2.2).card} with hBG
  have probP : ∀ x ∈ I, prob n (BP x) ≤ ENNReal.ofReal δ := by
    rintro ⟨k, s, m, a, j⟩ hx
    simp only [hI, mem_product, mem_range] at hx
    by_cases cnd : s + m ≤ n ∧ a + j < m ∧ M * M < m
    swap
    · have : BP (k, s, m, a, j) = ∅ := by
        ext ω
        simp only [hBP, Set.mem_setOf_eq, Set.mem_empty_iff_false, iff_false]
        exact fun h => cnd h.1
      rw [this, measure_empty]; exact zero_le
    have m0 : 0 < m := by omega
    set ℓ := elen b M m with hℓ
    have mℓ : prob n {ω | thr Cs b n ℓ j
        < |shiftK p s (seqFrom (shiftK p s) (fun i => uni ω k (s + i)) [] (a + j))
          - shiftK p s ((seqFrom (reset ℓ (shiftK p s)) (fun i => uni ω (k + 1) (s + i)) []
                (a + j)).take a
              ++ (seqFrom (shiftK p s) (fun i => uni ω k (s + i)) [] (a + j)).drop a)|}
        ≤ ENNReal.ofReal δ := by
      have ℓ1 : 1 ≤ ℓ := (el m cnd.2.2).1
      have hs := hp.shiftK s
      have pr := pred (shiftK p s) hs n ℓ n3 ℓ1 a j
      refine prob_pred (shiftK p s) (fun w => p0 _) (fun w => p1 _) k s ℓ a j (by omega)
        (by omega) δ (thr Cs b n ℓ j) (pr.trans ?_)
      have t : ((a:ℝ) + j) ≤ n := by exact_mod_cast (by omega : a + j ≤ n)
      have e1 : exp (-(2 * A' * log n) / 2) = (n:ℝ) ^ (-A') := by
        rw [rpow_def_of_pos npos]; congr 1; ring
      rw [e1, hδ, sub_eq_add_neg, rpow_add npos, rpow_one, mul_assoc]
      exact mul_le_mul_of_nonneg_left (mul_le_mul_of_nonneg_right t (rpow_nonneg npos.le _))
        (by norm_num)
    have sb : BP (k, s, m, a, j) ⊆ {ω | thr Cs b n ℓ j
        < |shiftK p s (seqFrom (shiftK p s) (fun i => uni ω k (s + i)) [] (a + j))
          - shiftK p s ((seqFrom (reset ℓ (shiftK p s)) (fun i => uni ω (k + 1) (s + i)) []
                (a + j)).take a
              ++ (seqFrom (shiftK p s) (fun i => uni ω k (s + i)) [] (a + j)).drop a)|} :=
      fun ω h => h.2
    exact (measure_mono sb).trans mℓ
  have probG : ∀ x ∈ I, prob n (BG x) ≤ ENNReal.ofReal δ := by
    rintro ⟨k, s, m, a, len⟩ hx
    simp only [hI, mem_product, mem_range] at hx
    by_cases cnd : s + m ≤ n ∧ a + len ≤ m ∧ len ≤ m / M ∧ 0 < m / M
    swap
    · have : BG (k, s, m, a, len) = ∅ := by
        ext ω
        simp only [hBG, Set.mem_setOf_eq, Set.mem_empty_iff_false, iff_false]
        exact fun h => cnd ⟨h.1, h.2.1, h.2.2.1, h.2.2.2.1⟩
      rw [this, measure_empty]; exact zero_le
    obtain ⟨c1, c2, c3, c4⟩ := cnd
    set r := ⌈LL / (4 * log 2)⌉₊ with hr
    set th := thr Cs b n (elen b M m) with hth
    have th0 : ∀ j, 0 ≤ th j := fun j => thr_nonneg Cs0 _ _ _ _
    have sb : BG (k, s, m, a, len) ⊆ {ω | M < (Gs (shiftK p s) (fun i => uni ω k (s + i)) th
        (seqFrom (reset (elen b M m) (shiftK p s)) (fun i => uni ω (k + 1) (s + i)) [] m)
          a len).card} := fun ω h => h.2.2.2.2
    refine (measure_mono sb).trans ?_
    refine (prob_many (shiftK p s) _ th th0 k s m a len M r (by omega) (by omega) M0).trans ?_
    have two : (1:ℝ) ≤ 2 ^ r := one_le_pow₀ one_le_two
    have q0 : ∀ i, 0 ≤ 1 + (2 ^ r - 1) * (2 * th i) := fun i =>
      add_nonneg zero_le_one (mul_nonneg (by linarith) (mul_nonneg zero_le_two (th0 i)))
    have prod : ∏ i ∈ range len, (1 + (2 ^ r - 1) * (2 * th i)) ≤ n := by
      have each : ∏ i ∈ range len, (1 + (2 ^ r - 1) * (2 * th i))
          ≤ ∏ i ∈ range len, exp (2 ^ r * (2 * th i)) := by
        refine Finset.prod_le_prod₀ (fun i _ => q0 i) fun i _ => ?_
        have := th0 i
        refine le_trans ?_ (add_one_le_exp _)
        linarith [show (2 ^ r - 1) * (2 * th i) ≤ 2 ^ r * (2 * th i) from
          mul_le_mul_of_nonneg_right (by linarith) (by linarith)]
      refine each.trans ?_
      rw [← exp_sum, ← mul_sum]
      refine le_trans (exp_le_exp.2 ?_) eL.le
      have sm := sum_thr Cs0 b1 n M m len L1 c4 c3
      rw [← hΛ0, ← hL] at sm
      have pw : (2:ℝ) ^ r ≤ 2 * L ^ (1 / 4 : ℝ) := by
        have x0 : 0 ≤ LL / (4 * log 2) := by positivity
        have up : (r:ℝ) ≤ LL / (4 * log 2) + 1 := (Nat.ceil_lt_add_one x0).le
        rw [← rpow_natCast]
        refine (rpow_le_rpow_of_exponent_le one_le_two up).trans (le_of_eq ?_)
        rw [rpow_add two_pos, rpow_one, mul_comm]
        congr 1
        rw [rpow_def_of_pos two_pos, rpow_def_of_pos (by linarith : (0:ℝ) < L), ← hLL]
        congr 1
        have := l2.ne'; field_simp
      refine (mul_le_mul pw sm (sum_nonneg fun i _ => mul_nonneg zero_le_two (th0 i))
        (mul_nonneg zero_le_two (rpow_nonneg (by linarith) _))).trans ?_
      have L0 : (0:ℝ) < L := by linarith
      have split : L = L ^ (1 / 4 : ℝ) * (L ^ (1 / 4 : ℝ) * sqrt L) := by
        rw [sqrt_eq_rpow, ← rpow_add L0, ← rpow_add L0]
        norm_num
      have z := mul_le_mul_of_nonneg_right big4
        (mul_nonneg (rpow_nonneg L0.le (1 / 4)) (sqrt_nonneg L))
      rw [← split] at z
      refine le_trans (le_of_eq ?_) z
      ring
    have Mr : (n:ℝ) ^ A' ≤ (M:ℝ) ^ r := by
      have low : LL / (4 * log 2) ≤ r := Nat.le_ceil _
      have h1 := pow_le_pow_left₀ (exp_pos _).le Mlow r
      refine le_trans ?_ h1
      rw [← exp_nat_mul, rpow_def_of_pos npos, ← hL]
      refine exp_le_exp.2 ?_
      have T0 : 0 ≤ κ * T := mul_nonneg κ0.le (div_nonneg (by linarith) LL0.le)
      refine le_trans (le_of_eq ?_) (mul_le_mul_of_nonneg_right low T0)
      rw [hκ, hT]
      have := l2.ne'; have := LL0.ne'; field_simp
    have fin : ((M : ℝ≥0∞) ^ r)⁻¹ * ∏ i ∈ range len, ENNReal.ofReal (1 + (2 ^ r - 1) * (2 * th i))
        ≤ ENNReal.ofReal (((n:ℝ) ^ A')⁻¹ * n) := by
      have Ar : (0:ℝ) < (n:ℝ) ^ A' := rpow_pos_of_pos npos _
      rw [ENNReal.ofReal_mul (inv_nonneg.2 Ar.le), ← ENNReal.ofReal_prod_of_nonneg fun i _ => q0 i]
      refine mul_le_mul' ?_ (ENNReal.ofReal_le_ofReal prod)
      rw [ENNReal.ofReal_inv_of_pos Ar, ENNReal.inv_le_inv, ← ENNReal.ofReal_natCast M,
        ← ENNReal.ofReal_pow (Nat.cast_nonneg _)]
      exact ENNReal.ofReal_le_ofReal Mr
    refine fin.trans (ENNReal.ofReal_le_ofReal ?_)
    have e1 : ((n:ℝ) ^ A')⁻¹ * n = (n:ℝ) ^ (1 - A') := by
      rw [rpow_sub npos, rpow_one, div_eq_inv_mul]
    rw [e1, hδ]
    exact le_mul_of_one_le_left (rpow_nonneg npos.le _) (by norm_num)
  have sub : {ω : Om n | exp ((2 * κ + 3) * log n / log (log n))
        < ((alg Cs b κ n ω).rounds p : ℝ)} ⊆ ⋃ x ∈ I, (BP x ∪ BG x) := by
    intro ω slow
    by_contra none
    simp only [Set.mem_iUnion, Set.mem_union, not_exists, not_or] at none
    have good : ∀ k s m, k + m ≤ n → s + m ≤ n → M * M < m →
        GoodBlock p (uni ω) M (elen b M) (thr Cs b n) k s m := by
      intro k s m km sm big
      have LM : M ≤ m / M := (Nat.le_div_iff_mul_le M0).2 big.le
      have m0 : 0 < m := by omega
      refine ⟨fun a j aj => ?_, fun a len al len1 lenL => ?_⟩
      · have mem : (k, s, m, a, j) ∈ I := by
          simp only [hI, mem_product, mem_range]; omega
        have h := (none _ mem).1
        simp only [hBP, Set.mem_setOf_eq, not_and, not_lt] at h
        have h' := h ⟨sm, aj, big⟩
        have e1 : (word p (uni ω) k s m).take (a + j)
            = seqFrom (shiftK p s) (fun i => uni ω k (s + i)) [] (a + j) :=
          take_seqFrom _ _ _ aj.le
        have e2 : (synth p (uni ω) (elen b M m) k s m).take a
            = (seqFrom (reset (elen b M m) (shiftK p s)) (fun i => uni ω (k + 1) (s + i)) []
              (a + j)).take a := by
          unfold synth
          rw [take_seqFrom _ _ _ (by omega : a ≤ m), take_seqFrom _ _ _ (by omega : a ≤ a + j)]
        have e3 : ((word p (uni ω) k s m).drop a).take j
            = (seqFrom (shiftK p s) (fun i => uni ω k (s + i)) [] (a + j)).drop a := by
          rw [List.take_drop, e1]
        rw [e1, e2, e3]
        exact h'
      · have mem : (k, s, m, a, len) ∈ I := by
          simp only [hI, mem_product, mem_range]; omega
        have h := (none _ mem).2
        simp only [hBG, Set.mem_setOf_eq, not_and, not_lt] at h
        exact h sm al lenL (by omega)
    have rb := dec_rounds p M M2 (elen b M) (thr Cs b n) (uni ω) n (fun m h _ => el m h) good
      n 0 0 (by omega) (by omega)
    have bound : ((alg Cs b κ n ω).rounds p : ℝ) ≤ exp ((2 * κ + 3) * T) := by
      have Mup : (M:ℝ) ≤ 2 * exp (κ * T) := by
        have this : (M:ℝ) < exp (κ * T) + 1 := Nat.ceil_lt_add_one (exp_pos (κ * T)).le
        have one : (1:ℝ) ≤ exp (κ * T) := one_le_exp (mul_nonneg κ0.le
          (div_nonneg (by linarith) LL0.le))
        linarith
      set lg := Nat.log 2 n with hlg
      have cl : Nat.clog 2 n ≤ lg + 1 :=
        Nat.clog_le_of_le_pow (Nat.lt_pow_succ_log_self one_lt_two n).le
      have nat : (alg Cs b κ n ω).rounds p ≤ M * M * ((lg + 3) * (lg + 3)) := by
        refine rb.trans ?_
        have M22 : M + 2 ≤ M * M := by nlinarith
        have inner : (Nat.clog 2 n + 1) * (M * M) + (M + 2) ≤ (lg + 3) * (M * M) := by
          have := Nat.mul_le_mul_right (M * M) (show Nat.clog 2 n + 1 ≤ lg + 2 by omega)
          have e : (lg + 3) * (M * M) = (lg + 2) * (M * M) + M * M := by ring
          omega
        have tot := Nat.mul_le_mul_left (lg + 1) inner
        have e : M * M * ((lg + 3) * (lg + 3))
            = (lg + 1) * ((lg + 3) * (M * M)) + 2 * ((lg + 3) * (M * M)) := by ring
        have big : M * M ≤ 2 * ((lg + 3) * (M * M)) := by
          have := Nat.le_mul_of_pos_left (M * M) (show 0 < lg + 3 by omega)
          omega
        omega
      have lgL : (lg:ℝ) ≤ 2 * L := by
        have h1 : ((2:ℝ)) ^ lg ≤ n := by
          exact_mod_cast Nat.pow_log_le_self 2 (by omega : n ≠ 0)
        have h2 := log_le_log (pow_pos two_pos _) h1
        rw [log_pow, ← hL] at h2
        have h3 : (1:ℝ) / 2 ≤ log 2 := by linarith [log_two_gt_d9]
        nlinarith [mul_le_mul_of_nonneg_left h3 (Nat.cast_nonneg lg : (0:ℝ) ≤ lg)]
      have three : (lg:ℝ) + 3 ≤ 5 * L := by linarith
      have c1 : ((alg Cs b κ n ω).rounds p : ℝ)
          ≤ (M:ℝ) * M * (((lg:ℝ) + 3) * ((lg:ℝ) + 3)) := by exact_mod_cast nat
      have c2 : (M:ℝ) * M * (((lg:ℝ) + 3) * ((lg:ℝ) + 3))
          ≤ (2 * exp (κ * T)) * (2 * exp (κ * T)) * ((5 * L) * (5 * L)) := by
        have a1 := mul_le_mul Mup Mup (Nat.cast_nonneg _) (by positivity)
        have a2 := mul_le_mul three three (by positivity) (by linarith)
        exact mul_le_mul a1 a2 (by positivity) (by positivity)
      refine (c1.trans c2).trans ?_
      have L0 : (0:ℝ) < L := by linarith
      have LT : L * L ≤ exp (2 * T) := by
        have : L * L = exp (2 * LL) := by
          rw [two_mul, exp_add, hLL, exp_log L0]
        rw [this]
        exact exp_le_exp.2 (mul_le_mul_of_nonneg_left LLT zero_le_two)
      have e : (2 * exp (κ * T)) * (2 * exp (κ * T)) * ((5 * L) * (5 * L))
          = 100 * (exp (2 * κ * T) * (L * L)) := by
        have : exp (2 * κ * T) = exp (κ * T) * exp (κ * T) := by
          rw [← exp_add]; congr 1; ring
        rw [this]; ring
      have r : exp ((2 * κ + 3) * T) = exp T * (exp (2 * κ * T) * exp (2 * T)) := by
        rw [← exp_add, ← exp_add]; congr 1; ring
      rw [e, r]
      exact mul_le_mul big100 (mul_le_mul_of_nonneg_left LT (exp_pos _).le) (by positivity)
        (exp_pos _).le
    have eT : (2 * κ + 3) * log n / log (log n) = (2 * κ + 3) * T := by
      rw [hT, mul_div_assoc]
    rw [Set.mem_setOf_eq, eT] at slow
    exact absurd slow (not_lt.2 bound)
  refine (measure_mono sub).trans ((measure_biUnion_finset_le I _).trans ?_)
  have each : ∀ x ∈ I, prob n (BP x ∪ BG x) ≤ ENNReal.ofReal (2 * δ) := by
    intro x hx
    refine (measure_union_le _ _).trans ((add_le_add (probP x hx) (probG x hx)).trans
      (le_of_eq ?_))
    rw [← ENNReal.ofReal_add δ0 δ0, two_mul]
  refine (sum_le_sum each).trans ?_
  rw [sum_const, nsmul_eq_mul, ← ENNReal.ofReal_natCast,
    ← ENNReal.ofReal_mul (Nat.cast_nonneg _)]
  refine ENNReal.ofReal_le_ofReal ?_
  have card : (I.card : ℝ) ≤ 16 * (n:ℝ) ^ 5 := by
    have c1 : I.card ≤ n * (n + 1) ^ 4 := by
      simp only [hI, card_product, card_range]
      exact le_of_eq (by ring)
    have c2 : (I.card : ℝ) ≤ (n:ℝ) * ((n:ℝ) + 1) ^ 4 := by exact_mod_cast c1
    have c3 : ((n:ℝ) + 1) ^ 4 ≤ (2 * n) ^ 4 :=
      pow_le_pow_left₀ (by positivity) (by linarith) 4
    refine c2.trans ((mul_le_mul_of_nonneg_left c3 npos.le).trans (le_of_eq ?_))
    ring
  have six : (128:ℝ) ≤ (n:ℝ) ^ 6 := by
    have h3 : (3:ℝ) ≤ n := by exact_mod_cast n3
    have := pow_le_pow_left₀ (by norm_num) h3 6
    norm_num at this
    linarith
  refine (mul_le_mul_of_nonneg_right card (by positivity)).trans ?_
  have e : (n:ℝ) ^ (-A) = (n:ℝ) ^ (1 - A') * (n:ℝ) ^ 11 := by
    rw [← rpow_natCast (n:ℝ) 11, ← rpow_add npos]
    congr 1; rw [hA']; push_cast; ring
  rw [e, hδ]
  have p11 : (n:ℝ) ^ 11 = (n:ℝ) ^ 5 * (n:ℝ) ^ 6 := by rw [← pow_add]
  rw [p11]
  have q0 : 0 ≤ (n:ℝ) ^ (1 - A') * (n:ℝ) ^ 5 := by positivity
  have z := mul_le_mul_of_nonneg_left six q0
  nlinarith

end AR
