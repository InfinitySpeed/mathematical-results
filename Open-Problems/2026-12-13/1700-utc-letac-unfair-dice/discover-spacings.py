import ctypes as C,sys,re,itertools
Z=C.CDLL("libz3.so.4");P=C.c_void_p
def api(n,t,a):
 f=getattr(Z,"Z3_"+n);f.restype=t;f.argtypes=a;return f
mkcfg=api('mk_config',P,[]);param=api('set_param_value',None,[P,C.c_char_p,C.c_char_p]);ctx=api('mk_context',P,[P]);ev=api('eval_smtlib2_string',C.c_char_p,[P,C.c_char_p]);cfg=mkcfg(); param(cfg,b'timeout',b'20000'); c=ctx(cfg)
def call(s):return ev(c,s.encode()).decode()
def ors(v):return "(or "+" ".join(v)+")"
def AND(v):return "(and "+" ".join(v)+")"
def sm(a): return "(+ "+" ".join(a)+")"
def constr(m,n,am,bm,fix=True):
 mA=set(am);mB=set(bm); s=[];S=lambda t:s.append('(assert '+t+')')
 for p,N in [('a',m),('b',n)]:
  for i in range(N):s.append(f'(declare-const {p}{i} Real)')
  S(f'(= {p}0 0)')
  S(f'(< {" ".join(p+str(i) for i in range(N))})')
 cells=list(itertools.product(range(m),range(n))); ties={}
 for i,j in cells:
  s.append(f'(define-fun t_{i}_{j} () Real (+ a{i} b{j}))')
 for i,j in cells:
  for k,h in cells:
   if i>=k or j<=h: continue
   key=f'e_{i}_{j}_{k}_{h}';ties[key]=((i,j),(k,h));s.append(f'(define-fun {key} () Bool (= t_{i}_{j} t_{k}_{h}))')
 for i,j in cells:
  q=[e for e,v in ties.items() if (i,j) in v]
  S('(not '+ors(q)+')' if i in mA and j in mB and q else ors(q) if i not in mA or j not in mB else 'true')
 sa=[i for i in range(m) if i not in mA];sb=[j for j in range(n) if j not in mB]
 if fix:
  S(f'(= a{sa[0]} b{sb[0]})')
  S(f'(= (- a{m-1} a{sa[-1]}) (- b{n-1} b{sb[-1]}))')
 return s,ties,cells
def patterns(m,n,am,bm,cap=10000,limit=None):
 s,ts,cells=constr(m,n,am,bm)
 if limit:
  for i,j in cells:
   opts=[f'(ite {e} 1 0)' for e,v in ts.items() if (i,j) in v]
   if opts:s.append(f'(assert (<= {sm(opts)} {limit-1}))')
 groups=[]
 ans=call('(reset)\n'+'\n'.join(s)+'\n(check-sat)').strip()
 while ans=='sat' and len(groups)<cap:
  o=call('(get-value ('+' '.join(ts)+'))')
  vals=re.findall(r'\((e_[0-9_]+) (true|false)\)',o);assert len(vals)==len(ts)
  p={i:i for i in cells}
  for e,v in vals:
   if v=='true':
    x,y=ts[e];u=p[y];w=p[x]
    p={i:(w if z==u else z) for i,z in p.items()}
  g=tuple(sorted(tuple(x for x in cells if p[x]==y) for y in set(p.values())))
  groups.append(g)
  ans=call('(assert '+ors([f'(not {e})' if v=='true' else e for e,v in vals])+')\n(check-sat)').strip()
 return ans,groups
def nlsat(m,n,am,bm,g):
 s=[]
 for p,N,ims in [('x',m,am),('y',n,bm)]:
  for i in range(N):
   if i in ims: s.append(f'(define-fun {p}{i} () Real 1)')
   else: s.extend([f'(declare-const {p}{i} Real)',f'(assert (< 0 {p}{i} 1))'])
 for z in g:s.append('(assert (= 1 '+sm([f'(* x{i} y{j})' for i,j in z])+'))')
 a=call('(reset)\n(set-logic QF_NRA)\n'+'\n'.join(s)+'\n(check-sat)').strip()
 return a
def profiles(total,m):
 n=total-m
 inside=[(0,i) for i in range(1,m-1)]+[(1,i) for i in range(1,n-1)]
 for k in range(total-11):
  for s in itertools.combinations(inside,k):
   am=(0,*[x for f,x in s if f==0],m-1);bm=(0,*[x for f,x in s if f==1],n-1)
   rr=lambda a,z:tuple(z-1-x for x in reversed(a))
   mr=(rr(am,m),rr(bm,n));opts=[mr]
   if m==n:opts.extend(((bm,am),(mr[1],mr[0])))
   if len(am)==m or len(bm)==n or any(x<(am,bm) for x in opts):continue
   yield am,bm
if __name__=="__main__":
 total,m=map(int,sys.argv[1:]);n=total-m
 for am,bm in profiles(total,m):
  a,g=patterns(m,n,am,bm,600)
  print('OUT',m,n,am,bm,a,len(g),flush=True)
  print('DUMP',repr((m,n,am,bm,a,g)),flush=True)
