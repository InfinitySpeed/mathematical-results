import sys, ctypes, re, time
z=ctypes.CDLL("libz3.so.4")
z.Z3_mk_config.restype=ctypes.c_void_p
z.Z3_mk_context.argtypes=[ctypes.c_void_p];z.Z3_mk_context.restype=ctypes.c_void_p
z.Z3_eval_smtlib2_string.argtypes=[ctypes.c_void_p,ctypes.c_char_p];z.Z3_eval_smtlib2_string.restype=ctypes.c_char_p
def form(k, ns, limit, pin=None, rnd=1):
 a=['(set-logic QF_BV)',f'(set-option :timeout {limit})',f'(set-option :sat.random_seed {rnd})']
 P=set()
 def v(n,i,L,p):return f'x{(0 if i<k else n)}_{i}_{L}_{p}'
 def pred(t):a.append(f'(assert {t})')
 def link(n,i,L,j,M):
  i,L,p=i[0],i[1],L
  j,M,q=j[0],j[1],M
  pred(f'(= {v(n,i,L,p)} {v(n,j,M,q)})')
  for l in range(3):
   for r in range(3):
    if l!=p and r!=q:pred(f'(distinct {v(n,i,L,3+l)} {v(n,j,M,3+r)})')
 for n in ns:
  for i in range(n):
   for L in range(2):
    vs=[v(n,i,L,p) for p in range(6)]
    for x in vs:
     if x not in P:
      P.add(x);a.append(f'(declare-fun {x} () (_ BitVec 3))');pred(f'(bvult {x} #b110)')
    pred('(distinct '+' '.join(vs)+')')
  for i in range(n):
   link(n,(i,0),1,((i+1)%n,0),0)
   link(n,(i,1),1,((i+k)%n,1),0)
   link(n,(i,0),2,(i,1),2)
 for p in range(6):pred(f'(= {v(ns[0],0,0,p)} #b{p:03b})')
 if pin:
  for i in range(k):
   for L in range(2):
    for j in range(6):pred(f'(= {v(ns[0],i,L,j)} #b{int(pin[12*i+6*L+j]):03b})')
 return '\n'.join(a+['(check-sat)','(get-value ('+' '.join(sorted(P))+'))'])
def solve(k,n,ms,pin=None,rnd=1):
 ns=n if type(n) is list else [n]
 a,b=form(k,ns,ms,pin,rnd).rsplit('\n',1)
 config=z.Z3_mk_config();c=z.Z3_mk_context(config)
 out=z.Z3_eval_smtlib2_string(c,a.encode()).decode().strip()
 w=None
 if out=='sat':
  o=z.Z3_eval_smtlib2_string(c,b.encode()).decode()
  p={(int(a),int(i),int(L),int(j)):int(q,2) for a,i,L,j,q in re.findall(r'\(x(\d+)_(\d+)_(\d+)_(\d+) #b([01]+)\)',o)}
  w=[''.join(str(p[(0 if i<k else n,i,L,j)]) for i in range(n) for L in range(2) for j in range(6)) for n in ns]
 z.Z3_del_context.argtypes=[ctypes.c_void_p]; z.Z3_del_context(c)
 return out,w
import json
for k in map(int,sys.argv[1:]):
 base=2*k+1
 for rnd in ((1,19,213) if k<=10 else (1,19)):
  q=(5 if rnd==1 else 7) if k<=10 else (10 if rnd==1 else 14) if k<=14 else (k if rnd==1 else k+4)
  timeout=5000 if k<=10 else 10000 if k<=14 else 12000
  visit=list(range(base,base+q));o,w=solve(k,visit,timeout,rnd=rnd)
  if not w: print(k,base,o,flush=True);continue
  rows=[[k,n,c] for n,c in zip(visit,w)]
  for n in range(base+q,2*base):
   o,v=solve(k,n,2000,w[0][:12*k],rnd)
   if not v: print('FAIL',k,rnd,n,o,flush=True);break
   rows.append([k,n,v[0]])
  if len(rows)==base:
   print('CERT',json.dumps(rows,separators=(',',':')),flush=True);break
