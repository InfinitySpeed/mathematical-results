
import Std
set_option autoImplicit false
set_option maxHeartbeats 0

namespace EGProfiles
abbrev Assignment := Nat → Bool
abbrev Monomial := Int × List Nat
abbrev Poly := List Monomial

def setBit (x : Assignment) (i : Nat) (b : Bool) : Assignment :=
  fun j=>if i=j then b else x j

def altSum : Nat → (Assignment→Int) → Assignment → Int
  | 0,f,x => f x
  | n+1,f,x => altSum n f (setBit x n false) - altSum n f (setBit x n true)

def Ignores (f : Assignment→Int) (i : Nat) : Prop :=
  ∀x b,f (setBit x i b)=f x

theorem setBit_comm (x : Assignment) (i j : Nat) (b c : Bool) (h : i≠j) :
    setBit (setBit x i b) j c = setBit (setBit x j c) i b := by
  funext k
  unfold setBit
  by_cases hi : i=k <;> by_cases hj : j=k <;> simp_all

theorem altSum_ignores (n i : Nat) (f : Assignment→Int) (h : Ignores f i) :
    Ignores (altSum n f) i := by
  induction n with
  | zero => exact h
  | succ n ih =>
    intro x b
    change altSum n f (setBit (setBit x i b) n false) -
      altSum n f (setBit (setBit x i b) n true)=_
    by_cases hn : i=n
    · subst i
      have hh (c : Bool) : setBit (setBit x n b) n c=setBit x n c := by
        funext j;by_cases he : n=j <;> simp [setBit,he]
      rw [hh false,hh true]
      rfl
    · rw [setBit_comm x i n b false hn,setBit_comm x i n b true hn]
      rw [ih,ih]
      rfl

theorem altSum_zero_if_ignores (n i : Nat) (f : Assignment→Int)
    (hi : i<n) (h : Ignores f i) (x : Assignment) : altSum n f x=0 := by
  induction n generalizing x with
  | zero => omega
  | succ n ih =>
    change altSum n f (setBit x n false)-altSum n f (setBit x n true)=0
    by_cases he : i=n
    · subst i
      rw [altSum_ignores n n f h x false,altSum_ignores n n f h x true]
      omega
    · rw [ih (by omega),ih (by omega)]
      omega

def prodI : List Int → Int
  | [] => 1
  | a::t => a*prodI t

theorem prodI_append (a b : List Int) : prodI (a++b)=prodI a*prodI b := by
  induction a with
  | nil => simp [prodI]
  | cons a t ih => simp [prodI,ih,Int.mul_assoc]

theorem sum_appendI (a b : List Int) : (a++b).sum=a.sum+b.sum := by
  induction a with
  | nil => simp
  | cons a t ih => simp [ih,Int.add_assoc]

def bitInt (b : Bool) : Int := if b then 1 else 0
def monEval (m : Monomial) (x : Assignment) : Int :=
  m.1*prodI (m.2.map (fun i=>bitInt (x i)))
def polyEval (p : Poly) (x : Assignment) : Int := (p.map (fun m=>monEval m x)).sum

theorem mon_ignores (m : Monomial) (i : Nat) (hi : i∉m.2) : Ignores (monEval m) i := by
  intro x b
  unfold monEval
  congr 1
  apply congrArg prodI
  apply List.map_congr_left
  intro j hj
  have he : i≠j := by intro h;subst j;exact hi hj
  simp [setBit,he]

theorem nodup_length_subset {L W : List Nat} (hn : L.Nodup) (hs : L⊆W) :
    L.length≤W.length := by
  induction L generalizing W with
  | nil => simp
  | cons a t ih =>
    have ha : a∈W := hs (by simp)
    have ht := List.nodup_cons.mp hn
    have hsub : t⊆W.erase a := by
      intro b hb
      have hne : b≠a := fun h=>by subst b;exact ht.1 hb
      exact (List.mem_erase_of_ne hne).mpr (hs (by simp [hb]))
    have hh:=ih ht.2 hsub
    rw [List.length_erase_of_mem ha] at hh
    have hp:=List.length_pos_of_mem ha
    simp;omega

theorem missing_var (n : Nat) (L : List Nat) (h : L.length<n) :
    ∃i<n,i∉L := by
  classical
  by_cases he : ∃i<n,i∉L
  · exact he
  · have hh : List.range n⊆L := by
      intro i hi
      by_cases hm : i∈L
      · exact hm
      · exact False.elim (he ⟨i,List.mem_range.mp hi,hm⟩)
    have hlen := nodup_length_subset List.nodup_range hh
    simp at hlen
    omega

theorem altSum_add (n : Nat) (f g : Assignment→Int) (x : Assignment) :
    altSum n (fun y=>f y+g y) x=altSum n f x+altSum n g x := by
  induction n generalizing x with
  | zero => rfl
  | succ n ih =>
    change altSum n (fun y=>f y+g y) (setBit x n false)-
      altSum n (fun y=>f y+g y) (setBit x n true)=_
    rw [ih,ih]
    simp only [altSum]
    omega

theorem altSum_const_zero (n : Nat) (x : Assignment) : altSum n (fun _=>0) x=0 := by
  induction n generalizing x with
  | zero => rfl
  | succ n ih => simp [altSum,ih]

theorem poly_altSum_zero (n : Nat) (p : Poly) (h : ∀m∈p,m.2.length<n)
    (x : Assignment) : altSum n (polyEval p) x=0 := by
  induction p with
  | nil => exact altSum_const_zero n x
  | cons m t ih =>
    obtain ⟨i,hi,hm⟩:=missing_var n m.2 (h m (by simp))
    have hz:=altSum_zero_if_ignores n i (monEval m) hi (mon_ignores m i hm) x
    have ht:=ih (fun a ha=>h a (by simp [ha]))
    change altSum n (fun y=>monEval m y+polyEval t y) x=0
    rw [altSum_add,hz,ht]
    omega

def mulPoly (p q : Poly) : Poly :=
  p.flatMap (fun m=>q.map (fun a=>(m.1*a.1,m.2++a.2)))

theorem monEval_mul (m a : Monomial) (x : Assignment) :
    monEval (m.1*a.1,m.2++a.2) x=monEval m x*monEval a x := by
  simp [monEval,prodI_append, Int.mul_assoc,Int.mul_left_comm,Int.mul_comm]

theorem polyEval_append (p q : Poly) (x : Assignment) :
    polyEval (p++q) x=polyEval p x+polyEval q x := by
  simp [polyEval,sum_appendI]

theorem eval_scaled_poly (m : Monomial) (q : Poly) (x : Assignment) :
    polyEval (q.map (fun a=>(m.1*a.1,m.2++a.2))) x=monEval m x*polyEval q x := by
  induction q with
  | nil => simp [polyEval]
  | cons a t ih =>
    change monEval (m.1*a.1,m.2++a.2) x+
      polyEval (t.map (fun a=>(m.1*a.1,m.2++a.2))) x = _
    rw [monEval_mul,ih]
    change _=monEval m x*(monEval a x+polyEval t x)
    rw [Int.mul_add]

theorem polyEval_mul (p q : Poly) (x : Assignment) :
    polyEval (mulPoly p q) x=polyEval p x*polyEval q x := by
  induction p with
  | nil => simp [mulPoly,polyEval]
  | cons m t ih =>
    change polyEval ((q.map (fun a=>(m.1*a.1,m.2++a.2))) ++mulPoly t q) x=_
    rw [polyEval_append,eval_scaled_poly,ih]
    change _=(monEval m x+polyEval t x)*polyEval q x
    rw [Int.add_mul]

def prodPoly : List Poly → Poly
  | [] => [(1,[])]
  | p::ps => mulPoly p (prodPoly ps)

theorem prodPoly_degree (ps : List Poly) (h : ∀p∈ps,∀m∈p,m.2.length≤1) :
    ∀m∈prodPoly ps,m.2.length≤ps.length := by
  induction ps with
  | nil => intro m hm; simp [prodPoly] at hm; subst m; simp
  | cons p ps ih =>
    intro m hm
    obtain ⟨a,ha,hm⟩:=List.mem_flatMap.mp hm
    obtain ⟨b,hb,hE⟩:=List.mem_map.mp hm
    subst m
    have ha':=h p (by simp) a ha
    have hb':=ih (fun p hp=>h p (by simp [hp])) b hb
    simp [List.length_append];omega

theorem prodPoly_eval (ps : List Poly) (x : Assignment) :
    polyEval (prodPoly ps) x=prodI (ps.map (fun p=>polyEval p x)) := by
  induction ps with
  | nil => simp [prodPoly,polyEval,monEval,prodI]
  | cons p ps ih => simp [prodPoly,polyEval_mul,ih,prodI]

theorem prod_zero_of_factor (L : List Int) (h : (0:Int)∈L) : prodI L=0 := by
  induction L with
  | nil => simp at h
  | cons a t ih =>
    rcases List.mem_cons.mp h with he|ht
    · simp [prodI,←he]
    · simp [prodI,ih ht]

/-- If every assignment with a fixed true bit is killed, all alternating
extensions at smaller indices vanish. -/
theorem altSum_forced_true (n j : Nat) (f : Assignment→Int) (hj : n≤j)
    (h : ∀x,x j=true→f x=0) (x : Assignment) (hx : x j=true) : altSum n f x=0 := by
  induction n generalizing x with
  | zero => exact h x hx
  | succ n ih =>
    change altSum n f (setBit x n false)-altSum n f (setBit x n true)=0
    have hne : n≠j := by omega
    rw [ih (by omega) _ (by simp [setBit,hne,hx]),ih (by omega) _ (by simp [setBit,hne,hx])]
    omega

def zeroBits : Assignment := fun _=>false

theorem altSum_delta_zero (n : Nat) (f : Assignment→Int)
    (h : ∀x, (∃i<n,x i=true)→f x=0) :
    altSum n f zeroBits=f zeroBits := by
  induction n with
  | zero => rfl
  | succ n ih =>
    change altSum n f (setBit zeroBits n false)-altSum n f (setBit zeroBits n true)=_
    have he : setBit zeroBits n false=zeroBits := by
      funext j;by_cases hj : n=j <;> simp [setBit,zeroBits,hj]
    rw [he,ih (fun x hx=>h x (by obtain ⟨i,hi,hb⟩:=hx;exact ⟨i,by omega,hb⟩))]
    have h1:=altSum_forced_true n n f (by omega)
      (fun x hx=>h x ⟨n,by omega,hx⟩) (setBit zeroBits n true) (by simp [setBit])
    omega

/-- Covering the nonzero Boolean cube by affine zeros, while none of
the factors vanishes at zero, needs at least n factors. -/
theorem affine_cover_lower (n : Nat) (ps : List Poly)
    (hdeg : ∀p∈ps,∀m∈p,m.2.length≤1)
    (hzero : polyEval (prodPoly ps) zeroBits≠0)
    (hcover : ∀x,(∃i<n,x i=true)→∃p∈ps,polyEval p x=0) : n≤ps.length := by
  by_cases h : ps.length<n
  · have hd : ∀m∈prodPoly ps,m.2.length<n := fun m hm=>Nat.lt_of_le_of_lt (prodPoly_degree ps hdeg m hm) h
    have h1:=poly_altSum_zero n (prodPoly ps) hd zeroBits
    have h2:=altSum_delta_zero n (polyEval (prodPoly ps)) (by
      intro x hx
      obtain ⟨p,hp,hz⟩:=hcover x hx
      rw [prodPoly_eval]
      exact prod_zero_of_factor _ (List.mem_map.mpr ⟨p,hp,hz⟩))
    exact False.elim (hzero (h2.symm.trans h1))
  · omega


structure Profile where
  A : List Nat
  B : List Nat
  d : Nat

def chosenCount (A : List Nat) (x : Assignment) : Nat := (A.filter x).length

def linearTerms (L : List Nat) (a : Int) : Poly :=
  L.map (fun i=>(a,[i]))

theorem linear_eval (L : List Nat) (a : Int) (x : Assignment) :
    polyEval (linearTerms L a) x=a*(chosenCount L x : Int) := by
  induction L with
  | nil => simp [polyEval,linearTerms,chosenCount]
  | cons i t ih =>
    change monEval (a,[i]) x+polyEval (linearTerms t a) x=_
    rw [ih]
    cases he : x i <;> simp [monEval,bitInt,prodI,chosenCount,he,Int.mul_add,Int.add_comm]

def profilePoly (P : Profile) : Poly :=
  [(-(P.d : Int),[])] ++ linearTerms P.A 1 ++ linearTerms P.B ((P.d : Int)+1)

theorem profile_eval (P : Profile) (x : Assignment) :
    polyEval (profilePoly P) x =
      -(P.d : Int)+(chosenCount P.A x : Int)+((P.d : Int)+1)*(chosenCount P.B x : Int) := by
  unfold profilePoly
  rw [polyEval_append,polyEval_append,linear_eval,linear_eval]
  simp [polyEval,monEval,prodI,Int.add_assoc]

theorem profile_degree (P : Profile) : ∀m∈profilePoly P,m.2.length≤1 := by
  intro m hm
  simp [profilePoly,linearTerms] at hm
  rcases hm with he|he|he
  · subst m;simp
  · obtain ⟨i,hi,he⟩:=he
    subst m;simp
  · obtain ⟨i,hi,he⟩:=he
    subst m;simp

theorem profile_root_iff (P : Profile) (x : Assignment) :
    polyEval (profilePoly P) x=0 ↔ chosenCount P.A x=P.d ∧ chosenCount P.B x=0 := by
  rw [profile_eval]
  constructor
  · intro h
    let a:=chosenCount P.A x
    let b:=chosenCount P.B x
    let d:=P.d
    change -(d:Int)+(a:Int)+((d:Int)+1)*(b:Int)=0 at h
    have hb : b=0 := by
      by_cases he : b=0
      · exact he
      · have hb' : (1:Int)≤(b:Int) := by omega
        have hh:=Int.mul_le_mul_of_nonneg_left hb' (show 0≤(d:Int)+1 by omega)
        rw [Int.mul_one] at hh
        omega
    rw [hb] at h
    simp at h
    exact ⟨by omega,hb⟩
  · intro ⟨hA,hB⟩
    rw [hA,hB]
    simp
    omega

theorem chosen_zero (A : List Nat) : chosenCount A zeroBits=0 := by
  simp [chosenCount,zeroBits]

theorem prodI_nonzero (L : List Int) (h : ∀v∈L,v≠0) : prodI L≠0 := by
  induction L with
  | nil => simp [prodI]
  | cons a t ih =>
    simp [prodI,Int.mul_eq_zero, h a (by simp),ih (fun v hv=>h v (by simp [hv]))]

theorem profile_cover_lower (n : Nat) (Ps : List Profile)
    (hpos : ∀P∈Ps,0<P.d)
    (hcover : ∀x,(∃i<n,x i=true)→∃P∈Ps,
      chosenCount P.A x=P.d ∧ chosenCount P.B x=0) : n≤Ps.length := by
  have hh:=affine_cover_lower n (Ps.map profilePoly)
    (by intro p hp;obtain ⟨P,hm,rfl⟩:=List.mem_map.mp hp;exact profile_degree P)
    (by
      rw [prodPoly_eval]
      apply prodI_nonzero
      intro v hv
      obtain ⟨p,hp,rfl⟩:=List.mem_map.mp hv
      obtain ⟨P,hP,rfl⟩:=List.mem_map.mp hp
      rw [profile_eval,chosen_zero,chosen_zero]
      have h:=hpos P hP
      simp;omega)
    (by
      intro x hx
      obtain ⟨P,hP,hA,hB⟩:=hcover x hx
      exact ⟨profilePoly P,List.mem_map.mpr ⟨P,hP,rfl⟩,(profile_root_iff P x).mpr ⟨hA,hB⟩⟩)
  simpa using hh

end EGProfiles
#print axioms EGProfiles.profile_cover_lower
#print axioms EGProfiles.affine_cover_lower

