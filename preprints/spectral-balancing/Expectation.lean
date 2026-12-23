import CStarBalancing
import OrderUnit

open scoped CStarAlgebra
open Set
namespace CStarBalancing

variable {A N : Type*} [CStarAlgebra A] [PartialOrder A] [StarOrderedRing A]
  [CStarAlgebra N] [PartialOrder N] [StarOrderedRing N]

def posSA {A : Type*} [CStarAlgebra A] [PartialOrder A] [StarOrderedRing A]
    (x : A) (hx : 0 ≤ x) : SA A := ⟨x,(IsSelfAdjoint.of_nonneg hx).star_eq⟩

/-- Only the real self-adjoint component of an expectation is needed.
The assumptions below are the usual positivity, retraction and bimodule laws
for a conditional expectation (applied to self-adjoint corner elements). -/
structure ExpData (A N : Type*) [CStarAlgebra A] [PartialOrder A] [StarOrderedRing A]
    [CStarAlgebra N] [PartialOrder N] [StarOrderedRing N] where
  inc : N →⋆ₐ[ℂ] A
  E : A →ₗ[ℝ] SA N
  inc_mono : Monotone inc
  positive : ∀ a : A, 0 ≤ a → 0 ≤ (E a : N)
  fixes : ∀ p : SA N, E (inc p) = p
  corner : ∀ (p : SA N) (a : A), (E (inc p*a*inc p) : N) = (p:N)*(E a:N)*(p:N)

theorem ExpData.mono (D : ExpData A N) {x y : A} (h : x≤y) :
    (D.E x:N) ≤ (D.E y:N) := by
  have hh := D.positive (y-x) (sub_nonneg.mpr h)
  rw [map_sub] at hh
  exact sub_nonneg.mp hh

def feasible (D : ExpData A N) (b : A) (s : ℝ) : Set (SA N) :=
  {y | ∃ l : A, 0 ≤ l ∧ l ≤ 1 ∧ b*l*star b ≤ algebraMap ℝ A s ∧ D.E l = y}

theorem feasible_convex (D : ExpData A N) (b : A) (s : ℝ) : Convex ℝ (feasible D b s) := by
  intro x hx y hy α β hα hβ hab
  obtain ⟨l,hl,hl1,hlb,hE⟩ := hx
  obtain ⟨m,hm,hm1,hmb,hF⟩ := hy
  refine ⟨α • l+β • m,add_nonneg (smul_nonneg hα hl) (smul_nonneg hβ hm),?_,?_,?_⟩
  · calc
      _ ≤ α • (1:A)+β • (1:A) := add_le_add (smul_le_smul_of_nonneg_left hl1 hα) (smul_le_smul_of_nonneg_left hm1 hβ)
      _=1 := by rw [← add_smul,hab,one_smul]
  · simp only [mul_add,add_mul,mul_smul_comm,smul_mul_assoc]
    calc
      _ ≤ α • algebraMap ℝ A s+β • algebraMap ℝ A s := add_le_add (smul_le_smul_of_nonneg_left hlb hα) (smul_le_smul_of_nonneg_left hmb hβ)
      _=_ := by rw [← add_smul,hab,one_smul]
  · rw [map_add,map_smul,map_smul,hE,hF]

theorem corner_lift (D : ExpData A N) (b : A) (s : ℝ) (hs : 0<s)
    (a p : SA N) (ha : 0≤(a:N)) (ha1 : (a:N)≤1)
    (hp : 0≤(p:N)) (hp1 : (p:N)≤1)
    (hcond : (D.E (star b*b):N)≤(4*s) • (1-(a:N))) :
    ∃ y ∈ feasible D b s,
      (p:N)*(p:N)*(a:N)*((p:N)*(p:N))≤(y:N) ∧ (y:N)≤(p:N)*(p:N) := by
  let e := D.inc p
  have he : 0≤e := by simpa [e] using D.inc_mono hp
  have he1 : e≤1 := by simpa [e] using D.inc_mono hp1
  obtain ⟨k,hk,hk2,hk1,hkb,hkd⟩ := compressed_cutoff b e he he1 s hs
  let p2 := (p:N)*(p:N)
  have hp2 : 0≤p2 := by
    change 0 ≤ (p:N)*(p:N)
    exact conjugate_nonneg_of_nonneg zero_le_one hp |>.trans_eq (by simp)
  have hps : IsSelfAdjoint (p:N) := .of_nonneg hp
  have hp2le : p2≤p := by
    have hh := CStarAlgebra.pow_antitone hp hp1 (show 1≤(2:ℕ) by norm_num)
    simpa [p2,pow_two] using hh
  have hE2 : (D.E (e*e):N)=p2 := by
    let pp : SA N := posSA p2 hp2
    have heq : e*e=D.inc pp := by change D.inc p * D.inc p=D.inc ((p:N)*(p:N)); rw [map_mul]
    rw [heq,D.fixes pp]
    rfl
  have hEy : (D.E k:N)≤p2 := by simpa [hE2] using D.mono hk2
  have hElo : p2-(D.E k:N)≤(1/(4*s):ℝ) • (p2*(D.E (star b*b):N)*p2) := by
    have hh := D.mono hkd
    rw [map_sub,map_smul] at hh
    change (D.E (e*e):N)-(D.E k:N) ≤ (1/(4*s):ℝ) • (D.E (e*e*(star b*b)*e*e):N) at hh
    rw [hE2] at hh
    let pp : SA N := posSA p2 hp2
    have heq : e*e=D.inc pp := by change D.inc p * D.inc p=D.inc ((p:N)*(p:N)); rw [map_mul]
    have hcc : e*e*(star b*b)*e*e = D.inc pp*(star b*b)*D.inc pp := by
      rw [← heq]; simp only [mul_assoc]
    rw [hcc,D.corner pp] at hh
    exact hh
  have hpre : (1/(4*s):ℝ) • (p2*(D.E (star b*b):N)*p2) ≤ p2*(1-(a:N))*p2 := by
    have hh := conjugate_le_conjugate_of_nonneg hcond hp2
    have hc : 0≤(1/(4*s):ℝ) := by positivity
    have hhh := smul_le_smul_of_nonneg_left hh hc
    have hmul : (1/(4*s):ℝ)*(4*s)=1 := by field_simp
    simpa only [mul_smul_comm,smul_mul_assoc,smul_smul,hmul,one_smul] using hhh
  have hlower : p2*(a:N)*p2≤(D.E k:N) := by
    have hh := hElo.trans hpre
    have hp2sq : p2*p2≤p2 := by
      have hh := CStarAlgebra.pow_antitone hp2 (hp2le.trans hp1) (show 1≤(2:ℕ) by norm_num)
      simpa [pow_two] using hh
    have hhi : p2-(D.E k:N) ≤ p2*p2-p2*(a:N)*p2 := by
      simpa [mul_sub,sub_mul,mul_one] using hh
    exact (sub_le_sub_iff_left p2).mp (hhi.trans (sub_le_sub_right hp2sq _))
  exact ⟨D.E k,⟨k,hk,hk1,hkb,rfl⟩,hlower,hEy⟩

/-- Exact norm-closure lifting in arbitrary unital C-star algebras. -/
theorem cstar_cutoff_closure [Nontrivial N] (D : ExpData A N) (b : A)
    (s : ℝ) (hs : 0<s) (a : SA N) (ha : 0≤(a:N)) (ha1 : (a:N)≤1)
    (hcond : (D.E (star b*b):N)≤(4*s) • (1-(a:N))) :
    a ∈ closure (feasible D b s) := by
  apply closure_lift (feasible_convex D b s)
  intro f eps he
  let t := 2*‖f‖/eps+1
  have ht : 0<t := add_pos_of_nonneg_of_pos (div_nonneg (by positivity) he.le) zero_lt_one
  let δ := eps/(4*(2*t+1))
  have hδ : 0<δ := by dsimp [δ]; positivity
  obtain ⟨fp,fm,hfp,hfm,hf,hNorm,p,hp,hp1,hsmall⟩ := cstar_approx_support f δ hδ
  have pmono : ∀ {x y : SA N}, (x:N)≤(y:N) → fp x≤fp y := by
    intro x y h
    have hh := hfp (y-x) (sub_nonneg.mpr h)
    rw [map_sub] at hh
    linarith
  have mmono : ∀ {x y : SA N}, (x:N)≤(y:N) → fm x≤fm y := by
    intro x y h
    have hh := hfm (y-x) (sub_nonneg.mpr h)
    rw [map_sub] at hh
    linarith
  have hδp : fp (unitSA-p) ≤ δ := by
    have hh := hfm p hp
    linarith
  have hδm : fm p ≤ δ := by
    have hh := hfp (unitSA-p) (show 0≤1-(p:N) from sub_nonneg.mpr hp1)
    linarith
  have hfa : 0≤fp a := hfp a ha
  have hfbound : fp a≤‖f‖ := by
    have hh := pmono (x:=a) (y:=unitSA) ha1
    have hh' := hfm unitSA (show (0:N)≤1 from zero_le_one)
    linarith
  obtain ⟨y,hy,hylo,hyhi⟩ := corner_lift D b s hs a p ha ha1 hp hp1 hcond
  let u : SA N := posSA ((p:N)*(p:N)) (by
    simpa using conjugate_nonneg_of_nonneg (show (0:N)≤1 from zero_le_one) hp)
  have hu : 0≤(u:N) := by simpa [u] using conjugate_nonneg_of_nonneg (show (0:N)≤1 from zero_le_one) hp
  have hule : (u:N)≤(p:N) := by
    have hh := CStarAlgebra.pow_antitone hp hp1 (show 1≤(2:ℕ) by norm_num)
    simpa [u,posSA,pow_two] using hh
  have hu1 : (u:N)≤1 := hule.trans hp1
  let z : SA N := posSA ((u:N)*(a:N)*(u:N)) (conjugate_nonneg_of_nonneg ha hu)
  have hylo' : (z:N)≤(y:N) := by exact hylo
  have hyhi' : (y:N)≤(u:N) := by exact hyhi
  have hyfp := pmono hylo'
  have hyfm : fm y ≤ δ := (mmono (hyhi'.trans hule)).trans hδm
  have hcomp : (1:N)-(u:N) ≤ (2:ℝ) • (1-(p:N)) := by
    apply sub_nonneg.mp
    have hh : 0≤(1-(p:N))*(1-(p:N)) := by
      exact CStarAlgebra.pow_nonneg (sub_nonneg.mpr hp1) 2 |>.trans_eq (by rw [pow_two])
    change 0 ≤ (2:ℝ) • (1-(p:N)) - (1-((p:N)*(p:N)))
    have heq : (2:ℝ) • (1-(p:N)) - (1-((p:N)*(p:N))) = (1-(p:N))*(1-(p:N)) := by
      rw [two_smul]; noncomm_ring
    rwa [heq]
  have hfpcomp : fp (unitSA-u) ≤ 2*δ := by
    have hh := pmono (x:=unitSA-u) (y:=(2:ℝ) • (unitSA-p)) hcomp
    rw [map_smul,smul_eq_mul] at hh
    linarith
  let d := (1:N)-(u:N)
  have hd : 0≤d := sub_nonneg.mpr hu1
  have hd1 : d≤1 := sub_le_self _ hu
  have hda : d*(a:N)*d ≤ d := by
    have hh := conjugate_le_conjugate_of_nonneg ha1 hd
    have hh' := CStarAlgebra.pow_antitone hd hd1 (show 1≤(2:ℕ) by norm_num)
    exact hh.trans (by simpa [pow_two] using hh')
  have hyoung : t • (a:N) ≤ (t+1) • (z:N)+(t*t+t) • d := by
    have hh := support_young (a:N) (u:N) ha hu t
    exact hh.trans (add_le_add_left (smul_le_smul_of_nonneg_left hda (by positivity : 0≤t*t+t)) _)
  have hcalc := pmono (x:=t • a) (y:=(t+1) • z+(t*t+t) • (unitSA-u)) (by exact hyoung)
  rw [map_add,map_smul,map_smul,map_smul,smul_eq_mul,smul_eq_mul,smul_eq_mul] at hcalc
  have hcalc' : t * fp a ≤ (t+1)*fp z+(t*t+t)*(2*δ) :=
    hcalc.trans (add_le_add_left (mul_le_mul_of_nonneg_left hfpcomp (by positivity)) _)
  have hratio : ‖f‖ ≤ (t+1)*(eps/2) := by
    have hh : (t+1)*(eps/2)=‖f‖+eps := by
      dsimp [t]
      field_simp [he.ne']
      <;> ring
    rw [hh]
    linarith only [he]
  have hdelta : (2*t+1)*δ=eps/4 := by
    dsimp [δ]
    field_simp
    ring
  have hdiff : fp a-fp z ≤ eps/2+2*t*δ := by
    apply (mul_le_mul_right (show 0<t+1 by linarith)).mp
    have hh : t*fp a-(t+1)*fp z ≤ (t*t+t)*(2*δ) := by linarith only [hcalc']
    calc
      _ = (t*fp a-(t+1)*fp z)+fp a := by ring
      _ ≤ (t*t+t)*(2*δ)+(t+1)*(eps/2) := add_le_add hh (hfbound.trans hratio)
      _ = _ := by ring
  have hfx : f a=fp a-fm a := by rw [hf]; rfl
  have hfy : f y=fp y-fm y := by rw [hf]; rfl
  refine ⟨y,hy,?_⟩
  rw [hfx,hfy]
  have hfaM := hfm a ha
  have hsum : eps/2 + 2*t*δ + δ = 3*eps/4 := by
    calc
      _ = eps/2+(2*t+1)*δ := by ring
      _ = _ := by rw [hdelta]; ring
  linarith only [hdiff,hsum,hyfp,hyfm,hfaM,he]


/-- Two-sided norm control on the self-adjoint subspace. -/
theorem sa_ball_order (x y : SA N) (r : ℝ) (h : ‖x-y‖≤r) :
    (y:N)-r • (1:N) ≤ (x:N) ∧ (x:N) ≤ (y:N)+r • (1:N) := by
  have hn : ‖(x:N)-(y:N)‖≤r := h
  have hsa : IsSelfAdjoint ((x:N)-(y:N)) := x.property.sub y.property
  have hbound : ‖(x:N)-(y:N)‖ • (1:N) ≤ r • (1:N) :=
    smul_le_smul_of_nonneg_right hn zero_le_one
  have h1 := hsa.le_algebraMap_norm_self
  have h2 := hsa.neg_algebraMap_norm_le_self
  rw [Algebra.algebraMap_eq_smul_one] at h1 h2
  exact ⟨by
    have hh := (neg_le_neg hbound).trans h2
    have hh' := le_sub_iff_add_le.mp hh
    simpa [sub_eq_add_neg,add_comm] using hh',
    by
      have hh := sub_le_iff_le_add.mp (h1.trans hbound)
      simpa [add_comm] using hh⟩

/-- The feasible expectation image has nonempty norm interior even without
weak compactness. -/
theorem feasible_interior (D : ExpData A N) (b : A) (s : ℝ) (hs : 0<s) :
    (interior (feasible D b s)).Nonempty := by
  let c := min 1 (s/(‖b‖^2+1))
  have hc : 0<c := lt_min (by norm_num) (div_pos hs (by positivity))
  have hc1 : c≤1 := min_le_left _ _
  have hcb : c*‖b‖^2≤s := by
    have h := (le_div_iff₀ (by positivity : 0<‖b‖^2+1)).mp (min_le_right 1 (s/(‖b‖^2+1)))
    nlinarith only [h,hc]
  let center : SA N := (c/2) • unitSA
  refine ⟨center,mem_interior_iff_mem_nhds.mpr ?_⟩
  apply Filter.mem_of_superset (Metric.ball_mem_nhds center (by positivity : 0<c/2))
  intro x hx
  have hdist : ‖x-center‖≤c/2 := by
    exact le_of_lt (by simpa [Metric.mem_ball,dist_eq_norm] using hx)
  obtain ⟨hl,hu⟩ := sa_ball_order x center (c/2) hdist
  have hx0 : 0≤(x:N) := by
    change (c/2) • (1:N)-(c/2) • (1:N) ≤ (x:N) at hl
    simpa using hl
  have hx1 : (x:N)≤c • (1:N) := by
    change (x:N) ≤ (c/2) • (1:N)+(c/2) • (1:N) at hu
    rw [← add_smul,add_halves] at hu
    exact hu
  let l := D.inc x
  have hl0 : 0≤l := by simpa [l] using D.inc_mono hx0
  have hlc : l≤c • (1:A) := by
    have hh := D.inc_mono hx1
    change D.inc.toAlgHom (x:N) ≤ D.inc.toAlgHom (c • (1:N)) at hh
    rw [D.inc.toAlgHom.map_smul_of_tower, map_one] at hh
    exact hh
  have hl1 : l≤1 := hlc.trans (by
    simpa using smul_le_smul_of_nonneg_right hc1 (show (0:A)≤1 from zero_le_one))
  have hlb : b*l*star b≤algebraMap ℝ A s := by
    have hh := conjugate_le_conjugate' hlc b
    have hnorm := CStarAlgebra.mul_star_le_algebraMap_norm_sq (a:=b)
    have hscaled := smul_le_smul_of_nonneg_left hnorm hc.le
    rw [Algebra.algebraMap_eq_smul_one,smul_smul] at hscaled
    have heq : b*(c •(1:A))*star b=c • (b*star b) := by simp [mul_smul_comm,smul_mul_assoc]
    rw [heq] at hh
    apply hh.trans (hscaled.trans _)
    rw [Algebra.algebraMap_eq_smul_one]
    exact smul_le_smul_of_nonneg_right hcb zero_le_one
  exact ⟨l,hl0,hl1,hlb,D.fixes x⟩

/-- Actual attainment in the C-star algebra under explicit order slack. -/
theorem cstar_cutoff_strict [Nontrivial N] (D : ExpData A N) (b : A)
    (s : ℝ) (hs : 0<s) (a : SA N) (r : ℝ) (hr : 0<r)
    (ha : r • (1:N)≤(a:N)) (ha1 : (a:N)≤1-r • (1:N))
    (hcond : (D.E (star b*b):N)≤(4*s) • (1-(a:N)-r • (1:N))) :
    a ∈ feasible D b s := by
  apply interior_lift (feasible_convex D b s) (feasible_interior D b s hs)
  apply mem_interior_iff_mem_nhds.mpr
  apply Filter.mem_of_superset (Metric.ball_mem_nhds a hr)
  intro x hx
  have hn : ‖x-a‖≤r := le_of_lt (by simpa [Metric.mem_ball,dist_eq_norm] using hx)
  obtain ⟨hl,hu⟩ := sa_ball_order x a r hn
  have hx0 : 0≤(x:N) := (sub_nonneg.mpr ha).trans hl
  have hx1 : (x:N)≤1 := hu.trans (by
    have hh := add_le_add_right ha1 (r • (1:N))
    simpa using hh)
  have hc : 1-(a:N)-r • (1:N)≤1-(x:N) := by
    rw [← sub_add_eq_sub_sub]
    exact sub_le_sub_left hu _
  apply cstar_cutoff_closure D b s hs x hx0 hx1
  exact hcond.trans (smul_le_smul_of_nonneg_left hc (by positivity))

end CStarBalancing
#print axioms CStarBalancing.feasible_convex
#print axioms CStarBalancing.corner_lift

#print axioms CStarBalancing.cstar_cutoff_closure

#print axioms CStarBalancing.sa_ball_order
#print axioms CStarBalancing.feasible_interior
#print axioms CStarBalancing.cstar_cutoff_strict
