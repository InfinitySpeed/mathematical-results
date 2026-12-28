import AR.Predict

/-!
# A parallel algorithm that decodes exactly
-/

noncomputable section

namespace AR

open Finset

/-- Programs that query an oracle in rounds; one round may hold many queries. -/
inductive PA (Q A R : Type) : Type
  | ret (r : R) : PA Q A R
  | ask (qs : List Q) (k : List A → PA Q A R) : PA Q A R

namespace PA

variable {Q A R S : Type}

/-- The result of the program. -/
def run (o : Q → A) : PA Q A R → R
  | ret r => r
  | ask qs k => run o (k (qs.map o))

/-- The number of adaptive rounds. -/
def rounds (o : Q → A) : PA Q A R → ℕ
  | ret _ => 0
  | ask qs k => 1 + rounds o (k (qs.map o))

/-- The largest number of queries in a single round. -/
def width (o : Q → A) : PA Q A R → ℕ
  | ret _ => 0
  | ask qs k => max qs.length (width o (k (qs.map o)))

/-- Sequential composition. -/
def bind : PA Q A R → (R → PA Q A S) → PA Q A S
  | ret r, f => f r
  | ask qs k, f => ask qs fun a => bind (k a) f

/-- Parallel composition: the queries of the two programs are sent together. -/
def par : PA Q A R → PA Q A S → PA Q A (R × S)
  | ret r, y => y.bind fun s => ret (r, s)
  | ask qs k, ret s => ask qs fun a => par (k a) (ret s)
  | ask qs k, ask qs' k' => ask (qs ++ qs') fun a =>
      par (k (a.take qs.length)) (k' (a.drop qs.length))

/-- Parallel composition of a list of programs. -/
def parList : List (PA Q A R) → PA Q A (List R)
  | [] => ret []
  | x :: xs => (par x (parList xs)).bind fun p => ret (p.1 :: p.2)

variable (o : Q → A)

lemma run_bind (x : PA Q A R) (f : R → PA Q A S) : (x.bind f).run o = (f (x.run o)).run o := by
  induction x with
  | ret r => rfl
  | ask qs k ih => exact ih _

lemma rounds_bind (x : PA Q A R) (f : R → PA Q A S) :
    (x.bind f).rounds o = x.rounds o + (f (x.run o)).rounds o := by
  induction x with
  | ret r => simp [bind, rounds, run]
  | ask qs k ih => simp only [bind, rounds, run, ih, add_assoc]

lemma width_bind (x : PA Q A R) (f : R → PA Q A S) :
    (x.bind f).width o = max (x.width o) ((f (x.run o)).width o) := by
  induction x with
  | ret r => simp [bind, width, run]
  | ask qs k ih => simp only [bind, width, run, ih, max_assoc]

lemma par_spec (x : PA Q A R) : ∀ y : PA Q A S,
    (par x y).run o = (x.run o, y.run o) ∧ (par x y).rounds o = max (x.rounds o) (y.rounds o) ∧
      (par x y).width o ≤ x.width o + y.width o := by
  induction x with
  | ret r =>
    intro y
    simp only [par, run_bind, rounds_bind, width_bind, run, rounds, width]
    simp
  | ask qs k ih =>
    intro y
    cases y with
    | ret s =>
      obtain ⟨a, b, c⟩ := ih (qs.map o) (ret s)
      simp only [par, run, rounds, width] at a b c ⊢
      refine ⟨a, ?_, ?_⟩
      · rw [b]; omega
      · omega
    | ask qs' k' =>
      have e1 : ((qs ++ qs').map o).take qs.length = qs.map o := by
        rw [List.map_append, List.take_left' (by simp)]
      have e2 : ((qs ++ qs').map o).drop qs.length = qs'.map o := by
        rw [List.map_append, List.drop_left' (by simp)]
      obtain ⟨a, b, c⟩ := ih (qs.map o) (k' (qs'.map o))
      simp only [par, run, rounds, width, e1, e2]
      refine ⟨a, ?_, ?_⟩
      · rw [b]; omega
      · rw [List.length_append]; omega

lemma run_parList (l : List (PA Q A R)) : (parList l).run o = l.map (run o) := by
  induction l with
  | nil => rfl
  | cons x xs ih => simp only [parList, run_bind, run, (par_spec o x _).1, ih, List.map_cons]

lemma rounds_parList_le (l : List (PA Q A R)) (B : ℕ) (h : ∀ x ∈ l, x.rounds o ≤ B) :
    (parList l).rounds o ≤ B := by
  induction l with
  | nil => simp [parList, rounds]
  | cons x xs ih =>
    simp only [parList, rounds_bind, rounds, add_zero, (par_spec o x _).2.1]
    exact max_le (h x List.mem_cons_self) (ih fun y hy => h y (List.mem_cons_of_mem _ hy))

lemma width_parList_le (l : List (PA Q A R)) :
    (parList l).width o ≤ (l.map (width o)).sum := by
  induction l with
  | nil => simp [parList, width]
  | cons x xs ih =>
    simp only [parList, width_bind, width, List.map_cons, List.sum_cons]
    have := (par_spec o x (parList xs)).2.2
    omega

end PA

open PA

/-- The sequential decoding of a block of length `m` after `pre`. -/
def seqFrom (f : List Bool → ℝ) (u : ℕ → ℝ) (pre : List Bool) : ℕ → List Bool
  | 0 => []
  | m + 1 => decide (u pre.length < f pre) ::
      seqFrom f u (pre ++ [decide (u pre.length < f pre)]) m

@[simp] lemma length_seqFrom (f : List Bool → ℝ) (u : ℕ → ℝ) (m : ℕ) :
    ∀ pre, (seqFrom f u pre m).length = m := by
  induction m with
  | zero => simp [seqFrom]
  | succ m ih => intro pre; simp [seqFrom, ih]

lemma seqFrom_add (f : List Bool → ℝ) (u : ℕ → ℝ) (a b : ℕ) : ∀ pre,
    seqFrom f u pre (a + b) = seqFrom f u pre a ++ seqFrom f u (pre ++ seqFrom f u pre a) b := by
  induction a with
  | zero => simp [seqFrom]
  | succ a ih =>
    intro pre
    rw [show a + 1 + b = (a + b) + 1 by ring]
    simp only [seqFrom, ih, List.cons_append, List.append_assoc, List.nil_append]

lemma take_seqFrom (f : List Bool → ℝ) (u : ℕ → ℝ) (pre : List Bool) {a m : ℕ} (h : a ≤ m) :
    (seqFrom f u pre m).take a = seqFrom f u pre a := by
  obtain ⟨b, rfl⟩ := Nat.exists_eq_add_of_le h
  rw [seqFrom_add, List.take_left' (length_seqFrom _ _ _ _)]

/-- Each symbol of the sequential decoding is decided by its threshold. -/
lemma getD_seqFrom (f : List Bool → ℝ) (u : ℕ → ℝ) {m k : ℕ} (h : k < m) :
    (seqFrom f u [] m).getD k false = decide (u k < f ((seqFrom f u [] m).take k)) := by
  obtain ⟨b, rfl⟩ : ∃ b, m = k + (b + 1) := ⟨m - k - 1, by omega⟩
  rw [take_seqFrom f u [] (by omega : k ≤ k + (b + 1)), seqFrom_add,
    List.getD_eq_getElem?_getD, List.getElem?_append_right (by simp)]
  simp [seqFrom]

/-- The kernel seen by a block that starts at position `s` with a blank past. -/
def shiftK (p : List Bool → ℝ) (s : ℕ) (w : List Bool) : ℝ := p (List.replicate s false ++ w)

lemma shiftK_shiftK (p : List Bool → ℝ) (s t : ℕ) : shiftK (shiftK p s) t = shiftK p (s + t) := by
  funext w
  simp only [shiftK, ← List.append_assoc, List.replicate_append_replicate]

lemma Cls.shiftK {ε c α : ℝ} {p : List Bool → ℝ} (h : Cls ε c α p) (s : ℕ) :
    Cls ε c α (AR.shiftK p s) := by
  refine ⟨fun w => h.lo _, fun w => h.hi _, fun w w' e i hi same => ?_⟩
  unfold AR.shiftK
  have L : (List.replicate s false ++ w).length = s + w.length := by simp
  have := h.infl (List.replicate s false ++ w) (List.replicate s false ++ w')
    (by simp [e]) (s + i) (by omega) (fun j hj => by
      by_cases c1 : j < s
      · rw [List.getElem?_append_left (by simpa using c1),
          List.getElem?_append_left (by simpa using c1)]
      · rw [List.getElem?_append_right (by simpa using not_lt.1 c1),
          List.getElem?_append_right (by simpa using not_lt.1 c1), List.length_replicate]
        exact same _ (by omega))
  rw [L] at this
  have e2 : s + w.length - (s + i) = w.length - i := by omega
  rwa [e2] at this

/-- The sequential program: one query per round. -/
def seqPA (s : ℕ) (u : ℕ → ℝ) (pre : List Bool) : ℕ → PA (List Bool) ℝ (List Bool)
  | 0 => ret []
  | m + 1 => ask [List.replicate s false ++ pre] fun a =>
      (seqPA s u (pre ++ [decide (u pre.length < a.headD 0)]) m).bind fun r =>
        ret (decide (u pre.length < a.headD 0) :: r)

lemma seqPA_spec (p : List Bool → ℝ) (s : ℕ) (u : ℕ → ℝ) (m : ℕ) : ∀ pre,
    (seqPA s u pre m).run p = seqFrom (shiftK p s) u pre m ∧
      (seqPA s u pre m).rounds p = m ∧ (seqPA s u pre m).width p ≤ min 1 m := by
  induction m with
  | zero => intro pre; simp [seqPA, PA.run, PA.rounds, PA.width, seqFrom]
  | succ m ih =>
    intro pre
    obtain ⟨a, b, c⟩ := ih (pre ++ [decide (u pre.length < shiftK p s pre)])
    have e : ([List.replicate s false ++ pre].map p).headD 0 = shiftK p s pre := rfl
    refine ⟨?_, ?_, ?_⟩
    · simp only [seqPA, PA.run, e, PA.run_bind, a, seqFrom]
    · simp only [seqPA, PA.rounds, e, PA.rounds_bind, b]; omega
    · simp only [seqPA, PA.width, e, PA.width_bind, List.length_singleton]; omega

/-! ### Candidate words -/

/-- Keep the words that pass a test, one round for each word. -/
def filterPA (qs : List Bool → List (List Bool)) (test : List Bool → List ℝ → Bool) :
    List (List Bool) → PA (List Bool) ℝ (List (List Bool))
  | [] => ret []
  | v :: vs => ask (qs v) fun a => (filterPA qs test vs).bind fun r =>
      ret (if test v a then v :: r else r)

lemma filterPA_spec (p : List Bool → ℝ) (qs : List Bool → List (List Bool))
    (test : List Bool → List ℝ → Bool) (W : ℕ) (vs : List (List Bool))
    (hW : ∀ v ∈ vs, (qs v).length ≤ W) :
    (filterPA qs test vs).run p = vs.filter (fun v => test v ((qs v).map p)) ∧
      (filterPA qs test vs).rounds p = vs.length ∧ (filterPA qs test vs).width p ≤ W := by
  induction vs with
  | nil => simp [filterPA, PA.run, PA.rounds, PA.width]
  | cons v vs ih =>
    obtain ⟨a, b, c⟩ := ih fun x hx => hW x (List.mem_cons_of_mem _ hx)
    have l := hW v List.mem_cons_self
    refine ⟨?_, ?_, ?_⟩
    · simp only [filterPA, PA.run, PA.run_bind, a, List.filter_cons]
    · simp only [filterPA, PA.rounds, PA.rounds_bind, b, List.length_cons]; omega
    · simp only [filterPA, PA.width, PA.width_bind]; omega

/-- Is the symbol `b` compatible, within the tolerance, with the synthetic past? -/
def admits (f : List Bool → ℝ) (u th : ℕ → ℝ) (Z : List Bool) (a : ℕ) (w : List Bool)
    (b : Bool) : Prop :=
  if b then u (a + w.length) < f (Z.take a ++ w) + th w.length
  else f (Z.take a ++ w) - th w.length ≤ u (a + w.length)

open Classical in
/-- All words of length `j` that pass the tolerant test at position `a`. -/
def Gs (f : List Bool → ℝ) (u th : ℕ → ℝ) (Z : List Bool) (a : ℕ) : ℕ → Finset (List Bool)
  | 0 => {[]}
  | j + 1 => (Gs f u th Z a j).biUnion fun w =>
      (univ.filter fun b => admits f u th Z a w b).image fun b => w ++ [b]

def Passes (f : List Bool → ℝ) (u th : ℕ → ℝ) (Z : List Bool) (a : ℕ) (v : List Bool) : Prop :=
  ∀ j < v.length, admits f u th Z a (v.take j) (v.getD j false)

lemma mem_Gs {f : List Bool → ℝ} {u th : ℕ → ℝ} {Z : List Bool} {a : ℕ} {n : ℕ} :
    ∀ v : List Bool, v.length = n → Passes f u th Z a v → v ∈ Gs f u th Z a n := by
  induction n with
  | zero =>
    intro v hv _
    simp [Gs, List.length_eq_zero_iff.1 hv]
  | succ n ih =>
    intro v hv hp
    obtain ⟨w, b, rfl⟩ : ∃ w b, v = w ++ [b] := by
      rcases List.eq_nil_or_concat v with h | ⟨w, b, h⟩
      · rw [h] at hv; simp at hv
      · exact ⟨w, b, by rw [h, List.concat_eq_append]⟩
    have lw : w.length = n := by simpa using hv
    have pw : Passes f u th Z a w := by
      intro j hj
      have := hp j (by rw [List.length_append]; omega)
      rwa [List.take_append_of_le_length hj.le, List.getD_eq_getElem?_getD,
        List.getElem?_append_left hj, ← List.getD_eq_getElem?_getD] at this
    have pb : admits f u th Z a w b := by
      have := hp w.length (by simp)
      rwa [List.take_left' rfl, List.getD_eq_getElem?_getD,
        List.getElem?_append_right le_rfl, Nat.sub_self] at this
    simp only [Gs, mem_biUnion, mem_image, mem_filter, mem_univ, true_and]
    exact ⟨w, ih w lw pw, b, pb, rfl⟩

/-- Give up if there are more than `M` candidates. -/
def cap (M : ℕ) (F : List (List Bool)) : Option (List (List Bool)) :=
  if F.length ≤ M then some F else none

lemma cap_some {M : ℕ} {F C : List (List Bool)} (h : cap M F = some C) :
    C = F ∧ C.length ≤ M := by
  unfold cap at h
  split_ifs at h with c
  obtain rfl := Option.some.inj h
  exact ⟨rfl, c⟩

/-- The queries needed to test a candidate of length `len` at position `a`. -/
def nodeQ (s : ℕ) (Z : List Bool) (a len : ℕ) (v : List Bool) : List (List Bool) :=
  (List.range len).map fun j => List.replicate s false ++ (Z.take a ++ v.take j)

open Classical in
def nodeTest (u th : ℕ → ℝ) (a : ℕ) (v : List Bool) (ans : List ℝ) : Bool :=
  decide (∀ j < v.length, if v.getD j false then u (a + j) < ans.getD j 0 + th j
    else ans.getD j 0 - th j ≤ u (a + j))

lemma nodeTest_iff (p : List Bool → ℝ) (s : ℕ) (u th : ℕ → ℝ) (Z : List Bool) (a len : ℕ)
    (v : List Bool) (hv : v.length = len) :
    nodeTest u th a v ((nodeQ s Z a len v).map p) = true ↔ Passes (shiftK p s) u th Z a v := by
  unfold nodeTest Passes
  rw [decide_eq_true_iff]
  refine forall₂_congr fun j hj => ?_
  have e : ((nodeQ s Z a len v).map p).getD j 0 = shiftK p s (Z.take a ++ v.take j) := by
    rw [List.getD_eq_getElem _ _ (by simp [nodeQ]; omega)]
    simp [nodeQ, shiftK]
  have l : (v.take j).length = j := by rw [List.length_take]; omega
  unfold admits
  rw [e, l]

/-- Candidates for the block `[a, a + len)`, built by halving it. -/
def build (s M : ℕ) (u th : ℕ → ℝ) (Z : List Bool) (a len : ℕ) :
    PA (List Bool) ℝ (Option (List (List Bool))) :=
  if _h : len ≤ 1 then
    (filterPA (nodeQ s Z a len) (nodeTest u th a) [[true], [false]]).bind fun F => ret (cap M F)
  else
    (PA.par (build s M u th Z a (len / 2))
        (build s M u th Z (a + len / 2) (len - len / 2))).bind fun x =>
      match x with
      | (some C1, some C2) =>
          (filterPA (nodeQ s Z a len) (nodeTest u th a)
              (C1.flatMap fun x => C2.map fun y => x ++ y)).bind fun F => ret (cap M F)
      | _ => ret none
termination_by len
decreasing_by all_goals omega

lemma length_flatMap_app (C1 C2 : List (List Bool)) :
    (C1.flatMap fun x => C2.map fun y => x ++ y).length = C1.length * C2.length := by
  simp [List.length_flatMap, List.map_const', List.sum_replicate]

/-- Lengths, distinctness, size, running time and width of the candidate search. -/
lemma build_spec (p : List Bool → ℝ) (s M : ℕ) (hM : 2 ≤ M) (u th : ℕ → ℝ) (Z : List Bool)
    (len : ℕ) : 1 ≤ len → ∀ a,
    (∀ C, (build s M u th Z a len).run p = some C →
        (∀ v ∈ C, v.length = len) ∧ C.Nodup ∧ C.length ≤ M) ∧
      (build s M u th Z a len).rounds p ≤ (Nat.clog 2 len + 1) * (M * M) ∧
      (build s M u th Z a len).width p ≤ len := by
  have MM : 4 ≤ M * M := Nat.mul_le_mul hM hM
  induction len using Nat.strong_induction_on with
  | _ len ih =>
    intro len1 a
    rw [build]
    split_ifs with h
    · have e1 : len = 1 := by omega
      subst e1
      obtain ⟨r, rr, w⟩ := filterPA_spec p (nodeQ s Z a 1) (nodeTest u th a) 1 [[true], [false]]
        (fun v _ => by simp [nodeQ])
      refine ⟨fun C hC => ?_, ?_, ?_⟩
      · simp only [PA.run_bind, PA.run] at hC
        obtain ⟨e, le⟩ := cap_some hC
        rw [r] at e
        refine ⟨fun v hv => ?_, ?_, le⟩
        · rw [e, List.mem_filter] at hv
          rcases List.mem_cons.1 hv.1 with rfl | h2
          · rfl
          · rw [List.mem_singleton.1 h2]; rfl
        · rw [e]; exact List.Nodup.filter _ (by decide)
      · simp only [PA.rounds_bind, PA.rounds, add_zero, rr, Nat.clog_one_right, zero_add, one_mul]
        simp; omega
      · simp only [PA.width_bind, PA.width]; omega
    · have h2 : 2 ≤ len := by omega
      obtain ⟨c1, r1, w1⟩ := ih (len / 2) (by omega) (by omega) a
      obtain ⟨c2, r2, w2⟩ := ih (len - len / 2) (by omega) (by omega) (a + len / 2)
      set x := build s M u th Z a (len / 2) with hx
      set y := build s M u th Z (a + len / 2) (len - len / 2) with hy
      obtain ⟨pr, prr, pw⟩ := PA.par_spec p x y
      have cl : Nat.clog 2 len = Nat.clog 2 (len - len / 2) + 1 := by
        rw [Nat.clog_of_two_le one_lt_two h2]
        congr 2; omega
      have cm : Nat.clog 2 (len / 2) ≤ Nat.clog 2 (len - len / 2) := Nat.clog_mono_right 2 (by omega)
      have par_r : (PA.par x y).rounds p ≤ Nat.clog 2 len * (M * M) := by
        rw [prr, cl]
        exact max_le (r1.trans (Nat.mul_le_mul_right _ (by omega))) r2
      have par_w : (PA.par x y).width p ≤ len := pw.trans (by omega)
      have none_case : ∀ z : Option (List (List Bool)), z = none →
          (PA.par x y).rounds p + 0 ≤ (Nat.clog 2 len + 1) * (M * M) ∧
          max ((PA.par x y).width p) 0 ≤ len := by
        intro _ _
        refine ⟨?_, by omega⟩
        rw [add_zero]
        exact par_r.trans (Nat.mul_le_mul_right _ (Nat.le_succ _))
      simp only [PA.run_bind, PA.rounds_bind, PA.width_bind, pr]
      rcases e1 : x.run p with _ | C1
      · simp only [PA.run, PA.rounds, PA.width]
        exact ⟨fun C hC => by simp at hC, none_case none rfl⟩
      rcases e2 : y.run p with _ | C2
      · simp only [PA.run, PA.rounds, PA.width]
        exact ⟨fun C hC => by simp at hC, none_case none rfl⟩
      obtain ⟨l1, n1, k1⟩ := c1 C1 e1
      obtain ⟨l2, n2, k2⟩ := c2 C2 e2
      set cands := C1.flatMap fun x => C2.map fun y => x ++ y with hc
      have cl1 : ∀ v ∈ cands, v.length = len := by
        intro v hv
        simp only [hc, List.mem_flatMap, List.mem_map] at hv
        obtain ⟨a1, ha, b1, hb, rfl⟩ := hv
        rw [List.length_append, l1 a1 ha, l2 b1 hb]; omega
      have nd : cands.Nodup := by
        rw [hc, List.nodup_flatMap]
        refine ⟨fun a1 _ => n2.map fun _ _ e => List.append_cancel_left e, ?_⟩
        refine List.Pairwise.imp_of_mem (fun {a1 b1} ha hb ne => ?_) n1
        rw [Function.onFun, List.disjoint_left]
        intro v hv hv'
        obtain ⟨y1, _, rfl⟩ := List.mem_map.1 hv
        obtain ⟨y2, _, e⟩ := List.mem_map.1 hv'
        exact ne (List.append_inj_left e.symm (by rw [l1 a1 ha, l1 b1 hb]))
      have size : cands.length ≤ M * M := by
        rw [hc, length_flatMap_app]; exact Nat.mul_le_mul k1 k2
      obtain ⟨r, rr, w⟩ := filterPA_spec p (nodeQ s Z a len) (nodeTest u th a) len cands
        (fun v _ => by simp [nodeQ])
      refine ⟨fun C hC => ?_, ?_, ?_⟩
      · simp only [PA.run_bind, PA.run] at hC
        obtain ⟨e, le⟩ := cap_some hC
        rw [r] at e
        refine ⟨fun v hv => ?_, ?_, le⟩
        · rw [e, List.mem_filter] at hv
          exact cl1 v hv.1
        · rw [e]; exact nd.filter _
      · simp only [PA.rounds_bind, PA.rounds, add_zero]
        rw [add_mul, one_mul]
        exact add_le_add par_r (rr.le.trans size)
      · simp only [PA.width_bind, PA.width]
        exact max_le par_w (max_le w (Nat.zero_le _))

/-- The true block is among the candidates when the synthetic past predicts well and the
candidate sets are small. -/
lemma build_good (p : List Bool → ℝ) (s M : ℕ) (hM : 2 ≤ M) (u th : ℕ → ℝ) (Z : List Bool)
    (m L : ℕ)
    (pred : ∀ a j, a + j < m →
      |shiftK p s ((seqFrom (shiftK p s) u [] m).take (a + j))
        - shiftK p s (Z.take a ++ ((seqFrom (shiftK p s) u [] m).drop a).take j)| ≤ th j)
    (few : ∀ a len, a + len ≤ m → 1 ≤ len → len ≤ L → (Gs (shiftK p s) u th Z a len).card ≤ M)
    (len : ℕ) : 1 ≤ len → len ≤ L → ∀ a, a + len ≤ m →
    ∃ C, (build s M u th Z a len).run p = some C ∧
      ((seqFrom (shiftK p s) u [] m).drop a).take len ∈ C := by
  set f := shiftK p s with hf
  set X := seqFrom f u [] m with hX
  have lX : X.length = m := length_seqFrom _ _ _ _
  have seg : ∀ a len, a + len ≤ m → ((X.drop a).take len).length = len := by
    intro a len h
    rw [List.length_take, List.length_drop, lX]; omega
  have pass : ∀ a len, a + len ≤ m → Passes f u th Z a ((X.drop a).take len) := by
    intro a len h j hj
    rw [seg a len h] at hj
    have l : ((X.drop a).take j).length = j := seg a j (by omega)
    have e1 : ((X.drop a).take len).take j = (X.drop a).take j := by
      rw [List.take_take, min_eq_left hj.le]
    have e2 : ((X.drop a).take len).getD j false = decide (u (a + j) < f (X.take (a + j))) := by
      have : ((X.drop a).take len).getD j false = X.getD (a + j) false := by
        rw [List.getD_eq_getElem?_getD, List.getD_eq_getElem?_getD,
          List.getElem?_take_of_lt hj, List.getElem?_drop]
      rw [this, hX, getD_seqFrom f u (by omega : a + j < m)]
    have pr := abs_le.1 (pred a j (by omega))
    rw [e1, e2]
    unfold admits
    rw [l]
    split_ifs with c1
    · have := of_decide_eq_true c1
      linarith [pr.2]
    · have c2 : f (X.take (a + j)) ≤ u (a + j) := not_lt.1 fun c => c1 (decide_eq_true c)
      linarith [pr.1]
  -- the filtered list at a node contains the true block and is small
  have node : ∀ a len, a + len ≤ m → 1 ≤ len → len ≤ L → ∀ cands : List (List Bool),
      cands.Nodup → (∀ v ∈ cands, v.length = len) → (X.drop a).take len ∈ cands →
      ∃ C, (((filterPA (nodeQ s Z a len) (nodeTest u th a) cands).bind
          fun F => PA.ret (cap M F)).run p = some C) ∧ (X.drop a).take len ∈ C := by
    intro a len h h1 h2 cands nd cl mem
    obtain ⟨r, _, _⟩ := filterPA_spec p (nodeQ s Z a len) (nodeTest u th a) len cands
      (fun v _ => by simp [nodeQ])
    set F := cands.filter (fun v => nodeTest u th a v ((nodeQ s Z a len v).map p)) with hF
    have memF : (X.drop a).take len ∈ F := by
      rw [hF, List.mem_filter]
      exact ⟨mem, (nodeTest_iff p s u th Z a len _ (seg a len h)).2 (pass a len h)⟩
    have small : F.length ≤ M := by
      have ndF : F.Nodup := nd.filter _
      rw [← List.toFinset_card_of_nodup ndF]
      refine le_trans (card_le_card fun v hv => ?_) (few a len h h1 h2)
      rw [List.mem_toFinset, hF, List.mem_filter] at hv
      exact mem_Gs v (cl v hv.1) ((nodeTest_iff p s u th Z a len v (cl v hv.1)).1 hv.2)
    refine ⟨F, ?_, memF⟩
    rw [PA.run_bind, r]
    simp only [PA.run, cap, ite_eq_left small]
  induction len using Nat.strong_induction_on with
  | _ len ih =>
    intro len1 lenL a ha
    rw [build]
    split_ifs with h
    · have e1 : len = 1 := by omega
      subst e1
      refine node a 1 ha le_rfl lenL [[true], [false]] (by decide) (fun v hv => ?_) ?_
      · rcases List.mem_cons.1 hv with rfl | h2
        · rfl
        · rw [List.mem_singleton.1 h2]; rfl
      · obtain ⟨b, hb⟩ := List.length_eq_one_iff.1 (seg a 1 ha)
        rw [hb]; cases b <;> simp
    · have h2 : 2 ≤ len := by omega
      obtain ⟨C1, e1, m1⟩ := ih (len / 2) (by omega) (by omega) (by omega) a (by omega)
      obtain ⟨C2, e2, m2⟩ := ih (len - len / 2) (by omega) (by omega) (by omega) (a + len / 2)
        (by omega)
      obtain ⟨l1, n1, _⟩ := (build_spec p s M hM u th Z (len / 2) (by omega) a).1 C1 e1
      obtain ⟨l2, n2, _⟩ := (build_spec p s M hM u th Z (len - len / 2) (by omega)
        (a + len / 2)).1 C2 e2
      rw [PA.run_bind, (PA.par_spec p _ _).1, e1, e2]
      refine node a len ha len1 lenL _ ?_ (fun v hv => ?_) ?_
      · rw [List.nodup_flatMap]
        refine ⟨fun a1 _ => n2.map fun _ _ e => List.append_cancel_left e, ?_⟩
        refine List.Pairwise.imp_of_mem (fun {a1 b1} ha1 hb1 ne => ?_) n1
        rw [Function.onFun, List.disjoint_left]
        intro v hv hv'
        obtain ⟨y1, _, rfl⟩ := List.mem_map.1 hv
        obtain ⟨y2, _, e⟩ := List.mem_map.1 hv'
        exact ne (List.append_inj_left e.symm (by rw [l1 a1 ha1, l1 b1 hb1]))
      · simp only [List.mem_flatMap, List.mem_map] at hv
        obtain ⟨a1, ha1, b1, hb1, rfl⟩ := hv
        rw [List.length_append, l1 a1 ha1, l2 b1 hb1]; omega
      · simp only [List.mem_flatMap, List.mem_map]
        refine ⟨_, m1, _, m2, ?_⟩
        have e3 : len = len / 2 + (len - len / 2) := by omega
        conv_rhs => rw [e3, List.take_add, List.drop_drop]

/-! ### Exact validation -/

open Classical in
def exactTest (u : ℕ → ℝ) (k : ℕ) (v : List Bool) (ans : List ℝ) : Bool :=
  decide (∀ j < v.length, v.getD j false = decide (u (k + j) < ans.getD j 0))

def exactQ (s : ℕ) (pre v : List Bool) : List (List Bool) :=
  (List.range v.length).map fun j => List.replicate s false ++ (pre ++ v.take j)

lemma exact_iff (f : List Bool → ℝ) (u : ℕ → ℝ) (v : List Bool) : ∀ pre : List Bool,
    (∀ j < v.length, v.getD j false = decide (u (pre.length + j) < f (pre ++ v.take j)))
      ↔ v = seqFrom f u pre v.length := by
  induction v with
  | nil => simp [seqFrom]
  | cons b v ih =>
    intro pre
    simp only [List.length_cons, seqFrom, List.cons.injEq]
    constructor
    · intro h
      have h0 := h 0 (Nat.succ_pos _)
      simp only [List.getD_cons_zero, add_zero, List.take_zero, List.append_nil] at h0
      refine ⟨h0, ?_⟩
      rw [← h0]
      refine (ih (pre ++ [b])).1 fun j hj => ?_
      have := h (j + 1) (Nat.succ_lt_succ hj)
      simp only [List.getD_cons_succ, List.take_succ_cons] at this
      rw [this, List.length_append, List.length_singleton, List.append_assoc]
      congr 3; omega
    · rintro ⟨h0, h1⟩ j hj
      rw [← h0] at h1
      cases j with
      | zero => simp only [List.getD_cons_zero, add_zero, List.take_zero, List.append_nil]; exact h0
      | succ j =>
        have := (ih (pre ++ [b])).2 h1 j (by omega)
        simp only [List.getD_cons_succ, List.take_succ_cons]
        rw [this, List.length_append, List.length_singleton, List.append_assoc]
        congr 3; omega

lemma exactTest_iff (p : List Bool → ℝ) (s : ℕ) (u : ℕ → ℝ) (pre v : List Bool) :
    exactTest u pre.length v ((exactQ s pre v).map p) = true
      ↔ v = seqFrom (shiftK p s) u pre v.length := by
  unfold exactTest
  rw [decide_eq_true_iff, ← exact_iff]
  refine forall₂_congr fun j hj => ?_
  have e : ((exactQ s pre v).map p).getD j 0 = shiftK p s (pre ++ v.take j) := by
    rw [List.getD_eq_getElem _ _ (by simp [exactQ]; omega)]
    simp [exactQ, shiftK]
  rw [e]

def check (s : ℕ) (u : ℕ → ℝ) (pre v : List Bool) : PA (List Bool) ℝ (Option (List Bool)) :=
  PA.ask (exactQ s pre v) fun a => PA.ret (if exactTest u pre.length v a then some v else none)

/-- Go through the blocks in order, keeping the candidate that is exactly right. -/
def validate (s : ℕ) (u : ℕ → ℝ) (pre : List Bool) :
    List (Option (List (List Bool))) → PA (List Bool) ℝ (Option (List Bool))
  | [] => PA.ret (some pre)
  | none :: _ => PA.ret none
  | some C :: rest => (PA.parList (C.map (check s u pre))).bind fun rs =>
      match rs.findSome? id with
      | some v => validate s u (pre ++ v) rest
      | none => PA.ret none

/-- What one block of the validation does. -/
lemma validate_block (p : List Bool → ℝ) (s : ℕ) (u : ℕ → ℝ) (pre : List Bool)
    (C : List (List Bool)) (len : ℕ) (hC : ∀ v ∈ C, v.length = len) :
    (∀ v, (C.map (PA.run p ∘ check s u pre)).findSome? id = some v →
        v = seqFrom (shiftK p s) u pre len) ∧
      (seqFrom (shiftK p s) u pre len ∈ C →
        (C.map (PA.run p ∘ check s u pre)).findSome? id
          = some (seqFrom (shiftK p s) u pre len)) := by
  have val : ∀ v ∈ C, (PA.run p ∘ check s u pre) v
      = if v = seqFrom (shiftK p s) u pre len then some v else none := by
    intro v hv
    simp only [Function.comp, check, PA.run]
    have := exactTest_iff p s u pre v
    rw [hC v hv] at this
    by_cases c : v = seqFrom (shiftK p s) u pre len
    · rw [ite_eq_left (this.2 c), ite_eq_left c]
    · rw [ite_eq_right fun t => c (this.1 t), ite_eq_right c]
  have sound : ∀ v, (C.map (PA.run p ∘ check s u pre)).findSome? id = some v →
      v = seqFrom (shiftK p s) u pre len := by
    intro v h
    obtain ⟨x, hx, e⟩ := List.exists_of_findSome?_eq_some h
    obtain ⟨y, hy, rfl⟩ := List.mem_map.1 hx
    rw [val y hy] at e
    by_cases c : y = seqFrom (shiftK p s) u pre len
    · rw [ite_eq_left c] at e
      exact (Option.some.inj e).symm.trans c
    · rw [ite_eq_right c] at e; simp at e
  refine ⟨sound, fun mem => ?_⟩
  rcases h : (C.map (PA.run p ∘ check s u pre)).findSome? id with _ | v
  · rw [List.findSome?_eq_none_iff] at h
    have := h _ (List.mem_map_of_mem mem)
    rw [val _ mem, ite_eq_left rfl] at this
    simp at this
  · rw [sound v h]

lemma validate_sound (p : List Bool → ℝ) (s : ℕ) (u : ℕ → ℝ) :
    ∀ (roots : List (Option (List (List Bool)))) (lens : List ℕ),
      List.Forall₂ (fun r len => ∀ C, r = some C → ∀ v ∈ C, v.length = len) roots lens →
      ∀ pre w, pre = seqFrom (shiftK p s) u [] pre.length →
        (validate s u pre roots).run p = some w →
        w = seqFrom (shiftK p s) u [] (pre.length + lens.sum) := by
  intro roots lens h
  induction h with
  | nil =>
    intro pre w hp hw
    simp only [validate, PA.run, Option.some.injEq] at hw
    rw [← hw]; simpa using hp
  | @cons r len roots lens hr _ ih =>
    intro pre w hp hw
    cases r with
    | none => simp [validate, PA.run] at hw
    | some C =>
      simp only [validate, PA.run_bind, PA.run_parList, List.map_map] at hw
      rcases h : (C.map (PA.run p ∘ check s u pre)).findSome? id with _ | v
      · rw [h] at hw; simp [PA.run] at hw
      rw [h] at hw
      simp only at hw
      have ev := (validate_block p s u pre C len (hr C rfl)).1 v h
      have lv : v.length = len := by rw [ev, length_seqFrom]
      have nx : pre ++ v = seqFrom (shiftK p s) u [] (pre ++ v).length := by
        rw [List.length_append, lv, seqFrom_add, List.nil_append, ← hp, ← ev]
      have := ih (pre ++ v) w nx hw
      rw [this, List.sum_cons, List.length_append, lv, add_assoc]

/-- If every block has the true word among its candidates, validation succeeds. -/
lemma validate_complete (p : List Bool → ℝ) (s : ℕ) (u : ℕ → ℝ) (m L : ℕ) :
    ∀ (c r0 : ℕ) (roots : ℕ → Option (List (List Bool))),
      (∀ r, r0 ≤ r → r < r0 + c → ∃ C, roots r = some C ∧ (∀ v ∈ C, v.length = min L (m - r * L)) ∧
        ((seqFrom (shiftK p s) u [] m).drop (r * L)).take (min L (m - r * L)) ∈ C) →
      ∀ pre, pre = seqFrom (shiftK p s) u [] (min (r0 * L) m) →
        (validate s u pre ((List.range' r0 c).map roots)).run p
          = some (seqFrom (shiftK p s) u [] (min ((r0 + c) * L) m)) := by
  intro c
  induction c with
  | zero => intro r0 roots _ pre hp; simp [validate, PA.run, hp]
  | succ c ih =>
    intro r0 roots h pre hp
    obtain ⟨C, e, cl, mem⟩ := h r0 le_rfl (by omega)
    rw [List.range'_succ, List.map_cons, e]
    simp only [validate, PA.run_bind, PA.run_parList, List.map_map]
    set f := shiftK p s with hf
    set len := min L (m - r0 * L) with hlen
    have next : min ((r0 + 1) * L) m = min (r0 * L) m + len := by
      rw [add_mul, one_mul, hlen]; omega
    have blk : seqFrom f u pre len = ((seqFrom f u [] m).drop (r0 * L)).take len := by
      by_cases c1 : r0 * L ≤ m
      · have e1 : min (r0 * L) m = r0 * L := min_eq_left c1
        have le : r0 * L + len ≤ m := by rw [hlen]; omega
        have a := take_seqFrom f u [] le
        rw [seqFrom_add, List.nil_append, ← e1, ← hp, e1] at a
        have lp : pre.length = r0 * L := by rw [hp, length_seqFrom, e1]
        rw [List.take_drop, show (seqFrom f u [] m).take (r0 * L + len)
          = pre ++ seqFrom f u pre len from by rw [take_seqFrom f u [] le]; rw [seqFrom_add,
            List.nil_append, ← e1, ← hp], List.drop_left' lp]
      · have e0 : len = 0 := by rw [hlen]; omega
        simp [e0, seqFrom]
    have found := (validate_block p s u pre C len cl).2 (by rw [← hf, blk]; exact mem)
    rw [← hf] at found
    rw [found]
    simp only
    have np : pre ++ seqFrom f u pre len = seqFrom f u [] (min ((r0 + 1) * L) m) := by
      rw [next, seqFrom_add, List.nil_append, ← hp]
    have := ih (r0 + 1) roots (fun r h1 h2 => h r (by omega) (by omega)) _ np
    rw [this]
    congr 4; omega

lemma validate_cost (p : List Bool → ℝ) (s : ℕ) (u : ℕ → ℝ) (W : ℕ) :
    ∀ (roots : List (Option (List (List Bool)))),
      (∀ r ∈ roots, ∀ C, r = some C → (C.map List.length).sum ≤ W) → ∀ pre,
      (validate s u pre roots).rounds p ≤ roots.length ∧ (validate s u pre roots).width p ≤ W := by
  intro roots
  induction roots with
  | nil => intro _ pre; simp [validate, PA.rounds, PA.width]
  | cons r roots ih =>
    intro h pre
    cases r with
    | none => simp [validate, PA.rounds, PA.width]
    | some C =>
      have rest := ih fun x hx => h x (List.mem_cons_of_mem _ hx)
      have r1 : (PA.parList (C.map (check s u pre))).rounds p ≤ 1 := by
        refine PA.rounds_parList_le p _ 1 fun x hx => ?_
        obtain ⟨v, _, rfl⟩ := List.mem_map.1 hx
        simp [check, PA.rounds]
      have w1 : (PA.parList (C.map (check s u pre))).width p ≤ W := by
        refine (PA.width_parList_le p _).trans (le_trans (le_of_eq ?_) (h _ List.mem_cons_self C rfl))
        rw [List.map_map]
        congr 1
        refine List.map_congr_left fun v _ => ?_
        simp [check, PA.width, exactQ]
      simp only [validate, PA.rounds_bind, PA.width_bind, List.length_cons]
      rcases (PA.run p (PA.parList (C.map (check s u pre)))).findSome? id with _ | v
      · simp only [PA.rounds, PA.width]; omega
      · have := rest (pre ++ v)
        simp only; omega

/-! ### The decoder -/

lemma sum_blocks (L m : ℕ) (c : ℕ) :
    ((List.range c).map fun r => min L (m - r * L)).sum = min (c * L) m := by
  induction c with
  | zero => simp
  | succ c ih =>
    rw [List.range_succ, List.map_append, List.sum_append, ih]
    simp only [List.map_cons, List.map_nil, List.sum_cons, List.sum_nil, add_zero, add_mul, one_mul]
    omega

lemma ceil_mul_ge (m L : ℕ) (hL : 0 < L) : m ≤ (m + L - 1) / L * L := by
  have := Nat.lt_div_mul_add (a := m + L - 1) hL
  omega

/-- The decoder for the block of length `m` that starts at position `s`, at depth `k`.
`U k` is the family of uniform variables of depth `k`. -/
def dec (M : ℕ) (el : ℕ → ℕ) (th : ℕ → ℕ → ℝ) (U : ℕ → ℕ → ℝ) (k s m : ℕ) :
    PA (List Bool) ℝ (List Bool) :=
  if _h : M * M < m ∧ 1 ≤ el m ∧ 2 * el m ≤ m then
    (PA.parList ((List.range ((m + el m - 1) / el m)).map fun i =>
        dec M el th U (k + 1) (s + i * el m) (min (el m) (m - i * el m)))).bind fun zs =>
      (PA.parList ((List.range ((m + m / M - 1) / (m / M))).map fun r =>
          build s M (fun j => U k (s + j)) (th (el m)) zs.flatten (r * (m / M))
            (min (m / M) (m - r * (m / M))))).bind fun roots =>
        (validate s (fun j => U k (s + j)) [] roots).bind fun res =>
          match res with
          | some w => PA.ret w
          | none => seqPA s (fun j => U k (s + j)) [] m
  else seqPA s (fun j => U k (s + j)) [] m
termination_by m
decreasing_by omega

/-- The exact word of a block. -/
def word (p : List Bool → ℝ) (U : ℕ → ℕ → ℝ) (k s m : ℕ) : List Bool :=
  seqFrom (shiftK p s) (fun j => U k (s + j)) [] m

/-- The synthetic past of a block: independent sub-blocks, from the next depth. -/
def synth (p : List Bool → ℝ) (U : ℕ → ℕ → ℝ) (ℓ k s m : ℕ) : List Bool :=
  seqFrom (reset ℓ (shiftK p s)) (fun j => U (k + 1) (s + j)) [] m

lemma reset_block (g : List Bool → ℝ) (u : ℕ → ℝ) (ℓ i : ℕ) (pre : List Bool)
    (hp : pre.length = i * ℓ) (len : ℕ) : ∀ v : List Bool, v.length + len ≤ ℓ →
    seqFrom (reset ℓ g) u (pre ++ v) len
      = seqFrom (shiftK g (i * ℓ)) (fun j => u (i * ℓ + j)) v len := by
  induction len with
  | zero => simp [seqFrom]
  | succ n ih =>
    intro v hv
    have e : reset ℓ g (pre ++ v) = shiftK g (i * ℓ) v := by
      have l : (pre ++ v).length = i * ℓ + v.length := by rw [List.length_append, hp]
      have md : (i * ℓ + v.length) % ℓ = v.length := by
        rw [Nat.mul_add_mod_self_right, Nat.mod_eq_of_lt (by omega)]
      simp only [reset, shiftK, l, md, Nat.add_sub_cancel]
      rw [List.drop_left' hp]
    simp only [seqFrom, e, List.length_append, hp]
    congr 1
    rw [List.append_assoc]
    exact ih _ (by rw [List.length_append, List.length_singleton]; omega)

lemma synth_eq (p : List Bool → ℝ) (U : ℕ → ℕ → ℝ) (ℓ k s m : ℕ) (hℓ : 0 < ℓ) :
    ((List.range ((m + ℓ - 1) / ℓ)).map fun i =>
        word p U (k + 1) (s + i * ℓ) (min ℓ (m - i * ℓ))).flatten = synth p U ℓ k s m := by
  set g := shiftK p s with hg
  set u : ℕ → ℝ := fun j => U (k + 1) (s + j) with hu
  have all : ∀ c, ((List.range c).map fun i =>
        word p U (k + 1) (s + i * ℓ) (min ℓ (m - i * ℓ))).flatten
      = seqFrom (reset ℓ g) u [] (min (c * ℓ) m) := by
    intro c
    induction c with
    | zero => simp [seqFrom]
    | succ c ih =>
      rw [List.range_succ, List.map_append, List.flatten_append, ih]
      simp only [List.map_cons, List.map_nil, List.flatten_cons, List.flatten_nil, List.append_nil]
      have next : min ((c + 1) * ℓ) m = min (c * ℓ) m + min ℓ (m - c * ℓ) := by
        rw [add_mul, one_mul]; omega
      rw [next, seqFrom_add, List.nil_append]
      congr 1
      by_cases c1 : c * ℓ ≤ m
      swap
      · have e0 : min ℓ (m - c * ℓ) = 0 := by omega
        simp [e0, word, seqFrom]
      have e1 : min (c * ℓ) m = c * ℓ := min_eq_left c1
      rw [e1]
      have := reset_block g u ℓ c (seqFrom (reset ℓ g) u [] (c * ℓ)) (length_seqFrom _ _ _ _)
        (min ℓ (m - c * ℓ)) [] (by simp)
      rw [List.append_nil] at this
      rw [this, hg, shiftK_shiftK]
      unfold word
      congr 1
      funext j
      simp only [hu, add_assoc]
  rw [all, min_eq_right (ceil_mul_ge m ℓ hℓ)]
  rfl

/-- The decoder always returns exactly the sequential word. -/
theorem dec_correct (p : List Bool → ℝ) (M : ℕ) (hM : 1 ≤ M) (el : ℕ → ℕ) (th : ℕ → ℕ → ℝ)
    (U : ℕ → ℕ → ℝ) (k s m : ℕ) : (dec M el th U k s m).run p = word p U k s m := by
  rw [dec]
  split_ifs with h
  swap
  · exact (seqPA_spec p s _ m []).1
  have LM : M ≤ m / M := (Nat.le_div_iff_mul_le (by omega)).2 h.1.le
  have L0 : 0 < m / M := by omega
  simp only [PA.run_bind, PA.run_parList, List.map_map]
  set Z := ((List.range ((m + el m - 1) / el m)).map
    (PA.run p ∘ fun i => dec M el th U (k + 1) (s + i * el m) (min (el m) (m - i * el m)))).flatten
    with hZ
  set L := m / M with hL
  set roots := (List.range ((m + L - 1) / L)).map
    (PA.run p ∘ fun r => build s M (fun j => U k (s + j)) (th (el m)) Z (r * L) (min L (m - r * L)))
    with hroots
  rcases e : (validate s (fun j => U k (s + j)) [] roots).run p with _ | w
  · exact (seqPA_spec p s _ m []).1
  simp only [PA.run]
  have lens : List.Forall₂ (fun r len => ∀ C, r = some C → ∀ v ∈ C, v.length = len) roots
      ((List.range ((m + L - 1) / L)).map fun r => min L (m - r * L)) := by
    rw [hroots, List.forall₂_map_left_iff, List.forall₂_map_right_iff, List.forall₂_same]
    intro r hr C hC v hv
    rw [List.mem_range] at hr
    have pos : 1 ≤ min L (m - r * L) := by
      have : r * L < m := by
        have h1 : (r + 1) * L ≤ m + L - 1 := (Nat.le_div_iff_mul_le L0).1 hr
        rw [add_mul, one_mul] at h1; omega
      omega
    by_cases M2 : 2 ≤ M
    · exact ((build_spec p s M M2 _ _ _ _ pos _).1 C hC).1 v hv
    -- with `M = 1` the lengths are still right
    have lengths : ∀ len, 1 ≤ len → ∀ a C', (build s M (fun j => U k (s + j)) (th (el m)) Z a
        len).run p = some C' → ∀ v ∈ C', v.length = len := by
      intro len
      induction len using Nat.strong_induction_on with
      | _ len ih =>
        intro len1 a C' hC' x hx
        rw [build] at hC'
        split_ifs at hC' with c1
        · have e1 : len = 1 := by omega
          rw [PA.run_bind] at hC'
          simp only [PA.run] at hC'
          rw [(cap_some hC').1, (filterPA_spec p _ _ len _ (fun v _ => by simp [nodeQ])).1,
            List.mem_filter] at hx
          rcases List.mem_cons.1 hx.1 with rfl | h2
          · simp [e1]
          · rw [List.mem_singleton.1 h2]; simp [e1]
        · rw [PA.run_bind, (PA.par_spec p _ _).1] at hC'
          rcases e1 : (build s M (fun j => U k (s + j)) (th (el m)) Z a (len / 2)).run p with _ | C1
          · rw [e1] at hC'; simp [PA.run] at hC'
          rcases e2 : (build s M (fun j => U k (s + j)) (th (el m)) Z (a + len / 2)
            (len - len / 2)).run p with _ | C2
          · rw [e1, e2] at hC'; simp [PA.run] at hC'
          rw [e1, e2] at hC'
          simp only [PA.run_bind, PA.run] at hC'
          rw [(cap_some hC').1, (filterPA_spec p _ _ len _ (fun v _ => by simp [nodeQ])).1,
            List.mem_filter] at hx
          simp only [List.mem_flatMap, List.mem_map] at hx
          obtain ⟨⟨a1, ha, b1, hb, rfl⟩, _⟩ := hx
          have q1 := ih (len / 2) (by omega) (by omega) _ _ e1 a1 ha
          have q2 := ih (len - len / 2) (by omega) (by omega) _ _ e2 b1 hb
          rw [List.length_append, q1, q2]; omega
    exact lengths _ pos _ C hC v hv
  have := validate_sound p s (fun j => U k (s + j)) roots _ lens [] w (by simp [seqFrom]) e
  rw [this, List.length_nil, zero_add, sum_blocks, min_eq_right (ceil_mul_ge m L L0)]
  rfl

/-- The decoder never sends more than `m` queries in one round. -/
theorem dec_width (p : List Bool → ℝ) (M : ℕ) (hM : 2 ≤ M) (el : ℕ → ℕ) (th : ℕ → ℕ → ℝ)
    (U : ℕ → ℕ → ℝ) (m : ℕ) : ∀ k s, (dec M el th U k s m).width p ≤ m := by
  induction m using Nat.strong_induction_on with
  | _ m ih =>
    intro k s
    have seq : (seqPA s (fun j => U k (s + j)) [] m).width p ≤ m :=
      (seqPA_spec p s _ m []).2.2.trans (min_le_right _ _)
    rw [dec]
    split_ifs with h
    swap
    · exact seq
    have LM : M ≤ m / M := (Nat.le_div_iff_mul_le (by omega)).2 h.1.le
    have L0 : 0 < m / M := by omega
    simp only [PA.width_bind]
    refine max_le ?_ (max_le ?_ (max_le ?_ ?_))
    · refine (PA.width_parList_le p _).trans ?_
      rw [List.map_map]
      refine (List.sum_le_sum fun i _ => ih (min (el m) (m - i * el m)) (by omega) (k + 1)
        (s + i * el m)).trans ?_
      rw [sum_blocks]; exact min_le_right _ _
    · refine (PA.width_parList_le p _).trans ?_
      rw [List.map_map]
      refine (List.sum_le_sum (g := fun r => min (m / M) (m - r * (m / M))) fun r hr => ?_).trans ?_
      · rw [List.mem_range] at hr
        have pos : 1 ≤ min (m / M) (m - r * (m / M)) := by
          have h1 : (r + 1) * (m / M) ≤ m + m / M - 1 := (Nat.le_div_iff_mul_le L0).1 hr
          rw [add_mul, one_mul] at h1; omega
        exact (build_spec p s M hM _ _ _ _ pos _).2.2
      · rw [sum_blocks]; exact min_le_right _ _
    · refine (validate_cost p s _ m _ (fun r hr C hC => ?_) []).2
      rw [PA.run_parList, List.map_map] at hr
      obtain ⟨i, hi, rfl⟩ := List.mem_map.1 hr
      rw [List.mem_range] at hi
      have pos : 1 ≤ min (m / M) (m - i * (m / M)) := by
        have h1 : (i + 1) * (m / M) ≤ m + m / M - 1 := (Nat.le_div_iff_mul_le L0).1 hi
        rw [add_mul, one_mul] at h1; omega
      obtain ⟨cl, _, size⟩ := (build_spec p s M hM _ _ _ _ pos _).1 C hC
      have : C.map List.length = List.replicate C.length (min (m / M) (m - i * (m / M))) := by
        rw [List.eq_replicate_iff]
        refine ⟨List.length_map _, fun x hx => ?_⟩
        obtain ⟨v, hv, rfl⟩ := List.mem_map.1 hx
        exact cl v hv
      rw [this, List.sum_replicate, smul_eq_mul]
      exact (Nat.mul_le_mul size (min_le_left _ _)).trans (Nat.mul_div_le m M)
    · split
      · simp [PA.width]
      · exact seq

/-- The two good events of a block. -/
structure GoodBlock (p : List Bool → ℝ) (U : ℕ → ℕ → ℝ) (M : ℕ) (el : ℕ → ℕ)
    (th : ℕ → ℕ → ℝ) (k s m : ℕ) : Prop where
  pred : ∀ a j, a + j < m →
    |shiftK p s ((word p U k s m).take (a + j))
      - shiftK p s ((synth p U (el m) k s m).take a ++ ((word p U k s m).drop a).take j)|
        ≤ th (el m) j
  few : ∀ a len, a + len ≤ m → 1 ≤ len → len ≤ m / M →
    (Gs (shiftK p s) (fun j => U k (s + j)) (th (el m)) (synth p U (el m) k s m) a len).card ≤ M

/-- On the good events the decoder needs few rounds. -/
theorem dec_rounds (p : List Bool → ℝ) (M : ℕ) (hM : 2 ≤ M) (el : ℕ → ℕ) (th : ℕ → ℕ → ℝ)
    (U : ℕ → ℕ → ℝ) (n : ℕ) (hel : ∀ m, M * M < m → m ≤ n → 1 ≤ el m ∧ 2 * el m ≤ m)
    (good : ∀ k s m, k + m ≤ n → s + m ≤ n → M * M < m → GoodBlock p U M el th k s m)
    (m : ℕ) : ∀ k s, k + m ≤ n → s + m ≤ n →
    (dec M el th U k s m).rounds p
      ≤ M * M + (Nat.log 2 m + 1) * ((Nat.clog 2 n + 1) * (M * M) + (M + 2)) := by
  have MM : 4 ≤ M * M := Nat.mul_le_mul hM hM
  set X := (Nat.clog 2 n + 1) * (M * M) + (M + 2) with hX
  induction m using Nat.strong_induction_on with
  | _ m ih =>
    intro k s km sm
    rw [dec]
    split_ifs with h
    swap
    · rw [(seqPA_spec p s _ m []).2.1]
      refine le_trans ?_ (Nat.le_add_right _ _)
      by_contra c
      have big : M * M < m := by omega
      exact h ⟨big, hel m big (by omega)⟩
    obtain ⟨big, el1, el2⟩ := h
    have LM : M ≤ m / M := (Nat.le_div_iff_mul_le (by omega)).2 big.le
    have L0 : 0 < m / M := by omega
    have lg : 1 ≤ Nat.log 2 m := Nat.le_log_of_pow_le one_lt_two (by omega)
    have g := good k s m km sm big
    simp only [PA.rounds_bind, PA.run_parList, List.map_map]
    have Zeq : ((List.range ((m + el m - 1) / el m)).map
        (PA.run p ∘ fun i => dec M el th U (k + 1) (s + i * el m)
          (min (el m) (m - i * el m)))).flatten = synth p U (el m) k s m := by
      rw [← synth_eq p U (el m) k s m el1]
      congr 1
      exact List.map_congr_left fun i _ => dec_correct p M (by omega) el th U _ _ _
    rw [Zeq]
    set L := m / M with hL
    set Z := synth p U (el m) k s m with hZ
    set u : ℕ → ℝ := fun j => U k (s + j) with hu
    set c := (m + L - 1) / L with hc
    set builds : ℕ → PA (List Bool) ℝ (Option (List (List Bool))) :=
      fun r => build s M u (th (el m)) Z (r * L) (min L (m - r * L)) with hb
    -- the children
    have r1 : (PA.parList ((List.range ((m + el m - 1) / el m)).map fun i =>
        dec M el th U (k + 1) (s + i * el m) (min (el m) (m - i * el m)))).rounds p
          ≤ M * M + Nat.log 2 m * X := by
      refine PA.rounds_parList_le p _ _ fun x hx => ?_
      obtain ⟨i, hi, rfl⟩ := List.mem_map.1 hx
      rw [List.mem_range] at hi
      have h1 : (i + 1) * el m ≤ m + el m - 1 := (Nat.le_div_iff_mul_le (by omega)).1 hi
      rw [add_mul, one_mul] at h1
      have half : min (el m) (m - i * el m) ≤ m / 2 := by omega
      have lg' : Nat.log 2 (min (el m) (m - i * el m)) + 1 ≤ Nat.log 2 m := by
        have a := Nat.log_mono_right (b := 2) half
        rw [Nat.log_div_base] at a
        omega
      have := ih (min (el m) (m - i * el m)) (by omega) (k + 1) (s + i * el m) (by omega) (by omega)
      exact this.trans (Nat.add_le_add_left (Nat.mul_le_mul_right _ lg') _)
    have posr : ∀ r < c, r * L < m ∧ 1 ≤ min L (m - r * L) := by
      intro r hr
      have h1 : (r + 1) * L ≤ m + L - 1 := (Nat.le_div_iff_mul_le L0).1 hr
      rw [add_mul, one_mul] at h1; omega
    -- the candidate search
    have r2 : (PA.parList ((List.range c).map builds)).rounds p
        ≤ (Nat.clog 2 n + 1) * (M * M) := by
      refine PA.rounds_parList_le p _ _ fun x hx => ?_
      obtain ⟨r, hr, rfl⟩ := List.mem_map.1 hx
      rw [List.mem_range] at hr
      refine (build_spec p s M hM _ _ _ _ (posr r hr).2 _).2.1.trans (Nat.mul_le_mul_right _ ?_)
      exact Nat.succ_le_succ (Nat.clog_mono_right 2 (by omega))
    have found : ∀ r < c, ∃ C, (builds r).run p = some C ∧
        (∀ v ∈ C, v.length = min L (m - r * L)) ∧
        ((seqFrom (shiftK p s) u [] m).drop (r * L)).take (min L (m - r * L)) ∈ C := by
      intro r hr
      have p1 := posr r hr
      obtain ⟨C, e, mem⟩ := build_good p s M hM u (th (el m)) Z m L g.pred g.few _ p1.2
        (min_le_left _ _) (r * L) (by omega)
      exact ⟨C, e, ((build_spec p s M hM _ _ _ _ p1.2 _).1 C e).1, mem⟩
    -- validation
    set roots := (List.range c).map (PA.run p ∘ builds) with hroots
    have ok : (validate s u [] roots).run p = some (seqFrom (shiftK p s) u [] m) := by
      have := validate_complete p s u m L c 0 (PA.run p ∘ builds)
        (fun r _ h2 => found r (by omega)) [] (by simp [seqFrom])
      rw [← List.range_eq_range', zero_add, min_eq_right (ceil_mul_ge m L L0)] at this
      exact this
    have r3 : (validate s u [] roots).rounds p ≤ M + 2 := by
      refine (validate_cost p s u (roots.map fun r => ((r.getD []).map List.length).sum).sum roots
        (fun r hr C hC => ?_) []).1.trans ?_
      · refine List.le_sum_of_mem (List.mem_map.2 ⟨r, hr, by rw [hC]; rfl⟩)
      rw [hroots, List.length_map, List.length_range]
      have a : m < M * (L + 1) := by rw [hL]; exact Nat.lt_mul_div_succ m (by omega)
      have b : c ≤ M + 1 := by
        rw [hc]
        refine Nat.le_of_lt_succ ((Nat.div_lt_iff_lt_mul L0).2 ?_)
        have e1 : (M + 1).succ * L = M * L + 2 * L := by rw [Nat.succ_eq_add_one]; ring
        rw [e1]; rw [mul_add, mul_one] at a; omega
      omega
    rw [ok]
    simp only [PA.rounds, add_zero]
    have tot : (Nat.log 2 m + 1) * X = Nat.log 2 m * X + X := by ring
    omega

end AR
