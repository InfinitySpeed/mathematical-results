import Mathlib.Data.Real.StarOrdered
import Mathlib.Analysis.NormedSpace.HahnBanach.Separation
import Mathlib.LinearAlgebra.Matrix.PosDef
import Mathlib.LinearAlgebra.Matrix.HermitianFunctionalCalculus
import Mathlib.Tactic

/-! Machine-checked components of the spectral balancing theorem.
The unrestricted von Neumann algebra argument requires a normal predual, Jordan
support decomposition and ultraweak compactness. Its analytical proof is in the
paper; this file does not claim to implement that entire operator-algebra layer. -/
namespace SpectralBalancing

noncomputable def cutoff (s u : ℝ) : ℝ := if u ≤ s then 1 else s / u
noncomputable def weight (q : ℝ) : ℝ := max q (1/2)
noncomputable def profile (q : ℝ) : ℝ := if q ≤ 1/2 then 1 else 4*q*(1-q)

theorem cutoff_nonneg {s u : ℝ} (hs : 0 < s) : 0 ≤ cutoff s u := by
  unfold cutoff
  split_ifs with h
  · norm_num
  · exact div_nonneg hs.le (by linarith)

theorem cutoff_le_one {s u : ℝ} (hs : 0 < s) : cutoff s u ≤ 1 := by
  unfold cutoff
  split_ifs with h
  · exact le_rfl
  · exact (div_le_one (by linarith : 0 < u)).mpr (by linarith)

theorem cutoff_product {s u : ℝ} (hs : 0 < s) : u * cutoff s u ≤ s := by
  unfold cutoff
  split_ifs with h
  · simpa using h
  · have hu : u ≠ 0 := by linarith
    field_simp

theorem cutoff_deficit {s u : ℝ} (hs : 0 < s) (hu : 0 ≤ u) :
    1 - cutoff s u ≤ u / (4*s) := by
  unfold cutoff
  split_ifs with h
  · simpa using div_nonneg hu (by positivity : 0 ≤ 4*s)
  · have hu' : 0 < u := by linarith
    apply (le_div_iff₀ (by positivity : 0 < 4*s)).2
    apply (mul_le_mul_right hu').mp
    have he : (1 - s/u) * (4*s) * u = (u-s)*(4*s) := by
      field_simp
    rw [he]
    nlinarith [sq_nonneg (u-2*s)]

theorem cutoff_sharp {s : ℝ} (hs : 0 < s) : 1 - cutoff s (2*s) = (2*s)/(4*s) := by
  unfold cutoff
  rw [if_neg (by linarith : ¬ 2*s ≤ s)]
  field_simp
  all_goals ring

theorem profile_identity (q : ℝ) : profile q = 4 * weight q * (1 - weight q) := by
  unfold profile weight
  split_ifs with h
  · rw [max_eq_right h]; norm_num
  · rw [max_eq_left (by linarith : 1/2 ≤ q)]

theorem weight_pos (q : ℝ) : 0 < weight q := by
  unfold weight
  exact lt_of_lt_of_le (by norm_num : (0:ℝ) < 1/2) (le_max_right _ _)

theorem weight_bounds {q : ℝ} (hq : q ≤ 1) : 1/2 ≤ weight q ∧ weight q ≤ 1 := by
  unfold weight
  exact ⟨le_max_right _ _, max_le hq (by norm_num)⟩

theorem minimax_quadratic {q r : ℝ} (hq : 0 < q) (hq1 : q < 1) :
    r * (1-(1-q)*r) / q ≤ 1/(4*q*(1-q)) := by
  have hpos : 0 < 4*q*(1-q) := mul_pos (mul_pos (by norm_num) hq) (by linarith)
  apply (le_div_iff₀ hpos).2
  have he : r*(1-(1-q)*r)/q*(4*q*(1-q)) = 4*r*(1-q)*(1-(1-q)*r) := by
    field_simp; ring
  rw [he]
  nlinarith [sq_nonneg (2*r*(1-q)-1)]

theorem minimax_quadratic_attains {q : ℝ} (hq : 0 < q) (hq1 : q < 1) :
    let r := 1/(2*(1-q))
    r * (1-(1-q)*r)/q = 1/(4*q*(1-q)) := by
  dsimp
  have hne : 1-q ≠ 0 := by linarith
  field_simp
  all_goals ring

/-- The Hahn–Banach step, on actual closed convex subsets of locally convex
real spaces. No added axiom: a support-function witness for each continuous
linear functional implies exact membership. -/
theorem closed_convex_lift {V : Type*} [TopologicalSpace V] [AddCommGroup V]
    [IsTopologicalAddGroup V] [Module ℝ V] [ContinuousSMul ℝ V]
    [LocallyConvexSpace ℝ V] {S : Set V} {a : V}
    (hc : Convex ℝ S) (hcl : IsClosed S)
    (test : ∀ f : V →L[ℝ] ℝ, ∃ y ∈ S, f a ≤ f y) : a ∈ S := by
  by_contra hn
  obtain ⟨f, u, hS, ha⟩ := geometric_hahn_banach_closed_point hc hcl hn
  obtain ⟨y, hy, h⟩ := test f
  exact (not_lt_of_ge h) ((hS y hy).trans ha) 

/-- The complete finite spectral allocation for the scalar-expectation case.
The numbers λ are nonnegative eigenvalues of B*B, and the sum constraint is
normalized trace ≤ 1. This construction needs neither a separation oracle
nor an assumed feasible covariance. -/
theorem finite_spectral_allocation {ι : Type*} [Fintype ι] [Nonempty ι]
    (q : ℝ) (_hq0 : 0 ≤ q) (hq1 : q < 1) (lam : ι → ℝ)
    (hlam : ∀ i, 0 ≤ lam i) (hmean : ∑ i, lam i ≤ (Fintype.card ι : ℝ)) :
    ∃ r : ι → ℝ, (∀ i, 0 ≤ r i ∧ q*r i ≤ 1 ∧ lam i*r i ≤ 1/profile q) ∧
      (∑ i, r i) = (Fintype.card ι : ℝ) := by
  classical
  let w := weight q
  have hw : 0 < w := weight_pos q
  have hwq : q ≤ w := le_max_left _ _
  have hw1 : w < 1 := max_lt hq1 (by norm_num)
  let s := 1/(4*(1-w))
  have hs : 0 < s := by dsimp [s]; apply one_div_pos.mpr; linarith
  have hs4 : 1/(4*s) = 1-w := by dsimp [s]; field_simp
  let a := fun i => cutoff s (lam i)
  have ha0 : ∀ i, 0 ≤ a i := fun i => cutoff_nonneg hs
  have ha1 : ∀ i, a i ≤ 1 := fun i => cutoff_le_one hs
  have hsum : w*(Fintype.card ι : ℝ) ≤ ∑ i, a i := by
    have hb : ∀ i, 1 - (1-w)*lam i ≤ a i := by
      intro i
      have hd := cutoff_deficit hs (hlam i)
      change 1-a i ≤ lam i/(4*s) at hd
      rw [div_eq_mul_inv, ← one_div, hs4] at hd
      linarith
    have h := Finset.sum_le_sum (s := Finset.univ) (fun i _ => hb i)
    rw [Finset.sum_sub_distrib, ← Finset.mul_sum] at h
    simp only [Finset.sum_const, Finset.card_univ, nsmul_eq_mul, mul_one] at h
    have hm := mul_le_mul_of_nonneg_left hmean (by linarith : 0 ≤ 1-w)
    nlinarith
  have hcard : 0 < (Fintype.card ι : ℝ) := by exact_mod_cast Fintype.card_pos
  have htotal : 0 < ∑ i, a i := lt_of_lt_of_le (mul_pos hw hcard) hsum
  let z := (Fintype.card ι : ℝ)/(∑ i, a i)
  have hz0 : 0 ≤ z := div_nonneg hcard.le htotal.le
  have hz : w*z ≤ 1 := by
    dsimp [z]
    rw [← mul_div_assoc]
    exact (div_le_one htotal).mpr hsum
  have hz' : z ≤ 1/w := (le_div_iff₀ hw).2 (by simpa [mul_comm] using hz)
  refine ⟨fun i => z*a i, ?_, ?_⟩
  · intro i
    refine ⟨mul_nonneg hz0 (ha0 i), ?_, ?_⟩
    · calc
        q*(z*a i) ≤ w*(z*a i) := mul_le_mul_of_nonneg_right hwq (mul_nonneg hz0 (ha0 i))
        _ = (w*z)*a i := by ring
        _ ≤ 1 := by nlinarith [mul_nonneg (sub_nonneg.mpr hz) (ha0 i), ha1 i]
    · have hp : profile q = 4*w*(1-w) := profile_identity q
      have hsw : s/w = 1/profile q := by rw [hp]; dsimp [s]; field_simp; ring
      calc
        lam i*(z*a i) = z*(lam i*a i) := by ring
        _ ≤ z*s := mul_le_mul_of_nonneg_left (cutoff_product (u := lam i) hs) hz0
        _ ≤ (1/w)*s := mul_le_mul_of_nonneg_right hz' hs.le
        _ = 1/profile q := by rw [← hsw]; ring
  · rw [← Finset.mul_sum]
    dsimp [z]
    field_simp


section Matrices
open Matrix
open scoped Matrix
variable {n : Type*} [Fintype n] [DecidableEq n]

/-- Actual real-matrix functional-calculus order, proved using Mathlib's
spectral theorem and diagonal positive-semidefiniteness. -/
theorem cfc_mono_on_eigenvalues {A : Matrix n n ℝ} (hA : A.IsHermitian)
    (f g : ℝ → ℝ) (h : ∀ i, f (hA.eigenvalues i) ≤ g (hA.eigenvalues i)) :
    (hA.cfc g - hA.cfc f).PosSemidef := by
  let U : Matrix n n ℝ := hA.eigenvectorUnitary
  have hd : (Matrix.diagonal (fun i => g (hA.eigenvalues i) - f (hA.eigenvalues i))).PosSemidef :=
    Matrix.PosSemidef.diagonal (fun i => sub_nonneg.mpr (h i))
  have hh := hd.mul_mul_conjTranspose_same U
  convert hh using 1
  simp only [Matrix.IsHermitian.cfc, Function.comp_apply, RCLike.ofReal_real_eq_id, id_eq,
    U, Function.comp_def, Matrix.star_eq_conjTranspose, ← Matrix.diagonal_sub, Pi.sub_apply, mul_sub, sub_mul]

theorem cfc_zero {A : Matrix n n ℝ} (hA : A.IsHermitian) :
    hA.cfc (fun _ => 0) = 0 := by
  simp [Matrix.IsHermitian.cfc, Function.comp_def]

theorem cfc_one {A : Matrix n n ℝ} (hA : A.IsHermitian) :
    hA.cfc (fun _ => 1) = 1 := by
  simp [Matrix.IsHermitian.cfc, Function.comp_def, Matrix.diagonal_one]

theorem cfc_id {A : Matrix n n ℝ} (hA : A.IsHermitian) :
    hA.cfc id = A := by
  conv_rhs => rw [hA.spectral_theorem]
  rfl

/-- The full spectral cutoff sandwich on arbitrary finite real symmetric
positive-semidefinite matrices, including the sharp linear deficit. -/
theorem matrix_cutoff {A : Matrix n n ℝ} (hA : A.PosSemidef) {s : ℝ} (hs : 0 < s) :
    (hA.1.cfc (cutoff s)).PosSemidef ∧
    (1 - hA.1.cfc (cutoff s)).PosSemidef ∧
    (hA.1.cfc (fun u => u/(4*s)) - hA.1.cfc (fun u => 1-cutoff s u)).PosSemidef ∧
    (hA.1.cfc (fun _ => s) - hA.1.cfc (fun u => u*cutoff s u)).PosSemidef := by
  have h0 := cfc_mono_on_eigenvalues hA.1 (fun _ => 0) (cutoff s)
    (fun _ => cutoff_nonneg hs)
  rw [cfc_zero, sub_zero] at h0
  have h1 := cfc_mono_on_eigenvalues hA.1 (cutoff s) (fun _ => 1)
    (fun _ => cutoff_le_one hs)
  rw [cfc_one] at h1
  have h2 := cfc_mono_on_eigenvalues hA.1 (fun u => 1-cutoff s u) (fun u => u/(4*s))
    (fun i => cutoff_deficit hs (hA.eigenvalues_nonneg i))
  have h3 := cfc_mono_on_eigenvalues hA.1 (fun u => u*cutoff s u) (fun _ => s)
    (fun _ => cutoff_product hs)
  exact ⟨h0,h1,h2,h3⟩


theorem cfc_sub {A : Matrix n n ℝ} (hA : A.IsHermitian) (f g : ℝ → ℝ) :
    hA.cfc (fun x => f x-g x) = hA.cfc f - hA.cfc g := by
  simp only [Matrix.IsHermitian.cfc, Function.comp_def, RCLike.ofReal_real_eq_id, id_eq,
    ← Matrix.diagonal_sub, Pi.sub_apply, mul_sub, sub_mul]

theorem cfc_smul {A : Matrix n n ℝ} (hA : A.IsHermitian) (c : ℝ) (f : ℝ → ℝ) :
    hA.cfc (fun x => c*f x) = c • hA.cfc f := by
  simp only [Matrix.IsHermitian.cfc, Function.comp_def, RCLike.ofReal_real_eq_id, id_eq]
  rw [← Matrix.smul_mul, ← Matrix.mul_smul, ← Matrix.diagonal_smul]
  rfl

theorem cfc_mul {A : Matrix n n ℝ} (hA : A.IsHermitian) (f g : ℝ → ℝ) :
    hA.cfc (fun x => f x*g x) = hA.cfc f * hA.cfc g := by
  let U : Matrix n n ℝ := hA.eigenvectorUnitary
  have huu : star U * U = 1 := unitary.coe_star_mul_self hA.eigenvectorUnitary
  simp only [Matrix.IsHermitian.cfc, Function.comp_def, RCLike.ofReal_real_eq_id, id_eq]
  change U * diagonal (fun i => f (hA.eigenvalues i)*g (hA.eigenvalues i)) * star U =
    (U * diagonal (fun i => f (hA.eigenvalues i)) * star U) *
    (U * diagonal (fun i => g (hA.eigenvalues i)) * star U)
  simp only [mul_assoc, ← mul_assoc (star U) U, huu, one_mul]
  rw [← mul_assoc (diagonal _) (diagonal _), Matrix.diagonal_mul_diagonal]

/-- The spectral calculation in Lemma 2 in terms of actual matrix operations. -/
theorem cutoff_matrix_operations {A : Matrix n n ℝ} (hA : A.PosSemidef)
    {s : ℝ} (hs : 0 < s) :
    ∃ L : Matrix n n ℝ, L.PosSemidef ∧ (1-L).PosSemidef ∧
      ((1/(4*s)) • A - (1-L)).PosSemidef ∧ (s • (1 : Matrix n n ℝ)-A*L).PosSemidef := by
  let L := hA.1.cfc (cutoff s)
  obtain ⟨h0,h1,h2,h3⟩ := matrix_cutoff hA hs
  have he : (fun u : ℝ => u/(4*s)) = (fun u => (1/(4*s))*id u) := by
    funext u
    simp [div_eq_mul_inv, mul_comm]
  rw [he, cfc_smul, cfc_id, cfc_sub, cfc_one] at h2
  have he' : (fun _ : ℝ => s) = (fun u => s*(fun _ : ℝ => 1) u) := by
    funext u
    simp
  rw [he', cfc_smul, cfc_one] at h3
  change (s • (1 : Matrix n n ℝ) - hA.1.cfc (fun u => id u*cutoff s u)).PosSemidef at h3
  rw [cfc_mul, cfc_id] at h3
  exact ⟨L,h0,h1,h2,h3⟩


/-- The actual matrix realization for normalized-trace expectation, expressed
on the Gram matrix A = BᵀB. The output covariance has the nonzero spectrum of
A R since R commutes with A. -/
theorem scalar_trace_matrix {A : Matrix n n ℝ} (hA : A.PosSemidef)
    [Nonempty n] (htrace : A.trace ≤ (Fintype.card n : ℝ))
    {q : ℝ} (hq0 : 0 ≤ q) (hq1 : q < 1) :
    ∃ R : Matrix n n ℝ, R.PosSemidef ∧ R.trace = (Fintype.card n : ℝ) ∧
      (1 - q • R).PosSemidef ∧ ( (1/profile q) • (1 : Matrix n n ℝ) - A*R).PosSemidef ∧
      A*R = R*A := by
  classical
  let U : Matrix n n ℝ := hA.1.eigenvectorUnitary
  let lam := hA.1.eigenvalues
  have huu : Uᴴ * U = 1 := by
    change star (hA.1.eigenvectorUnitary : Matrix n n ℝ) * U = 1
    exact unitary.coe_star_mul_self hA.1.eigenvectorUnitary
  have hu : U * Uᴴ = 1 := by
    change U * star (hA.1.eigenvectorUnitary : Matrix n n ℝ) = 1
    exact unitary.coe_mul_star_self hA.1.eigenvectorUnitary
  have ha : A = U * diagonal lam * Uᴴ := by
    rw [hA.1.spectral_theorem]
    simp [U,lam,Function.comp_def,Matrix.star_eq_conjTranspose]
  have trace_conj (x : n → ℝ) : (U*diagonal x*Uᴴ).trace = ∑ i, x i := by
    rw [Matrix.trace_mul_comm, ← mul_assoc, huu, one_mul, Matrix.trace_diagonal]
  have hm : ∑ i, lam i ≤ (Fintype.card n : ℝ) := by
    rwa [ha, trace_conj] at htrace
  obtain ⟨r, hr, hrs⟩ := finite_spectral_allocation q hq0 hq1 lam
    (fun i => hA.eigenvalues_nonneg i) hm
  let R := U * diagonal r * Uᴴ
  have hR : R.PosSemidef := (Matrix.PosSemidef.diagonal (fun i => (hr i).1)).mul_mul_conjTranspose_same U
  have hdiag : (diagonal (fun i => 1-q*r i)).PosSemidef :=
    Matrix.PosSemidef.diagonal (fun i => sub_nonneg.mpr (hr i).2.1)
  have hcap : (1 - q • R).PosSemidef := by
    have he : diagonal (fun i => 1-q*r i) = (1 : Matrix n n ℝ) - q • diagonal r := by
      ext i j
      by_cases h : i = j <;> simp [Matrix.diagonal_apply, h, Matrix.one_apply]
    have hh := hdiag.mul_mul_conjTranspose_same U
    rw [he, mul_sub, sub_mul, mul_one, hu, Matrix.mul_smul, Matrix.smul_mul] at hh
    exact hh
  have hp : A*R = U * diagonal (fun i => lam i*r i) * Uᴴ := by
    rw [ha]
    simp only [R, mul_assoc, ← mul_assoc Uᴴ U, huu, one_mul,
      Matrix.diagonal_mul_diagonal]
    rw [← mul_assoc (diagonal lam) (diagonal r), Matrix.diagonal_mul_diagonal]
  have hp' : R*A = U * diagonal (fun i => r i*lam i) * Uᴴ := by
    rw [ha]
    simp only [R, mul_assoc, ← mul_assoc Uᴴ U, huu, one_mul,
      Matrix.diagonal_mul_diagonal]
    rw [← mul_assoc (diagonal r) (diagonal lam), Matrix.diagonal_mul_diagonal]
  have hd : (diagonal (fun i => 1/profile q-lam i*r i)).PosSemidef :=
    Matrix.PosSemidef.diagonal (fun i => sub_nonneg.mpr (hr i).2.2)
  have hout : ((1/profile q) • (1 : Matrix n n ℝ) - A*R).PosSemidef := by
    have he : diagonal (fun i => 1/profile q-lam i*r i) =
        (1/profile q) • (1 : Matrix n n ℝ) - diagonal (fun i => lam i*r i) := by
      ext i j
      by_cases h : i = j <;> simp [Matrix.diagonal_apply, h, Matrix.one_apply]
    have hh := hd.mul_mul_conjTranspose_same U
    rw [he, mul_sub, sub_mul, Matrix.mul_smul, Matrix.smul_mul, mul_one, hu] at hh
    rwa [hp]
  refine ⟨R,hR,by rw [trace_conj,hrs],hcap,hout,?_⟩
  rw [hp,hp']
  have hfun : (fun i => lam i * r i) = (fun i => r i * lam i) := funext (fun i => mul_comm _ _)
  rw [hfun]


variable {m : Type*} [Fintype m] [DecidableEq m]

omit [DecidableEq n] [DecidableEq m] in
theorem adjoint_dot (C : Matrix m n ℝ) (v : m → ℝ) (w : n → ℝ) :
    dotProduct v (C *ᵥ w) = dotProduct (Cᴴ *ᵥ v) w := by
  rw [dotProduct_mulVec, Matrix.conjTranspose_eq_transpose_of_trivial,
    ← Matrix.vecMul_transpose Cᵀ, Matrix.transpose_transpose]

/-- The nonzero-singular-value comparison for a rectangular real matrix,
proved directly from the quadratic form and Cauchy–Schwarz. -/
theorem rectangular_cap (C : Matrix m n ℝ) (t : ℝ) (ht : 0 ≤ t)
    (h : (t • (1 : Matrix n n ℝ) - Cᴴ * C).PosSemidef) :
    (t • (1 : Matrix m m ℝ) - C * Cᴴ).PosSemidef := by
  constructor
  · unfold Matrix.IsHermitian
    simp [Matrix.conjTranspose_sub, Matrix.conjTranspose_mul, Matrix.conjTranspose_smul]
  · intro x
    let y := Cᴴ *ᵥ x
    let z := C *ᵥ y
    have h1 := h.2 y
    simp only [star_trivial, sub_mulVec, dotProduct_sub, smul_mulVec_assoc, one_mulVec,
      dotProduct_smul, smul_eq_mul, ← mulVec_mulVec] at h1
    rw [adjoint_dot Cᴴ y (C *ᵥ y), conjTranspose_conjTranspose] at h1
    have hy : 0 ≤ dotProduct y y := by unfold dotProduct; exact Finset.sum_nonneg fun i _ => mul_self_nonneg _
    have hx : 0 ≤ dotProduct x x := by unfold dotProduct; exact Finset.sum_nonneg fun i _ => mul_self_nonneg _
    have hs : (dotProduct x z)^2 ≤ dotProduct x x * dotProduct z z := by
      simpa [dotProduct, pow_two] using (Finset.sum_mul_sq_le_sq_mul_sq Finset.univ x z)
    have hxy : dotProduct x z = dotProduct y y := by
      exact adjoint_dot C x y
    have hz : dotProduct z z ≤ t * dotProduct y y := sub_nonneg.mp h1
    rw [hxy] at hs
    have hyy : dotProduct y y ≤ t * dotProduct x x := by
      by_cases hy0 : dotProduct y y = 0
      · rw [hy0]; positivity
      · have hy' : 0 < dotProduct y y := lt_of_le_of_ne hy (Ne.symm hy0)
        have hprod := mul_le_mul_of_nonneg_left hz hx
        apply (mul_le_mul_right hy').mp
        nlinarith [hs,hprod]
    simp only [star_trivial, sub_mulVec, dotProduct_sub, smul_mulVec_assoc, one_mulVec, dotProduct_smul, smul_eq_mul,
      ← mulVec_mulVec]
    change 0 ≤ t * dotProduct x x - dotProduct x z
    rw [hxy]
    exact sub_nonneg.mpr hyy


/-- The complete finite-dimensional real normalized-trace case of Theorem 1,
for arbitrary rectangular B, including its actual output covariance. -/
theorem scalar_trace_balancing (B : Matrix m n ℝ) [Nonempty n]
    (htrace : (Bᴴ*B).trace ≤ (Fintype.card n : ℝ))
    {q : ℝ} (hq0 : 0 ≤ q) (hq1 : q < 1) :
    ∃ R : Matrix n n ℝ, R.PosSemidef ∧ R.trace = (Fintype.card n : ℝ) ∧
      (1-q • R).PosSemidef ∧ ((1/profile q) • (1 : Matrix m m ℝ)-B*R*Bᴴ).PosSemidef := by
  classical
  let A := Bᴴ*B
  have hA : A.PosSemidef := Matrix.posSemidef_conjTranspose_mul_self B
  let U : Matrix n n ℝ := hA.1.eigenvectorUnitary
  let lam := hA.1.eigenvalues
  have huu : Uᴴ * U = 1 := by
    change star (hA.1.eigenvectorUnitary : Matrix n n ℝ) * U = 1
    exact unitary.coe_star_mul_self hA.1.eigenvectorUnitary
  have hu : U * Uᴴ = 1 := by
    change U * star (hA.1.eigenvectorUnitary : Matrix n n ℝ)
      = 1
    exact unitary.coe_mul_star_self hA.1.eigenvectorUnitary
  have ha : A = U * diagonal lam * Uᴴ := by
    rw [hA.1.spectral_theorem]
    simp [U,lam,Function.comp_def,Matrix.star_eq_conjTranspose]
  have trace_conj (x : n → ℝ) : (U*diagonal x*Uᴴ).trace = ∑ i, x i := by
    rw [Matrix.trace_mul_comm, ← mul_assoc, huu, one_mul, Matrix.trace_diagonal]
  have hm : ∑ i, lam i ≤ (Fintype.card n : ℝ) := by
    change A.trace ≤ _ at htrace
    rwa [ha, trace_conj] at htrace
  obtain ⟨r, hr, hrs⟩ := finite_spectral_allocation q hq0 hq1 lam
    (fun i => hA.eigenvalues_nonneg i) hm
  let R := U * diagonal r * Uᴴ
  let D := diagonal (fun i => Real.sqrt (r i))
  let C := B*U*D
  have hD : Dᴴ = D := by
    ext i j
    by_cases h : i = j <;> simp [D, Matrix.conjTranspose_apply, Matrix.diagonal_apply, h, eq_comm]
  have hDD : D*D = diagonal r := by
    simp only [D, Matrix.diagonal_mul_diagonal]
    apply congrArg Matrix.diagonal
    funext i
    exact Real.mul_self_sqrt (hr i).1
  have hR : R.PosSemidef := (Matrix.PosSemidef.diagonal (fun i => (hr i).1)).mul_mul_conjTranspose_same U
  have hdiag : (diagonal (fun i => 1-q*r i)).PosSemidef :=
    Matrix.PosSemidef.diagonal (fun i => sub_nonneg.mpr (hr i).2.1)
  have hcap : (1 - q • R).PosSemidef := by
    have he : diagonal (fun i => 1-q*r i) = (1 : Matrix n n ℝ) - q • diagonal r := by
      ext i j
      by_cases h : i = j <;> simp [Matrix.diagonal_apply, h, Matrix.one_apply]
    have hh := hdiag.mul_mul_conjTranspose_same U
    rw [he, mul_sub, sub_mul, mul_one, hu, Matrix.mul_smul, Matrix.smul_mul] at hh
    exact hh
  have hCG : Cᴴ*C = diagonal (fun i => lam i*r i) := by
    have hUA : Uᴴ*A*U = diagonal lam := by
      rw [ha]
      simp only [mul_assoc, ← mul_assoc Uᴴ U, huu, one_mul, mul_one]
    have he : Cᴴ*C = D*(Uᴴ*A*U)*D := by
      simp only [C,A,conjTranspose_mul,hD,Matrix.mul_assoc]
    rw [he,hUA]
    simp only [D,Matrix.diagonal_mul_diagonal]
    apply congrArg Matrix.diagonal
    funext i
    rw [mul_comm (Real.sqrt (r i)) (lam i), mul_assoc, Real.mul_self_sqrt (hr i).1]
  have hd : ((1/profile q) • (1 : Matrix n n ℝ)-Cᴴ*C).PosSemidef := by
    rw [hCG]
    have he : diagonal (fun i => 1/profile q-lam i*r i) =
        (1/profile q) • (1 : Matrix n n ℝ) - diagonal (fun i => lam i*r i) := by
      ext i j
      by_cases h : i = j <;> simp [Matrix.diagonal_apply,h,Matrix.one_apply]
    rw [← he]
    exact Matrix.PosSemidef.diagonal (fun i => sub_nonneg.mpr (hr i).2.2)
  have htp : 0 ≤ 1/profile q := by
    rw [profile_identity]
    have hwp := weight_pos q
    have hw1 : weight q < 1 := max_lt hq1 (by norm_num)
    exact div_nonneg (by norm_num) (mul_nonneg (mul_nonneg (by norm_num) hwp.le) (by linarith))
  have hout := rectangular_cap C (1/profile q) htp hd
  have hCR : C*Cᴴ = B*R*Bᴴ := by
    simp only [C,R,conjTranspose_mul,hD, ← Matrix.mul_assoc]
    rw [Matrix.mul_assoc (B * U) D D, hDD]
  rw [hCR] at hout
  exact ⟨R,hR,by rw [trace_conj,hrs],hcap,hout⟩


end Matrices

end SpectralBalancing
#print axioms SpectralBalancing.cutoff_deficit
#print axioms SpectralBalancing.minimax_quadratic_attains
#print axioms SpectralBalancing.closed_convex_lift

#print axioms SpectralBalancing.matrix_cutoff
#print axioms SpectralBalancing.scalar_trace_matrix
#print axioms SpectralBalancing.finite_spectral_allocation

#print axioms SpectralBalancing.cutoff_matrix_operations

#print axioms SpectralBalancing.rectangular_cap

#print axioms SpectralBalancing.scalar_trace_balancing
