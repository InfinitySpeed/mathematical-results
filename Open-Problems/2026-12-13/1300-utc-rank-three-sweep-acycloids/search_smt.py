import ctypes as C,sys,itertools as I,time
from collections import defaultdict
Z=C.CDLL("libz3.so.4")
def api(name,args,restype):
    a=getattr(Z,name);a.argtypes=args;a.restype=restype;return a
P=C.c_void_p
mkcfg=api("Z3_mk_config",[],P)
mkctx=api("Z3_mk_context",[P],P)
delctx=api("Z3_del_context",[P],None)
delcfg=api("Z3_del_config",[P],None)
ev=api("Z3_eval_smtlib2_string",[P,C.c_char_p],C.c_char_p)
def execute(cmd):
    cfg=mkcfg();ctx=mkctx(cfg);delcfg(cfg)
    try:return ev(ctx,cmd.encode()).decode()
    finally:delctx(ctx)
def expr(op,words):
    words=list(words)
    if not words:return "false" if op=="or" else "true"
    if len(words)==1:return words[0]
    return f'({op} {" ".join(words)})'
def neg(a):return f"(not {a})"
def clause(*a):return assert_(expr("or",a))
def assert_(a):return f"(assert {a})\n"
def decl(a):return f"(declare-const {a} Bool)\n"
def moveparts(x):
    if not x:yield [];return
    first,*rest=x
    for p in moveparts(rest):
        yield [[first]]+p
        for i in range(len(p)):
            yield p[:i]+[[first]+p[i]]+p[i+1:]
class Model:
 def __init__(self,n,mode="general",allow=True,rk=None,win=None):
    self.n=n;self.pairs=list(I.combinations(range(n),2));self.perms=list(I.permutations(range(n)))
    self.all=sorted(self.sign(p) for p in self.perms);self.allset=set(self.all);self.full=(1<<len(self.pairs))-1
    self.xs={p:"x"+str(min(p,p^self.full)) for p in self.all}
    self.start=''.join(decl(a) for a in sorted(set(self.xs.values())))
    self.start+=assert_(self.xs[0])
    self.win=win
    if win:
        for i,p in zip(map(self.sign,self.perms),self.perms):
            if not win(p):self.start+=assert_(neg(self.xs[i]))
    if mode=="simple":
        self.ds=[1<<i for i in range(len(self.pairs))]
    else:
        self.ds=set()
        for p in moveparts(list(range(n))):
            d=sum(1<<i for i,(a,b) in enumerate(self.pairs) if any(a in g and b in g for g in p))
            if d:self.ds.add(d)
        self.ds=sorted(self.ds)
    if mode!="simple":
        y=lambda d:f"y{d}"
        for d in self.ds:
            self.start+=decl(y(d))
            for w in self.all:
                w0=w&d
                if w0 and w0!=d:self.start+=clause(neg(y(d)),neg(self.xs[w]))
        for i in range(len(self.pairs)):
            a=[y(d) for d in self.ds if d>>i&1]
            self.start+=clause(*a)
        for a,b in I.combinations(self.ds,2):
            if a&b:self.start+=clause(neg(y(a)),neg(y(b)))
    if allow:
        pieces=[]
        for a in self.all:
            if a>(a^self.full):continue
            mem=self.xs[a]
            entries=[(d,self.xs[a^d] if mode=="simple" else expr("and",[self.xs[a^d],y(d)])) for d in self.ds if (a^d) in self.allset and (not win or win(self.decode(a^d)))]
            for b in self.all:
                diff=a^b
                if diff and (not win or win(self.decode(b))):
                    z=list(dict.fromkeys(t for d,t in entries if d&diff==d))
                    pieces.append(clause(neg(mem),neg(self.xs[b]),*z))
        self.start+=''.join(pieces)
    if rk:
        for c in I.combinations(range(len(self.pairs)),rk+1):
            d=sum(1<<i for i in c);types=defaultdict(set)
            for w in self.all:types[w&d].add(self.xs[w])
            if len(types)<1<<len(c):continue
            self.start+=assert_(expr("or",[neg(expr("or",sorted(v))) for z,v in types.items() if z<(z^d)]))
 def sign(self,p):
    return sum((p.index(a)>p.index(b))<<i for i,(a,b) in enumerate(self.pairs))
 def decode(self,w):
    r=[0]*self.n
    for i,(a,b) in enumerate(self.pairs):r[a if w>>i&1 else b]+=1
    return tuple(sorted(range(self.n),key=lambda j:r[j]))
 def query(self,sizes):
    div=set(I.accumulate(sizes));blocks=[];g=0
    for j in range(self.n):
        if j in div:g+=1
        blocks.append(g)
    d=sum(1<<i for i,(a,b) in enumerate(self.pairs) if blocks[a]!=blocks[b])
    a=[w for w in self.all if not w&d]
    extra=''.join(assert_(f"(= {self.xs[w]} {self.xs[w^(self.full^d)]})") for w in a)
    bad=list(set((self.xs[w],self.xs[w&~d]) for w in self.all if self.xs[w]!=self.xs[w&~d]))
    extra+=assert_(expr("or",[expr("and",[x,neg(y)]) for x,y in sorted(bad)]))
    return extra
def comps(n):
    if not n:yield ();return
    for i in range(1,n+1):
        for p in comps(n-i):yield (i,)+p
def session(mdl,shapes,ms,cap=None):
 import time,re,json
 cfg=mkcfg();ctx=mkctx(cfg);delcfg(cfg)
 try:
  t=time.monotonic()
  pre=f"(set-option :timeout {ms})\n"+mdl.start
  if cap:
   a=sorted(set(mdl.xs.values()))
   pre+=assert_(f"((_ at-most {cap}) {' '.join(a)})")
  st=ev(ctx,pre.encode()).decode().strip()
  assert not st,st
  print("PARSED",mdl.n,len(pre),round(time.monotonic()-t,3),flush=True)
  for s in shapes:
   t=time.monotonic()
   cmd="(push)\n"+mdl.query(s)+"(check-sat)\n"
   z=ev(ctx,cmd.encode()).decode().strip()
   print("RESULT",s,z,round(time.monotonic()-t,3),flush=True)
   if z=="sat":
    m=ev(ctx,b"(get-model)").decode()
    true={x for x,v in re.findall(r"define-fun\s+(x\d+)\s+\(\)\s+Bool\s+(true|false)",m) if v=="true"}
    S=[w for w in mdl.all if mdl.xs[w] in true]
    print("WITNESS",json.dumps([s,S]),flush=True)
   ev(ctx,b"(pop)")
 finally:delctx(ctx)
if __name__=="__main__":
 n=int(sys.argv[1]);mode=sys.argv[2];kind=sys.argv[3];ms=int(sys.argv[4])
 shapes=[s for s in comps(n) if 1<len(s)<n and s<=s[::-1]]
 if len(sys.argv)>5:shapes=[tuple(map(int,s.split(","))) for s in sys.argv[5:]]
 rank=3 if kind=="rank3" else None
 cap=int(kind[3:]) if kind.startswith("cap") else None
 a=Model(n,mode=mode,rk=rank)
 if kind=="uniq":
    assert n==6;cap=120
    for m in range(6):
        bad={a.xs[a.sign(p)] for p in a.perms if p.index(m) not in (2,3)}
        a.start+=clause(*sorted(bad))
 session(a,shapes,ms,cap)
