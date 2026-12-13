import sys, ctypes, re, time
z=ctypes.CDLL("libz3.so.4")
z.Z3_mk_config.restype=ctypes.c_void_p
z.Z3_mk_context.argtypes=[ctypes.c_void_p];z.Z3_mk_context.restype=ctypes.c_void_p
z.Z3_eval_smtlib2_string.argtypes=[ctypes.c_void_p,ctypes.c_char_p];z.Z3_eval_smtlib2_string.restype=ctypes.c_char_p
def form(a0,k, ns, limit):
 a=['(set-logic QF_BV)',f'(set-option :timeout {limit})']
 P=set()
 def v(n,i,L,p):return f'x{n}_{i}_{L}_{p}'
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
   link(n,(i,0),1,((i+a0)%n,0),0)
   link(n,(i,1),1,((i+k)%n,1),0)
   link(n,(i,0),2,(i,1),2)
 for n in ns[1:]:
  for i,L in [(j,0) for j in range(a0)]+[(j,1) for j in range(k)]:
   x,c,h=[v(n,i,L,j) for j in (0,4,5)]
   X,C,H=[v(ns[0],i,L,j) for j in (0,4,5)]
   pred(f'(= {x} {X})')
   pred(f'(or (and (= {c} {C}) (= {h} {H})) (and (= {c} {H}) (= {h} {C})))')
 for p in range(6):pred(f'(= {v(ns[0],0,0,p)} #b{p:03b})')
 return '\n'.join(a+['(check-sat)','(get-value ('+' '.join(sorted(P))+'))'])
rows=[]
for arg in sys.argv[1:]:
 a0,k,limit,*ns=map(int,arg.split(','))
 # check-sat alone first, only request a model when satisfiable
 s=form(a0,k,ns,limit); a,b=s.rsplit('\n',1)
 c=z.Z3_mk_context(z.Z3_mk_config()); st=time.monotonic()
 out=z.Z3_eval_smtlib2_string(c,a.encode()).decode().strip()
 print('RUN',a0,k,ns,out,round(time.monotonic()-st,3),flush=True)
 if out=='sat':
  o=z.Z3_eval_smtlib2_string(c,b.encode()).decode()
  p={(int(n),int(i),int(L),int(j)):int(q,2) for n,i,L,j,q in re.findall(r'\(x(\d+)_(\d+)_(\d+)_(\d+) #b([01]+)\)',o)}
  for n in ns:
   rows.append([a0,k,n,''.join(str(p[(n,i,L,j)]) for i in range(n) for L in range(2) for j in range(6))])
import json
print('CERT',json.dumps(rows,separators=(',',':')),flush=True)
