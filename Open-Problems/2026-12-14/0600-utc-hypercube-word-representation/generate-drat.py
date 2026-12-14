import sys,json,re,subprocess,zlib,base64,os
from itertools import combinations
def cnf(d,sym):
 n=3*(1<<d); vs={}; cs=[]
 def b(x,y):
  pair=tuple(sorted((x,y)));v=vs.setdefault(pair,len(vs)+1);return v if x<y else -v
 for i,j,k in combinations(range(n),3):
  a,c,e=b(i,j),b(j,k),b(i,k);cs.extend([[-a,-c,e],[a,c,-e]])
 for i in range(1<<d):
  for k in range(2):cs.append([b(3*i+k,3*i+k+1)])
 for i in range(1,n):cs.append([b(0,i)])
 if sym:
  for i,j in zip([1<<k for k in range(d-1)],[1<<k for k in range(1,d)]):cs.append([b(3*i,3*j)])
 for i,j in combinations(range(1<<d),2):
  def alt(i,j):
   seq=[3*a+k for k in range(3) for a in (i,j)];return [b(x,y) for x,y in zip(seq,seq[1:])]
  A,B=alt(i,j),alt(j,i)
  if (i^j).bit_count()==1:
   cs.extend([[-A[0],x] for x in A[1:]]+[[-B[0],x] for x in B[1:]])
  else:cs.extend([[-x for x in A],[-x for x in B]])
 return len(vs),cs
def smt(n,cs):
 S=['(set-option :sat.elim_vars false)','(set-option :sat.bce false)','(set-option :sat.probing false)','(set-option :sat.subsumption false)','(set-option :sat.scc false)','(set-option :timeout 25000)','(set-option :sat.drat.file "/dev/stdout")','(set-logic QF_UF)']
 S.extend(f'(declare-const x{i} Bool)' for i in range(1,n+1))
 def lit(i):return f'x{i}' if i>0 else f'(not x{-i})'
 S.extend('(assert '+(lit(c[0]) if len(c)==1 else '(or '+' '.join(map(lit,c))+')')+')' for c in cs)
 S.append('(check-sat-using sat)')
 return '\n'.join(S)
child="""from ctypes import *
import sys
z=CDLL('libz3.so.4'); z.Z3_mk_config.restype=c_void_p
z.Z3_mk_context.argtypes=[c_void_p]; z.Z3_mk_context.restype=c_void_p
z.Z3_eval_smtlib2_string.argtypes=[c_void_p,c_char_p]; z.Z3_eval_smtlib2_string.restype=c_char_p
print(z.Z3_eval_smtlib2_string(z.Z3_mk_context(z.Z3_mk_config()),sys.stdin.buffer.read()).decode())"""
d=4;sym=bool(int(sys.argv[1]))
n,cs=cnf(d,sym)
raw=subprocess.check_output([sys.executable,'-c',child],input=smt(n,cs).encode()).decode()
print(json.dumps([n,cs])); print(raw)
