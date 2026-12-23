import Expectation
open scoped CStarAlgebra
open Set
namespace CStarBalancing
variable {N : Type*} [CStarAlgebra N] [PartialOrder N] [StarOrderedRing N]

noncomputable def wf (q : ℝ) : ℝ := max q (1/2)
noncomputable def vf (q : ℝ) : ℝ := 1/Real.sqrt (wf q)
noncomputable def weightOp (q : N) : N := cfc wf q

theorem wf_positive (x : ℝ) : 0<wf x := (by norm_num : (0:ℝ)<1/2).trans_le (le_max_right _ _)
theorem wf_cont : Continuous wf := continuous_id.max continuous_const
theorem vf_cont : Continuous vf := by
  unfold vf
  exact continuous_const.div (Real.continuous_sqrt.comp wf_cont) (fun u => ne_of_gt (Real.sqrt_pos.mpr (wf_positive u)))
theorem vf_nonneg (x : ℝ) : 0≤vf x := one_div_nonneg.mpr (Real.sqrt_nonneg _)
theorem vf_sq (x : ℝ) : vf x*vf x=1/wf x := by
  unfold vf
  rw [← mul_div_mul_comm,one_mul,Real.mul_self_sqrt (wf_positive x).le]

/-- Every ingredient of the noncommuting spectral profile is obtained by
continuous functional calculus in the actual C-star algebra. -/
theorem spectral_profile [Nontrivial N] (q : N) (hq : 0≤q) :
    ∃ v c : N, let w := weightOp q
      0≤w ∧ (1/2:ℝ) • (1:N)≤w ∧
      w≤(max ‖q‖ (1/2:ℝ)) • (1:N) ∧
      0≤v ∧ 0≤c ∧ c*c=q ∧ v*w*v=1 ∧
      v*(w*(1-w))*v=1-w ∧ v*v≤algebraMap ℝ N 2 ∧
      c*(v*v)*c≤1 := by
  let w := weightOp q
  let v := cfc vf q
  let c := cfc Real.sqrt q
  have hqsa : IsSelfAdjoint q := .of_nonneg hq
  have hw : w = cfc wf q := rfl
  have hw0 : 0≤w := cfc_nonneg (fun x hx => (wf_positive x).le)
  have hwlo : (1/2:ℝ) • (1:N)≤w := by
    rw [← Algebra.algebraMap_eq_smul_one]
    exact algebraMap_le_cfc wf _ q (fun x hx => le_max_right _ _) wf_cont.continuousOn hqsa
  have hwhi : w≤(max ‖q‖ (1/2:ℝ)) • (1:N) := by
    rw [← Algebra.algebraMap_eq_smul_one]
    apply cfc_le_algebraMap wf _ q _ wf_cont.continuousOn hqsa
    intro x hx
    apply max_le_max _ le_rfl
    exact (Real.le_norm_self x).trans (spectrum.norm_le_norm_of_mem hx)
  have hv : 0≤v := cfc_nonneg (fun x _ => vf_nonneg x)
  have hc : 0≤c := cfc_nonneg (fun x _ => Real.sqrt_nonneg x)
  have hcc : c*c=q := by
    change cfc Real.sqrt q*cfc Real.sqrt q=q
    rw [← cfc_mul Real.sqrt Real.sqrt q Real.continuous_sqrt.continuousOn Real.continuous_sqrt.continuousOn]
    calc
      _ = cfc (id : ℝ → ℝ) q := cfc_congr (fun x hx => Real.mul_self_sqrt (spectrum_nonneg_of_nonneg hq hx))
      _ = q := cfc_id ℝ q hqsa
  have hvw : Commute v w := cfc_commute_cfc vf wf q
  have hvwv : v*w*v=1 := by
    change cfc vf q * cfc wf q * cfc vf q = 1
    rw [← cfc_mul vf wf q vf_cont.continuousOn wf_cont.continuousOn,
      ← cfc_mul (fun x => vf x*wf x) vf q (vf_cont.mul wf_cont).continuousOn vf_cont.continuousOn,
      ← cfc_const_one ℝ q hqsa]
    apply cfc_congr
    intro x hx
    calc
      _ = (vf x*vf x)*wf x := by ring
      _ = 1 := by rw [vf_sq,one_div,mul_comm, mul_inv_cancel₀ (ne_of_gt (wf_positive x))]
  have hsub : Commute v (1-w) := (Commute.one_right v).sub_right hvw
  have hcanc : v*(w*(1-w))*v=1-w := by
    calc
      _ = (v*w)*((1-w)*v) := by noncomm_ring
      _ = (v*w)*(v*(1-w)) := by rw [← hsub.eq]
      _ = (v*w*v)*(1-w) := by simp only [mul_assoc]
      _ = _ := by rw [hvwv,one_mul]
  have hvv : v*v≤algebraMap ℝ N 2 := by
    change cfc vf q*cfc vf q≤_
    rw [← cfc_mul vf vf q vf_cont.continuousOn vf_cont.continuousOn]
    apply cfc_le_algebraMap _ _ _ _ (vf_cont.mul vf_cont).continuousOn hqsa
    intro x hx
    rw [vf_sq]
    exact (div_le_iff₀ (wf_positive x)).2 (by have h : 1/2≤wf x := le_max_right _ _; linarith)
  have hcap : c*(v*v)*c≤1 := by
    change cfc Real.sqrt q * (cfc vf q*cfc vf q) * cfc Real.sqrt q ≤ 1
    rw [← cfc_mul vf vf q vf_cont.continuousOn vf_cont.continuousOn,
      ← cfc_mul Real.sqrt (fun x => vf x*vf x) q Real.continuous_sqrt.continuousOn (vf_cont.mul vf_cont).continuousOn,
      ← cfc_mul (fun x => Real.sqrt x*(vf x*vf x)) Real.sqrt q
        (Real.continuous_sqrt.mul (vf_cont.mul vf_cont)).continuousOn Real.continuous_sqrt.continuousOn]
    apply cfc_le_one
    intro x hx
    calc
      _ = (Real.sqrt x*Real.sqrt x)*(vf x*vf x) := by ring
      _ = x*(1/wf x) := by rw [Real.mul_self_sqrt (spectrum_nonneg_of_nonneg hq hx),vf_sq]
      _ ≤ 1 := by rw [mul_one_div]; exact (div_le_one (wf_positive x)).2 (le_max_left _ _)
  exact ⟨v,c,hw0,hwlo,hwhi,hv,hc,hcc,hvwv,hcanc,hvv,hcap⟩

variable {A : Type*} [CStarAlgebra A] [PartialOrder A] [StarOrderedRing A]

/-- Sharp spectral balancing with arbitrary positive contraction strictly
below the unit and arbitrary unital C-star algebras. The output cap may exceed
the optimal threshold t by any strictly positive amount. -/
theorem cstar_balancing [Nontrivial N] (D : ExpData A N) (b : A)
    (q : N) (hq : 0≤q) (hq1 : ‖q‖<1) (t s : ℝ) (ht : 0≤t) (hst : t<s)
    (hcond : (D.E (star b*b):N)≤(4*t) • (weightOp q*(1-weightOp q))) :
    ∃ r : A, ∃ c : N, 0≤r ∧ D.E r=unitSA ∧ r≤algebraMap ℝ A 2 ∧
       0≤c ∧ c*c=q ∧ D.inc c*r*D.inc c≤1 ∧ b*r*star b≤algebraMap ℝ A s := by
  obtain ⟨v,c,hw0,hwlo,hwhi,hv,hc,hcc,hvwv,hcanc,hvv,hcap⟩ := spectral_profile q hq
  let w := weightOp q
  change 0≤w at hw0
  change (1/2:ℝ) • (1:N)≤w at hwlo
  let m := max ‖q‖ (1/2:ℝ)
  let d := 1-m
  have hm : m<1 := max_lt hq1 (by norm_num)
  have hd : 0<d := sub_pos.mpr hm
  have hs : 0<s := ht.trans_lt hst
  let ρ := min (1/4:ℝ) (min (d/2) ((s-t)*d/s))
  have hρ : 0<ρ := lt_min (by norm_num) (lt_min (by positivity) (div_pos (mul_pos (sub_pos.mpr hst) hd) hs))
  have hρ4 : ρ≤1/4 := min_le_left _ _
  have hρd : ρ≤d/2 := (min_le_right _ _).trans (min_le_left _ _)
  have hρs : s*ρ≤(s-t)*d := by
    have hh : ρ≤(s-t)*d/s := (min_le_right _ _).trans (min_le_right _ _)
    rw [mul_comm]
    exact (le_div_iff₀ hs).mp hh
  have hdw : d • (1:N)≤1-w := by
    have h := sub_le_sub_left hwhi (1:N)
    change 1-(m • (1:N))≤1-w at h
    convert h using 1
    dsimp [d]
    module
  have hρw : ρ • (1:N)≤w := (smul_le_smul_of_nonneg_right (show ρ≤(1/2:ℝ) by linarith) zero_le_one).trans hwlo
  have hρw1 : w≤1-ρ • (1:N) := by
    have hh := (smul_le_smul_of_nonneg_right (show ρ ≤ d from hρd.trans (half_le_self hd.le)) (show (0:N)≤1 from zero_le_one)).trans hdw
    exact le_sub_comm.mp hh
  have hbudget : (4*t) • (1-w)≤(4*s) • (1-w-ρ • (1:N)) := by
    have hh : (s*ρ) • (1:N)≤(s-t) • (1-w) := calc
      _≤((s-t)*d) • (1:N) := smul_le_smul_of_nonneg_right hρs zero_le_one
      _=(s-t) • (d • (1:N)) := by rw [smul_smul]
      _≤_ := smul_le_smul_of_nonneg_left hdw (sub_nonneg.mpr hst.le)
    have hh' := smul_le_smul_of_nonneg_left hh (show 0≤(4:ℝ) by norm_num)
    apply sub_nonneg.mp
    have heq : (4*s) • (1-w-ρ • (1:N))-(4*t) • (1-w) =
      (4:ℝ) • ((s-t) • (1-w)-(s*ρ) • (1:N)) := by
      module
    rw [heq]
    exact smul_nonneg (by norm_num) (sub_nonneg.mpr hh)
  let vv : SA N := posSA v hv
  let iv : A := D.inc v
  let bb : A := b*iv
  have hiv : 0 ≤ iv := by simpa [iv] using D.inc_mono hv
  have hvstar : star iv=iv := IsSelfAdjoint.of_nonneg hiv
  have hbc : (D.E (star bb*bb):N)≤(4*s) • (1-w-ρ • (1:N)) := by
    have heq : star bb*bb=D.inc vv*(star b*b)*D.inc vv := by
      simp [bb,star_mul,hvstar,iv,vv,posSA,mul_assoc]
    rw [heq,D.corner vv]
    have hh := conjugate_le_conjugate_of_nonneg hcond hv
    have heq' : v*((4*t) • (w*(1-w)))*v=(4*t) • (1-w) := by
      rw [mul_smul_comm,smul_mul_assoc,hcanc]
    change v*(D.E (star b*b):N)*v≤v*((4*t) • (w*(1-w)))*v at hh
    rw [heq'] at hh
    exact hh.trans hbudget
  let wa : SA N := posSA w hw0
  obtain ⟨l,hl,hl1,hlb,hEl⟩ := cstar_cutoff_strict D bb s hs wa ρ hρ hρw hρw1 hbc
  let r : A := iv*l*iv
  have hr : 0≤r := conjugate_nonneg_of_nonneg hl hiv
  have hE : D.E r=unitSA := by
    apply Subtype.ext
    have heq : r=D.inc vv*l*D.inc vv := rfl
    rw [heq,D.corner vv,hEl]
    exact hvwv
  have hrv : r ≤ iv*iv := by simpa [r] using conjugate_le_conjugate_of_nonneg hl1 hiv
  have hrv2 : r≤algebraMap ℝ A 2 := by
    have hh := D.inc_mono hvv
    rw [map_mul] at hh
    have heq : D.inc (algebraMap ℝ N 2)=algebraMap ℝ A 2 := by
      exact D.inc.commutes 2
    rw [heq] at hh
    exact hrv.trans hh
  have hrcap : D.inc c*r*D.inc c≤1 := by
    have hic : 0≤D.inc c := by simpa using D.inc_mono hc
    have hh := conjugate_le_conjugate_of_nonneg hrv hic
    have hh' := D.inc_mono hcap
    rw [map_mul,map_mul,map_mul,map_one] at hh'
    exact hh.trans hh'
  have hrout : b*r*star b≤algebraMap ℝ A s := by
    have hh : b*r*star b=bb*l*star bb := by
      simp [r,bb,star_mul,hvstar,mul_assoc]
    rwa [hh]
  exact ⟨r,c,hr,hE,hrv2,hc,hcc,hrcap,hrout⟩


end CStarBalancing
#print axioms CStarBalancing.spectral_profile

#print axioms CStarBalancing.cstar_balancing
