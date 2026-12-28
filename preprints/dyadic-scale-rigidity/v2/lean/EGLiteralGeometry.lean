import Std
set_option autoImplicit false
set_option maxHeartbeats 0

namespace EGScale

def Dyadic (n : Nat) : Prop := ∃k : Nat, n=2^k

def Reach (a b c t : Nat) : Prop :=
  ∃i j k : Nat,i≤a ∧ j≤b ∧ k≤c ∧ t=i+2*j+3*k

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

theorem dyadic_even_of_ge3 {P : Nat} (h : Dyadic P) (hP : 3≤P) : P%2=0 := by
  obtain ⟨k,rfl⟩:=h
  cases k with
  | zero => simp at hP
  | succ k => simp [Nat.pow_succ,Nat.mul_mod]

theorem reach12 (a b t : Nat) (ha : 1≤a) (ht : t≤a+2*b) :
    ∃i j : Nat,i≤a ∧ j≤b ∧ t=i+2*j := by
  by_cases h : t/2≤b
  · exact ⟨t%2,t/2,by omega,h,by omega⟩
  · exact ⟨t-2*b,b,by omega,by omega,by omega⟩

theorem reach_full (a b c t : Nat) (ha : 1≤a) (hab : 2≤a+2*b)
    (ht : t≤a+2*b+3*c) : Reach a b c t := by
  by_cases h : t/3≤c
  · obtain ⟨i,j,hi,hj,he⟩:=reach12 a b (t%3) ha (by omega)
    exact ⟨i,j,t/3,hi,hj,h,by omega⟩
  · obtain ⟨i,j,hi,hj,he⟩:=reach12 a b (t-3*c) ha (by omega)
    exact ⟨i,j,c,hi,hj,by omega,by omega⟩

theorem reach13 (c t : Nat) (h : t≤1+3*c) (hm : t%3≠2) : Reach 1 0 c t := by
  exact ⟨t%3,0,t/3,by omega,by omega,by omega,by omega⟩

theorem reach23 (c t : Nat) (h : t≤2+3*c) (hm : t%3≠1) : Reach 0 1 c t := by
  by_cases h0 : t%3=0
  · exact ⟨0,0,t/3,by omega,by omega,by omega,by omega⟩
  · exact ⟨0,1,t/3,by omega,by omega,by omega,by omega⟩

def Interior (b c : Nat) : Prop := ∀t : Nat,2≤t→t+2≤2*b+3*c→Reach 0 b c t

theorem extend_b (b c : Nat) (hT : 7≤2*b+3*c) (h : Interior b c) :
    Interior (b+1) c := by
  intro t ht hb
  by_cases ht' : t+2≤2*b+3*c
  · obtain ⟨i,j,k,hi,hj,hk,he⟩:=h t ht ht'
    exact ⟨i,j,k,hi,by omega,hk,he⟩
  · obtain ⟨i,j,k,hi,hj,hk,he⟩:=h (t-2) (by omega) (by omega)
    exact ⟨i,j+1,k,hi,by omega,hk,by omega⟩

theorem extend_c (b c : Nat) (hT : 7≤2*b+3*c) (h : Interior b c) :
    Interior b (c+1) := by
  intro t ht hb
  by_cases ht' : t+2≤2*b+3*c
  · obtain ⟨i,j,k,hi,hj,hk,he⟩:=h t ht ht'
    exact ⟨i,j,k,hi,hj,by omega,he⟩
  · obtain ⟨i,j,k,hi,hj,hk,he⟩:=h (t-3) (by omega) (by omega)
    exact ⟨i,j,k+1,hi,hj,by omega,by omega⟩

theorem interior_base : Interior 2 1 := by
  intro t ht hb
  by_cases h : t=2
  · exact ⟨0,1,0,by decide,by decide,by decide,by omega⟩
  by_cases h : t=3
  · exact ⟨0,0,1,by decide,by decide,by decide,by omega⟩
  by_cases h : t=4
  · exact ⟨0,2,0,by decide,by decide,by decide,by omega⟩
  have hh : t=5 := by omega
  exact ⟨0,1,1,by decide,by decide,by decide,by omega⟩

theorem interior_all (b c : Nat) (hb : 2≤b) (hc : 1≤c) : Interior b c := by
  have h (x : Nat) : Interior (2+x) 1 := by
    induction x with
    | zero => exact interior_base
    | succ x ih => exact extend_b (2+x) 1 (by omega) ih
  have hh (y : Nat) : Interior b (1+y) := by
    induction y with
    | zero =>
      have he : b=2+(b-2) := by omega
      exact he ▸ h (b-2)
    | succ y ih => exact extend_c b (1+y) (by omega) ih
  have he : c=1+(c-1) := by omega
  exact he ▸ hh (c-1)

theorem reach_zero (a b c : Nat) : Reach a b c 0 :=
  ⟨0,0,0,by omega,by omega,by omega,by omega⟩

theorem reach_top (a b c : Nat) : Reach a b c (a+2*b+3*c) :=
  ⟨a,b,c,by omega,by omega,by omega,rfl⟩

/-- All unbounded mixtures with at least one adjacent-pair edge have a
dyadic attainable total. The counts a,b,c refer to {1,2},{2,4},{1,4}. -/
theorem three_scale_arithmetic (a b c : Nat) (hn : 3≤a+b+c) (hab : 0<a+b) :
    ∃t, Reach a b c t ∧ Dyadic (a+2*b+c+t) := by
  let A:=a+2*b+c
  have hA : 3≤A := by dsimp [A];omega
  obtain ⟨P,hP,hPA,hP2⟩:=dyadic_bracket A (by omega)
  have hP3:=dyadic_nonzero_mod3 hP
  have hEven:=dyadic_even_of_ge3 hP (by omega)
  have hAeq : a+2*b+c=A:=rfl
  by_cases ha : 1≤a
  · by_cases hfull : 2≤a+2*b
    · exact ⟨P-A,reach_full a b c _ ha hfull (by omega),by rw [hAeq];simpa [Nat.add_sub_of_le hPA] using hP⟩
    · have ha1 : a=1 := by omega
      have hb0 : b=0 := by omega
      subst a;subst b
      have hA' : A=1+c := rfl
      have h2P : 2*P≤A+(1+3*c) := by omega
      by_cases hm : (P-A)%3≠2
      · exact ⟨P-A,reach13 c _ (by omega) hm,by rw [hAeq];simpa [Nat.add_sub_of_le hPA] using hP⟩
      · have hm2 : (2*P-A)%3≠2 := by
          intro h
          omega
        exact ⟨2*P-A,reach13 c _ (by omega) hm2,by rw [hAeq];simpa [Nat.add_sub_of_le (by omega : A≤2*P)] using dyadic_double hP⟩
  · have ha0 : a=0 := by omega
    subst a
    have hb : 1≤b := by omega
    by_cases hc : c=0
    · subst c
      obtain ⟨Q,hQ,hQb,hQ2⟩:=dyadic_bracket b (by omega)
      refine ⟨2*(Q-b),⟨0,Q-b,0,by omega,by omega,by omega,by omega⟩,?_⟩
      have he : 0+2*b+0+2*(Q-b)=2*Q := by omega
      rw [he];exact dyadic_double hQ
    · have hc1 : 1≤c := by omega
      by_cases hb2 : 2≤b
      · have hI:=interior_all b c hb2 hc1
        by_cases he : P=A
        · exact ⟨0,reach_zero _ _ _,by rw [hAeq,←he];simpa using hP⟩
        · by_cases ht : P=A+1
          · have h2P : 2*P≤A+(2*b+3*c) := by omega
            by_cases hc' : c=1
            · have htop : 2*P-A=0+2*b+3*c := by omega
              exact ⟨2*P-A,by rw [htop];exact reach_top 0 b c,by rw [hAeq];simpa [Nat.add_sub_of_le (by omega : A≤2*P)] using dyadic_double hP⟩
            · exact ⟨2*P-A,hI _ (by omega) (by omega),by rw [hAeq];simpa [Nat.add_sub_of_le (by omega : A≤2*P)] using dyadic_double hP⟩
          · exact ⟨P-A,hI _ (by omega) (by omega),by rw [hAeq];simpa [Nat.add_sub_of_le hPA] using hP⟩
      · have hb1 : b=1 := by omega
        subst b
        have hA' : A=2+c := rfl
        have h2P : 2*P≤A+(2+3*c) := by omega
        by_cases hm : (P-A)%3≠1
        · exact ⟨P-A,reach23 c _ (by omega) hm,by rw [hAeq];simpa [Nat.add_sub_of_le hPA] using hP⟩
        · have hm2 : (2*P-A)%3≠1 := by intro h;omega
          exact ⟨2*P-A,reach23 c _ (by omega) hm2,by rw [hAeq];simpa [Nat.add_sub_of_le (by omega : A≤2*P)] using dyadic_double hP⟩

inductive Kind where | low | high | gap
  deriving DecidableEq, BEq, Repr
def Kind.base : Kind → Nat
  | .low => 1 | .high => 2 | .gap => 1
def Kind.top : Kind → Nat
  | .low => 2 | .high => 4 | .gap => 4
def Kind.Allowed (k : Kind) (n : Nat) : Prop := n=k.base ∨ n=k.top

inductive Assign : List Kind → List Nat → Prop
  | nil : Assign [] []
  | cons {k : Kind} {n : Nat} {ks : List Kind} {ns : List Nat} :
      k.Allowed n → Assign ks ns → Assign (k::ks) (n::ns)

def ca (ks : List Kind) : Nat := ks.countP (fun k=>decide (k=Kind.low))
def cb (ks : List Kind) : Nat := ks.countP (fun k=>decide (k=Kind.high))
def cc (ks : List Kind) : Nat := ks.countP (fun k=>decide (k=Kind.gap))

theorem count_kinds (ks : List Kind) : ca ks+cb ks+cc ks=ks.length := by
  induction ks with
  | nil => rfl
  | cons k ks ih => cases k <;> simp [ca,cb,cc,List.countP_cons] at * <;> omega

theorem assign_counts (ks : List Kind) (i j k : Nat) (hi : i≤ca ks) (hj : j≤cb ks) (hk : k≤cc ks) :
    ∃ ns,Assign ks ns ∧ ns.sum=ca ks+2*cb ks+cc ks+i+2*j+3*k := by
  induction ks generalizing i j k with
  | nil =>
    simp [ca,cb,cc] at hi hj hk
    exact ⟨[],.nil,by simp [ca,cb,cc,hi,hj,hk]⟩
  | cons x ks ih =>
    cases x with
    | low =>
      have he : ca (Kind.low::ks)=ca ks+1 := by simp [ca,List.countP_cons]
      have hB : cb (Kind.low::ks)=cb ks := by simp [cb,List.countP_cons]
      have hC : cc (Kind.low::ks)=cc ks := by simp [cc,List.countP_cons]
      rw [he] at hi
      rw [hB] at hj
      rw [hC] at hk
      by_cases h : i=0
      · obtain ⟨ns,hns,hs⟩:=ih 0 j k (by omega) hj hk
        exact ⟨1::ns,.cons (Or.inl rfl) hns,by simp [he,hB,hC,h,hs];omega⟩
      · obtain ⟨ns,hns,hs⟩:=ih (i-1) j k (by omega) hj hk
        exact ⟨2::ns,.cons (Or.inr rfl) hns,by simp [he,hB,hC,hs];omega⟩
    | high =>
      have he : cb (Kind.high::ks)=cb ks+1 := by simp [cb,List.countP_cons]
      have hA : ca (Kind.high::ks)=ca ks := by simp [ca,List.countP_cons]
      have hC : cc (Kind.high::ks)=cc ks := by simp [cc,List.countP_cons]
      rw [he] at hj
      rw [hA] at hi
      rw [hC] at hk
      by_cases h : j=0
      · obtain ⟨ns,hns,hs⟩:=ih i 0 k hi (by omega) hk
        exact ⟨2::ns,.cons (Or.inl rfl) hns,by simp [he,hA,hC,h,hs];omega⟩
      · obtain ⟨ns,hns,hs⟩:=ih i (j-1) k hi (by omega) hk
        exact ⟨4::ns,.cons (Or.inr rfl) hns,by simp [he,hA,hC,hs];omega⟩
    | gap =>
      have he : cc (Kind.gap::ks)=cc ks+1 := by simp [cc,List.countP_cons]
      have hA : ca (Kind.gap::ks)=ca ks := by simp [ca,List.countP_cons]
      have hB : cb (Kind.gap::ks)=cb ks := by simp [cb,List.countP_cons]
      rw [he] at hk
      rw [hA] at hi
      rw [hB] at hj
      by_cases h : k=0
      · obtain ⟨ns,hns,hs⟩:=ih i j 0 hi hj (by omega)
        exact ⟨1::ns,.cons (Or.inl rfl) hns,by simp [he,hA,hB,h,hs];omega⟩
      · obtain ⟨ns,hns,hs⟩:=ih i j (k-1) hi hj (by omega)
        exact ⟨4::ns,.cons (Or.inr rfl) hns,by simp [he,hA,hB,hs];omega⟩

theorem gap_assign_mod (ks : List Kind) (ns : List Nat) (h : Assign ks ns) (hk : ca ks+cb ks=0) :
    ns.sum%3=ks.length%3 := by
  induction h with
  | nil => rfl
  | @cons k n ks ns ha h ih =>
    cases k with
    | low => simp [ca,cb,List.countP_cons] at hk
    | high => simp [ca,cb,List.countP_cons] at hk
    | gap =>
      have hh : ca ks+cb ks=0 := by simpa [ca,cb,List.countP_cons] using hk
      have he:=ih hh
      unfold Kind.Allowed Kind.base Kind.top at ha
      rcases ha with rfl|rfl <;> simp only [List.sum_cons,List.length_cons] <;> omega

theorem gap_assign_dyadic (ks : List Kind) (h : ca ks+cb ks=0) (hn : 3≤ks.length)
    (hmod : ks.length%3≠0) : ∃ns,Assign ks ns ∧ Dyadic ns.sum := by
  have hc:=count_kinds ks
  have hc' : cc ks=ks.length := by omega
  obtain ⟨P,hP,hlo,hhi⟩:=dyadic_bracket ks.length (by omega)
  have he:=dyadic_nonzero_mod3 hP
  have hP2 : 2*P<4*ks.length := by omega
  have hr : P%3=ks.length%3 ∨ (2*P)%3=ks.length%3 := by omega
  rcases hr with hR|hR
  · let k := (P-ks.length)/3
    have hk : k≤cc ks := by dsimp [k];omega
    obtain ⟨ns,hns,hs⟩:=assign_counts ks 0 0 k (by omega) (by omega) hk
    have hsum : ns.sum=P := by dsimp [k] at hs;omega
    exact ⟨ns,hns,hsum ▸ hP⟩
  · let k := (2*P-ks.length)/3
    have hk : k≤cc ks := by dsimp [k];omega
    obtain ⟨ns,hns,hs⟩:=assign_counts ks 0 0 k (by omega) (by omega) hk
    have hsum : ns.sum=2*P := by dsimp [k] at hs;omega
    exact ⟨ns,hns,hsum ▸ dyadic_double hP⟩

theorem exact_cycle_choice (ks : List Kind) (h : 3≤ks.length) :
    (∃ ns, Assign ks ns ∧ Dyadic ns.sum) ↔ ca ks+cb ks>0 ∨ ks.length%3≠0 := by
  constructor
  · intro ⟨ns,has,hdy⟩
    by_cases h : ca ks+cb ks>0
    · exact Or.inl h
    · exact Or.inr (by intro h0; have he:=gap_assign_mod ks ns has (by omega);have hmod:=dyadic_nonzero_mod3 hdy;omega)
  · intro he
    rcases he with ha|hm
    · obtain ⟨t,⟨i,j,k,hi,hj,hk,ht⟩,hd⟩:=three_scale_arithmetic (ca ks) (cb ks) (cc ks)
        (by rw [count_kinds];exact h) ha
      obtain ⟨ns,has,hs⟩:=assign_counts ks i j k hi hj hk
      have hsum : ns.sum=ca ks+2*cb ks+cc ks+t := by omega
      exact ⟨ns,has,by rwa [hsum]⟩
    · by_cases ha : ca ks+cb ks>0
      · obtain ⟨t,⟨i,j,k,hi,hj,hk,ht⟩,hd⟩:=three_scale_arithmetic (ca ks) (cb ks) (cc ks)
          (by rw [count_kinds];exact h) ha
        obtain ⟨ns,has,hs⟩:=assign_counts ks i j k hi hj hk
        have hsum : ns.sum=ca ks+2*cb ks+cc ks+t := by omega
        exact ⟨ns,has,by rwa [hsum]⟩
      · exact gap_assign_dyadic ks (by omega) h hm

abbrev Adj := Nat→Nat→Prop

inductive Walk (A : Adj) : Nat→Nat→List Nat→Prop
  | nil (x : Nat) : Walk A x x []
  | step {x y z : Nat} {xs : List Nat} : A x y → Walk A y z xs → Walk A x z (x::xs)

theorem walk_append {A : Adj} {x y z : Nat} {xs ys : List Nat}
    (h : Walk A x y xs) (g : Walk A y z ys) : Walk A x z (xs++ys) := by
  induction h with
  | nil => exact g
  | step e _ ih => exact .step e (ih g)

inductive EdgeWalk (A : Adj) : Nat→Nat→List Nat→List (Nat×Nat)→Prop
  | nil (x : Nat) : EdgeWalk A x x [] []
  | step {x y z : Nat} {xs : List Nat} {es : List (Nat×Nat)} :
      A x y → EdgeWalk A y z xs es → EdgeWalk A x z (x::xs) ((x,y)::es)

theorem edgeWalk_of_walk {A : Adj} {x y : Nat} {xs : List Nat} (h : Walk A x y xs) :
    ∃es,EdgeWalk A x y xs es := by
  induction h with
  | nil => exact ⟨[],.nil _⟩
  | step e h ih =>
      obtain ⟨es,he⟩:=ih
      exact ⟨_,.step e he⟩

theorem edgeWalk_length {A : Adj} {x y : Nat} {xs : List Nat} {es : List (Nat×Nat)}
    (h : EdgeWalk A x y xs es) : es.length=xs.length := by induction h <;> simp_all

theorem edgeWalk_start {A : Adj} {x y : Nat} {xs : List Nat} {es : List (Nat×Nat)}
    (h : EdgeWalk A x y xs es) : x∈xs++[y] := by cases h <;> simp

theorem edgeWalk_support {A : Adj} {x y : Nat} {xs : List Nat} {es : List (Nat×Nat)}
    (h : EdgeWalk A x y xs es) (e : Nat×Nat) (he : e∈es) :
    e.1∈xs++[y] ∧ e.2∈xs++[y] ∧ A e.1 e.2 := by
  induction h with
  | nil => simp at he
  | @step a b c xs es hB hW ih =>
    rcases List.mem_cons.mp he with he|he
    · subst e
      exact ⟨by simp,List.mem_cons_of_mem _ (edgeWalk_start hW),hB⟩
    · obtain ⟨h1,h2,h3⟩ := ih he
      exact ⟨List.mem_cons_of_mem _ h1,List.mem_cons_of_mem _ h2,h3⟩

def sameEdge (e f : Nat×Nat) : Prop :=
  (e.1=f.1 ∧ e.2=f.2) ∨ (e.1=f.2 ∧ e.2=f.1)

theorem edgeWalk_open_unique {B : Adj} {x y : Nat} {xs : List Nat} {es : List (Nat×Nat)}
    (h : EdgeWalk B x y xs es) (hn : (xs++[y]).Nodup) :
    es.Pairwise (fun e f=>¬sameEdge e f) := by
  induction h with
  | nil => simp
  | @step a b c xs es e hW ih =>
    have hh := List.nodup_cons.mp hn
    refine List.pairwise_cons.mpr ⟨?_,ih hh.2⟩
    intro f hf hs
    have hhf := edgeWalk_support hW f hf
    rcases hs with h|h
    · exact hh.1 (by simpa [←h.1] using hhf.1)
    · exact hh.1 (by simpa [←h.1] using hhf.2.1)

theorem edgeWalk_open_no_direct {B : Adj} {x y : Nat} {xs : List Nat} {es : List (Nat×Nat)}
    (h : EdgeWalk B x y xs es) (hn : (xs++[y]).Nodup) (hlen : 1<xs.length) :
    ∀e∈es,¬sameEdge (y,x) e := by
  intro e he hm
  cases h with
  | nil => simp at hlen
  | @step x b y xs es eB hW =>
    have hh := List.nodup_cons.mp hn
    rcases List.mem_cons.mp he with he|he
    · subst e
      rcases hm with he|he
      · exact hh.1 (List.mem_append.mpr (Or.inr (by simpa using he.1.symm)))
      · have hb : y=b := he.1
        subst b
        have hne : xs≠[] := by intro he';simp [he'] at hlen
        have hy : y∈xs := by cases hW with
          | nil => contradiction
          | step => simp
        have hh' := List.pairwise_append.mp hh.2
        exact hh'.2.2 y hy y (by simp) rfl
    · have hsupport := edgeWalk_support hW e he
      rcases hm with h|h
      · exact hh.1 (by simpa [←h.2] using hsupport.2.1)
      · exact hh.1 (by simpa [←h.2] using hsupport.1)

theorem edgeWalk_closed_unique {B : Adj} {x : Nat} {xs : List Nat} {es : List (Nat×Nat)}
    (h : EdgeWalk B x x xs es) (hn : xs.Nodup) (hlen : 2<xs.length) :
    es.Pairwise (fun e f=>¬sameEdge e f) := by
  cases h with
  | nil => simp
  | @step a b c xs es hB hW =>
    have hh := List.nodup_cons.mp hn
    have hN : (xs++[x]).Nodup := by
      apply List.pairwise_append.mpr
      refine ⟨hh.2,by simp,?_⟩
      intro u hu v hv he
      simp at hv
      exact hh.1 (by simpa [he.trans hv] using hu)
    have hlen' : 1<xs.length := by simp at hlen;omega
    exact List.pairwise_cons.mpr ⟨edgeWalk_open_no_direct hW hN hlen',edgeWalk_open_unique hW hN⟩

def HasDyadic (A : Adj) (V : List Nat) : Prop :=
    ∃x l, Walk A x x l ∧ l.Nodup ∧ l⊆V ∧ 3≤l.length ∧ Dyadic l.length

structure PrivateRouting (A B : Adj) (V W : List Nat) (kind : Nat×Nat→Kind) (L : Nat) where
  route : Nat×Nat→Nat→List Nat→Prop
  branch : W⊆V
  exists_route : ∀u v, B u v→∀n,(kind (u,v)).Allowed n→∃p,route (u,v) n p
  valid : ∀e n p,route e n p→
    Walk A e.1 e.2 (e.1::p) ∧ p.Nodup ∧ p.length+1=L*n ∧ (∀z∈p,z∈V ∧ z∉W)
  privacy : ∀e f n m p q,route e n p→route f m q→¬sameEdge e f→∀z∈p,z∉q

theorem assign_length {ks : List Kind} {ns : List Nat} (h : Assign ks ns) : ns.length=ks.length := by
  induction h <;> simp_all

theorem lift_private_walk {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (R : PrivateRouting A B V W kind L)
    {x y : Nat} {xs : List Nat} {es : List (Nat×Nat)} {ns : List Nat}
    (h : EdgeWalk B x y xs es) (hassign : Assign (es.map kind) ns)
    (hn : xs.Nodup) (hW : xs⊆W) (hy : y∈W)
    (hE : es.Pairwise (fun e f=>¬sameEdge e f)) :
    ∃ l, Walk A x y l ∧ l.Nodup ∧ l⊆V ∧ l.length=L*ns.sum ∧
      (∀z∈l,z∈xs ∨ ∃e∈es, ∃n p,R.route e n p ∧ z∈p) := by
  induction h generalizing ns with
  | nil =>
    cases hassign
    exact ⟨[],.nil _,by simp,by simp,by simp,by simp⟩
  | @step a b c xs es hb hWk ih =>
    cases hassign with
    | @cons _ n _ ns hnperm htail =>
      have hNa := List.nodup_cons.mp hn
      have hNE := List.pairwise_cons.mp hE
      have hWa : a∈W := hW (by simp)
      have hWt : xs⊆W := fun z hz=>hW (by simp [hz])
      obtain ⟨p,hp⟩:=R.exists_route a b hb n hnperm
      obtain ⟨hwalk,hpn,hpl,hpv⟩:=R.valid (a,b) n p hp
      obtain ⟨l,hl,hlN,hlV,hlL,hlS⟩:=ih htail hNa.2 hWt hy hNE.2
      have hblock : (a::p).Nodup := List.nodup_cons.mpr ⟨fun h=>(hpv a h).2 hWa,hpn⟩
      have hDis : ∀ u∈a::p,∀v∈l,u≠v := by
        intro u hu v hv he
        subst v
        rcases List.mem_cons.mp hu with rfl|hu
        · rcases hlS u hv with h|⟨e,he,m,q,hq,hmem⟩
          · exact hNa.1 h
          · exact ((R.valid e m q hq).2.2.2 u hmem).2 hWa
        · rcases hlS u hv with h|⟨e,he,m,q,hq,hmem⟩
          · exact (hpv u hu).2 (hWt h)
          · exact R.privacy (a,b) e n m p q hp hq (hNE.1 e he) u hu hmem
      refine ⟨(a::p)++l,walk_append hwalk hl,List.pairwise_append.mpr ⟨hblock,hlN,hDis⟩,?_,?_,?_⟩
      · intro z hz
        rcases List.mem_append.mp hz with hz|hz
        · rcases List.mem_cons.mp hz with rfl|hz
          · exact R.branch hWa
          · exact (hpv z hz).1
        · exact hlV hz
      · simp only [List.length_append,List.length_cons,List.sum_cons,Nat.mul_add]
        omega
      · intro z hz
        rcases List.mem_append.mp hz with hz|hz
        · rcases List.mem_cons.mp hz with rfl|hz
          · exact Or.inl (by simp)
          · exact Or.inr ⟨(a,b),by simp,n,p,hp,hz⟩
        · rcases hlS z hz with hz|⟨e,he,m,q,hq,hmem⟩
          · exact Or.inl (by simp [hz])
          · exact Or.inr ⟨e,by simp [he],m,q,hq,hmem⟩

theorem assign_sum_ge_length {ks : List Kind} {ns : List Nat} (h : Assign ks ns) : ks.length≤ns.sum := by
  induction h with
  | nil => decide
  | @cons k n ks ns ha h ih =>
    have hpos : 1≤n := by cases k <;> rcases ha with h|h <;> subst n <;> decide
    simp;omega

theorem dyadic_mul {L P : Nat} (hL : Dyadic L) (hP : Dyadic P) : Dyadic (L*P) := by
  obtain ⟨i,rfl⟩:=hL
  obtain ⟨j,rfl⟩:=hP
  exact ⟨i+j,by rw [Nat.pow_add]⟩

theorem private_cycle_lift {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (R : PrivateRouting A B V W kind L) (hL : Dyadic L)
    {x : Nat} {xs : List Nat} {es : List (Nat×Nat)} {ns : List Nat}
    (h : EdgeWalk B x x xs es) (hn : xs.Nodup) (hW : xs⊆W) (hlen : 3≤xs.length)
    (hassign : Assign (es.map kind) ns) (hd : Dyadic ns.sum) :
    HasDyadic A V := by
  have hx : x∈xs := by cases h with
    | nil => simp at hlen
    | step => simp
  obtain ⟨l,hl,hlN,hlV,hlLen,_⟩:=lift_private_walk R h hassign hn hW (hW hx)
    (edgeWalk_closed_unique h hn (by omega))
  have hpos : 0<L := by obtain ⟨k,rfl⟩:=hL;exact Nat.pow_pos (by decide)
  have hS := assign_sum_ge_length hassign
  rw [List.length_map,edgeWalk_length h] at hS
  have hlen' : 3≤l.length := by
    have hh:=Nat.mul_le_mul_right ns.sum (by omega : 1≤L)
    rw [Nat.one_mul] at hh
    omega
  exact ⟨x,l,hl,hlN,hlV,hlen',hlLen ▸ dyadic_mul hL hd⟩

/-- The actual graph cycle obstruction, not an assumed arithmetic
condition: every projected cycle has only gap edges and length 0 mod3. -/
theorem private_three_scale_restriction {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (R : PrivateRouting A B V W kind L) (hL : Dyadic L) (hNo : ¬HasDyadic A V)
    {x : Nat} {xs : List Nat} {es : List (Nat×Nat)}
    (h : EdgeWalk B x x xs es) (hn : xs.Nodup) (hW : xs⊆W) (hlen : 3≤xs.length) :
    ca (es.map kind)+cb (es.map kind)=0 ∧ xs.length%3=0 := by
  have hlen' : 3≤(es.map kind).length := by simp [edgeWalk_length h,hlen]
  have hh : ¬(∃ns,Assign (es.map kind) ns ∧ Dyadic ns.sum) := by
    intro hN
    obtain ⟨ns,hA,hD⟩:=hN
    exact hNo (private_cycle_lift R hL h hn hW hlen hA hD)
  have hd : ¬(ca (es.map kind)+cb (es.map kind)>0 ∨ (es.map kind).length%3≠0) :=
    fun hc=>hh ((exact_cycle_choice _ hlen').mpr hc)
  have h1 : ca (es.map kind)+cb (es.map kind)=0 := by omega
  have h2 : (es.map kind).length%3=0 := by omega
  exact ⟨h1,by simpa [edgeWalk_length h] using h2⟩

theorem all_gap_of_counts {ks : List Kind} (h : ca ks+cb ks=0) :
    ∀k∈ks,k=Kind.gap := by
  intro k hk
  cases k with
  | low =>
    have hh : 0<ca ks := List.countP_pos_iff.mpr ⟨_,hk,rfl⟩
    omega
  | high =>
    have hh : 0<cb ks := List.countP_pos_iff.mpr ⟨_,hk,rfl⟩
    omega
  | gap => rfl

theorem counts_zero_of_all_gap {ks : List Kind} (h : ∀k∈ks,k=Kind.gap) :
    ca ks+cb ks=0 := by
  induction ks with
  | nil => rfl
  | cons k ks ih =>
    have hk := h k (by simp)
    subst k
    have hh := ih (fun k hk=>h k (by simp [hk]))
    simpa [ca,cb,List.countP_cons] using hh

/-- Abstract graph condition: every simple cycle uses only gap edges and
has a multiple of three edges. Equivalently, adjacent-scale edges lie in
no simple cycle (bridges when labels and adjacency are symmetric). -/
def CycleCondition (B : Adj) (W : List Nat) (kind : Nat×Nat→Kind) : Prop :=
    ∀ x xs es, EdgeWalk B x x xs es → xs.Nodup → xs⊆W → 3≤xs.length →
      (∀e∈es,kind e=Kind.gap) ∧ xs.length%3=0

theorem three_scale_graph_necessity {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (R : PrivateRouting A B V W kind L) (hL : Dyadic L) (hNo : ¬HasDyadic A V) :
    CycleCondition B W kind := by
  intro x xs es h hn hW hlen
  have hh:=private_three_scale_restriction R hL hNo h hn hW hlen
  exact ⟨fun e he=>all_gap_of_counts hh.1 _ (List.mem_map.mpr ⟨e,he,rfl⟩),hh.2⟩

/-- This main arithmetic/graph transfer also works for flexible groups
which do not admit independent choices of private routes: a cycle-wise
realization certificate for every length assignment is sufficient. -/
theorem three_scale_flexible_restriction {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (hL : Dyadic L)
    (realize : ∀ x xs es ns,EdgeWalk B x x xs es→xs.Nodup→xs⊆W→3≤xs.length→
      Assign (es.map kind) ns→
      ∃l,Walk A x x l ∧ l.Nodup ∧ l⊆V ∧ l.length=L*ns.sum)
    (hNo : ¬HasDyadic A V) : CycleCondition B W kind := by
  intro x xs es h hn hW hlen
  have hlen' : 3≤(es.map kind).length := by simp [edgeWalk_length h,hlen]
  have hN : ¬(∃ns,Assign (es.map kind) ns ∧ Dyadic ns.sum) := by
    intro he
    obtain ⟨ns,hA,hD⟩:=he
    obtain ⟨l,hl,hlN,hlV,hlL⟩:=realize x xs es ns h hn hW hlen hA
    have hpos : 0<L := by obtain ⟨k,rfl⟩:=hL;exact Nat.pow_pos (by decide)
    have hS := assign_sum_ge_length hA
    rw [List.length_map,edgeWalk_length h] at hS
    have hlge : 3≤l.length := by
      have hh:=Nat.mul_le_mul_right ns.sum (by omega : 1≤L)
      rw [Nat.one_mul] at hh
      omega
    exact hNo ⟨x,l,hl,hlN,hlV,hlge,hlL ▸ dyadic_mul hL hD⟩
  have hd : ¬(ca (es.map kind)+cb (es.map kind)>0 ∨ (es.map kind).length%3≠0) :=
    fun hc=>hN ((exact_cycle_choice _ hlen').mpr hc)
  have h1 : ca (es.map kind)+cb (es.map kind)=0 := by omega
  have h2 : (es.map kind).length%3=0 := by omega
  exact ⟨fun e he=>all_gap_of_counts h1 _ (List.mem_map.mpr ⟨e,he,rfl⟩),
    by simpa [edgeWalk_length h] using h2⟩

theorem pow_two_cancel {i j : Nat} (h : (2:Nat)^i* j > 0) : 0<j := by
  by_cases hj : j=0
  · simp [hj] at h
  · omega

theorem dyadic_factor_odd3 {L q : Nat} (hL : Dyadic L) (hq : q%3=0) :
    ¬Dyadic (L*q) := by
  intro h
  have hR:=dyadic_nonzero_mod3 h
  rw [Nat.mul_mod,hq] at hR
  simp at hR

/-- Parsing certificate for a pure literal edge-path network. Local
cycles are two unequal paths of one branch edge; every other simple
cycle follows a branch cycle, and gap-only branch cycles use only 1/4
scale paths. The parsing premise is explicit (no graph decomposition
theorem is claimed by this declaration). -/
def CycleParsing (A B : Adj) (V W : List Nat) (kind : Nat×Nat→Kind) (L : Nat) : Prop :=
    ∀x l,Walk A x x l→l.Nodup→l⊆V→3≤l.length→
      (l.length=3*L ∨ l.length=5*L ∨ l.length=6*L) ∨
      ∃y ys es,EdgeWalk B y y ys es ∧ ys.Nodup ∧ ys⊆W ∧ 3≤ys.length ∧
        ((∀e∈es,kind e=Kind.gap) → ∃ns,Assign (es.map kind) ns ∧ l.length=L*ns.sum)

theorem pure_cycle_sufficiency {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (hL : Dyadic L) (P : CycleParsing A B V W kind L) (C : CycleCondition B W kind) :
    ¬HasDyadic A V := by
  intro h
  obtain ⟨x,l,hl,hn,hV,hLen,hD⟩:=h
  rcases P x l hl hn hV hLen with hlocal|⟨y,ys,es,hB,hN,hW,h3,hGap⟩
  · rcases hlocal with hh|hh|hh
    · have hhh : l.length=L*3 := by omega
      exact dyadic_factor_odd3 hL (by decide : 3%3=0) (by rwa [←hhh])
    · have hhh : l.length=L*5 := by omega
      have hR : ¬Dyadic (L*5) := by
        obtain ⟨k,rfl⟩:=hL
        intro ⟨j,hj⟩
        by_cases h : j≤k
        · have hh:=Nat.pow_le_pow_right (by decide : 0<2) h
          have hp : 0<(2:Nat)^k := Nat.pow_pos (by decide)
          omega
        · have he : k+1≤j := by omega
          have h1 : j=k+1+(j-(k+1)) := by omega
          rw [h1,Nat.pow_add,Nat.pow_succ] at hj
          have hc : (2:Nat)^k*5=(2^k)*(2*2^(j-(k+1))) := by simpa [Nat.mul_assoc] using hj
          have hpos : 0<(2:Nat)^k := Nat.pow_pos (by decide)
          have hh:=Nat.eq_of_mul_eq_mul_left hpos hc
          omega
      exact hR (by rwa [←hhh])
    · have hhh : l.length=L*6 := by omega
      exact dyadic_factor_odd3 hL (by decide : 6%3=0) (by rwa [←hhh])
  · have hh:= C y ys es hB hN hW h3
    obtain ⟨ns,hA,hL'⟩:=hGap hh.1
    have hc : ca (es.map kind)+cb (es.map kind)=0 :=
      counts_zero_of_all_gap (fun k hk=>by obtain ⟨e,he,rfl⟩:=List.mem_map.mp hk;exact hh.1 e he)
    have hm := gap_assign_mod (es.map kind) ns hA hc
    rw [List.length_map,edgeWalk_length hB,hh.2] at hm
    exact dyadic_factor_odd3 hL hm (by rwa [←hL'])

theorem pure_network_characterization {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (hL : Dyadic L) (R : PrivateRouting A B V W kind L) (P : CycleParsing A B V W kind L) :
    (¬HasDyadic A V) ↔ CycleCondition B W kind :=
  ⟨three_scale_graph_necessity R hL,pure_cycle_sufficiency hL P⟩

/-- Two overlapping windows force the branch graph to be acyclic:
each edge is supported in both, with a gap in the first forcing an
adjacent pair in the second (e.g. at least 3 of 4 consecutive scales). -/
theorem two_window_forest {A B : Adj} {V W : List Nat} {k0 k1 : Nat×Nat→Kind} {L : Nat}
    (R0 : PrivateRouting A B V W k0 L)
    (R1 : PrivateRouting A B V W k1 (2*L))
    (hL : Dyadic L) (hNo : ¬HasDyadic A V)
    (compat : ∀e,k0 e=Kind.gap→k1 e≠Kind.gap) :
    ¬∃x xs es,EdgeWalk B x x xs es ∧ xs.Nodup ∧ xs⊆W ∧ 3≤xs.length := by
  intro ⟨x,xs,es,h,hn,hW,hlen⟩
  have h0 := three_scale_graph_necessity R0 hL hNo x xs es h hn hW hlen
  have h1 := three_scale_graph_necessity R1 (dyadic_double hL) hNo x xs es h hn hW hlen
  have hlen' := edgeWalk_length h
  have hnE : es≠[] := by intro he;simp [he] at hlen';omega
  obtain ⟨e,he⟩ := List.exists_mem_of_ne_nil es hnE
  exact compat e (h0.1 e he) (h1.1 e he)

/-- Concrete literal subdivision network. A route is indexed by a natural
identifier, with point coordinates 0,...,len. Vertices at internal
coordinates are private, all endpoints are branch vertices, and adjacency
is exactly consecutive positions along the routes. -/
structure LiteralNetwork (A B : Adj) (V W : List Nat) (kind : Nat×Nat→Kind) (L : Nat) where
  ids : List Nat
  len : Nat→Nat
  pt : Nat→Nat→Nat
  length_pos : ∀r∈ids,0<len r
  ends : ∀r∈ids,pt r 0∈W ∧ pt r (len r)∈W
  interior : ∀r∈ids,∀i,0<i→i<len r→pt r i∉W
  point_inj : ∀r∈ids,∀i j,i≤len r→j≤len r→pt r i=pt r j→i=j
  private_point : ∀r∈ids,∀s∈ids,∀i j,0<i→i<len r→0<j→j<len s→pt r i=pt s j→r=s
  adjacency : ∀u v,A u v ↔ ∃r∈ids,∃i,len r>i ∧
    ((u=pt r i ∧ v=pt r (i+1)) ∨ (u=pt r (i+1) ∧ v=pt r i))
  branch_edge : ∀r∈ids,B (pt r 0) (pt r (len r)) ∧ B (pt r (len r)) (pt r 0)
  lengths : ∀r∈ids,len r=L ∨ len r=2*L ∨ len r=4*L
  distinct_length : ∀r∈ids,∀s∈ids,r≠s→
    sameEdge (pt r 0,pt r (len r)) (pt s 0,pt s (len s))→len r≠len s
  gap_length : ∀r∈ids,
    (kind (pt r 0,pt r (len r))=Kind.gap ∨ kind (pt r (len r),pt r 0)=Kind.gap) →
    len r=L ∨ len r=4*L

theorem literal_symm {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (N : LiteralNetwork A B V W kind L) (u v : Nat) : A u v→A v u := by
  intro h
  obtain ⟨r,hr,i,hi,he⟩:=(N.adjacency u v).mp h
  apply (N.adjacency v u).mpr
  exact ⟨r,hr,i,hi,he.elim (fun h=>Or.inr ⟨h.2,h.1⟩) (fun h=>Or.inl ⟨h.2,h.1⟩)⟩

theorem literal_internal_neighbor {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (N : LiteralNetwork A B V W kind L) {r i v : Nat} (hr : r∈N.ids)
    (hi : 0<i) (hj : i<N.len r) (he : A (N.pt r i) v) :
    v=N.pt r (i-1) ∨ v=N.pt r (i+1) := by
  obtain ⟨s,hs,j,hj',he⟩:=(N.adjacency _ _).mp he
  have hn := N.interior r hr i hi hj
  rcases he with ⟨h1,h2⟩|⟨h1,h2⟩
  · have hj0 : 0<j := by
      by_cases h : j=0
      · subst j;exact False.elim (hn (h1.symm ▸ (N.ends s hs).1))
      · omega
    have hrs:=N.private_point r hr s hs i j hi hj hj0 hj' h1
    subst s
    have hij:=N.point_inj r hr i j (by omega) (by omega) h1
    exact Or.inr (by simpa [hij] using h2)
  · have hj1 : j+1<N.len s := by
      by_cases h : j+1=N.len s
      · rw [h] at h1
        exact False.elim (hn (h1.symm ▸ (N.ends s hs).2))
      · omega
    have hrs:=N.private_point r hr s hs i (j+1) hi hj (by omega) hj1 h1
    subst s
    have hij:=N.point_inj r hr i (j+1) (by omega) (by omega) h1
    have heq : i-1=j := by omega
    exact Or.inl (by simpa [heq] using h2)

theorem walk_start_mem {A : Adj} {x y : Nat} {xs : List Nat} (h : Walk A x y xs) :
    x∈xs++[y] := by cases h <;> simp
theorem walk_start_nonempty {A : Adj} {x y : Nat} {xs : List Nat} (h : Walk A x y xs) (hne : xs≠[]) :
    x∈xs := by cases h <;> simp_all

theorem traverse_forward {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (N : LiteralNetwork A B V W kind L) {r : Nat} (hr : r∈N.ids)
    {x y : Nat} {xs : List Nat} (h : Walk A x y xs) (hy : y∈W)
    (hInner : ∀z∈xs,z∉W) (hn : (xs++[y]).Nodup) :
    ∀i,0<i→i≤N.len r→x=N.pt r i→
      N.pt r (i-1)∉xs++[y] →
      y=N.pt r (N.len r) ∧ xs.length=N.len r-i ∧ (∀j,i≤j→j<N.len r→N.pt r j∈xs) := by
  induction h with
  | nil x =>
    intro i hi hle hx hPrev
    have he : i=N.len r := by
      by_cases h : i=N.len r
      · exact h
      · exact False.elim (N.interior r hr i hi (by omega) (hx ▸ hy))
    exact ⟨by simpa [he] using hx,by simp [he],by intro j h1 h2;omega⟩
  | @step a b c xs e h ih =>
    intro i hi hle hx hPrev
    have hlt : i<N.len r := by
      by_cases he : i=N.len r
      · exact False.elim (hInner a (by simp) (by rw [hx,he];exact (N.ends r hr).2))
      · omega
    have hb : b∈xs++[c] := walk_start_mem h
    have hnext : b=N.pt r (i+1) := by
      have hh := literal_internal_neighbor N hr hi hlt (by rw [←hx];exact e)
      rcases hh with hh|hh
      · exact False.elim (hPrev (by simp [←hh,hb]))
      · exact hh
    have hN := List.nodup_cons.mp hn
    have hprev : N.pt r (i+1-1)∉xs++[c] := by simpa [←hx] using hN.1
    obtain ⟨hy',hl,hmem⟩:=ih hy (fun z hz=>hInner z (by simp [hz])) hN.2 (i+1)
      (by omega) (by omega) hnext hprev
    refine ⟨hy',by simp;omega,?_⟩
    intro j h1 h2
    by_cases he : j=i
    · subst j;simpa [←hx]
    · exact List.mem_cons_of_mem _ (hmem j (by omega) h2)

theorem traverse_backward {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (N : LiteralNetwork A B V W kind L) {r : Nat} (hr : r∈N.ids)
    {x y : Nat} {xs : List Nat} (h : Walk A x y xs) (hy : y∈W)
    (hInner : ∀z∈xs,z∉W) (hn : (xs++[y]).Nodup) :
    ∀i,i<N.len r→x=N.pt r i→
      N.pt r (i+1)∉xs++[y] →
      y=N.pt r 0 ∧ xs.length=i ∧ (∀j,0<j→j≤i→N.pt r j∈xs) := by
  induction h with
  | nil x =>
    intro i hi hx hPrev
    have he : i=0 := by
      by_cases h : i=0
      · exact h
      · exact False.elim (N.interior r hr i (by omega) hi (hx ▸ hy))
    exact ⟨by simpa [he] using hx,by simp [he],by intro j h1 h2;omega⟩
  | @step a b c xs e h ih =>
    intro i hi hx hPrev
    have hpos : 0<i := by
      by_cases he : i=0
      · exact False.elim (hInner a (by simp) (by rw [hx,he];exact (N.ends r hr).1))
      · omega
    have hb : b∈xs++[c] := walk_start_mem h
    have hnext : b=N.pt r (i-1) := by
      have hh := literal_internal_neighbor N hr hpos hi (by rw [←hx];exact e)
      rcases hh with hh|hh
      · exact hh
      · exact False.elim (hPrev (by simp [←hh,hb]))
    have hN := List.nodup_cons.mp hn
    have hprev : N.pt r (i-1+1)∉xs++[c] := by
      have he : i-1+1=i := by omega
      simpa [he,←hx] using hN.1
    obtain ⟨hy',hl,hmem⟩:=ih hy (fun z hz=>hInner z (by simp [hz])) hN.2 (i-1)
      (by omega) hnext hprev
    refine ⟨hy',by simp;omega,?_⟩
    intro j h1 h2
    by_cases he : j=i
    · subst j;simpa [←hx]
    · exact List.mem_cons_of_mem _ (hmem j h1 (by omega))

/-- An open simple path between branch endpoints with no internal
branch vertex consists of exactly one literal route. -/
theorem open_segment_is_route {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (N : LiteralNetwork A B V W kind L) {x y : Nat} {xs : List Nat}
    (h : Walk A x y (x::xs)) (hx : x∈W) (hy : y∈W)
    (hInner : ∀z∈xs,z∉W) (hn : (x::xs++[y]).Nodup) :
    ∃r∈N.ids, (x= N.pt r 0 ∧ y=N.pt r (N.len r) ∨
      x=N.pt r (N.len r) ∧ y=N.pt r 0) ∧ (x::xs).length=N.len r ∧ (∀i,0<i→i<N.len r→N.pt r i∈x::xs) := by
  cases h with
  | @step a b c xs e hW =>
    obtain ⟨r,hr,i,hi,he⟩:=(N.adjacency x b).mp e
    have hN := List.nodup_cons.mp hn
    rcases he with ⟨h1,h2⟩|⟨h1,h2⟩
    · have h0 : i=0 := by
        by_cases h : i=0
        · exact h
        · exact False.elim (N.interior r hr i (by omega) hi (h1 ▸ hx))
      subst i
      have hp : N.pt r (1-1)∉xs++[y] := by simpa [←h1] using hN.1
      obtain ⟨hY,hLen,hMem⟩:=traverse_forward N hr hW hy hInner hN.2 1 (by omega) (by omega) h2 hp
      exact ⟨r,hr,Or.inl ⟨h1,hY⟩,by simp;omega,fun i hi hlt=>List.mem_cons_of_mem _ (hMem i (by omega) hlt)⟩
    · have hlen : i+1=N.len r := by
        by_cases h : i+1=N.len r
        · exact h
        · exact False.elim (N.interior r hr (i+1) (by omega) (by omega) (h1 ▸ hx))
      have hp : N.pt r (i+1)∉xs++[y] := by simpa [←h1] using hN.1
      obtain ⟨hY,hLen,hMem⟩:=traverse_backward N hr hW hy hInner hN.2 i hi h2 hp
      exact ⟨r,hr,Or.inr ⟨h1.trans (congrArg (N.pt r) hlen),hY⟩,by simp;omega,fun j hj hlt=>List.mem_cons_of_mem _ (hMem j hj (by omega))⟩

theorem walk_split {A : Adj} {x y : Nat} {xs : List Nat} (h : Walk A x y xs)
    {z : Nat} (hz : z∈xs) : ∃p q,xs=p++q ∧ Walk A x z p ∧ Walk A z y q := by
  induction h with
  | nil => simp at hz
  | @step a b c xs e h ih =>
    rcases List.mem_cons.mp hz with he|he
    · subst z;exact ⟨[],a::xs,rfl,.nil a,.step e h⟩
    · obtain ⟨p,q,hpq,hp,hq⟩:=ih he
      exact ⟨a::p,q,by simp [hpq],.step e hp,hq⟩

theorem walk_last_edge {A : Adj} {x y : Nat} {xs : List Nat} (h : Walk A x y xs)
    (hne : xs≠[]) : ∃p z,xs=p++[z] ∧ A z y := by
  induction h with
  | nil => contradiction
  | @step a b c xs e h ih =>
    cases xs with
    | nil =>
      cases h
      exact ⟨[],a,rfl,e⟩
    | cons b' t =>
      obtain ⟨p,z,hp,he⟩:=ih (by simp)
      exact ⟨a::p,z,by simp [hp],he⟩

theorem closed_start_neighbors {A : Adj} {x : Nat} {xs : List Nat}
    (sy : ∀u v,A u v→A v u) (h : Walk A x x xs) (hn : xs.Nodup) (hlen : 3≤xs.length) :
    ∃u∈xs,∃v∈xs,u≠v ∧ A x u ∧ A x v := by
  cases h with
  | nil => simp at hlen
  | @step a b c t e hw =>
    have hne : t≠[] := by intro h;simp [h] at hlen
    have hTailLen : 2≤t.length := by simp at hlen;omega
    obtain ⟨p,z,he,hz⟩:=walk_last_edge hw hne
    have hb : b∈t := walk_start_nonempty hw hne
    have hND := (List.nodup_cons.mp hn).2
    have hbz : b≠z := by
      intro hh
      subst z
      have hpne : p≠[] := by intro h;rw [h] at he;simp [he] at hTailLen
      have hB : b∈p := by
        cases p with
        | nil => contradiction
        | cons a t' =>
          rw [he] at hw
          cases hw
          simp
      rw [he] at hND
      exact (List.pairwise_append.mp hND).2.2 b hB b (by simp) rfl
    exact ⟨b,by simp [hb],z,by simp [he],hbz,e,sy z x hz⟩

theorem closed_vertex_neighbors {A : Adj} {x : Nat} {xs : List Nat}
    (sy : ∀u v,A u v→A v u) (h : Walk A x x xs) (hn : xs.Nodup) (hlen : 3≤xs.length)
    {z : Nat} (hz : z∈xs) :
    ∃u∈xs,∃v∈xs,u≠v ∧ A z u ∧ A z v := by
  obtain ⟨p,q,hpq,hp,hq⟩:=walk_split h hz
  have he : List.Perm (q++p) xs := by rw [hpq];exact List.perm_append_comm
  have hn' := he.nodup_iff.mpr hn
  have hl' : 3≤(q++p).length := by rw [he.length_eq];exact hlen
  obtain ⟨u,hu,v,hv,hne,h1,h2⟩:=closed_start_neighbors sy (walk_append hq hp) hn' hl'
  exact ⟨u,he.mem_iff.mp hu,v,he.mem_iff.mp hv,hne,h1,h2⟩

theorem literal_cycle_internal_both {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (N : LiteralNetwork A B V W kind L) {x : Nat} {xs : List Nat}
    (h : Walk A x x xs) (hn : xs.Nodup) (hlen : 3≤xs.length)
    {r i : Nat} (hr : r∈N.ids) (hi : 0<i) (hj : i<N.len r)
    (hmem : N.pt r i∈xs) :
    N.pt r (i-1)∈xs ∧ N.pt r (i+1)∈xs := by
  obtain ⟨u,hu,v,hv,hne,hU,hV⟩:=closed_vertex_neighbors (literal_symm N) h hn hlen hmem
  rcases literal_internal_neighbor N hr hi hj hU with he|he <;>
    rcases literal_internal_neighbor N hr hi hj hV with hf|hf
  · exact False.elim (hne (he.trans hf.symm))
  · exact ⟨he ▸ hu,hf ▸ hv⟩
  · exact ⟨hf ▸ hv,he ▸ hu⟩
  · exact False.elim (hne (he.trans hf.symm))

theorem literal_cycle_route_ends {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (N : LiteralNetwork A B V W kind L) {x : Nat} {xs : List Nat}
    (h : Walk A x x xs) (hn : xs.Nodup) (hlen : 3≤xs.length)
    {r i : Nat} (hr : r∈N.ids) (hi : 0<i) (hj : i<N.len r) (hmem : N.pt r i∈xs) :
    N.pt r 0∈xs ∧ N.pt r (N.len r)∈xs := by
  have hback : ∀j, j≤i→N.pt r j∈xs→N.pt r 0∈xs := by
    intro j
    induction j with
    | zero => intro _ h;exact h
    | succ j ih =>
      intro hji hmem
      have hh := literal_cycle_internal_both N h hn hlen hr (by omega) (by omega : j+1<N.len r) hmem
      exact ih (by omega) (by simpa using hh.1)
  have hForward : ∀k, i+k≤N.len r→N.pt r (N.len r-k)∈xs→N.pt r (N.len r)∈xs := by
    intro k
    induction k with
    | zero => intro _ h;simpa using h
    | succ k ih =>
      intro hki hmem
      have hh := literal_cycle_internal_both N h hn hlen hr (by omega : 0<N.len r-(k+1))
        (by omega : N.len r-(k+1)<N.len r) hmem
      have he : N.len r-(k+1)+1=N.len r-k := by omega
      exact ih (by omega) (by simpa [he] using hh.2)
  exact ⟨hback i (by omega) hmem,hForward (N.len r-i) (by omega) (by
    have he : N.len r-(N.len r-i)=i := by omega
    simpa [he] using hmem)⟩

theorem literal_cycle_two_branches {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (N : LiteralNetwork A B V W kind L) {x : Nat} {xs : List Nat}
    (h : Walk A x x xs) (hn : xs.Nodup) (hlen : 3≤xs.length) :
    ∃u∈xs,∃v∈xs,u∈W ∧ v∈W ∧ u≠v := by
  have hx : x∈xs := by cases h with
    | nil => simp at hlen
    | step => simp
  obtain ⟨u,hu,v,hv,hne,e1,e2⟩:=closed_start_neighbors (literal_symm N) h hn hlen
  obtain ⟨r,hr,i,hi,he⟩:=(N.adjacency x u).mp e1
  have hiN : i+1≤N.len r := by omega
  have hm : N.pt r i∈xs ∧ N.pt r (i+1)∈xs := by
    rcases he with ⟨h1,h2⟩|⟨h1,h2⟩
    · exact ⟨h1 ▸ hx,h2 ▸ hu⟩
    · exact ⟨h2 ▸ hu,h1 ▸ hx⟩
  have hEnds : N.pt r 0∈xs ∧ N.pt r (N.len r)∈xs := by
    by_cases h0 : i=0
    · subst i
      by_cases h1 : N.len r=1
      · exact ⟨hm.1,by simpa [h1] using hm.2⟩
      · exact literal_cycle_route_ends N h hn hlen hr (by omega : 0<(0:Nat)+1)
          (by omega : (0:Nat)+1<N.len r) hm.2
    · exact literal_cycle_route_ends N h hn hlen hr (by omega) hi hm.1
  exact ⟨_,hEnds.1,_,hEnds.2,(N.ends r hr).1,(N.ends r hr).2,fun he=>by
    have hh:=N.point_inj r hr 0 (N.len r) (by omega) (by omega) he
    have hp:=N.length_pos r hr
    omega⟩

theorem walk_first_branch {A : Adj} {W : List Nat} {x y : Nat} {xs : List Nat}
    (h : Walk A x y xs) (hy : y∈W) :
    ∃z p q,z∈W ∧ xs=p++q ∧ Walk A x z p ∧ Walk A z y q ∧ ∀v∈p,v∉W := by
  induction h with
  | nil x => exact ⟨x,[],[],hy,rfl,.nil _,.nil _,by simp⟩
  | @step a b c xs e h ih =>
    by_cases ha : a∈W
    · exact ⟨a,[],a::xs,ha,rfl,.nil _,.step e h,by simp⟩
    · obtain ⟨z,p,q,hz,he,hp,hq,hout⟩:=ih hy
      refine ⟨z,a::p,q,hz,by simp [he],.step e hp,hq,?_⟩
      intro v hv
      rcases List.mem_cons.mp hv with rfl|hv
      · exact ha
      · exact hout v hv

def EndsOf {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (N : LiteralNetwork A B V W kind L) (r x y : Nat) : Prop :=
    (x=N.pt r 0 ∧ y=N.pt r (N.len r)) ∨ (x=N.pt r (N.len r) ∧ y=N.pt r 0)

theorem endsOf_branch {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (N : LiteralNetwork A B V W kind L) {r x z : Nat} (hr : r∈N.ids)
    (he : EndsOf N r x z) : B x z ∧ x∈W ∧ z∈W := by
  rcases he with ⟨rfl,rfl⟩|⟨rfl,rfl⟩
  · exact ⟨(N.branch_edge r hr).1,(N.ends r hr).1,(N.ends r hr).2⟩
  · exact ⟨(N.branch_edge r hr).2,(N.ends r hr).2,(N.ends r hr).1⟩

inductive Compressed {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (N : LiteralNetwork A B V W kind L) :
      Nat→Nat→List Nat→List Nat→List (Nat×Nat)→List Nat→Prop
  | nil (x : Nat) : Compressed N x x [] [] [] []
  | cons {x z y r : Nat} {p q bs rs : List Nat} {es : List (Nat×Nat)} :
      r∈N.ids → EndsOf N r x z → x∈p → p.length=N.len r →
      (∀i,0<i→i<N.len r→N.pt r i∈p) →
      Compressed N z y q bs es rs →
      Compressed N x y (p++q) (x::bs) ((x,z)::es) (r::rs)

theorem compress_open {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (N : LiteralNetwork A B V W kind L) {x y : Nat} {xs : List Nat}
    (h : Walk A x y xs) (hx : x∈W) (hy : y∈W) (hn : (xs++[y]).Nodup) :
    ∃bs es rs,Compressed N x y xs bs es rs := by
  cases h with
  | nil => exact ⟨[],[],[],.nil _⟩
  | @step a b c xs e hw =>
    obtain ⟨z,p,q,hz,he,hp,hq,hout⟩:=walk_first_branch hw hy
    have hzmem:=walk_start_mem hq
    have hsub : ((x::p)++[z]).Sublist ((x::xs)++[y]) := by
      rw [he]
      simpa [List.append_assoc] using (List.Sublist.refl (x::p)).append
        (List.singleton_sublist.mpr hzmem)
    have hnp := hsub.nodup hn
    obtain ⟨r,hr,hends,hlen,hmem⟩:=open_segment_is_route N (.step e hp) hx hz hout hnp
    have hsub' : (q++[y]).Sublist ((x::xs)++[y]) := by
      rw [he]
      have h := List.Sublist.refl (q++[y])
      have hh := List.nil_sublist (x::p)
      simpa [List.append_assoc] using hh.append h
    obtain ⟨bs,es,rs,hQ⟩:=compress_open N hq hz hy (hsub'.nodup hn)
    refine ⟨x::bs,(x,z)::es,r::rs,?_⟩
    rw [he]
    exact .cons hr hends (by simp) hlen hmem hQ
termination_by xs.length
decreasing_by simp_wf; simp_all; omega

theorem compressed_append {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    {N : LiteralNetwork A B V W kind L} {x y z : Nat} {xs ys bs cs rs ss : List Nat}
    {es fs : List (Nat×Nat)}
    (h : Compressed N x y xs bs es rs) (g : Compressed N y z ys cs fs ss) :
    Compressed N x z (xs++ys) (bs++cs) (es++fs) (rs++ss) := by
  induction h with
  | nil => exact g
  | cons hr he hx hl hm h ih =>
    rw [List.append_assoc]
    exact .cons hr he hx hl hm (ih g)

theorem compressed_summary {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    {N : LiteralNetwork A B V W kind L} {x y : Nat} {xs bs rs : List Nat} {es : List (Nat×Nat)}
    (h : Compressed N x y xs bs es rs) :
    EdgeWalk B x y bs es ∧ bs.Sublist xs ∧ bs⊆W ∧ xs.length=(rs.map N.len).sum ∧ rs.length=bs.length := by
  induction h with
  | nil => exact ⟨.nil _,List.Sublist.refl _,by simp,by simp,by simp⟩
  | @cons x z y r p q bs rs es hr he hx hl hm h ih =>
    obtain ⟨hB,hSub,hW,hLen,hRLen⟩:=ih
    have hh:=endsOf_branch N hr he
    exact ⟨.step hh.1 hB,by simpa using (List.singleton_sublist.mpr hx).append hSub,
      by intro v hv;rcases List.mem_cons.mp hv with rfl|hv;exact hh.2.1;exact hW hv,
      by simp [hl,hLen],by simp [hRLen]⟩

theorem compressed_gap_assign {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    {N : LiteralNetwork A B V W kind L} {x y : Nat} {xs bs rs : List Nat} {es : List (Nat×Nat)}
    (h : Compressed N x y xs bs es rs) (hg : ∀e∈es,kind e=Kind.gap) :
    ∃ns,Assign (es.map kind) ns ∧ xs.length=L*ns.sum := by
  induction h with
  | nil => exact ⟨[],.nil,by simp⟩
  | @cons x z y r p q bs rs es hr he hx hl hm h ih =>
    have hh : kind (x,z)=Kind.gap := hg _ (by simp)
    have hlen : N.len r=L ∨ N.len r=4*L := by
      apply N.gap_length r hr
      rcases he with ⟨h1,h2⟩|⟨h1,h2⟩
      · exact Or.inl (by simpa [h1,h2] using hh)
      · exact Or.inr (by simpa [h1,h2] using hh)
    obtain ⟨ns,hns,hs⟩:=ih (fun e he=>hg e (by simp [he]))
    rcases hlen with h1|h4
    · refine ⟨1::ns,?_,?_⟩
      · simp only [List.map_cons,hh]
        exact .cons (Or.inl rfl) hns
      · simp [hl,h1,hs,Nat.mul_add]
    · refine ⟨4::ns,?_,?_⟩
      · simp only [List.map_cons,hh]
        exact .cons (Or.inr rfl) hns
      · simp [hl,h4,hs,Nat.mul_add,Nat.mul_comm]

theorem compressed_nonempty {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    {N : LiteralNetwork A B V W kind L} {x y : Nat} {xs bs rs : List Nat} {es : List (Nat×Nat)}
    (h : Compressed N x y xs bs es rs) (hne : x≠y) : bs≠[] := by
  cases h with
  | nil => contradiction
  | cons => simp

theorem compressed_two_cycle {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    {N : LiteralNetwork A B V W kind L} {x : Nat} {xs bs rs : List Nat} {es : List (Nat×Nat)}
    (h : Compressed N x x xs bs es rs) (hn : xs.Nodup) (hlen : 3≤xs.length)
    (hTwo : bs.length=2) : xs.length=3*L ∨ xs.length=5*L ∨ xs.length=6*L := by
  cases h with
  | nil => simp at hTwo
  | @cons a z y r p q bs rs es hr he hx hp hmem h =>
    cases h with
    | nil => simp at hTwo
    | @cons z' z'' y' s p' q' bs' rs' es' hs he' hx' hp' hmem' h' =>
      have hb : bs'=[] := by simpa using hTwo
      subst bs'
      cases h'
      have hN : (p++(p'++[])).Nodup := hn
      have hne : r≠s := by
        intro heq
        subst s
        have hLen : 3≤p.length+p'.length := by simpa using hlen
        have hL : 1<N.len r := by omega
        have h1:=hmem 1 (by omega) hL
        have h2:=hmem' 1 (by omega) hL
        exact (List.pairwise_append.mp hN).2.2 _ h1 _ (by simp [h2]) rfl
      have hsame : sameEdge (N.pt r 0,N.pt r (N.len r)) (N.pt s 0,N.pt s (N.len s)) := by
        rcases he with ⟨h1,h2⟩|⟨h1,h2⟩ <;> rcases he' with ⟨h3,h4⟩|⟨h3,h4⟩
        · exact Or.inr ⟨h1.symm.trans h4,h2.symm.trans h3⟩
        · exact Or.inl ⟨h1.symm.trans h4,h2.symm.trans h3⟩
        · exact Or.inl ⟨h2.symm.trans h3,h1.symm.trans h4⟩
        · exact Or.inr ⟨h2.symm.trans h3,h1.symm.trans h4⟩
      have hdiff := N.distinct_length r hr s hs hne hsame
      simp only [List.append_nil,List.length_append,hp,hp']
      rcases N.lengths r hr with h1|h1|h1 <;> rcases N.lengths s hs with h2|h2|h2 <;> omega

/-- Literal private-network parser, derived from actual adjacency and
route geometry. No cycle decomposition premise remains. -/
theorem literal_cycle_parsing {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (N : LiteralNetwork A B V W kind L) : CycleParsing A B V W kind L := by
  intro x l h hn hV hlen
  obtain ⟨u,hu,v,hv,huW,hvW,hne⟩:=literal_cycle_two_branches N h hn hlen
  obtain ⟨p,q,hpq,hp,hq⟩:=walk_split h hu
  have hRot := walk_append hq hp
  have hperm : List.Perm (q++p) l := by rw [hpq];exact List.perm_append_comm
  have hNR := hperm.nodup_iff.mpr hn
  have hvR := hperm.mem_iff.mpr hv
  obtain ⟨a,b,hab,ha,hb⟩:=walk_split hRot hvR
  have haNe : a≠[] := by intro hh;rw [hh] at ha;cases ha;contradiction
  have hbNe : b≠[] := by intro hh;rw [hh] at hb;cases hb;contradiction
  have huv : u∈a := walk_start_nonempty ha haNe
  have hvb : v∈b := walk_start_nonempty hb hbNe
  have hNab : (a++b).Nodup := hab ▸ hNR
  have hNa : (a++[v]).Nodup :=
    ((List.Sublist.refl a).append (List.singleton_sublist.mpr hvb)).nodup hNab
  have hNb : (b++[u]).Nodup :=
    ((List.Sublist.refl b).append (List.singleton_sublist.mpr huv)).nodup
      (List.perm_append_comm.nodup_iff.mpr hNab)
  obtain ⟨bs,es,rs,hCa⟩:=compress_open N ha huW hvW hNa
  obtain ⟨cs,fs,ss,hCb⟩:=compress_open N hb hvW huW hNb
  have hC:=compressed_append hCa hCb
  have hsummary:=compressed_summary hC
  have hLenAb : (a++b).length=l.length := by rw [←hab,hperm.length_eq]
  have hLenBs : 2≤(bs++cs).length := by
    have hh1:=List.length_pos_iff.mpr (compressed_nonempty hCa hne)
    have hh2:=List.length_pos_iff.mpr (compressed_nonempty hCb hne.symm)
    simp;omega
  by_cases hTwo : (bs++cs).length=2
  · have hh:=compressed_two_cycle hC hNab (by omega) hTwo
    exact Or.inl (by simpa [hLenAb] using hh)
  · refine Or.inr ⟨u,bs++cs,es++fs,hsummary.1,hsummary.2.1.nodup hNab,
      hsummary.2.2.1,by omega,?_⟩
    intro hg
    obtain ⟨ns,hns,hs⟩:=compressed_gap_assign hC hg
    exact ⟨ns,hns,by omega⟩

theorem literal_network_characterization {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (hL : Dyadic L) (R : PrivateRouting A B V W kind L) (N : LiteralNetwork A B V W kind L) :
    (¬HasDyadic A V) ↔ CycleCondition B W kind :=
  pure_network_characterization hL R (literal_cycle_parsing N)

def routeInteriorForward {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (N : LiteralNetwork A B V W kind L) (r : Nat) : List Nat :=
    (List.range (N.len r-1)).map (fun i=>N.pt r (i+1))
def routeInteriorBackward {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (N : LiteralNetwork A B V W kind L) (r : Nat) : List Nat :=
    (List.range (N.len r-1)).map (fun i=>N.pt r (N.len r-(i+1)))

theorem literal_forward_walk {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (N : LiteralNetwork A B V W kind L) {r : Nat} (hr : r∈N.ids)
    (i d : Nat) (hb : i+d≤N.len r) :
    Walk A (N.pt r i) (N.pt r (i+d)) ((List.range d).map (fun j=>N.pt r (i+j))) := by
  induction d generalizing i with
  | zero => simpa using Walk.nil (A:=A) (N.pt r i)
  | succ d ih =>
    rw [List.range_succ_eq_map]
    simp only [List.map_cons,List.map_map,Function.comp_def,Nat.add_zero]
    have he : (List.range d).map (fun j=>N.pt r (i+(j+1))) =
      (List.range d).map (fun j=>N.pt r (i+1+j)) := by
      apply List.map_congr_left
      intro j _
      congr 1 <;> omega
    rw [he,show i+(d+1)=i+1+d from by omega]
    exact .step ((N.adjacency _ _).mpr ⟨r,hr,i,by omega,Or.inl ⟨rfl,rfl⟩⟩)
      (ih (i+1) (by omega))

theorem literal_backward_walk {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (N : LiteralNetwork A B V W kind L) {r : Nat} (hr : r∈N.ids)
    (i d : Nat) (hb : d≤i) (hi : i≤N.len r) :
    Walk A (N.pt r i) (N.pt r (i-d)) ((List.range d).map (fun j=>N.pt r (i-j))) := by
  induction d generalizing i with
  | zero => simpa using Walk.nil (A:=A) (N.pt r i)
  | succ d ih =>
    rw [List.range_succ_eq_map]
    simp only [List.map_cons,List.map_map,Function.comp_def,Nat.sub_zero]
    have he : (List.range d).map (fun j=>N.pt r (i-(j+1))) =
      (List.range d).map (fun j=>N.pt r (i-1-j)) := by
      apply List.map_congr_left
      intro j _
      congr 1 <;> omega
    rw [he,show i-(d+1)=i-1-d from by omega]
    have hadj : A (N.pt r i) (N.pt r (i-1)) := by
      apply (N.adjacency _ _).mpr
      exact ⟨r,hr,i-1,by omega,Or.inr ⟨by rw [show i-1+1=i from by omega],rfl⟩⟩
    exact .step hadj (ih (i-1) (by omega) (by omega))

theorem literal_forward_full {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (N : LiteralNetwork A B V W kind L) {r : Nat} (hr : r∈N.ids) :
    Walk A (N.pt r 0) (N.pt r (N.len r)) (N.pt r 0::routeInteriorForward N r) := by
  have hp:=N.length_pos r hr
  have h:=literal_forward_walk N hr 0 (N.len r) (by omega)
  have he : N.len r=(N.len r-1)+1 := by omega
  have he' : (List.range (N.len r)).map (fun j=>N.pt r (0+j))=N.pt r 0::routeInteriorForward N r := by
    conv => lhs;rw [he,List.range_succ_eq_map]
    simp [routeInteriorForward,List.map_map,Function.comp_def,Nat.add_comm]
  rw [he'] at h
  simpa using h

theorem literal_backward_full {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (N : LiteralNetwork A B V W kind L) {r : Nat} (hr : r∈N.ids) :
    Walk A (N.pt r (N.len r)) (N.pt r 0) (N.pt r (N.len r)::routeInteriorBackward N r) := by
  have hp:=N.length_pos r hr
  have h:=literal_backward_walk N hr (N.len r) (N.len r) (by omega) (by omega)
  have he : N.len r=(N.len r-1)+1 := by omega
  have he' : (List.range (N.len r)).map (fun j=>N.pt r (N.len r-j))=
      N.pt r (N.len r)::routeInteriorBackward N r := by
    conv => lhs;arg 2;rw [he,List.range_succ_eq_map]
    simp [routeInteriorBackward,List.map_map,Function.comp_def,Nat.add_comm]
  rw [he'] at h
  simpa using h

theorem route_forward_mem {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (N : LiteralNetwork A B V W kind L) {r z : Nat} (hz : z∈routeInteriorForward N r) :
    ∃i,0<i ∧ i<N.len r ∧ z=N.pt r i := by
  obtain ⟨i,hi,rfl⟩:=List.mem_map.mp hz
  have hh:=List.mem_range.mp hi
  exact ⟨i+1,by omega,by omega,rfl⟩

theorem route_backward_mem {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (N : LiteralNetwork A B V W kind L) {r z : Nat} (hz : z∈routeInteriorBackward N r) :
    ∃i,0<i ∧ i<N.len r ∧ z=N.pt r i := by
  obtain ⟨i,hi,rfl⟩:=List.mem_map.mp hz
  have hh:=List.mem_range.mp hi
  exact ⟨N.len r-(i+1),by omega,by omega,rfl⟩

theorem forward_nodup {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (N : LiteralNetwork A B V W kind L) {r : Nat} (hr : r∈N.ids) :
    (routeInteriorForward N r).Nodup := by
  unfold routeInteriorForward
  apply List.pairwise_map.mpr
  apply List.nodup_range.imp_of_mem
  intro i j hi hj hne he
  have hi':=List.mem_range.mp hi
  have hj':=List.mem_range.mp hj
  have h:=N.point_inj r hr (i+1) (j+1) (by omega) (by omega) he
  omega

theorem backward_nodup {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (N : LiteralNetwork A B V W kind L) {r : Nat} (hr : r∈N.ids) :
    (routeInteriorBackward N r).Nodup := by
  unfold routeInteriorBackward
  apply List.pairwise_map.mpr
  apply List.nodup_range.imp_of_mem
  intro i j hi hj hne he
  have hi':=List.mem_range.mp hi
  have hj':=List.mem_range.mp hj
  have h:=N.point_inj r hr (N.len r-(i+1)) (N.len r-(j+1)) (by omega) (by omega) he
  omega

def LiteralRoute {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (N : LiteralNetwork A B V W kind L) (e : Nat×Nat) (n : Nat) (p : List Nat) : Prop :=
    ∃r∈N.ids,N.len r=L*n ∧
      ((e.1=N.pt r 0 ∧ e.2=N.pt r (N.len r) ∧ p=routeInteriorForward N r) ∨
       (e.1=N.pt r (N.len r) ∧ e.2=N.pt r 0 ∧ p=routeInteriorBackward N r))

def LiteralOptions {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (N : LiteralNetwork A B V W kind L) : Prop :=
    ∀u v,B u v→∀n,(kind (u,v)).Allowed n→∃r∈N.ids,N.len r=L*n ∧ EndsOf N r u v

def literal_private_routing {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (N : LiteralNetwork A B V W kind L) (O : LiteralOptions N) (hWV : W⊆V)
    (hPV : ∀r∈N.ids,∀i,i≤N.len r→N.pt r i∈V) : PrivateRouting A B V W kind L := by
  refine ⟨LiteralRoute N,hWV,?_,?_,?_⟩
  · intro u v hb n hn
    obtain ⟨r,hr,hl,he⟩:=O u v hb n hn
    rcases he with ⟨h1,h2⟩|⟨h1,h2⟩
    · exact ⟨_,r,hr,hl,Or.inl ⟨h1,h2,rfl⟩⟩
    · exact ⟨_,r,hr,hl,Or.inr ⟨h1,h2,rfl⟩⟩
  · intro e n p hp
    obtain ⟨r,hr,hl,he⟩:=hp
    have hpos:=N.length_pos r hr
    rcases he with ⟨h1,h2,rfl⟩|⟨h1,h2,rfl⟩
    · refine ⟨by rw [h1,h2];exact literal_forward_full N hr,forward_nodup N hr,?_,?_⟩
      · simp [routeInteriorForward];omega
      · intro z hz
        obtain ⟨i,hi,hlt,rfl⟩:=route_forward_mem N hz
        exact ⟨hPV r hr i (by omega),N.interior r hr i hi hlt⟩
    · refine ⟨by rw [h1,h2];exact literal_backward_full N hr,backward_nodup N hr,?_,?_⟩
      · simp [routeInteriorBackward];omega
      · intro z hz
        obtain ⟨i,hi,hlt,rfl⟩:=route_backward_mem N hz
        exact ⟨hPV r hr i (by omega),N.interior r hr i hi hlt⟩
  · intro e f n m p q hp hq hne z hz hzz
    obtain ⟨r,hr,hl,he⟩:=hp
    obtain ⟨s,hs,hm,hf⟩:=hq
    have hR : r≠s := by
      intro h;subst s
      rcases he with ⟨h1,h2,_⟩|⟨h1,h2,_⟩ <;> rcases hf with ⟨h3,h4,_⟩|⟨h3,h4,_⟩
      all_goals exact hne (by simp [sameEdge,h1,h2,h3,h4])
    have hI : ∃i,0<i ∧ i<N.len r ∧ z=N.pt r i := by
      rcases he with ⟨_,_,rfl⟩|⟨_,_,rfl⟩
      · exact route_forward_mem N hz
      · exact route_backward_mem N hz
    have hJ : ∃j,0<j ∧ j<N.len s ∧ z=N.pt s j := by
      rcases hf with ⟨_,_,rfl⟩|⟨_,_,rfl⟩
      · exact route_forward_mem N hzz
      · exact route_backward_mem N hzz
    obtain ⟨i,hi,hii,hei⟩:=hI
    obtain ⟨j,hj,hjj,hej⟩:=hJ
    exact hR (N.private_point r hr s hs i j hi hii hj hjj (hei.symm.trans hej))

theorem exact_literal_geometry_only {A B : Adj} {V W : List Nat} {kind : Nat×Nat→Kind} {L : Nat}
    (hL : Dyadic L) (N : LiteralNetwork A B V W kind L) (O : LiteralOptions N)
    (hWV : W⊆V) (hPV : ∀r∈N.ids,∀i,i≤N.len r→N.pt r i∈V) :
    (¬HasDyadic A V) ↔ CycleCondition B W kind :=
  literal_network_characterization hL (literal_private_routing N O hWV hPV) N

end EGScale
#print axioms EGScale.exact_literal_geometry_only
