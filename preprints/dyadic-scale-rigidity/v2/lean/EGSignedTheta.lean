import Std
set_option autoImplicit false
set_option maxHeartbeats 0

namespace EGQuotient

def Dyadic (n : Nat) : Prop := ∃k : Nat,n=2^k

theorem dyadic_bracket (A : Nat) (hA : 0<A) :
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

theorem dyadic_nonzero_mod3 {P : Nat} (h : Dyadic P) : P%3=1 ∨ P%3=2 := by
  obtain ⟨k,rfl⟩:=h
  induction k with
  | zero => decide
  | succ k ih =>
    rw [Nat.pow_succ,Nat.mul_mod]
    rcases ih with h|h <;> simp [h]

theorem dyadic_double {P : Nat} (h : Dyadic P) : Dyadic (2*P) := by
  obtain ⟨k,rfl⟩:=h
  exact ⟨k+1,by rw [Nat.pow_succ,Nat.mul_comm]⟩

theorem dyadic_even_of_ge2 {P : Nat} (h : Dyadic P) (hP : 2≤P) : P%2=0 := by
  obtain ⟨k,rfl⟩:=h
  cases k with
  | zero => simp at hP
  | succ k => simp [Nat.pow_succ,Nat.mul_mod]

def Spectrum (r w : Nat) : Prop := ∃i≤r,Dyadic (r+w+3*i)

theorem spectrum_small_cross_iff (r w : Nat) (hw1 : 1≤w) (hw4 : w≤4) :
    Spectrum r w ↔ (r+w)%3≠0 := by
  constructor
  · intro ⟨i,hi,hD⟩ he
    have hh:=dyadic_nonzero_mod3 hD
    omega
  · intro hm
    let m:=r+w
    have hmp : 0<m := by dsimp [m];omega
    obtain ⟨P,hP,hlo,hhi⟩:=dyadic_bracket m hmp
    have hmod := dyadic_nonzero_mod3 hP
    have hme : m=r+w:=rfl
    have hP1 : P≤4*r+w := by
      by_cases hr : 2≤r
      · omega
      · have hr' : r=0 ∨ r=1 := by omega
        have hE : P=1 ∨ P%2=0 := by
          by_cases h1 : P=1
          · exact Or.inl h1
          · exact Or.inr (dyadic_even_of_ge2 hP (by omega))
        omega
    have make (Q : Nat) (hQ : Dyadic Q) (hmin : m≤Q)
        (hmax : Q≤4*r+w) (hres : Q%3=m%3) : Spectrum r w := by
      let i:=(Q-m)/3
      refine ⟨i,by dsimp [i];omega,?_⟩
      have he : r+w+3*i=Q := by dsimp [i];omega
      rw [he];exact hQ
    by_cases hres : P%3=m%3
    · exact make P hP hlo hP1 hres
    · by_cases h2 : 2*P≤4*r+w
      · exact make (2*P) (dyadic_double hP) (by omega) h2 (by omega)
      · have hP2 : 2≤P := by
          by_cases h : P=1
          · omega
          · omega
        have hE:=dyadic_even_of_ge2 hP hP2
        have he : m=P/2+1 ∨ m=P/2+2 := by omega
        omega

/-- Two port-route selections with complementary total internal lengths
modulo three force a dyadic lift for a cross total 1,2 or 4. -/
theorem complementary_route_forces (r r' w : Nat)
    (h : (r+r')%3=0) (hw : w=1 ∨ w=2 ∨ w=4) :
    Spectrum r w ∨ Spectrum r' w := by
  by_cases hR : (r+w)%3=0
  · right
    apply (spectrum_small_cross_iff r' w (by omega) (by omega)).mpr
    omega
  · left
    exact (spectrum_small_cross_iff r w (by omega) (by omega)).mpr hR

theorem cross_three_safe_iff (r : Nat) : ¬Spectrum r 3 ↔ r%3=0 := by
  rw [spectrum_small_cross_iff r 3 (by decide) (by decide)]
  omega

abbrev Adj := Nat→Nat→Bool
def Symm (A : Adj) : Prop := ∀x y,A x y=A y x
def Irrefl (A : Adj) : Prop := ∀x,A x x=false
def neigh (V : List Nat) (A : Adj) (u : Nat) : List Nat := V.filter (A u)
def deg (V : List Nat) (A : Adj) (u : Nat) : Nat := (neigh V A u).length
def sumOn (V : List Nat) (f : Nat→Nat) : Nat := (V.map f).sum
def NoShortSquare (A : Adj) : Prop :=
  ∀u v z w,[u,v,z,w].Nodup→A u v=true→A v z=true→A z w=true→A w u=true→False
def NoMixedTriangle (A B : Adj) : Prop :=
  ∀u v z,[u,v,z].Nodup→A u v=true→A v z=true→B u z=true→False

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

theorem neigh_nodup (V : List Nat) (A : Adj) (u : Nat) (hn : V.Nodup) :
    (neigh V A u).Nodup := (List.filter_sublist).nodup hn

theorem neigh_mem {V : List Nat} {A : Adj} {u v : Nat} :
    v∈neigh V A u ↔ v∈V ∧ A u v=true := List.mem_filter

def TwoStep (V : List Nat) (A : Adj) (u : Nat) : List Nat :=
    (neigh V A u).flatMap (fun v=>(neigh V A v).erase u)

theorem twoStep_mem {V : List Nat} {A : Adj} {u z : Nat} (hn : V.Nodup)
    (hz : z∈TwoStep V A u) :
    z∈V ∧ z≠u ∧ ∃v∈neigh V A u,A v z=true := by
  obtain ⟨v,hv,hz⟩:=List.mem_flatMap.mp hz
  have hh:=neigh_mem.mp (List.erase_subset hz)
  have hne : z≠u := by
    intro he;subst z
    exact (neigh_nodup V A v hn).not_mem_erase hz
  exact ⟨hh.1,hne,v,hv,hh.2⟩

theorem twoStep_cross_disjoint (V : List Nat) (A : Adj) (u : Nat)
    (hn : V.Nodup) (sy : Symm A) (ir : Irrefl A) (hsq : NoShortSquare A)
    {v w : Nat} (hv : v∈neigh V A u) (hw : w∈neigh V A u) (hne : v≠w) :
    ∀z∈(neigh V A v).erase u,z∉(neigh V A w).erase u := by
  intro z hz hzz
  have hU : u≠v := by intro h;subst v;have hh:=(neigh_mem.mp hv).2;rw [ir] at hh;contradiction
  have hW : u≠w := by intro h;subst w;have hh:=(neigh_mem.mp hw).2;rw [ir] at hh;contradiction
  have hVz : v≠z := by intro h;subst z;have hh:=(neigh_mem.mp (List.erase_subset hz)).2;rw [ir] at hh;contradiction
  have hWz : w≠z := by intro h;subst z;have hh:=(neigh_mem.mp (List.erase_subset hzz)).2;rw [ir] at hh;contradiction
  have hUz : u≠z := by
    intro h;subst z;exact (neigh_nodup V A v hn).not_mem_erase hz
  exact hsq u v z w (by simp [hU,hUz,hW,hVz,hne,Ne.symm hWz]) (neigh_mem.mp hv).2
    (neigh_mem.mp (List.erase_subset hz)).2 (by rw [sy];exact (neigh_mem.mp (List.erase_subset hzz)).2)
    (by rw [sy];exact (neigh_mem.mp hw).2)

theorem twoStep_nodup (V : List Nat) (A : Adj) (u : Nat)
    (hn : V.Nodup) (sy : Symm A) (ir : Irrefl A) (hsq : NoShortSquare A) :
    (TwoStep V A u).Nodup := by
  have h : ∀T : List Nat,T.Nodup→T⊆neigh V A u→
      (T.flatMap (fun v=>(neigh V A v).erase u)).Nodup := by
    intro T hN hSub
    induction T with
    | nil => simp
    | cons v t ih =>
      have hh:=List.nodup_cons.mp hN
      rw [List.flatMap_cons]
      apply List.pairwise_append.mpr
      refine ⟨(neigh_nodup V A v hn).erase u,ih hh.2 (fun z hz=>hSub (by simp [hz])),?_⟩
      intro z hz z' hz' he
      subst z'
      obtain ⟨w,hw,hzz⟩:=List.mem_flatMap.mp hz'
      have hne : v≠w := fun h=>by subst w;exact hh.1 hw
      exact twoStep_cross_disjoint V A u hn sy ir hsq (hSub (by simp)) (hSub (by simp [hw]))
        hne z hz hzz
  exact h _ (neigh_nodup V A u hn) (fun _ h=>h)

theorem twoStep_length (V : List Nat) (A : Adj) (u : Nat)
    (hu : u∈V) (sy : Symm A) :
    (TwoStep V A u).length=sumOn (neigh V A u) (fun v=>deg V A v-1) := by
  have h : ∀T : List Nat,T⊆neigh V A u→
      (T.flatMap (fun v=>(neigh V A v).erase u)).length =
      sumOn T (fun v=>deg V A v-1) := by
    intro T hsub
    induction T with
    | nil => rfl
    | cons v t ih =>
      have hUV := (neigh_mem.mp (hsub (by simp : v∈v::t))).2
      have hVU : u∈neigh V A v := neigh_mem.mpr ⟨hu,by rw [sy];exact hUV⟩
      have htail:=ih (fun z hz=>hsub (by simp [hz]))
      simp only [List.flatMap_cons,List.length_append,sumOn,List.map_cons,List.sum_cons]
      rw [List.length_erase_of_mem hVU]
      exact congrArg (fun n=>(neigh V A v).length-1+n) htail
  exact h _ (fun _ h=>h)

theorem local_two_step_bound (V : List Nat) (A B : Adj) (u : Nat)
    (hu : u∈V) (hn : V.Nodup) (sy : Symm A) (irA : Irrefl A) (irB : Irrefl B)
    (hsq : NoShortSquare A) (hmix : NoMixedTriangle A B) :
    deg V B u + sumOn (neigh V A u) (fun v=>deg V A v-1) ≤ V.length-1 := by
  have hN0 := twoStep_nodup V A u hn sy irA hsq
  have hN1 := neigh_nodup V B u hn
  have hDis : ∀z∈neigh V B u,z∉TwoStep V A u := by
    intro z hz hzz
    obtain ⟨_,hzu,v,hv,hvz⟩:=twoStep_mem hn hzz
    have huv : u≠v := by intro he;subst v;have hh:=(neigh_mem.mp hv).2;rw [irA] at hh;contradiction
    have hvzN : v≠z := by intro he;subst z;rw [irA] at hvz;contradiction
    exact hmix u v z (by simp [huv,Ne.symm hzu,hvzN]) (neigh_mem.mp hv).2 hvz (neigh_mem.mp hz).2
  have hN : ((neigh V B u)++TwoStep V A u).Nodup := List.pairwise_append.mpr
    ⟨hN1,hN0,fun z hz y hy he=>by subst y;exact hDis z hz hy⟩
  have hSub : (neigh V B u++TwoStep V A u)⊆V.erase u := by
    intro z hz
    rcases List.mem_append.mp hz with hz|hz
    · have h:=neigh_mem.mp hz
      have he : z≠u := by intro he;subst z;rw [irB] at h;exact Bool.noConfusion h.2
      exact (List.mem_erase_of_ne he).mpr h.1
    · have h:=twoStep_mem hn hz
      exact (List.mem_erase_of_ne h.2.1).mpr h.1
  have hh:=nodup_length_subset hN hSub
  rw [List.length_append,List.length_erase_of_mem hu,twoStep_length V A u hu sy] at hh
  exact hh

theorem sumOn_add (V : List Nat) (f g : Nat→Nat) :
    sumOn V (fun v=>f v+g v)=sumOn V f+sumOn V g := by
  induction V with
  | nil => rfl
  | cons a t ih => simp only [sumOn,List.map_cons,List.sum_cons] at *;omega

theorem sumOn_mono (V : List Nat) (f g : Nat→Nat) (h : ∀v∈V,f v≤g v) :
    sumOn V f≤sumOn V g := by
  induction V with
  | nil => exact Nat.le_refl _
  | cons a t ih =>
    have hh:=h a (by simp)
    have ht:=ih (fun v hv=>h v (by simp [hv]))
    simp only [sumOn,List.map_cons,List.sum_cons] at *;omega

theorem sumOn_eq (V : List Nat) (f g : Nat→Nat) (h : ∀v∈V,f v=g v) :
    sumOn V f=sumOn V g := by
  have h1:=sumOn_mono V f g (fun v hv=>Nat.le_of_eq (h v hv))
  have h2:=sumOn_mono V g f (fun v hv=>Nat.le_of_eq (h v hv).symm)
  omega

theorem sumOn_const (V : List Nat) (k : Nat) : sumOn V (fun _=>k)=V.length*k := by
  induction V with
  | nil => simp [sumOn]
  | cons a t ih =>
    simp [sumOn,List.map_cons,List.sum_cons,Nat.add_mul] at *
    omega

theorem sumOn_zero (V : List Nat) : sumOn V (fun _=>0)=0 := by
  simp [sumOn_const]

theorem sumOn_swap (V W : List Nat) (f : Nat→Nat→Nat) :
    sumOn V (fun v=>sumOn W (f v)) = sumOn W (fun w=>sumOn V (fun v=>f v w)) := by
  induction V with
  | nil => change 0=sumOn W (fun _=>0);rw [sumOn_zero]
  | cons a t ih =>
    have he : sumOn W (fun w=>sumOn (a::t) (fun v=>f v w)) =
        sumOn W (fun w=>f a w+sumOn t (fun v=>f v w)) := by rfl
    rw [he,sumOn_add,←ih]
    rfl

theorem sum_neigh_indicator (V : List Nat) (A : Adj) (u : Nat) (f : Nat→Nat) :
    sumOn (neigh V A u) f=sumOn V (fun v=>if A u v then f v else 0) := by
  induction V with
  | nil => rfl
  | cons a t ih =>
    cases h : A u a <;> simp [neigh,sumOn,h] at * <;> omega

theorem sum_neigh_const (V : List Nat) (A : Adj) (u k : Nat) :
    sumOn V (fun v=>if A u v then k else 0)=deg V A u*k := by
  rw [←sum_neigh_indicator V A u (fun _=>k),sumOn_const,deg]

theorem sum_two_step (V : List Nat) (A : Adj) (sy : Symm A) :
    sumOn V (fun u=>sumOn (neigh V A u) (fun v=>deg V A v-1))=
      sumOn V (fun v=>deg V A v*(deg V A v-1)) := by
  have h1 : sumOn V (fun u=>sumOn (neigh V A u) (fun v=>deg V A v-1))=
      sumOn V (fun u=>sumOn V (fun v=>if A u v then deg V A v-1 else 0)) :=
    sumOn_eq V _ _ (fun u _=>sum_neigh_indicator V A u _)
  rw [h1,sumOn_swap]
  apply sumOn_eq
  intro v hv
  have h2 : sumOn V (fun u=> if A u v then deg V A v-1 else 0) =
      sumOn V (fun u=> if A v u then deg V A v-1 else 0) := by
    exact sumOn_eq V _ _ (fun u _=>by rw [sy u v])
  rw [h2,sum_neigh_const]

theorem global_degree_bound (V : List Nat) (A B : Adj)
    (hn : V.Nodup) (sy : Symm A) (irA : Irrefl A) (irB : Irrefl B)
    (hsq : NoShortSquare A) (hmix : NoMixedTriangle A B) :
    sumOn V (deg V B)+sumOn V (fun v=>deg V A v*(deg V A v-1))≤V.length*(V.length-1) := by
  have hh:=sumOn_mono V
    (fun u=>deg V B u+sumOn (neigh V A u) (fun v=>deg V A v-1))
    (fun _=>V.length-1) (fun u hu=>local_two_step_bound V A B u hu hn sy irA irB hsq hmix)
  rwa [sumOn_add,sumOn_const,sum_two_step V A sy] at hh

theorem twice_mul_le_sq (x y : Nat) : 2*x*y≤x*x+y*y := by
  by_cases h : x≤y
  · have he : y=x+(y-x) := by omega
    let d:=y-x
    change y=x+d at he
    rw [he]
    simp only [Nat.mul_add,Nat.add_mul,Nat.mul_assoc]
    have h1 : 2*(x*x)=x*x+x*x := by omega
    have h2 : 2*(x*d)=x*d+d*x := by rw [Nat.mul_comm d x];omega
    omega
  · have he : x=y+(x-y) := by omega
    let d:=x-y
    change x=y+d at he
    rw [he]
    simp only [Nat.mul_add,Nat.add_mul,Nat.mul_assoc]
    have h1 : 2*(y*y)=y*y+y*y := by omega
    have h2 : 2*(d*y)=y*d+d*y := by rw [Nat.mul_comm y d];omega
    omega

theorem sum_shift_sq (V : List Nat) (f : Nat→Nat) (x : Nat) :
    2*x*sumOn V f≤sumOn V (fun v=>f v*f v)+V.length*(x*x) := by
  induction V with
  | nil => simp [sumOn]
  | cons a t ih =>
    have h:=twice_mul_le_sq x (f a)
    simp only [sumOn,List.map_cons,List.sum_cons,List.length_cons,Nat.mul_add,Nat.add_mul] at *
    omega

theorem cauchy_nat (V : List Nat) (f : Nat→Nat) :
    (sumOn V f)*(sumOn V f)≤V.length*sumOn V (fun v=>f v*f v) := by
  induction V with
  | nil => simp [sumOn]
  | cons a t ih =>
    have hs:=sum_shift_sq t f (f a)
    let S:=sumOn t f
    let Q:=sumOn t (fun v=>f v*f v)
    let n:=t.length
    let x:=f a
    change S*S≤n*Q at ih
    change 2*x*S≤Q+n*(x*x) at hs
    change (x+S)*(x+S)≤(n+1)*(x*x+Q)
    simp only [Nat.mul_add,Nat.add_mul,Nat.one_mul]
    have he : S*x=x*S := Nat.mul_comm _ _
    have hh : 2*x*S=x*S+x*S := by rw [Nat.mul_assoc];omega
    omega

theorem degree_square_identity (V : List Nat) (A : Adj) :
    sumOn V (fun v=>deg V A v*deg V A v)=
      sumOn V (fun v=>deg V A v*(deg V A v-1))+sumOn V (deg V A) := by
  rw [←sumOn_add]
  apply sumOn_eq
  intro v hv
  let d:=deg V A v
  change d*d=d*(d-1)+d
  by_cases h : d=0
  · simp [h]
  · have he : d=d-1+1 := by omega
    conv => lhs;arg 2;rw [he]
    simp [Nat.mul_add]

/-- Exact integer form of 2 e0²/q − e0 + e1 ≤ q(q−1)/2.
The edge count convention is the actual handshaking sum supplied
for the finite simple quotient. -/
theorem global_quotient_density (V : List Nat) (A B : Adj)
    (hn : V.Nodup) (sy : Symm A) (irA : Irrefl A) (irB : Irrefl B)
    (hsq : NoShortSquare A) (hmix : NoMixedTriangle A B)
    (e0 e1 : Nat)
    (h0 : sumOn V (deg V A)=2*e0) (h1 : sumOn V (deg V B)=2*e1) :
    4*e0*e0+2*V.length*e1≤V.length*V.length*(V.length-1)+2*V.length*e0 := by
  have hd:=global_degree_bound V A B hn sy irA irB hsq hmix
  have hc:=cauchy_nat V (deg V A)
  rw [degree_square_identity,h0] at hc
  rw [h1] at hd
  let q:=V.length
  let s:=sumOn V (fun v=>deg V A v*(deg V A v-1))
  change 2*e1+s≤q*(q-1) at hd
  have hh := Nat.mul_le_mul_left q hd
  change (2*e0)*(2*e0)≤q*(s+2*e0) at hc
  change 4*e0*e0+2*q*e1≤q*q*(q-1)+2*q*e0
  rw [Nat.mul_add] at hh hc
  have he : q*(2*e1)=2*q*e1 := by rw [←Nat.mul_assoc,Nat.mul_comm q 2]
  have he' : q*(2*e0)=2*q*e0 := by rw [←Nat.mul_assoc,Nat.mul_comm q 2]
  have he'' : 2*e0*(2*e0)=4*e0*e0 := by simp [Nat.mul_assoc,Nat.mul_left_comm,Nat.mul_comm]
  rw [he'',he'] at hc
  rw [he,←Nat.mul_assoc q q (q-1)] at hh
  omega

inductive Choose : List (List Nat) → List Nat → Prop
  | nil : Choose [] []
  | cons {F : List Nat} {Fs : List (List Nat)} {x : Nat} {xs : List Nat} :
      x∈F → Choose Fs xs → Choose (F::Fs) (x::xs)

def ComplementFamilies (Fs : List (List Nat)) : Prop :=
    ∀F∈Fs,∃x∈F,∃y∈F,(x+y)%3=0

theorem complementary_choices (Fs : List (List Nat)) (h : ComplementFamilies Fs) :
    ∃xs ys,Choose Fs xs ∧ Choose Fs ys ∧ (xs.sum+ys.sum)%3=0 := by
  induction Fs with
  | nil => exact ⟨[],[],.nil,.nil,rfl⟩
  | cons F Fs ih =>
    obtain ⟨x,hx,y,hy,he⟩:=h F (by simp)
    obtain ⟨xs,ys,hxs,hys,hs⟩:=ih (fun G hG=>h G (by simp [hG]))
    exact ⟨x::xs,y::ys,.cons hx hxs,.cons hy hys,by simp only [List.sum_cons];omega⟩

theorem quotient_choice_obstruction (Fs : List (List Nat)) (h : ComplementFamilies Fs)
    (w : Nat) (hw : w=1 ∨ w=2 ∨ w=4) :
    ∃xs,Choose Fs xs ∧ Spectrum xs.sum w := by
  obtain ⟨xs,ys,hxs,hys,hs⟩:=complementary_choices Fs h
  rcases complementary_route_forces xs.sum ys.sum w hs hw with he|he
  · exact ⟨xs,hxs,he⟩
  · exact ⟨ys,hys,he⟩

theorem all_choices_mod3 (Fs : List (List Nat)) (h : ComplementFamilies Fs) :
    (∀xs,Choose Fs xs→xs.sum%3=0) ↔ (∀F∈Fs,∀x∈F,x%3=0) := by
  constructor
  · intro hs
    induction Fs with
    | nil => simp
    | cons F Fs ih =>
      obtain ⟨x,hx,y,hy,he⟩:=h F (by simp)
      have ht : ComplementFamilies Fs := fun G hG=>h G (by simp [hG])
      obtain ⟨xs,ys,hxs,hys,hS⟩:=complementary_choices Fs ht
      have hh1:=hs (x::xs) (.cons hx hxs)
      have hh2:=hs (y::xs) (.cons hy hxs)
      simp only [List.sum_cons] at hh1 hh2
      have hx0 : x%3=0 := by omega
      have hxs0 : xs.sum%3=0 := by omega
      have hF : ∀u∈F,u%3=0 := by
        intro u hu
        have hh:=hs (u::xs) (.cons hu hxs)
        simp only [List.sum_cons] at hh
        omega
      have hTail : ∀as,Choose Fs as→as.sum%3=0 := by
        intro as ha
        have hh:=hs (x::as) (.cons hx ha)
        simp only [List.sum_cons] at hh
        omega
      intro G hG u hu
      rcases List.mem_cons.mp hG with rfl|hG
      · exact hF u hu
      · exact ih ht hTail G hG u hu
  · intro hm xs hxs
    induction hxs with
    | nil => rfl
    | @cons F Fs x xs hx hxs ih =>
      have hx0:=hm F (by simp) x hx
      have ht : ComplementFamilies Fs := fun G hG=>h G (by simp [hG])
      have hh:=ih ht (fun G hG u hu=>hm G (by simp [hG]) u hu)
      simp only [List.sum_cons]
      omega

theorem all_cross_three_safe_iff (Fs : List (List Nat)) (h : ComplementFamilies Fs) :
    (∀xs,Choose Fs xs→¬Spectrum xs.sum 3) ↔ (∀F∈Fs,∀x∈F,x%3=0) := by
  constructor
  · intro he
    exact (all_choices_mod3 Fs h).mp (fun xs hx=>(cross_three_safe_iff _).mp (he xs hx))
  · intro he xs hx
    exact (cross_three_safe_iff _).mpr ((all_choices_mod3 Fs h).mpr he xs hx)

/-- Actual edge-count convention for simple adjacency. -/
def edgeCount (V : List Nat) (A : Adj) : Nat :=
    sumOn V (fun u=>sumOn V (fun v=>if u<v ∧ A u v=true then 1 else 0))

theorem degree_indicator (V : List Nat) (A : Adj) (u : Nat) :
    deg V A u=sumOn V (fun v=>if A u v then 1 else 0) := by
  rw [←sum_neigh_indicator V A u (fun _=>1),sumOn_const]
  simp [deg]

theorem handshaking_count (V : List Nat) (A : Adj) (sy : Symm A) (ir : Irrefl A) :
    sumOn V (deg V A)=2*edgeCount V A := by
  have he (u : Nat) : deg V A u =
      sumOn V (fun v=>if u<v ∧ A u v=true then 1 else 0)+
      sumOn V (fun v=>if v<u ∧ A u v=true then 1 else 0) := by
    rw [degree_indicator,←sumOn_add]
    apply sumOn_eq
    intro v hv
    by_cases h : u=v
    · subst v; simp [ir u]
    · by_cases h' : u<v
      · have hh : ¬v<u := by omega
        simp [h',hh]
      · have hh : v<u := by omega
        simp [h',hh]
  have h1 : sumOn V (deg V A)=sumOn V (fun u=>
      sumOn V (fun v=>if u<v ∧ A u v=true then 1 else 0)+
      sumOn V (fun v=>if v<u ∧ A u v=true then 1 else 0)) :=
    sumOn_eq V _ _ (fun u _=>he u)
  rw [h1,sumOn_add]
  have h2 : sumOn V (fun u=>sumOn V (fun v=>if v<u ∧ A u v=true then 1 else 0))=edgeCount V A := by
    rw [sumOn_swap]
    unfold edgeCount
    apply sumOn_eq
    intro v hv
    apply sumOn_eq
    intro u hu
    rw [sy u v]
  rw [h2]
  unfold edgeCount
  omega

theorem quotient_density_actual_edges (V : List Nat) (A B : Adj)
    (hn : V.Nodup) (syA : Symm A) (syB : Symm B) (irA : Irrefl A) (irB : Irrefl B)
    (hsq : NoShortSquare A) (hmix : NoMixedTriangle A B) :
    let e0:=edgeCount V A
    let e1:=edgeCount V B
    4*e0*e0+2*V.length*e1≤V.length*V.length*(V.length-1)+2*V.length*e0 := by
  exact global_quotient_density V A B hn syA irA irB hsq hmix _ _
    (handshaking_count V A syA irA) (handshaking_count V B syB irB)

/-- Edge-labelled walks for the port complement theorem. -/
inductive TrailWalk (A : Adj) : Nat→Nat→List Nat→List (Nat×Nat)→Prop
  | nil (x : Nat) : TrailWalk A x x [] []
  | step {x y z : Nat} {xs : List Nat} {es : List (Nat×Nat)} :
      A x y=true → TrailWalk A y z xs es → TrailWalk A x z (x::xs) ((x,y)::es)

def sameEdge (e f : Nat×Nat) : Prop :=
  (e.1=f.1 ∧ e.2=f.2) ∨ (e.1=f.2 ∧ e.2=f.1)

theorem trail_append {A : Adj} {x y z : Nat} {xs ys : List Nat} {es fs : List (Nat×Nat)}
    (h : TrailWalk A x y xs es) (g : TrailWalk A y z ys fs) :
    TrailWalk A x z (xs++ys) (es++fs) := by
  induction h with
  | nil => exact g
  | step e _ ih => exact .step e (ih g)

theorem trail_split {A : Adj} {x y z : Nat} {xs : List Nat} {es : List (Nat×Nat)}
    (h : TrailWalk A x y xs es) (hz : z∈xs) :
    ∃p q e f,xs=p++q ∧ es=e++f ∧ q≠[] ∧
      TrailWalk A x z p e ∧ TrailWalk A z y q f := by
  induction h with
  | nil => simp at hz
  | @step a b c xs es ha h ih =>
    rcases List.mem_cons.mp hz with he|he
    · subst z
      exact ⟨[],a::xs,[],(a,b)::es,rfl,rfl,by simp,.nil _,.step ha h⟩
    · obtain ⟨p,q,e,f,he,hf,hq,hP,hQ⟩:=ih he
      exact ⟨a::p,q,(a,b)::e,f,by simp [he],by simp [hf],hq,.step ha hP,hQ⟩

theorem trail_repeat_split {A : Adj} {x y : Nat} {xs : List Nat} {es : List (Nat×Nat)}
    (h : TrailWalk A x y xs es) (hn : ¬xs.Nodup) :
    ∃v p q r e f g,xs=p++q++r ∧ es=e++f++g ∧ q≠[] ∧ r≠[] ∧
      TrailWalk A x v p e ∧ TrailWalk A v v q f ∧ TrailWalk A v y r g := by
  induction h with
  | nil => simp at hn
  | @step a b c xs es ha h ih =>
    by_cases hm : a∈xs
    · obtain ⟨p,q,e,f,hp,he,hq,hP,hQ⟩:=trail_split h hm
      exact ⟨a,[],a::p,q,[],(a,b)::e,f,by simp [hp],by simp [he],by simp,hq,.nil _,.step ha hP,hQ⟩
    · have hnot : ¬xs.Nodup := fun hN=>hn (List.nodup_cons.mpr ⟨hm,hN⟩)
      obtain ⟨v,p,q,r,e,f,g,hp,he,hq,hr,hP,hQ,hR⟩:=ih hnot
      exact ⟨v,a::p,q,r,(a,b)::e,f,g,by simp [hp],by simp [he],hq,hr,.step ha hP,hQ,hR⟩

def AllSimpleCyclesMod3 (A : Adj) : Prop :=
  ∀x xs es,TrailWalk A x x xs es→xs.Nodup→3≤xs.length→xs.length%3=0

theorem closed_trail_mod3 {A : Adj} (ir : Irrefl A) (C : AllSimpleCyclesMod3 A)
    {x : Nat} {xs : List Nat} {es : List (Nat×Nat)}
    (h : TrailWalk A x x xs es) (hn : es.Pairwise (fun e f=>¬sameEdge e f)) :
    xs.length%3=0 := by
  by_cases hN : xs.Nodup
  · by_cases h3 : 3≤xs.length
    · exact C x xs es h hN h3
    · cases h with
      | nil => rfl
      | @step a b c xs es e hw =>
        cases hw with
        | nil =>
          rw [ir] at e
          contradiction
        | @step b' d c' xs es e' hw' =>
          cases hw' with
          | nil =>
            exact False.elim ((List.pairwise_cons.mp hn).1 (b,x) (by simp) (Or.inr ⟨rfl,rfl⟩))
          | step => simp at h3
  · obtain ⟨v,p,q,r,e,f,g,hp,he,hq,hr,hP,hQ,hR⟩:=trail_repeat_split h hN
    have hF : f.Pairwise (fun e f=>¬sameEdge e f) := by
      rw [he] at hn
      exact (List.pairwise_append.mp (List.pairwise_append.mp hn).1).2.1
    have hEG : (e++g).Pairwise (fun e f=>¬sameEdge e f) := by
      rw [he] at hn
      have hh := List.pairwise_append.mp hn
      exact List.pairwise_append.mpr ⟨(List.pairwise_append.mp hh.1).1,hh.2.1,
        fun a ha b hb=>hh.2.2 a (List.mem_append.mpr (Or.inl ha)) b hb⟩
    have hqmod:=closed_trail_mod3 ir C hQ hF
    have hprmod:=closed_trail_mod3 ir C (trail_append hP hR) hEG
    rw [hp]
    simp only [List.length_append] at *
    omega
termination_by xs.length
decreasing_by all_goals simp_wf; simp_all; have hq' := List.length_pos_iff.mpr hq; have hr' := List.length_pos_iff.mpr hr; omega

/-- Two edge-disjoint opposite-direction paths give complementary
lengths, without needing internally disjoint paths or block-chain
arithmetic. Their concatenation is a closed trail. -/
theorem complementary_paths_from_trail {A : Adj} (ir : Irrefl A) (C : AllSimpleCyclesMod3 A)
    {x y : Nat} {xs ys : List Nat} {es fs : List (Nat×Nat)}
    (h : TrailWalk A x y xs es) (g : TrailWalk A y x ys fs)
    (he : es.Pairwise (fun e f=>¬sameEdge e f))
    (hf : fs.Pairwise (fun e f=>¬sameEdge e f))
    (hsep : ∀e∈es,∀f∈fs,¬sameEdge e f) :
    (xs.length+ys.length)%3=0 := by
  have hh:=closed_trail_mod3 ir C (trail_append h g) (List.pairwise_append.mpr ⟨he,hf,hsep⟩)
  simpa [List.length_append] using hh

theorem dyadic_gap_same {X Y : Nat} (hX : Dyadic X) (hY : Dyadic Y)
    (hlt : X<Y) (hres : X%3=Y%3) : 4*X≤Y := by
  obtain ⟨k,rfl⟩:=hX
  obtain ⟨j,rfl⟩:=hY
  have hj : k<j := by
    by_cases hn : k<j
    · exact hn
    · have hh : j≤k := by omega
      have hm : 2^j≤2^k := Nat.pow_le_pow_right (by decide) hh
      omega
  by_cases hh : k+2≤j
  · have hm : 2^(k+2)≤2^j := Nat.pow_le_pow_right (by decide) hh
    rw [Nat.pow_succ,Nat.pow_succ] at hm
    omega
  · have he : j=k+1 := by omega
    rw [he,Nat.pow_succ] at hres
    have hm:=dyadic_nonzero_mod3 (show Dyadic (2^k) from ⟨k,rfl⟩)
    rw [Nat.mul_mod] at hres
    omega

theorem dyadic_quarter {Q : Nat} (hQ : Dyadic Q) (h : 4≤Q) :
    ∃X,Dyadic X ∧ Q=4*X := by
  obtain ⟨k,rfl⟩:=hQ
  cases k with
  | zero => simp at h
  | succ k =>
    cases k with
    | zero => simp at h
    | succ k =>
      refine ⟨2^k,⟨k,rfl⟩,?_⟩
      rw [Nat.pow_succ,Nat.pow_succ]
      omega

theorem spectrum_eight_cross_iff (r w : Nat) (hw1 : 1≤w) (hw8 : w≤8) :
    Spectrum r w ↔ (r+w)%3≠0 ∧ ¬(5≤w ∧ Dyadic (r+w-3)) := by
  constructor
  · intro ⟨i,hi,hD⟩
    have hm := dyadic_nonzero_mod3 hD
    refine ⟨by omega,?_⟩
    intro ⟨hw,hX⟩
    have hh:=dyadic_gap_same hX hD (by omega) (by omega)
    omega
  · intro ⟨hm,hExc⟩
    let m:=r+w
    have hmp : 0<m := by dsimp [m];omega
    obtain ⟨P,hP,hlo,hhi⟩:=dyadic_bracket m hmp
    have hmod := dyadic_nonzero_mod3 hP
    have hme : m=r+w:=rfl
    have make (Q : Nat) (hQ : Dyadic Q) (hmin : m≤Q)
        (hmax : Q≤4*r+w) (hres : Q%3=m%3) : Spectrum r w := by
      let i:=(Q-m)/3
      refine ⟨i,by dsimp [i];omega,?_⟩
      have he : r+w+3*i=Q := by dsimp [i];omega
      rw [he];exact hQ
    have reject (Q : Nat) (hQ : Dyadic Q) (hmin : m≤Q)
        (hnear : Q<4*m) (hres : Q%3=m%3) : Spectrum r w := by
      by_cases hmax : Q≤4*r+w
      · exact make Q hQ hmin hmax hres
      · have h4 : 4≤Q := by
          have hp : Q=1 ∨ Q%2=0 := by
            by_cases h : Q=1
            · exact Or.inl h
            · exact Or.inr (dyadic_even_of_ge2 hQ (by omega))
          omega
        obtain ⟨X,hX,hQX⟩:=dyadic_quarter hQ h4
        have hresX : X%3=m%3 := by omega
        have he : X=m-3 := by omega
        exfalso
        apply hExc
        exact ⟨by omega,he ▸ hX⟩
    by_cases hres : P%3=m%3
    · exact reject P hP hlo (by omega) hres
    · exact reject (2*P) (dyadic_double hP) (by omega) (by omega) (by omega)


/-- Exact arbitrary positive cross-weight spectrum. -/
theorem spectrum_all_cross_iff (r w : Nat) (hw : 1≤w) :
    Spectrum r w ↔ (r+w)%3≠0 ∧
      ¬(∃ j : Nat, 1≤j ∧ 4*j<w ∧ Dyadic (r+w-3*j)) := by
  constructor
  · intro ⟨i,hi,hD⟩
    have hm := dyadic_nonzero_mod3 hD
    refine ⟨by omega,?_⟩
    intro ⟨j,hj,hjw,hX⟩
    have hh:=dyadic_gap_same hX hD (by omega) (by omega)
    omega
  · intro ⟨hm,hExc⟩
    let m:=r+w
    have hmp : 0<m := by dsimp [m];omega
    obtain ⟨P,hP,hlo,hhi⟩:=dyadic_bracket m hmp
    have hmod := dyadic_nonzero_mod3 hP
    have hme : m=r+w:=rfl
    have make (Q : Nat) (hQ : Dyadic Q) (hmin : m≤Q)
        (hmax : Q≤4*r+w) (hres : Q%3=m%3) : Spectrum r w := by
      let i:=(Q-m)/3
      refine ⟨i,by dsimp [i];omega,?_⟩
      have he : r+w+3*i=Q := by dsimp [i];omega
      rw [he];exact hQ
    have reject (Q : Nat) (hQ : Dyadic Q) (hmin : m≤Q)
        (hnear : Q<4*m) (hres : Q%3=m%3) : Spectrum r w := by
      by_cases hmax : Q≤4*r+w
      · exact make Q hQ hmin hmax hres
      · have h4 : 4≤Q := by
          have hp : Q=1 ∨ Q%2=0 := by
            by_cases h : Q=1
            · exact Or.inl h
            · exact Or.inr (dyadic_even_of_ge2 hQ (by omega))
          omega
        obtain ⟨X,hX,hQX⟩:=dyadic_quarter hQ h4
        have hresX : X%3=m%3 := by omega
        let j:=(m-X)/3
        have he : X=r+w-3*j := by dsimp [j];omega
        exfalso
        apply hExc
        exact ⟨j,by dsimp [j];omega,by dsimp [j];omega,he ▸ hX⟩
    by_cases hres : P%3=m%3
    · exact reject P hP hlo (by omega) hres
    · exact reject (2*P) (dyadic_double hP) (by omega) (by omega) (by omega)

theorem complementary_eight_parity (r r' w : Nat)
    (hc : (r+r')%3=0) (hp : r%2=r'%2)
    (hw : (w=5 ∨ w=7) ∧ r%2=1 ∨ w=8 ∧ r%2=0)
    : Spectrum r w ∨ Spectrum r' w := by
  have noExc (t : Nat) (ht : t%2=r%2) : ¬(5≤w ∧ Dyadic (t+w-3)) := by
    intro ⟨_,hD⟩
    have he := dyadic_even_of_ge2 hD (by omega)
    omega
  by_cases hR : (r+w)%3=0
  · right
    apply (spectrum_eight_cross_iff r' w (by omega) (by omega)).mpr
    exact ⟨by omega,noExc r' (by omega)⟩
  · left
    exact (spectrum_eight_cross_iff r w (by omega) (by omega)).mpr ⟨hR,noExc r rfl⟩

theorem safe_complementary_eight_parity (r r' w : Nat)
    (hc : (r+r')%3=0) (hp : r%2=r'%2)
    (hw : w=5 ∨ w=7 ∨ w=8)
    (hs : ¬Spectrum r w) (hs' : ¬Spectrum r' w) :
    ((w=5 ∨ w=7) ∧ r%2=0 ∨ w=8 ∧ r%2=1) := by
  by_cases h : ((w=5 ∨ w=7) ∧ r%2=0 ∨ w=8 ∧ r%2=1)
  · exact h
  · have hh := complementary_eight_parity r r' w hc hp (by omega)
    exact False.elim (hh.elim hs hs')


/-- The sum of the three pairwise path signs of a theta is even. -/
theorem theta_sign_cancellation (x y z : Nat) :
    ((x+y)+(x+z)+(y+z))%2=0 := by omega

def SafeSign (w t : Nat) : Prop :=
  (w=5 ∨ w=7) ∧ t%2=0 ∨ w=8 ∧ t%2=1

theorem weighted_theta_safe_sign (a b c x y z : Nat)
    (hxy : SafeSign (a+b) (x+y)) (hxz : SafeSign (a+c) (x+z))
    (hyz : SafeSign (b+c) (y+z)) : False := by
  unfold SafeSign at *
  omega

theorem weighted_theta_four_patterns (a b c x y z : Nat)
    (_h : (a=1 ∧ b=4 ∧ c=4) ∨ (a=2 ∧ b=3 ∧ c=5) ∨
      (a=3 ∧ b=4 ∧ c=4) ∨ (a=4 ∧ b=4 ∧ c=4))
    (hxy : SafeSign (a+b) (x+y)) (hxz : SafeSign (a+c) (x+z))
    (hyz : SafeSign (b+c) (y+z)) : False :=
  weighted_theta_safe_sign a b c x y z hxy hxz hyz

theorem theta_equal_four (x y z : Nat)
    (hxy : (x+y)%2=1) (hxz : (x+z)%2=1) (hyz : (y+z)%2=1) : False := by omega

def Common (V : List Nat) (A : Adj) (u z : Nat) : Nat :=
    (V.filter (fun v=> A u v && A z v)).length

def NoCommonTriple (V : List Nat) (A : Adj) : Prop :=
    ∀u∈V,∀z∈V,u≠z→∀a b c,[a,b,c].Nodup→
      a∈V→b∈V→c∈V→A u a=true→A z a=true→A u b=true→A z b=true→
      A u c=true→A z c=true→False

theorem common_le_two (V : List Nat) (A : Adj) (hn : V.Nodup) (h : NoCommonTriple V A)
    (u z : Nat) (hu : u∈V) (hz : z∈V) (hne : u≠z) : Common V A u z≤2 := by
  let L:=V.filter (fun v=>A u v && A z v)
  have he : Common V A u z=L.length := rfl
  have hN : L.Nodup := List.filter_sublist.nodup hn
  have hh : ∀a∈L,a∈V ∧ A u a=true ∧ A z a=true := by
    intro a ha
    obtain ⟨hv,hh⟩:=List.mem_filter.mp ha
    exact ⟨hv,by simpa using hh⟩
  rw [he]
  cases hL : L with
  | nil => simp
  | cons a t =>
    cases t with
    | nil => simp
    | cons b t =>
      cases t with
      | nil => simp
      | cons c t =>
        have ha:=hh a (by rw [hL];simp)
        have hb:=hh b (by rw [hL];simp)
        have hc:=hh c (by rw [hL];simp)
        have hN' : [a,b,c].Nodup := by
          rw [hL] at hN
          exact (List.prefix_append [a,b,c] t).sublist.nodup hN
        exact False.elim (h u hu z hz hne a b c hN' ha.1 hb.1 hc.1
          ha.2.1 ha.2.2 hb.2.1 hb.2.2 hc.2.1 hc.2.2)

theorem common_indicator (V : List Nat) (A : Adj) (u z : Nat) :
    Common V A u z=sumOn V (fun v=>if A u v && A z v then 1 else 0) := by
  induction V with
  | nil => rfl
  | cons a t ih =>
    cases h1 : A u a <;> cases h2 : A z a <;> simp [Common,sumOn,h1,h2] at * <;> omega

theorem common_row (V : List Nat) (A : Adj) (u : Nat) (sy : Symm A) :
    sumOn V (fun z=>Common V A u z)=sumOn (neigh V A u) (deg V A) := by
  rw [sumOn_eq V _ _ (fun z _=>common_indicator V A u z),sumOn_swap,
    sum_neigh_indicator]
  apply sumOn_eq
  intro v hv
  by_cases h : A u v=true
  · have hh : sumOn V (fun z=>if A u v && A z v then 1 else 0)=
        sumOn V (fun z=>if A v z then 1 else 0) := by
      apply sumOn_eq
      intro z _
      rw [h,sy z v];rfl
    rw [hh,←degree_indicator]
    simp [h]
  · have h' : A u v=false := Bool.eq_false_iff.mpr h
    simp [h',sumOn_zero]

theorem common_row_bound (V : List Nat) (A : Adj) (u : Nat)
    (hu : u∈V) (hn : V.Nodup) (sy : Symm A) (h : NoCommonTriple V A) :
    sumOn (neigh V A u) (deg V A) ≤ 2*(V.length-1)+deg V A u := by
  have hsum:=sumOn_mono V (fun z=>Common V A u z) (fun z=>if u=z then deg V A u else 2) (by
    intro z hz
    by_cases he : u=z
    · subst z; simp [Common,deg,neigh]
    · simpa [he] using common_le_two V A hn h u z hu hz he)
  rw [common_row V A u sy] at hsum
  have hcount (W : List Nat) (hW : W.Nodup) (hU : u∈W) :
      sumOn W (fun z=>if u=z then deg V A u else 2)=2*(W.length-1)+deg V A u := by
    induction W with
    | nil => simp at hU
    | cons a t ih =>
      have hh := List.nodup_cons.mp hW
      by_cases he : u=a
      · subst a
        have htail : sumOn t (fun z=>if u=z then deg V A u else 2)=2*t.length := by
          have heq : ∀z∈t,(if u=z then deg V A u else 2)=2 := by
            intro z hz
            have hne : u≠z := by
              intro e
              subst z
              exact hh.1 hz
            simp [hne]
          rw [sumOn_eq t _ (fun _=>2) heq,sumOn_const]
          omega
        change (if u=u then deg V A u else 2)+sumOn t (fun z=>if u=z then deg V A u else 2)=_
        simp [htail]
        omega
      · have ht : u∈t := (List.mem_cons.mp hU).resolve_left he
        have hlen := List.length_pos_of_mem ht
        have hz:=ih hh.2 ht
        change (if u=a then deg V A u else 2)+sumOn t (fun z=>if u=z then deg V A u else 2)=_
        simp [he,hz];omega
  rw [hcount V hn hu] at hsum
  exact hsum

theorem common_global_square_bound (V : List Nat) (A : Adj)
    (hn : V.Nodup) (sy : Symm A) (h : NoCommonTriple V A) :
    sumOn V (fun v=>deg V A v*deg V A v)≤2*V.length*(V.length-1)+sumOn V (deg V A) := by
  have hh:=sumOn_mono V (fun u=>sumOn (neigh V A u) (deg V A))
    (fun u=>2*(V.length-1)+deg V A u) (fun u hu=>common_row_bound V A u hu hn sy h)
  have he : sumOn V (fun u=>sumOn (neigh V A u) (deg V A))=
      sumOn V (fun v=>deg V A v*deg V A v) := by
    rw [sumOn_eq V _ _ (fun u _=>sum_neigh_indicator V A u _),sumOn_swap]
    apply sumOn_eq
    intro v hv
    rw [sumOn_eq V _ _ (fun u _=>by rw [sy u v]),sum_neigh_const]
  rw [he,sumOn_add,sumOn_const] at hh
  have he' : V.length*(2*(V.length-1))=2*V.length*(V.length-1) := by
    rw [←Nat.mul_assoc,Nat.mul_comm V.length 2]
  rwa [he'] at hh

theorem middle_edge_quadratic (V : List Nat) (A : Adj)
    (hn : V.Nodup) (sy : Symm A) (ir : Irrefl A) (h : NoCommonTriple V A) :
    let e:=edgeCount V A
    4*e*e≤2*V.length*V.length*(V.length-1)+2*V.length*e := by
  let q:=V.length
  let e:=edgeCount V A
  have hc:=cauchy_nat V (deg V A)
  have hd:=common_global_square_bound V A hn sy h
  rw [handshaking_count V A sy ir] at hc hd
  have hm:=Nat.mul_le_mul_left q hd
  change (2*e)*(2*e)≤q*sumOn V (fun v=>deg V A v*deg V A v) at hc
  change q*sumOn V (fun v=>deg V A v*deg V A v)≤q*(2*q*(q-1)+2*e) at hm
  change 4*e*e≤2*q*q*(q-1)+2*q*e
  have he : (2*e)*(2*e)=4*e*e := by simp [Nat.mul_assoc,Nat.mul_left_comm,Nat.mul_comm]
  have hq : q*(2*q*(q-1)+2*e)=2*q*q*(q-1)+2*q*e := by
    rw [Nat.mul_add]
    simp [Nat.mul_assoc,Nat.mul_left_comm,Nat.mul_comm]
  rw [he] at hc
  rw [hq] at hm
  omega


/-- Any proper two-coloring gives route length parity equal to endpoint XOR. -/
theorem trail_bipartite_parity {A : Adj} (color : Nat→Nat)
    (hcolor : ∀u v,A u v=true→(color u+color v)%2=1)
    {u v : Nat} {xs : List Nat} {es : List (Nat×Nat)} (h : TrailWalk A u v xs es) :
    xs.length%2=(color u+color v)%2 := by
  induction h with
  | nil => simp;omega
  | step hE hT ih =>
    have hh:=hcolor _ _ hE
    simp only [List.length_cons];omega

/-- All signed 4-cycles being odd excludes any K(2,3) subgraph.
The sign orientation need not be specified beyond symmetry modulo 2. -/
theorem odd_square_no_common_triple (V : List Nat) (A : Adj) (label : Nat→Nat→Nat)
    (sy : Symm A) (ir : Irrefl A)
    (hs : ∀u v,label u v%2=label v u%2)
    (h4 : ∀u a z b,[u,a,z,b].Nodup→
      A u a=true→A a z=true→A z b=true→A b u=true→
      (label u a+label a z+label z b+label b u)%2=1) :
    NoCommonTriple V A := by
  intro u hu z hz hne a b c hn ha hb hc hua hza hub hzb huc hzc
  have haU : u≠a := by intro h;subst a;rw [ir] at hua;contradiction
  have haZ : z≠a := by intro h;subst a;rw [ir] at hza;contradiction
  have hbU : u≠b := by intro h;subst b;rw [ir] at hub;contradiction
  have hbZ : z≠b := by intro h;subst b;rw [ir] at hzb;contradiction
  have hcU : u≠c := by intro h;subst c;rw [ir] at huc;contradiction
  have hcZ : z≠c := by intro h;subst c;rw [ir] at hzc;contradiction
  have hab : a≠b := by intro h;subst b;exact (List.nodup_cons.mp hn).1 (by simp)
  have hac : a≠c := by intro h;subst c;exact (List.nodup_cons.mp hn).1 (by simp)
  have hbc : b≠c := by simpa using (List.nodup_cons.mp (List.nodup_cons.mp hn).2).1
  have square (p q : Nat) (hpu : u≠p) (hpz : z≠p) (hqu : u≠q) (hqz : z≠q) (hpq : p≠q)
    (hup : A u p=true) (hzp : A z p=true) (huq : A u q=true) (hzq : A z q=true) :
      ((label u p+label p z)+(label u q+label q z))%2=1 := by
    have hh:=h4 u p z q (by simp [hpu,hne,hqu,Ne.symm hpz,hpq,hqz]) hup
      (by rw [sy];exact hzp) hzq (by rw [sy];exact huq)
    have h1:=hs z q
    have h2:=hs q u
    omega
  exact theta_equal_four _ _ _ (square a b haU haZ hbU hbZ hab hua hza hub hzb)
    (square a c haU haZ hcU hcZ hac hua hza huc hzc)
    (square b c hbU hbZ hcU hcZ hbc hub hzb huc hzc)

theorem signed_middle_edge_quadratic (V : List Nat) (A : Adj) (label : Nat→Nat→Nat)
    (hn : V.Nodup) (sy : Symm A) (ir : Irrefl A)
    (hs : ∀u v,label u v%2=label v u%2)
    (h4 : ∀u a z b,[u,a,z,b].Nodup→
      A u a=true→A a z=true→A z b=true→A b u=true→
      (label u a+label a z+label z b+label b u)%2=1) :
    let e:=edgeCount V A
    4*e*e≤2*V.length*V.length*(V.length-1)+2*V.length*e :=
  middle_edge_quadratic V A hn sy ir (odd_square_no_common_triple V A label sy ir hs h4)

end EGQuotient
#print axioms EGQuotient.signed_middle_edge_quadratic
#print axioms EGQuotient.trail_bipartite_parity
#print axioms EGQuotient.weighted_theta_safe_sign
#print axioms EGQuotient.weighted_theta_four_patterns
#print axioms EGQuotient.middle_edge_quadratic


#print axioms EGQuotient.spectrum_all_cross_iff
