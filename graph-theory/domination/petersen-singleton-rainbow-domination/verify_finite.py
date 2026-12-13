import ctypes, sys, re, time
z=ctypes.CDLL("libz3.so.4")
z.Z3_mk_config.restype=ctypes.c_void_p
z.Z3_mk_context.argtypes=[ctypes.c_void_p]; z.Z3_mk_context.restype=ctypes.c_void_p
z.Z3_eval_smtlib2_string.argtypes=[ctypes.c_void_p,ctypes.c_char_p]; z.Z3_eval_smtlib2_string.restype=ctypes.c_char_p
def form(t,d, timeout=60000, model=False,rows=6):
 n=rows*t
 def x(v,k):return f'x{v}_{k}'
 def OR(v):return '(or '+' '.join(x(v,k) for k in range(3))+')'
 Y=['(set-logic QF_FD)',f'(set-option :timeout {timeout})']
 for v in range(2*n):
  N=[(v+1)%n,(v-1)%n,v+n] if v<n else [n+(v-n+t)%n,n+(v-n-t)%n,v-n]
  for k in range(3):Y.append(f'(declare-fun {x(v,k)} () Bool)')
 for v in range(2*n):
  N=[(v+1)%n,(v-1)%n,v+n] if v<n else [n+(v-n+t)%n,n+(v-n-t)%n,v-n]
  Y.append('(assert ((_ at-most 1) '+' '.join(x(v,k) for k in range(3))+'))')
  for k in range(3):Y.append('(assert (or '+OR(v)+' '+' '.join(x(w,k) for w in N)+'))')
 for v in range(n):
  Y.append(f'(define-fun y{v} () Bool (and {OR(v)} {OR(v+n)}))')
 Y.append('(assert ((_ at-most '+str(d)+') '+' '.join(f'y{v}' for v in range(n))+'))')
 if rows==6 and t>2*d:
  for i in range(3):
   Y.append(f'(assert {x(2*i*t,i)})')
   Y.append(f'(assert {x(n+((2*i+3)%6)*t,i)})')
   for k in range(3):
    Y.append(f'(assert (not {x((2*i+1)*t,k)}))')
    Y.append(f'(assert (not {x(n+2*i*t,k)}))')
 Y+=['(check-sat)']+(['(get-value ('+' '.join(x(v,k) for v in range(2*n) for k in range(3))+'))'] if model else [])
 return '\n'.join(Y)
def verify(t,s,d,rows=6):
 n=rows*t
 assert len(s)==2*n and sum(x!=0 for x in s)==n+d
 for i in range(n):
  assert s[i] or set(s[j] for j in [(i-1)%n,(i+1)%n,i+n])=={1,2,3}
  assert s[i+n] or set(s[j] for j in [n+(i-t)%n,n+(i+t)%n,i])=={1,2,3}

rows=4 if '--four' in sys.argv else 6
tests=([(t,(t+1)//2,'sat' if t==3 else 'unsat') for t in range(2,13)] if rows==4 else [(3,3,'unsat'),(3,4,'sat')]+[(t,5,'unsat') for t in (9,15,21,27,33)])
for t,d,expected in tests:
 config=z.Z3_mk_config()
 c=z.Z3_mk_context(config)
 now=time.monotonic()
 out=z.Z3_eval_smtlib2_string(c,form(t,d,120000,expected=='sat',rows).encode()).decode().strip()
 result=out.splitlines()[0]
 assert result==expected,(t,d,out)
 if result=='sat':
  witness=[0]*(2*rows*t)
  for v,k in re.findall(r'\(x(\d+)_(\d+) true\)',out):
   v,k=int(v),int(k); assert witness[v]==0; witness[v]=k+1
  verify(t,witness,d,rows)
  print('witness',''.join(map(str,witness)))
 print(t,d,result,round(time.monotonic()-now,3),flush=True)
