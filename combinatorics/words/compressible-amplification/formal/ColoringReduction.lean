import CompressibleAmplification

namespace CompressibleAmplification

set_option warningAsError true

/-- Two profiles are adjacent in the conflict graph if one bounded linear
query separates them by more than twice the allowed error. -/
def conflicts {A X : Type*} [Fintype A] (profile : X → A → ℝ)
    (r : ℝ) (x y : X) : Prop :=
  2 * r < profileDistance profile x y

/-- For any palette, its proper colorings are precisely the state maps
that admit a decoder for every bounded linear score. -/
theorem compression_iff_coloring {A X S : Type*} [Fintype A]
    (profile : X → A → ℝ) (r : ℝ) :
    (∃ (enc : X → S) (dec : (A → ℝ) → S → ℝ), ∀ w,
      (∀ a, |w a| ≤ 1) → ∀ x,
      |linearScore profile w x - dec w (enc x)| ≤ r) ↔
    (∃ col : X → S, ∀ x y, conflicts profile r x y → col x ≠ col y) := by
  constructor
  · rintro ⟨enc, dec, h⟩
    refine ⟨enc, ?_⟩
    intro x y he hc
    exact (not_lt_of_ge ((linear_audit_iff profile enc r).mp ⟨dec, h⟩ x y hc)) he
  · rintro ⟨col,h⟩
    obtain ⟨dec, hd⟩ := (linear_audit_iff profile col r).mpr (by
      intro x y he
      by_contra! hfar
      exact h x y hfar he)
    exact ⟨col,dec,hd⟩

end CompressibleAmplification

#print axioms CompressibleAmplification.compression_iff_coloring
