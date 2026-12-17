import Mathlib.Analysis.Convex.Jensen
import Mathlib.Analysis.Convex.SpecificFunctions.Basic
import Mathlib.Analysis.SpecialFunctions.Log.Basic
import Mathlib.Algebra.Order.Floor.Ring
import Mathlib.Data.Fintype.Card
import Mathlib.Tactic.Linarith

/-! A logarithmic amplification certificate and two precise compression models. -/

namespace CompressibleAmplification
set_option warningAsError true

open scoped BigOperators

/-- An elementary, one-sided formulation of a sublinear additive budget. -/
def SublinearUpper (e : ℕ → ℝ) : Prop :=
  ∀ ε : ℝ, 0 < ε → ∃ N : ℕ, ∀ n : ℕ, N ≤ n → e n ≤ ε * (n : ℝ)

/-- No positive logarithmic rate fits inside a sublinear budget. -/
theorem rate_nonpos (a : ℝ) (e : ℕ → ℝ) (he : SublinearUpper e)
    (h : ∀ n : ℕ, (n : ℝ) * a ≤ e n) : a ≤ 0 := by
  by_contra! hpos
  obtain ⟨N, hN⟩ := he (a / 2) (by linarith)
  have hn : (0 : ℝ) < ((N + 1 : ℕ) : ℝ) := by exact_mod_cast Nat.zero_lt_succ N
  have hh := (h (N + 1)).trans (hN (N + 1) (Nat.le_succ N))
  nlinarith [mul_pos hn hpos]

/-- Randomized amplification on a finite sample space, by concavity of log. -/
theorem finite_random_certificate {J : Type*} [Fintype J] (base : ℝ)
    (p z : ℕ → J → ℝ) (loss audit : ℕ → ℝ)
    (hbase : 0 < base) (hp : ∀ n j, 0 ≤ p n j)
    (htotal : ∀ n, ∑ j, p n j = 1) (hz : ∀ n j, 0 < z n j)
    (hloss : SublinearUpper loss) (haudit : SublinearUpper audit)
    (hsignal : ∀ n : ℕ, (n : ℝ) * Real.log base ≤
       (∑ j, p n j * Real.log (z n j)) + loss n)
    (hbound : ∀ n : ℕ, (∑ j, p n j * z n j) ≤ Real.exp (audit n)) :
    base ≤ 1 := by
  have hsum : SublinearUpper (fun n => loss n + audit n) := by
    intro ε hε
    obtain ⟨N, hN⟩ := hloss (ε / 2) (by positivity)
    obtain ⟨M, hM⟩ := haudit (ε / 2) (by positivity)
    refine ⟨max N M, ?_⟩
    intro n hn
    have h1 := hN n ((le_max_left N M).trans hn)
    have h2 := hM n ((le_max_right N M).trans hn)
    linarith
  have hlog : Real.log base ≤ 0 := rate_nonpos _ _ hsum (by
    intro n
    have hmem : ∀ j ∈ (Finset.univ : Finset J), z n j ∈ Set.Ioi (0 : ℝ) :=
      fun j _ => hz n j
    have hjensen := strictConcaveOn_log_Ioi.concaveOn.le_map_sum
      (t := (Finset.univ : Finset J)) (w := p n) (p := z n)
      (fun j _ => hp n j) (htotal n) hmem
    simp only [smul_eq_mul] at hjensen
    have hpositive : 0 < ∑ j, p n j * z n j := by
      have hμ : Convex ℝ (Set.Ioi (0 : ℝ)) := convex_Ioi _
      simpa only [smul_eq_mul, Set.mem_Ioi] using Convex.sum_mem (R := ℝ) hμ (t := (Finset.univ : Finset J)) (w := p n) (z := z n)
        (fun j _ => hp n j) (htotal n) hmem
    have hm := Real.log_le_log hpositive (hbound n)
    rw [Real.log_exp] at hm
    have hs := hsignal n
    linarith)
  exact (Real.log_le_log_iff hbase zero_lt_one).mp (by simpa using hlog)

/-- A fixed state set cannot hide any two separated scores, even if the
encoding and decoding change with the scale. -/
theorem finite_state_lower_bound {X S : Type*} [Fintype X] [Fintype S]
    (score : X → ℝ) (enc : ℕ → X → S) (dec : ℕ → S → ℝ)
    (gap : ℝ) (hg : 0 < gap)
    (hsep : ∀ x y, x ≠ y → gap ≤ |score x - score y|)
    (haccuracy : ∀ ε : ℝ, 0 < ε → ∃ N : ℕ, ∀ n : ℕ, N ≤ n →
      ∀ x, |(n : ℝ) * score x - dec n (enc n x)| ≤ ε * (n : ℝ)) :
    Fintype.card X ≤ Fintype.card S := by
  obtain ⟨N, hN⟩ := haccuracy (gap / 3) (by linarith)
  let n := N + 1
  have hn0 : 0 < (n : ℝ) := by
    exact_mod_cast Nat.zero_lt_succ N
  have hn : N ≤ n := Nat.le_succ N
  refine Fintype.card_le_of_injective (enc n) ?_
  intro x y heq
  by_contra hd
  have hx := hN n hn x
  have hy := hN n hn y
  rw [heq] at hx
  have ht := abs_sub_le ((n : ℝ) * score x) (dec n (enc n y)) ((n : ℝ) * score y)
  rw [abs_sub_comm (dec n (enc n y)) ((n : ℝ) * score y)] at ht
  have hs : (n : ℝ) * gap ≤ |(n : ℝ) * score x - (n : ℝ) * score y| := by
    rw [← mul_sub, abs_mul, abs_of_pos hn0]
    exact mul_le_mul_of_nonneg_left (hsep x y hd) hn0.le
  nlinarith [mul_pos hn0 hg]

/-- Scalar-only compression is vacuous if computing the score is allowed:
for s in [0,1] there are m+1 codes and absolute decoded error at most n/m. -/
theorem scalar_quantization (s : ℝ) (hs0 : 0 ≤ s) (hs1 : s ≤ 1)
    (m n : ℕ) (hm : 0 < m) :
    ∃ k : Fin (m + 1), |(n : ℝ) * s - (n : ℝ) * (k.val : ℝ) / (m : ℝ)|
      ≤ (n : ℝ) / (m : ℝ) := by
  let k := ⌊(m : ℝ) * s⌋
  have hmR : (0 : ℝ) < (m : ℝ) := by exact_mod_cast hm
  have hnR : (0 : ℝ) ≤ (n : ℝ) := by positivity
  have hk0 : 0 ≤ k := Int.floor_nonneg.mpr (mul_nonneg hmR.le hs0)
  have hfloor : (k : ℝ) ≤ (m : ℝ) * s := Int.floor_le _
  have hceil : (m : ℝ) * s < (k : ℝ) + 1 := Int.lt_floor_add_one _
  have hkmR : (k : ℝ) ≤ (m : ℝ) :=
    hfloor.trans (by nlinarith [mul_nonneg hmR.le (sub_nonneg.mpr hs1)])
  have hkm : k ≤ (m : ℤ) := by exact_mod_cast hkmR
  have hkval : (k.toNat : ℤ) = k := Int.toNat_of_nonneg hk0
  have hkN : k.toNat ≤ m := by omega
  refine ⟨⟨k.toNat, Nat.lt_succ_of_le hkN⟩, ?_⟩
  have hkQ : (k.toNat : ℝ) = (k : ℝ) := by exact_mod_cast hkval
  simp only [hkQ]
  have hde : (k : ℝ) / (m : ℝ) ≤ s := (div_le_iff₀ hmR).mpr (by simpa [mul_comm] using hfloor)
  have hup : s - (k : ℝ) / (m : ℝ) ≤ 1 / (m : ℝ) := by
    apply (le_div_iff₀ hmR).mpr
    have hh := div_mul_cancel₀ (k : ℝ) hmR.ne'
    nlinarith
  rw [mul_div_assoc, ← mul_sub, abs_of_nonneg (mul_nonneg hnR (sub_nonneg.mpr hde))]
  simpa only [← mul_div_assoc, mul_one] using mul_le_mul_of_nonneg_left hup hnR

section LinearAudits
variable {A X S : Type*} [Fintype A]

def linearScore (h : X → A → ℝ) (w : A → ℝ) (x : X) : ℝ :=
  ∑ a, w a * h x a

def profileDistance (h : X → A → ℝ) (x y : X) : ℝ :=
  ∑ a, |h x a - h y a|

theorem linear_score_distance (h : X → A → ℝ) (w : A → ℝ)
    (hw : ∀ a, |w a| ≤ 1) (x y : X) :
    |linearScore h w x - linearScore h w y| ≤ profileDistance h x y := by
  unfold linearScore profileDistance
  rw [← Finset.sum_sub_distrib]
  calc
    _ ≤ ∑ a, |w a * h x a - w a * h y a| := Finset.abs_sum_le_sum_abs _ _
    _ ≤ ∑ a, |h x a - h y a| := by
      apply Finset.sum_le_sum
      intro a _
      rw [← mul_sub, abs_mul]
      simpa using mul_le_mul_of_nonneg_right (hw a) (abs_nonneg (h x a - h y a))

theorem attaining_linear_score (h : X → A → ℝ) (x y : X) :
    ∃ w : A → ℝ, (∀ a, |w a| ≤ 1) ∧
      linearScore h w x - linearScore h w y = profileDistance h x y := by
  classical
  let w : A → ℝ := fun a => if 0 ≤ h x a - h y a then 1 else -1
  refine ⟨w, ?_, ?_⟩
  · intro a
    change |(if 0 ≤ h x a - h y a then (1 : ℝ) else -1)| ≤ 1
    split <;> simp
  · unfold linearScore profileDistance
    rw [← Finset.sum_sub_distrib]
    apply Finset.sum_congr rfl
    intro a _
    rw [← mul_sub]
    by_cases ha : 0 ≤ h x a - h y a
    · rw [show w a = 1 by exact if_pos ha, one_mul, abs_of_nonneg ha]
    · rw [show w a = -1 by exact if_neg ha, neg_one_mul, abs_of_neg (lt_of_not_ge ha)]

/-- Sharp characterization: uniform additive error E for *all* bounded
linear queries is possible iff every encoder fiber has l1 diameter at most 2E.
The decoder is allowed to be noncomputable. -/
theorem linear_audit_iff (h : X → A → ℝ) (enc : X → S) (E : ℝ) :
    (∃ dec : (A → ℝ) → S → ℝ, ∀ w, (∀ a, |w a| ≤ 1) → ∀ x,
      |linearScore h w x - dec w (enc x)| ≤ E) ↔
    (∀ x y, enc x = enc y → profileDistance h x y ≤ 2 * E) := by
  constructor
  · rintro ⟨dec, hd⟩ x y heq
    obtain ⟨w, hw, hreach⟩ := attaining_linear_score h x y
    have hx := hd w hw x
    have hy := hd w hw y
    rw [heq] at hx
    have hp := le_abs_self (linearScore h w x - dec w (enc y))
    have hm := neg_abs_le (linearScore h w y - dec w (enc y))
    linarith
  · intro hd
    let vals (w : A → ℝ) (s : S) : Set ℝ :=
      { u | ∃ x : X, enc x = s ∧ linearScore h w x = u }
    refine ⟨fun w s => sSup (vals w s) - E, ?_⟩
    intro w hw x
    have hm : linearScore h w x ∈ vals w (enc x) := ⟨x, rfl, rfl⟩
    have hu : ∀ u ∈ vals w (enc x), u ≤ linearScore h w x + 2 * E := by
      rintro u ⟨y, hy, rfl⟩
      have hh := (linear_score_distance h w hw y x).trans (hd y x hy)
      linarith [le_abs_self (linearScore h w y - linearScore h w x)]
    have hb : BddAbove (vals w (enc x)) := ⟨_, hu⟩
    have hbelow := le_csSup hb hm
    have habove := csSup_le ⟨_, hm⟩ hu
    exact abs_le.mpr ⟨by linarith, by linarith⟩

end LinearAudits

/-- The two histogram entries for a binary word with k ones. -/
def binaryProfile (n : ℕ) (k : Fin (n + 1)) (a : Fin 2) : ℝ :=
  if a = 0 then (k.val : ℝ) else (n : ℝ) - (k.val : ℝ)

theorem binary_distance (n : ℕ) (x y : Fin (n + 1)) :
    profileDistance (binaryProfile n) x y =
      2 * |(x.val : ℝ) - (y.val : ℝ)| := by
  unfold profileDistance
  rw [Fin.sum_univ_two]
  simp [binaryProfile]
  rw [abs_sub_comm (y.val : ℝ) (x.val : ℝ)]
  ring

/-- Sharp lower bound for binary histograms and integer additive error r. -/
theorem binary_lower (n r : ℕ) {S : Type*} [Fintype S] (enc : Fin (n+1) → S)
    (dec : (Fin 2 → ℝ) → S → ℝ)
    (h : ∀ w, (∀ a, |w a| ≤ 1) → ∀ x,
      |linearScore (binaryProfile n) w x - dec w (enc x)| ≤ (r : ℝ)) :
    n / (r+1) + 1 ≤ Fintype.card S := by
  have hd := (linear_audit_iff (binaryProfile n) enc (r : ℝ)).mp ⟨dec, h⟩
  let f (i : Fin (n/(r+1)+1)) : Fin (n+1) := ⟨i.val * (r+1), Nat.lt_succ_of_le
    ((Nat.le_div_iff_mul_le (Nat.succ_pos r)).mp (Nat.le_of_lt_succ i.isLt))⟩
  have hinj : Function.Injective (enc ∘ f) := by
    intro i j heq
    have hh := hd (f i) (f j) heq
    rw [binary_distance] at hh
    change 2 * |((i.val * (r+1) : ℕ) : ℝ) - ((j.val * (r+1) : ℕ) : ℝ)| ≤ 2 * (r : ℝ) at hh
    push_cast at hh
    by_contra hne
    have hdij : i.val ≠ j.val := fun e => hne (Fin.ext e)
    have hgap : (1 : ℝ) ≤ |(i.val : ℝ) - (j.val : ℝ)| := by
      rcases lt_or_gt_of_ne hdij with hlt | hgt
      · have hle : (i.val : ℝ) + 1 ≤ (j.val : ℝ) := by exact_mod_cast hlt
        rw [abs_of_nonpos (by linarith)]
        linarith
      · have hle : (j.val : ℝ) + 1 ≤ (i.val : ℝ) := by exact_mod_cast hgt
        rw [abs_of_nonneg (by linarith)]
        linarith
    rw [← sub_mul, abs_mul, abs_of_nonneg (by positivity : 0 ≤ (r : ℝ) + 1)] at hh
    have hm := mul_le_mul_of_nonneg_right hgap (by positivity : 0 ≤ (r : ℝ) + 1)
    linarith
  simpa using Fintype.card_le_of_injective (enc ∘ f) hinj

/-- A quotient by blocks of r+1 consecutive counts attains that lower bound. -/
theorem binary_upper (n r : ℕ) :
    ∃ (enc : Fin (n+1) → Fin (n/(r+1)+1)) (dec : (Fin 2 → ℝ) → Fin (n/(r+1)+1) → ℝ),
      ∀ w, (∀ a, |w a| ≤ 1) → ∀ x,
      |linearScore (binaryProfile n) w x - dec w (enc x)| ≤ (r : ℝ) := by
  let enc (x : Fin (n+1)) : Fin (n/(r+1)+1) :=
    ⟨x.val/(r+1), Nat.lt_succ_of_le (Nat.div_le_div_right (Nat.le_of_lt_succ x.isLt))⟩
  refine ⟨enc, (linear_audit_iff (binaryProfile n) enc (r : ℝ)).mpr ?_⟩
  intro x y heq
  have hq : x.val / (r+1) = y.val / (r+1) := congrArg Fin.val heq
  have hx := Nat.mod_add_div x.val (r+1)
  have hy := Nat.mod_add_div y.val (r+1)
  rw [hq] at hx
  have hrx : x.val % (r+1) ≤ r := Nat.le_of_lt_succ (Nat.mod_lt _ (Nat.succ_pos r))
  have hry : y.val % (r+1) ≤ r := Nat.le_of_lt_succ (Nat.mod_lt _ (Nat.succ_pos r))
  have hxy : x.val ≤ y.val + r := by omega
  have hyx : y.val ≤ x.val + r := by omega
  have hxyR : (x.val : ℝ) ≤ (y.val : ℝ) + (r : ℝ) := by exact_mod_cast hxy
  have hyxR : (y.val : ℝ) ≤ (x.val : ℝ) + (r : ℝ) := by exact_mod_cast hyx
  rw [binary_distance]
  have hh : |(x.val : ℝ) - (y.val : ℝ)| ≤ (r : ℝ) :=
    abs_le.mpr ⟨by linarith, by linarith⟩
  linarith

/-- The optimal binary compressor has an explicit, rational midpoint decoder,
so the upper bound does not require the noncomputable supremum construction. -/
theorem binary_midpoint (n r : ℕ) (x : Fin (n+1)) (w : Fin 2 → ℝ)
    (hw : ∀ a, |w a| ≤ 1) :
    let mid : ℝ := ((x.val / (r+1) : ℕ) : ℝ) * ((r : ℝ) + 1) + (r : ℝ) / 2
    |linearScore (binaryProfile n) w x -
      (w 0 * mid + w 1 * ((n : ℝ) - mid))| ≤ (r : ℝ) := by
  let m := x.val % (r+1)
  have he : (m : ℝ) + (r : ℝ) * (↑(x.val / (r+1)) : ℝ) + (↑(x.val / (r+1)) : ℝ) =
      (x.val : ℝ) := by
    have hh := Nat.mod_add_div x.val (r+1)
    change m + (r+1) * (x.val/(r+1)) = x.val at hh
    have hR : (m : ℝ) + ((r : ℝ) + 1) * (↑(x.val / (r+1)) : ℝ) = (x.val : ℝ) := by exact_mod_cast hh
    linarith
  have hm0 : (0 : ℝ) ≤ (m : ℝ) := by positivity
  have hm1 : (m : ℝ) ≤ (r : ℝ) := by
    exact_mod_cast (Nat.le_of_lt_succ (Nat.mod_lt x.val (Nat.succ_pos r)))
  have hwD := (abs_sub_le (w 0) 0 (w 1))
  simp only [sub_zero, zero_sub, abs_neg] at hwD
  have hwD' : |w 0 - w 1| ≤ 2 := by linarith [hw 0, hw 1]
  dsimp only
  set mid : ℝ := ((x.val / (r+1) : ℕ) : ℝ) * ((r : ℝ) + 1) + (r : ℝ) / 2 with hmdef
  have hmid : |(x.val : ℝ) - mid| ≤ (r : ℝ)/2 := by
    apply abs_le.mpr
    rw [hmdef]
    constructor <;> nlinarith
  unfold linearScore
  rw [Fin.sum_univ_two]
  simp [binaryProfile]
  rw [show w 0 * (x.val : ℝ) + w 1 * ((n : ℝ) - (x.val : ℝ)) -
      (w 0 * mid + w 1 * ((n : ℝ) - mid)) = (w 0 - w 1) * ((x.val : ℝ) - mid) by ring, abs_mul]
  have hh := mul_le_mul hwD' hmid (abs_nonneg _) (by norm_num : (0 : ℝ) ≤ 2)
  linarith

section Words
variable {A : Type*} [Fintype A] [DecidableEq A] {n : ℕ}

/-- A score-independent summary: one count for each letter. -/
def histogram (x : Fin n → A) (a : A) : ℕ := (Finset.univ.filter fun i => x i = a).card

def wordScore (w : A → ℝ) (x : Fin n → A) : ℝ := ∑ i, w (x i)

/-- The same histogram decodes every additive scoring rule exactly. -/
theorem score_from_histogram (w : A → ℝ) (x : Fin n → A) :
    wordScore w x = ∑ a, (histogram x a : ℝ) * w a := by
  classical
  unfold wordScore
  calc
    (∑ i, w (x i)) = ∑ i, ∑ a : A, if x i = a then w a else 0 := by
      apply Finset.sum_congr rfl
      intro i _
      simp [eq_comm]
    _ = ∑ a : A, ∑ i, if x i = a then w a else 0 := Finset.sum_comm
    _ = ∑ a, (histogram x a : ℝ) * w a := by
      apply Finset.sum_congr rfl
      intro a _
      rw [histogram, ← Finset.sum_filter]; simp [nsmul_eq_mul]

/-- The state type has only (n+1)^|A| candidate records. -/
def histogramCode (x : Fin n → A) : A → Fin (n + 1) := fun a =>
  ⟨histogram x a, Nat.lt_succ_of_le (by
    simpa [histogram] using Finset.card_filter_le (s := (Finset.univ : Finset (Fin n))) (fun i => x i = a))⟩

theorem histogram_code_capacity :
    Fintype.card (A → Fin (n + 1)) = (n + 1) ^ Fintype.card A := by simp

/-- Every exact, score-independent encoder must distinguish distinct histograms.
It suffices to query one-letter indicator scores. -/
theorem must_preserve_histogram {S : Type*} (enc : (Fin n → A) → S)
    (dec : (A → ℝ) → S → ℝ)
    (hexact : ∀ w x, dec w (enc x) = wordScore w x)
    {x y : Fin n → A} (h : enc x = enc y) :
    histogram x = histogram y := by
  funext a
  let w : A → ℝ := fun b => if b = a then 1 else 0
  have hs := (hexact w x).symm.trans ((congrArg (dec w) h).trans (hexact w y))
  rw [score_from_histogram, score_from_histogram] at hs
  have hc : (histogram x a : ℝ) = (histogram y a : ℝ) := by simpa [w] using hs
  exact_mod_cast hc

end Words
example : 1000000 / (1000 + 1) + 1 = (1000 : ℕ) := by norm_num

end CompressibleAmplification

#print axioms CompressibleAmplification.finite_random_certificate
#print axioms CompressibleAmplification.linear_audit_iff
#print axioms CompressibleAmplification.binary_lower
#print axioms CompressibleAmplification.binary_upper
#print axioms CompressibleAmplification.binary_midpoint
