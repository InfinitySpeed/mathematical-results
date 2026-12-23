import Mathlib.Analysis.NormedSpace.HahnBanach.Extension
import Mathlib.Analysis.CStarAlgebra.ContinuousFunctionalCalculus.Order
import Mathlib.Tactic

namespace CStarBalancing
open Set

section Ordered
variable {V : Type*} [NormedAddCommGroup V] [NormedSpace ℝ V]

/-- Ordered-unit Hahn–Banach decomposition from an explicit norm geometry.
The positivity predicate is represented by P and the only required fact about
it is the displayed order-unit norm bound. -/
theorem order_unit_decomposition (u : V) (hu : ‖u‖ = 1)
    (shift : ∀ (x : V) (t : ℝ), ‖(x + t • u, -x + t • u)‖ = ‖x‖ + |t|)
    (P : V → Prop) (hP : ∀ x, P x → ‖‖x‖ • u - x‖ ≤ ‖x‖)
    (f : V →L[ℝ] ℝ) :
    ∃ fp fm : V →L[ℝ] ℝ, (∀ x, P x → 0 ≤ fp x) ∧
      (∀ x, P x → 0 ≤ fm x) ∧ f = fp-fm ∧ fp u + fm u = ‖f‖ := by
  let X := LinearMap.fst ℝ V ℝ
  let Y := LinearMap.snd ℝ V ℝ
  let U := Y.smulRight u
  let T : V × ℝ →ₗ[ℝ] V × V := (X+U).prod (-X+U)
  have hT (z : V × ℝ) : T z = (z.1 + z.2 • u,-z.1 + z.2 • u) := rfl
  have ht_norm (z : V × ℝ) : ‖T z‖ = ‖z.1‖ + |z.2| := by rw [hT,shift]
  have hTinj : Function.Injective T := by
    intro x y he
    have hz : T (x-y)=0 := by rw [map_sub,he,sub_self]
    have hn := ht_norm (x-y)
    rw [hz,norm_zero] at hn
    have h1 : ‖(x-y).1‖ = 0 := by linarith [norm_nonneg (x-y).1,abs_nonneg (x-y).2]
    have h2 : |(x-y).2| = 0 := by linarith [norm_nonneg (x-y).1,abs_nonneg (x-y).2]
    apply Prod.ext
    · exact sub_eq_zero.mp (norm_eq_zero.mp h1)
    · exact sub_eq_zero.mp (abs_eq_zero.mp h2)
  let e := LinearEquiv.ofInjective T hTinj
  let k : V × ℝ →ₗ[ℝ] ℝ := f.toLinearMap.comp X + ‖f‖ • Y
  let l : LinearMap.range T →ₗ[ℝ] ℝ := k.comp e.symm.toLinearMap
  have hbound (z : LinearMap.range T) : ‖l z‖ ≤ ‖f‖*‖z‖ := by
    obtain ⟨x,rfl⟩ := e.surjective z
    have hl : l (e x) = f x.1 + ‖f‖*x.2 := by
      change k (e.symm (e x)) = _
      rw [e.symm_apply_apply]
      rfl
    have he : ‖e x‖ = ‖T x‖ := rfl
    rw [hl,he,ht_norm,mul_add]
    calc
      ‖f x.1 + ‖f‖ * x.2‖ ≤ ‖f x.1‖ + ‖‖f‖ * x.2‖ := norm_add_le _ _
      _ ≤ ‖f‖*‖x.1‖ + ‖f‖*|x.2| := by
        rw [norm_mul, Real.norm_eq_abs x.2, Real.norm_eq_abs ‖f‖, abs_of_nonneg (norm_nonneg f)]
        exact add_le_add_right (f.le_opNorm _) _
  let lc := l.mkContinuous ‖f‖ hbound
  have hlc : ‖lc‖ ≤ ‖f‖ := ContinuousLinearMap.opNorm_le_bound lc (norm_nonneg _) hbound
  obtain ⟨g,hg,hgn⟩ := exists_extension_norm_eq (LinearMap.range T) lc
  have hgn' : ‖g‖ ≤ ‖f‖ := hgn ▸ hlc
  have hgAnti (x : V) : g (x,-x) = f x := by
    have hh := hg (e (x,0))
    change g (T (x,0)) = k (e.symm (e (x,0))) at hh
    rw [e.symm_apply_apply,hT] at hh
    simpa [k,X,Y] using hh
  have hgUnit : g (u,u) = ‖f‖ := by
    have hh := hg (e (0,1))
    change g (T (0,1)) = k (e.symm (e (0,1))) at hh
    rw [e.symm_apply_apply,hT] at hh
    simpa [k,X,Y] using hh
  let fp := g.comp (ContinuousLinearMap.inl ℝ V V)
  let fm := g.comp (ContinuousLinearMap.inr ℝ V V)
  have heq : ∀ a b : V, g (a,b) = fp a + fm b := by
    intro a b
    change g (a,b) = g (a,0)+g (0,b)
    rw [← map_add]
    congr 1 <;> simp
  have hpUnit : fp u+fm u = ‖f‖ := by rw [← heq,hgUnit]
  have hpeq (x : V) : f x = fp x-fm x := by
    rw [← hgAnti x,heq,map_neg]
    ring
  have hposL (x : V) (hx : P x) : 0 ≤ fp x := by
    have hnorm : ‖(‖x‖ • u-x,‖x‖ • u)‖ ≤ ‖x‖ := by
      rw [Prod.norm_def,norm_smul,hu,mul_one,Real.norm_eq_abs,abs_of_nonneg (norm_nonneg x)]
      exact max_le (hP x hx) le_rfl
    have hb := g.le_opNorm (‖x‖ • u-x,‖x‖ • u)
    have hbr : g (‖x‖ • u-x,‖x‖ • u) ≤ ‖f‖*‖x‖ := by
      exact (Real.le_norm_self _).trans (hb.trans (mul_le_mul hgn' hnorm (norm_nonneg _) (norm_nonneg _)))
    rw [heq,map_sub,map_smul,map_smul,smul_eq_mul,smul_eq_mul] at hbr
    nlinarith [congrArg (fun y : ℝ => ‖x‖*y) hpUnit]
  have hposR (x : V) (hx : P x) : 0 ≤ fm x := by
    have hnorm : ‖(‖x‖ • u,‖x‖ • u-x)‖ ≤ ‖x‖ := by
      rw [Prod.norm_def,norm_smul,hu,mul_one,Real.norm_eq_abs,abs_of_nonneg (norm_nonneg x)]
      exact max_le le_rfl (hP x hx)
    have hb := g.le_opNorm (‖x‖ • u,‖x‖ • u-x)
    have hbr : g (‖x‖ • u,‖x‖ • u-x) ≤ ‖f‖*‖x‖ := by
      exact (Real.le_norm_self _).trans (hb.trans (mul_le_mul hgn' hnorm (norm_nonneg _) (norm_nonneg _)))
    rw [heq,map_sub,map_smul,map_smul,smul_eq_mul,smul_eq_mul] at hbr
    nlinarith [congrArg (fun y : ℝ => ‖x‖*y) hpUnit]
  refine ⟨fp,fm,hposL,hposR,?_,hpUnit⟩
  ext x
  exact hpeq x

/-- Real functionals almost attain the positive end of their norm on the unit ball. -/
theorem norm_approx (f : V →L[ℝ] ℝ) (eps : ℝ) (he : 0 < eps) :
    ∃ x, ‖x‖ ≤ 1 ∧ ‖f‖-eps < f x := by
  by_contra hn
  push_neg at hn
  have hn0 : 0 ≤ ‖f‖-eps := by
    simpa using hn 0 (by simp)
  have hc : ‖f‖ ≤ ‖f‖-eps := by
    apply f.opNorm_le_bound hn0
    intro x
    by_cases h : x=0
    · simp [h]
    · have hp : 0 < ‖x‖ := norm_pos_iff.mpr h
      let y := ‖x‖⁻¹ • x
      have hy : ‖y‖ ≤ 1 := by
        dsimp [y]
        rw [norm_smul,Real.norm_eq_abs,abs_of_nonneg (inv_nonneg.mpr (norm_nonneg _)),inv_mul_cancel₀ (ne_of_gt hp)]
      have h1 := hn y hy
      have h2 := hn (-y) (by rwa [norm_neg])
      rw [map_neg] at h2
      have h3 : |f y| ≤ ‖f‖-eps := abs_le.mpr ⟨by linarith, h1⟩
      rw [Real.norm_eq_abs]
      change |f (‖x‖⁻¹ • x)| ≤ ‖f‖-eps at h3
      rw [map_smul,smul_eq_mul,abs_mul,abs_of_nonneg (inv_nonneg.mpr (norm_nonneg _)),← div_eq_inv_mul] at h3
      exact (div_le_iff₀ hp).mp h3
  linarith

end Ordered
open scoped CStarAlgebra
section ActualCStar
variable {A : Type*} [CStarAlgebra A] [PartialOrder A] [StarOrderedRing A] [Nontrivial A]

abbrev SA (A : Type*) [CStarAlgebra A] := ↥(selfAdjoint.submodule ℝ A)

def unitSA : SA A := ⟨1,by change star (1:A) = 1; simp⟩

theorem shift_norm (a : SA A) (t : ℝ) :
    ‖(a+t • unitSA,-a+t • unitSA)‖ = ‖a‖+|t| := by
  let x : A := a
  have hx : IsSelfAdjoint x := a.property
  change max ‖x+t • (1:A)‖ ‖-x+t • (1:A)‖ = ‖x‖+|t|
  let m := max ‖x+t • (1:A)‖ ‖-x+t • (1:A)‖
  have hm : 0 ≤ m := (norm_nonneg _).trans (le_max_left _ _)
  have he1 : cfc (fun r : ℝ => r+t) x = x+t • (1:A) := by
    change cfc (fun r : ℝ => id r+t) x = _
    rw [cfc_add_const t id x continuous_id.continuousOn hx, cfc_id ℝ x hx, Algebra.algebraMap_eq_smul_one]
  have he2 : cfc (fun r : ℝ => -r+t) x = -x+t • (1:A) := by
    change cfc (fun r : ℝ => -id r+t) x = _
    rw [cfc_add_const t (fun r : ℝ => -id r) x continuous_neg.continuousOn hx, cfc_neg id x,
      cfc_id ℝ x hx, Algebra.algebraMap_eq_smul_one]
  have H1 : ∀ r ∈ spectrum ℝ x, ‖r+t‖ ≤ m := by
    apply (norm_cfc_le_iff (a:=x) (f:=fun r => r+t) hm).1
    rw [he1]
    exact le_max_left _ _
  have H2 : ∀ r ∈ spectrum ℝ x, ‖-r+t‖ ≤ m := by
    apply (norm_cfc_le_iff (a:=x) (f:=fun r => -r+t) hm).1
    rw [he2]
    exact le_max_right _ _
  have hlow : ‖x‖+|t| ≤ m := by
    rcases CStarAlgebra.norm_or_neg_norm_mem_spectrum hx with h|h
    · have h1 := H1 ‖x‖ h
      have h2 := H2 ‖x‖ h
      rw [Real.norm_eq_abs,abs_le] at h1 h2
      by_cases ht : 0 ≤ t
      · rw [abs_of_nonneg ht]; linarith
      · rw [abs_of_neg (lt_of_not_ge ht)]; linarith
    · have h1 := H1 (-‖x‖) h
      have h2 := H2 (-‖x‖) h
      rw [Real.norm_eq_abs,abs_le] at h1 h2
      by_cases ht : 0 ≤ t
      · rw [abs_of_nonneg ht]; linarith
      · rw [abs_of_neg (lt_of_not_ge ht)]; linarith
  apply le_antisymm ?_ hlow
  apply max_le
  · exact (norm_add_le _ _).trans (by rw [norm_smul,norm_one,mul_one,Real.norm_eq_abs])
  · exact (norm_add_le _ _).trans (by rw [norm_neg,norm_smul,norm_one,mul_one,Real.norm_eq_abs])

theorem cstar_jordan_decomposition (f : SA A →L[ℝ] ℝ) :
    ∃ fp fm : SA A →L[ℝ] ℝ, (∀ x : SA A, 0 ≤ (x:A) → 0 ≤ fp x) ∧
      (∀ x : SA A, 0 ≤ (x:A) → 0 ≤ fm x) ∧ f = fp-fm ∧ fp unitSA + fm unitSA = ‖f‖ := by
  apply order_unit_decomposition unitSA (by change ‖(1:A)‖=1; exact norm_one) shift_norm
    (fun x : SA A => 0 ≤ (x:A)) ?_ f
  intro x hx
  change ‖‖(x:A)‖ • (1:A)-(x:A)‖ ≤ ‖(x:A)‖
  let b := ‖(x:A)‖ • (1:A)
  have hxb : (x:A)≤b := by
    dsimp [b]
    rw [← Algebra.algebraMap_eq_smul_one]
    exact IsSelfAdjoint.le_algebraMap_norm_self x.property
  apply (CStarAlgebra.norm_le_iff_le_algebraMap (b-(x:A)) (norm_nonneg _) (sub_nonneg.mpr hxb)).2
  rw [Algebra.algebraMap_eq_smul_one]
  exact sub_le_self _ hx

/-- Approximate support projections in the original algebra, obtained without
a von Neumann bidual or a projection-existence assumption. -/
theorem cstar_approx_support (f : SA A →L[ℝ] ℝ) (eps : ℝ) (he : 0 < eps) :
    ∃ fp fm : SA A →L[ℝ] ℝ, (∀ x : SA A, 0 ≤ (x:A) → 0 ≤ fp x) ∧
      (∀ x : SA A, 0 ≤ (x:A) → 0 ≤ fm x) ∧ f = fp-fm ∧ fp unitSA+fm unitSA=‖f‖ ∧
      ∃ p : SA A, 0 ≤ (p:A) ∧ (p:A) ≤ 1 ∧ fp (unitSA-p)+fm p < eps := by
  obtain ⟨fp,fm,hp,hm,heq,hs⟩ := cstar_jordan_decomposition f
  obtain ⟨x,hx,hfx⟩ := norm_approx f (2*eps) (by linarith)
  let p : SA A := (1/2:ℝ) • (x+unitSA)
  have hx1 : (x:A) ≤ 1 := by
    have hh := IsSelfAdjoint.le_algebraMap_norm_self x.property
    apply hh.trans
    rw [Algebra.algebraMap_eq_smul_one]
    simpa using (smul_le_smul_of_nonneg_right (show ‖(x:A)‖ ≤ (1:ℝ) from hx) (show (0:A) ≤ 1 from zero_le_one))
  have hx2 : -(1:A) ≤ (x:A) := by
    have hh := IsSelfAdjoint.neg_algebraMap_norm_le_self x.property
    apply le_trans _ hh
    apply neg_le_neg
    rw [Algebra.algebraMap_eq_smul_one]
    simpa using (smul_le_smul_of_nonneg_right (show ‖(x:A)‖ ≤ (1:ℝ) from hx) (show (0:A) ≤ 1 from zero_le_one))
  have hp0 : 0 ≤ (p:A) := by
    change 0 ≤ (1/2:ℝ) • ((x:A)+(1:A))
    apply smul_nonneg (by norm_num)
    simpa using add_le_add_right hx2 (1:A)
  have hp1 : (p:A) ≤ 1 := by
    change (1/2:ℝ) • ((x:A)+(1:A)) ≤ 1
    calc
      _ ≤ (1/2:ℝ) • ((1:A)+1) := smul_le_smul_of_nonneg_left (add_le_add_right hx1 _) (by norm_num)
      _ = 1 := by module
  have hfp : f x = fp x-fm x := by rw [heq]; rfl
  have hsum : fp (unitSA-p)+fm p < eps := by
    dsimp [p]
    rw [map_sub,map_smul,map_add,map_smul,map_add]
    change fp unitSA - (1/2)*(fp x+fp unitSA) + (1/2)*(fm x+fm unitSA) < eps
    linarith
  exact ⟨fp,fm,hp,hm,heq,hs,p,hp0,hp1,hsum⟩

end ActualCStar

end CStarBalancing
#print axioms CStarBalancing.order_unit_decomposition

#print axioms CStarBalancing.cstar_jordan_decomposition

#print axioms CStarBalancing.cstar_approx_support
