#!/usr/bin/env python3
"""Independent linear-integer verification of the full exceptional formula."""
import ctypes as C
from ctypes.util import find_library
z=C.CDLL(find_library("z3"))
def sig(n,t,*a):
 f=getattr(z,"Z3_"+n);f.restype=t;f.argtypes=list(a);return f
ptr=C.c_void_p
cfg=sig("mk_config",ptr)()
ctx=sig("mk_context",ptr,ptr)(cfg)
evaluate=sig("eval_smtlib2_string",C.c_char_p,ptr,C.c_char_p)

smt=r"""
(set-logic QF_LIA)
(declare-const a Int)
(declare-const i Int)
(declare-const q Int)
(declare-const r Int)
(define-fun F ((q Int) (r Int)) Int
 (let ((b (div q 4)) (s (mod q 4)) (p (mod r 2)) (t (* 2 i)))
  (ite (< q 0) (- 1)
   (ite (or (< b i) (and (= b i) (< s 2)))
    (let ((u (* 2 b)))
     (ite (= s 0) (ite (< r (- u 1)) p (ite (= r (- u 1)) 2 0))
      (ite (= s 1) (ite (< r u) (- 1 p) 1)
       (ite (= s 2) (ite (<= r u) p 2) (ite (<= r u) (- 1 p) 3)))))
    (let ((v (* 2 (- b i))))
     (ite (= s 0) (ite (< r t) p 0)
      (ite (= s 1) (ite (< r t) (- 1 p) 1)
       (ite (= s 2)
        (ite (= b i)
         (ite (< r t) (ite (= p 0) 2 1) (ite (= r t) 4 2))
         (ite (< r t) (ite (< r v) p (ite (= p 0) 2 1)) (ite (= r t) 3 2)))
        (ite (< r t) (ite (< r v) (- 1 p) (ite (= p 0) 3 0)) (ite (= r t) 2 3))))))))))
(define-fun x () Int (F q r))
(define-fun a1 () Int (F (- q 1) r))
(define-fun a2 () Int (ite (= r 0) (F (- q 3) (- a 1)) (F (- q 2) (- r 1))))
(define-fun a3 () Int (F (- q 3) r))
(define-fun a4 () Int 
 (ite (= r (- a 1))
   (F (- q (+ (* 4 i) 1)) 0)
   (F (- q (+ (* 4 i) 2)) (+ r 1))))
(define-fun has ((v Int)) Bool (or (= v a1) (= v a2) (= v a3) (= v a4)))
(assert (= (mod a 2) 1))
(assert (>= i 1))
(assert (>= a (+ (* 2 i) 3)))
(assert (>= q 0))
(assert (>= r 0))
(assert (< r a))
(assert
 (or (< x 0) (> x 4) (has x)
     (and (< 0 x) (not (has 0)))
     (and (< 1 x) (not (has 1)))
     (and (< 2 x) (not (has 2)))
     (and (< 3 x) (not (has 3)))))
(check-sat)
"""
if __name__=="__main__":
 out=evaluate(ctx,smt.encode()).decode().strip()
 print(out)
 assert out=="unsat"
