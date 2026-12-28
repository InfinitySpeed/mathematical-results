import Std
set_option autoImplicit false
set_option maxHeartbeats 0

namespace EGSignedOverlap

def Dyadic (n : Nat) : Prop := ∃j : Nat,n=2^j

def Safe (l k : Nat) : Prop := ∀j≤k,¬Dyadic (l+k+j)

/-- For a contracted triangle, each of k opposite-endpoint traversals
has short or long internal path. Units are the short path length. -/
theorem triangle_switch_parity (k : Nat) (hk : k≤3) (h : Safe 3 k) :
    k%2=0 := by
  by_cases h1 : k=1
  · have hh:=h 0 (by omega)
    exact False.elim (hh ⟨2,by omega⟩)
  by_cases h3 : k=3
  · have hh:=h 2 (by omega)
    exact False.elim (hh ⟨3,by omega⟩)
  omega

theorem square_switch_exact (k : Nat) (hk : k≤4) (h : Safe 4 k) :
    k=1 := by
  by_cases h0 : k=0
  · exact False.elim (h 0 (by omega) ⟨2,by omega⟩)
  by_cases h2 : k=2
  · exact False.elim (h 2 (by omega) ⟨3,by omega⟩)
  by_cases h3 : k=3
  · exact False.elim (h 1 (by omega) ⟨3,by omega⟩)
  by_cases h4 : k=4
  · exact False.elim (h 0 (by omega) ⟨3,by omega⟩)
  omega

/-- If one cross edge in a triangle can also use its long path, no
triangle survives: combine its added unit with internal switches. -/
theorem triangle_long_impossible (k : Nat) (hk : k≤3)
    (h : Safe 3 k) (hLong : ∀j≤k,¬Dyadic (4+k+j)) : False := by
  have hp := triangle_switch_parity k hk h
  by_cases h0 : k=0
  · exact hLong 0 (by omega) ⟨2,by omega⟩
  have h2 : k=2 := by omega
  exact hLong 2 (by omega) ⟨3,by omega⟩

def bit (b : Bool) : Nat := if b then 1 else 0
theorem bit_le (b : Bool) : bit b≤1 := by cases b <;> decide

/-- Endpoint-label XOR on a contracted cycle equals the parity of the
number of internal switches. This is the basic local cancellation. -/
theorem xor_triangle {a b c d e f : Bool} :
    (bit (a != b)+bit (c != d)+bit (e != f))%2 =
      (bit (b != c)+bit (d != e)+bit (f != a))%2 := by
  cases a <;> cases b <;> cases c <;> cases d <;> cases e <;> cases f <;> decide

theorem xor_square {a b c d e f g h : Bool} :
    (bit (a != b)+bit (c != d)+bit (e != f)+bit (g != h))%2 =
      (bit (b != c)+bit (d != e)+bit (f != g)+bit (h != a))%2 := by
  cases a <;> cases b <;> cases c <;> cases d <;> cases e <;> cases f <;> cases g <;> cases h <;> decide

abbrev Adj := Nat→Nat→Prop
abbrev Sign := Nat→Nat→Bool
def Symm (s : Sign) : Prop := ∀x y,s x y=s y x

def TriangleEven (A : Adj) (s : Sign) : Prop :=
  ∀a b c,a≠b→b≠c→c≠a→A a b→A b c→A c a→
    (bit (s a b)+bit (s b c)+bit (s c a))%2=0
def SquareOdd (A : Adj) (s : Sign) : Prop :=
  ∀a b c d,[a,b,c,d].Nodup→A a b→A b c→A c d→A d a→
    (bit (s a b)+bit (s b c)+bit (s c d)+bit (s d a))%2=1

theorem diamond_excluded {A : Adj} {s : Sign} (sy : Symm s)
    (te : TriangleEven A s) (so : SquareOdd A s)
    (a b c d : Nat) (hn : [a,b,c,d].Nodup)
    (hab : A a b) (hbc : A b c) (hca : A c a) (hcd : A c d) (hda : A d a)
    (hac : A a c) :
    False := by
  have ⟨habN,hacN,hadN,hbcN,hbdN,hcdN⟩ : a≠b ∧ a≠c ∧ a≠d ∧ b≠c ∧ b≠d ∧ c≠d := by
    simpa [and_assoc] using hn
  have h1:=te a b c habN hbcN (Ne.symm hacN) hab hbc hca
  have h2:=te a c d hacN hcdN (Ne.symm hadN) hac hcd hda
  have h3:=so a b c d hn hab hbc hcd hda
  rw [sy c a] at h1
  omega

theorem K23_excluded {A : Adj} {s : Sign} (sy : Symm s)
    (so : SquareOdd A s)
    (a b x y z : Nat) (hn : [a,b,x,y,z].Nodup)
    (hax : A a x) (hxb : A x b) (hby : A b y) (hya : A y a)
    (hbz : A b z) (hza : A z a) (hay : A a y) (hyb : A y b) :
    False := by
  have hx : [a,x,b,y].Nodup := by simp [and_assoc] at hn ⊢;omega
  have hz : [a,x,b,z].Nodup := by simp [and_assoc] at hn ⊢;omega
  have hy : [a,y,b,z].Nodup := by simp [and_assoc] at hn ⊢;omega
  have h1:=so a x b y hx hax hxb hby hya
  have h2:=so a x b z hz hax hxb hbz hza
  have h3:=so a y b z hy hay hyb hbz hza
  rw [sy y a] at h1
  rw [sy y b] at h3
  omega

end EGSignedOverlap
#print axioms EGSignedOverlap.triangle_switch_parity
#print axioms EGSignedOverlap.diamond_excluded
#print axioms EGSignedOverlap.K23_excluded

namespace EGSignedOverlap

/-- An unbounded arithmetic interval, independent of the size of an
overlap component. The open interval between two adjacent powers
must contain the entire permitted set of lengths. -/
theorem signed_dyadic_bracket (A : Nat) (hA : 0<A) :
    ∃P, Dyadic P ∧ A≤P ∧ P<2*A := by
  let k := A.log2
  have hn : A≠0 := by omega
  have h1 : 2^k≤A := Nat.log2_self_le hn
  by_cases h : A=2^k
  · exact ⟨A,⟨k,h⟩,by omega,by omega⟩
  · have h2 : A<2^(k+1) := (Nat.log2_lt hn).mp (by dsimp [k];omega)
    refine ⟨2^(k+1),⟨k+1,rfl⟩,by omega,?_⟩
    rw [Nat.pow_succ]
    omega

theorem safe_interval_gap (A k : Nat) (hA : 2≤A) (h : Safe A k) :
    ∃D t, Dyadic D ∧ A+k=D+t ∧ 0<t ∧ 2*t<A := by
  obtain ⟨P,hD,hge,hlt⟩ := signed_dyadic_bracket (A+k) (by omega)
  have hbig : A+2*k<P := by
    by_cases ht : A+2*k<P
    · exact ht
    · have hk : P-(A+k)≤k := by omega
      have he : A+k+(P-(A+k))=P := by omega
      exact False.elim (h (P-(A+k)) hk (by rw [he]; exact hD))
  obtain ⟨j,rfl⟩:=hD
  cases j with
  | zero => simp at hbig;omega
  | succ j =>
    rw [Nat.pow_succ] at hbig hlt
    let D : Nat := 2^j
    refine ⟨D,A+k-D,⟨j,rfl⟩,?_,?_,?_⟩ <;> dsimp [D] <;> omega

theorem signed_dyadic_even {D : Nat} (hD : Dyadic D) (hge : 2≤D) : D%2=0 := by
  obtain ⟨j,rfl⟩:=hD
  cases j with
  | zero => simp at hge
  | succ j => simp [Nat.pow_succ,Nat.mul_mod]

theorem triangle_switch_parity_unbounded (k : Nat) (h : Safe 3 k) : k%2=0 := by
  obtain ⟨D,t,hD,he,ht,hu⟩:=safe_interval_gap 3 k (by decide) h
  have hd := signed_dyadic_even hD (by omega)
  omega

theorem square_switch_parity_unbounded (k : Nat) (h : Safe 4 k) : k%2=1 := by
  obtain ⟨D,t,hD,he,ht,hu⟩:=safe_interval_gap 4 k (by decide) h
  have hd := signed_dyadic_even hD (by omega)
  omega

theorem short_chord_impossible (k : Nat) (h : Safe 2 k) : False := by
  obtain ⟨D,t,hD,he,ht,hu⟩:=safe_interval_gap 2 k (by decide) h
  omega

theorem triangle_long_impossible_unbounded (k : Nat) (h : Safe 3 k) (h' : Safe 4 k) : False := by
  have h0:=triangle_switch_parity_unbounded k h
  have h1:=square_switch_parity_unbounded k h'
  omega

end EGSignedOverlap
#print axioms EGSignedOverlap.safe_interval_gap
#print axioms EGSignedOverlap.triangle_switch_parity_unbounded
#print axioms EGSignedOverlap.square_switch_parity_unbounded
#print axioms EGSignedOverlap.triangle_long_impossible_unbounded
