import Std.Tactic.BVDecide.LRAT
open Std.Sat Std.Tactic.BVDecide.LRAT
def main (args : List String) : IO Unit := do
  let [cf,pf] := args | throw (IO.userError "CNF and LRAT file expected")
  let s ← IO.FS.readFile cf
  let mut f : CNF Nat := CNF.empty
  for row in s.splitOn "\n" do
    let row := row.trimAscii.toString
    if row.isEmpty || row.startsWith "p" || row.startsWith "c" then continue
    let mut clause : CNF.Clause Nat := CNF.Clause.empty
    for tok in row.splitOn " " do
      if tok.isEmpty then continue
      let some i := tok.toInt? | throw (IO.userError ("bad DIMACS literal " ++ tok))
      if i ≠ 0 then clause := clause.add (i.natAbs - 1) (decide (i > 0))
    f := f.add clause
  let proof ← loadLRATProof pf
  if check proof f then IO.println "Lean Std sound LRAT checker: verified"
  else throw (IO.userError "LRAT verification failed")
