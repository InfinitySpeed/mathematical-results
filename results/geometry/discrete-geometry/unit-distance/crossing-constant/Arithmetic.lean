import Std
def c2 (n : Nat) := n * (n - 1) / 2
def commonPairs (n u : Nat) :=
  let r := 2*u/n
  let k := 2*u%n
  (n-k)*c2 r+k*c2 (r+1)
def rejectsSmall (a b : Nat) : Bool :=
  (List.range 64).all fun n =>
    (List.range (c2 n + 1)).all fun u =>
      n = 0 || commonPairs n u > n*(n-1) || b*u^3 <= a*n^4
example : rejectsSmall 17689 2592 = true := by native_decide
example : rejectsSmall 2641971 400000 = true := by native_decide
example : 2641971 * 64 * 100^3 >= 400000 * 739^3 := by decide
example : 17689 * 64 * 100^3 >= 2592 * 739^3 := by decide
-- A(4/D + 2/b - 1/b^2) >= 1, for A=2641971/400000.
example : 2641971*(2592*20^2+17689*(2*20-1)) >=
    400000*17689*20^2 := by decide
example : 2641971*(4000*772^2+26584*(2*772-1)) >=
    400000*26584*772^2 := by decide
