import Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Order
import Mathlib.Analysis.NormedSpace.HahnBanach.Separation
import Mathlib.Analysis.Convex.Topology
import Mathlib.Tactic

open scoped CStarAlgebra
open Set
namespace CStarBalancing

noncomputable def cut (s u : ℝ) : ℝ := s / max s u

theorem cut_continuous {s : ℝ} (hs : 0 < s) : Continuous (cut s) := by
  unfold cut
  exact continuous_const.div (continuous_const.max continuous_id) (fun u => ne_of_gt (hs.trans_le (le_max_left s u)))

theorem cut_bounds {s u : ℝ} (hs : 0 < s) (hu : 0 ≤ u) :
    0 ≤ cut s u ∧ cut s u ≤ 1 ∧ u * cut s u ≤ s ∧ 1-cut s u ≤ u/(4*s) := by
  have hp : 0 < max s u := hs.trans_le (le_max_left _ _)
  refine ⟨div_nonneg hs.le hp.le, (div_le_one hp).2 (le_max_left _ _), ?_, ?_⟩
  · rw [cut, ← mul_div_assoc]
    exact (div_le_iff₀ hp).2 (by nlinarith [mul_nonneg hs.le (sub_nonneg.mpr (le_max_right s u))])
  · unfold cut
    by_cases h : u ≤ s
    · rw [max_eq_left h, div_self (ne_of_gt hs), sub_self]
      positivity
    · have hpos : 0 < u := by linarith
      rw [max_eq_right (le_of_not_ge h)]
      apply (le_div_iff₀ (by positivity : 0 < 4*s)).2
      apply (mul_le_mul_right hpos).mp
      have he : (1-s/u)*(4*s)*u = (u-s)*(4*s) := by field_simp
      rw [he]
      nlinarith [sq_nonneg (u-2*s)]

section Operator
variable {A : Type*} [CStarAlgebra A] [PartialOrder A] [StarOrderedRing A]

theorem operator_cutoff (b : A) (s : ℝ) (hs : 0 < s) :
    ∃ l : A, 0 ≤ l ∧ l ≤ 1 ∧ b*l*star b ≤ algebraMap ℝ A s ∧
      1-l ≤ (1/(4*s):ℝ) • (star b*b) := by
  let a := star b * b
  have ha : 0 ≤ a := star_mul_self_nonneg b
  have hsa : IsSelfAdjoint a := .of_nonneg ha
  have hc := (cut_continuous hs).continuousOn (s := spectrum ℝ a)
  let l := cfc (cut s) a
  have hl : 0 ≤ l := cfc_nonneg (fun u hu => (cut_bounds hs (spectrum_nonneg_of_nonneg ha hu)).1)
  have hl1 : l ≤ 1 := cfc_le_one _ _ (fun u hu => (cut_bounds hs (spectrum_nonneg_of_nonneg ha hu)).2.1)
  have hdef : 1-l ≤ (1/(4*s):ℝ) • a := by
    have h := cfc_mono (a := a) (f := fun u => 1-cut s u) (g := fun u => (1/(4*s))*u)
      (fun u hu => by
        have h := (cut_bounds hs (spectrum_nonneg_of_nonneg ha hu)).2.2.2
        simpa [div_eq_mul_inv,mul_comm] using h)
      (continuous_const.sub (cut_continuous hs)).continuousOn
      (continuous_const.mul continuous_id).continuousOn
    rw [cfc_sub (fun _ : ℝ => 1) (cut s) a continuous_const.continuousOn hc,
      cfc_const_one ℝ a hsa, cfc_const_mul_id (1/(4*s)) a hsa] at h
    exact h
  let f := fun u : ℝ => Real.sqrt (cut s u)
  have hf : Continuous f := Real.continuous_sqrt.comp (cut_continuous hs)
  let y := cfc f a
  have hy : 0 ≤ y := cfc_nonneg (fun u hu => Real.sqrt_nonneg _)
  have hys : star y = y := IsSelfAdjoint.of_nonneg hy
  have hyy : y*y=l := by
    change cfc f a * cfc f a = cfc (cut s) a
    rw [← cfc_mul f f a hf.continuousOn hf.continuousOn]
    exact cfc_congr (fun u hu => Real.mul_self_sqrt ((cut_bounds hs (spectrum_nonneg_of_nonneg ha hu)).1))
  have hyay : y*a*y ≤ algebraMap ℝ A s := by
    have he : y*a*y = cfc (fun u => f u * id u * f u) a := by
      rw [cfc_mul (fun u => f u * id u) f a (hf.mul continuous_id).continuousOn hf.continuousOn,
        cfc_mul f id a hf.continuousOn continuous_id.continuousOn, cfc_id ℝ a]
    rw [he]
    apply cfc_le_algebraMap _ _ _ _ ((hf.mul continuous_id).mul hf).continuousOn hsa
    intro u hu
    change Real.sqrt (cut s u) * u * Real.sqrt (cut s u) ≤ s
    rw [mul_comm (Real.sqrt (cut s u)) u, mul_assoc,
      Real.mul_self_sqrt ((cut_bounds hs (spectrum_nonneg_of_nonneg ha hu)).1)]
    exact (cut_bounds hs (spectrum_nonneg_of_nonneg ha hu)).2.2.1
  let x := b*y
  have hx : star x*x ≤ algebraMap ℝ A s := by
    simpa [x,a,star_mul,hys,mul_assoc] using hyay
  have hnorm := (CStarAlgebra.norm_le_iff_le_algebraMap (star x*x) hs.le (star_mul_self_nonneg x)).2 hx
  have hout : x*star x ≤ algebraMap ℝ A s := by
    apply (CStarAlgebra.norm_le_iff_le_algebraMap (x*star x) hs.le (mul_star_self_nonneg x)).1
    simpa [CStarRing.norm_self_mul_star, CStarRing.norm_star_mul_self] using hnorm
  refine ⟨l,hl,hl1,?_,hdef⟩
  have he : b*l*star b = x*star x := by
    rw [← hyy]
    simp only [x,star_mul,hys,mul_assoc]
  rwa [he]

/-- Exact, dimension-free balancing for any positive normalized real-linear
functional on any unital C-star algebra. No compactness or matrix assumption. -/
theorem scalar_state_balancing (b : A) (phi : A →ₗ[ℝ] ℝ)
    (phi_pos : ∀ a : A, 0 ≤ a → 0 ≤ phi a) (phi_one : phi 1 = 1)
    (hmean : phi (star b*b) ≤ 1) (q : ℝ) (hq0 : 0 ≤ q) (hq1 : q < 1) :
    let w := max q (1/2)
    ∃ r : A, 0 ≤ r ∧ phi r = 1 ∧ q • r ≤ 1 ∧ r ≤ algebraMap ℝ A 2 ∧
      b*r*star b ≤ algebraMap ℝ A (1/(4*w*(1-w))) := by
  dsimp only
  let w := max q (1/2 : ℝ)
  have hw0 : 0 < w := lt_of_lt_of_le (by norm_num) (le_max_right q (1/2))
  have hw1 : w < 1 := max_lt hq1 (by norm_num)
  have hwq : q ≤ w := le_max_left _ _
  have hw2 : 1/2 ≤ w := le_max_right _ _
  let s := 1/(4*(1-w))
  have hs : 0 < s := one_div_pos.mpr (mul_pos (by norm_num) (sub_pos.mpr hw1))
  obtain ⟨l,hl,hl1,hout,hdef⟩ := operator_cutoff b s hs
  have mono : Monotone phi := by
    intro x y h
    have hh := phi_pos (y-x) (sub_nonneg.mpr h)
    rw [map_sub] at hh
    linarith
  have hden : 1/(4*s) = 1-w := by
    dsimp [s]
    field_simp
  have hphil : w ≤ phi l := by
    have hh := mono hdef
    rw [map_sub,phi_one,map_smul,hden] at hh
    dsimp at hh
    nlinarith [mul_le_mul_of_nonneg_left hmean (by linarith : 0 ≤ 1-w)]
  have hp : 0 < phi l := hw0.trans_le hphil
  let k := 1/phi l
  have hk : 0 ≤ k := by dsimp [k]; positivity
  have hkw : k ≤ 1/w := one_div_le_one_div_of_le hw0 hphil
  let r := k • l
  have hr : 0 ≤ r := smul_nonneg hk hl
  have hrphi : phi r = 1 := by
    change phi (k • l) = 1
    rw [map_smul]
    change (1/phi l)*phi l = 1
    field_simp
  have hrle : r ≤ algebraMap ℝ A k := by
    simpa [r, Algebra.algebraMap_eq_smul_one] using (smul_le_smul_of_nonneg_left hl1 hk)
  have hqcap : q • r ≤ 1 := by
    have h := smul_le_smul_of_nonneg_left hrle hq0
    rw [Algebra.algebraMap_eq_smul_one, smul_smul] at h
    have hqk : q*k ≤ 1 := by
      dsimp [k]
      rw [mul_one_div]
      exact (div_le_one hp).2 (hwq.trans hphil)
    calc
      _ ≤ (q*k) • (1:A) := by simpa [r,smul_smul] using h
      _ ≤ 1 • (1:A) := smul_le_smul_of_nonneg_right hqk zero_le_one
      _ = 1 := one_smul ℝ _
  have hk2 : k ≤ 2 := hkw.trans (by
    apply (div_le_iff₀ hw0).2
    linarith)
  have hr2 : r ≤ algebraMap ℝ A 2 := by
    apply hrle.trans
    simp only [Algebra.algebraMap_eq_smul_one]
    exact smul_le_smul_of_nonneg_right hk2 zero_le_one
  have hfinal : b*r*star b ≤ algebraMap ℝ A (1/(4*w*(1-w))) := by
    have h := smul_le_smul_of_nonneg_left hout hk
    simp only [Algebra.algebraMap_eq_smul_one,smul_smul] at h
    have he : b*r*star b = k • (b*l*star b) := by
      simp [r, mul_smul_comm, smul_mul_assoc]
    rw [he]
    apply h.trans
    rw [Algebra.algebraMap_eq_smul_one]
    apply smul_le_smul_of_nonneg_right _ zero_le_one
    calc
      k*s ≤ (1/w)*s := mul_le_mul_of_nonneg_right hkw hs.le
      _ = 1/(4*w*(1-w)) := by
        dsimp [s]
        field_simp [ne_of_gt hw0, ne_of_gt (sub_pos.mpr hw1)]
        ring
  exact ⟨r,hr,hrphi,hqcap,hr2,hfinal⟩

/-- Cutoff in an approximate support, not requiring a projection. -/
theorem compressed_cutoff (b e : A) (he : 0 ≤ e) (he1 : e ≤ 1) (s : ℝ) (hs : 0 < s) :
    ∃ k : A, 0 ≤ k ∧ k ≤ e*e ∧ k ≤ 1 ∧ b*k*star b ≤ algebraMap ℝ A s ∧
      e*e-k ≤ (1/(4*s):ℝ) • (e*e*(star b*b)*e*e) := by
  obtain ⟨l,hl,hl1,hout,hdef⟩ := operator_cutoff (b*e) s hs
  have hes : star e = e := IsSelfAdjoint.of_nonneg he
  let k := e*l*e
  have hk : 0 ≤ k := conjugate_nonneg_of_nonneg hl he
  have hk1 : k ≤ e*e := by simpa [k] using conjugate_le_conjugate_of_nonneg hl1 he
  have he2 : e*e ≤ 1 := by
    have hh := CStarAlgebra.pow_antitone he he1 (show 0 ≤ (2:ℕ) by norm_num)
    simpa [pow_two] using hh
  have hkout : b*k*star b ≤ algebraMap ℝ A s := by
    simpa [k,star_mul,hes,mul_assoc] using hout
  have hkdef : e*e-k ≤ (1/(4*s):ℝ) • (e*e*(star b*b)*e*e) := by
    have hh := conjugate_le_conjugate_of_nonneg hdef he
    have hL : e*(1-l)*e = e*e-k := by dsimp [k]; noncomm_ring
    rw [hL] at hh
    simpa [star_mul,hes,mul_smul_comm,smul_mul_assoc,mul_assoc] using hh
  exact ⟨k,hk,hk1,hk1.trans he2,hkout,hkdef⟩

/-- Operator Young inequality proved by completing a noncommutative square.
The parameter t is not discretized. -/
theorem support_young (a p : A) (ha : 0 ≤ a) (hp : 0 ≤ p) (t : ℝ) :
    t • a ≤ (t+1) • (p*a*p) + (t*t+t) • ((1-p)*a*(1-p)) := by
  let d := 1-p
  have hsp : IsSelfAdjoint p := .of_nonneg hp
  have hd : IsSelfAdjoint d := by
    change star (1-p) = 1-p
    simp [hsp.star_eq]
  have hs : IsSelfAdjoint (p-t • d) := by
    change star (p-t • d) = p-t • d
    simp [hsp.star_eq,hd.star_eq]
  have h := hs.conjugate_nonneg ha
  have hsum : (p+d)*a*(p+d) = a := by
    simp [d]
  have hid : (p-t • d)*a*(p-t • d) =
      (t+1) • (p*a*p) + (t*t+t) • (d*a*d) - t • ((p+d)*a*(p+d)) := by
    simp only [sub_mul,mul_sub,add_mul,mul_add,smul_mul_assoc,mul_smul_comm,smul_smul,smul_add]
    module
  rw [hid,hsum] at h
  exact sub_nonneg.mp h

end Operator

theorem interior_lift {V : Type*} [NormedAddCommGroup V] [NormedSpace ℝ V]
    {S : Set V} {a : V} (hconv : Convex ℝ S) (hin : (interior S).Nonempty)
    (h : a ∈ interior (closure S)) : a ∈ S := by
  rw [hconv.interior_closure_eq_interior_of_nonempty_interior hin] at h
  exact interior_subset h

theorem closure_lift {V : Type*} [NormedAddCommGroup V] [NormedSpace ℝ V]
    {S : Set V} {a : V} (hconv : Convex ℝ S)
    (test : ∀ f : V →L[ℝ] ℝ, ∀ eps > 0, ∃ y ∈ S, f a - eps ≤ f y) :
    a ∈ closure S := by
  by_contra hn
  obtain ⟨f,u,hs,ha⟩ := geometric_hahn_banach_closed_point hconv.closure isClosed_closure hn
  obtain ⟨y,hy,hy'⟩ := test f ((f a-u)/2) (by linarith)
  have hh := hs y (subset_closure hy)
  linarith

end CStarBalancing
#print axioms CStarBalancing.operator_cutoff
#print axioms CStarBalancing.interior_lift
#print axioms CStarBalancing.closure_lift

#print axioms CStarBalancing.scalar_state_balancing

#print axioms CStarBalancing.compressed_cutoff
#print axioms CStarBalancing.support_young
