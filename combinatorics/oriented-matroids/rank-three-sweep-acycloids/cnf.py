import itertools as it
import sys
class CNF:
    def __init__(self):self.n=0;self.clauses=[]
    def new(self):
        self.n+=1;return self.n
    def add(self,*values):
        a=set(values)
        if any(-x in a for x in a):return
        self.clauses.append(tuple(sorted(a)))
    def eq(self,x,y):
        self.add(-x,y);self.add(x,-y)
    def both(self,x,y):
        a=self.new()
        self.add(-a,x);self.add(-a,y);self.add(a,-x,-y)
        return a
    def atmost(self,x,k):
        old=[]
        for i,v in enumerate(x,1):
            q=[self.new() for _ in range(min(i,k))]
            self.add(-v,q[0])
            for j,u in enumerate(old):
                self.add(-u,q[j])
                if j+1<len(q):self.add(-u,-v,q[j+1])
                else:self.add(-u,-v)
            old=q
    def dimacs(self):
        return f"p cnf {self.n} {len(self.clauses)}\n"+''.join(' '.join(map(str,c))+' 0\n' for c in self.clauses)

def gen(n,kind,shape,rank=None,cap=None,unique=False):
 f=CNF();letters=range(n);E=list(it.combinations(letters,2));edges={e:i for i,e in enumerate(E)}
 F=(1<<len(E))-1
 W=list(it.permutations(letters));wl={w:i for i,w in enumerate(W)}
 def signs(w):
    Q={v:i for i,v in enumerate(w)}
    return sum(1<<j for j,(u,v) in enumerate(E) if Q[u]>Q[v])
 M=[signs(w) for w in W]; ix={m:i for i,m in enumerate(M)}
 X=[f.new() for w in W];roots=[]
 for i,w in enumerate(W):
    j=ix[F^M[i]]
    if i<j:f.eq(X[i],X[j]);roots.append(X[i])
 f.add(X[0])
 if cap is not None:f.atmost(roots,cap)
 if unique:
    assert n==6 and cap==120
    for a in range(6):f.add(*(X[i] for i,w in enumerate(W) if w.index(a) not in (2,3)))
 # Derive legal permutations reached by reversing runs directly.
 def move(w,s):
    t=[];b=0
    for i in range(n):
        if i==n-1 or s>>i&1:
            t+=w[b:i+1][::-1];b=i+1
    return tuple(t)
 R=[[] for _ in W];labels=set()
 for i,w in enumerate(W):
    for s in range((1<<(n-1))-1):
        q=wl[move(w,s)];d=M[i]^M[q]
        if kind=="simple" and d&(d-1):continue
        labels.add(d);R[i].append((d,q))
 if kind=="simple":
    A=[[(d,X[j]) for d,j in r] for r in R]
 else:
    B={d:f.new() for d in sorted(labels)}
    for c in range(len(E)):
        l=[x for d,x in B.items() if d>>c&1]
        f.add(*l)
        for u,v in it.combinations(l,2):f.add(-u,-v)
    for d,y in B.items():
        for i,m in enumerate(M):
            if m&d and m&d!=d:f.add(-y,-X[i])
    A=[[(d,f.both(B[d],X[j])) for d,j in r] for r in R]
 # All ordered pairs; exchange of start and target is not presumed harmless.
 # Reversal of both endpoints is harmless because membership is equated above.
 for i in range(len(W)):
    if i>=ix[F^M[i]]:continue
    for j in range(len(W)):
        d=M[i]^M[j]
        if d:f.add(-X[i],-X[j],*(x for e,x in A[i] if e&d==e))
 if rank is not None:
    for s in it.combinations(range(len(E)),rank+1):
        d=sum(1<<i for i in s)
        # One of the complementary trace-pairs has no representative.
        opts={}
        for i,m in enumerate(M):
            a=m&d;a=min(a,a^d)
            opts.setdefault(a,[]).append(X[i])
        if len(opts)<1<<rank:continue
        z=[]
        for words in opts.values():
            a=f.new();z.append(a)
            for x in words:f.add(-a,-x)
        f.add(*z)
 # Choose an actual word-block decomposition, and compose using stable sorting
 # by block followed by the word's pre-existing order.
 block=tuple(j for j,k in enumerate(shape) for _ in range(k))
 starts=tuple(it.accumulate((0,)+tuple(shape)))
 z=[]
 for i,w in enumerate(W):
    c=tuple(sorted(w,key=lambda a:block[a]));j=wl[c]
    if i==j:
        v=tuple(a for m,k in zip(starts,starts[1:]) for a in reversed(w[m:k]))
        f.eq(X[i],X[wl[v]])
    elif X[i]!=X[j]:
        a=f.new();f.add(-a,X[i]);f.add(-a,-X[j]);z.append(a)
 f.add(*z)
 return f
if __name__=="__main__":
 n=int(sys.argv[1]);shape=tuple(map(int,sys.argv[4].split(",")))
 rk=3 if sys.argv[3]=="rank3" else None
 cap=int(sys.argv[3][3:]) if sys.argv[3].startswith("cap") else None
 print(gen(n,sys.argv[2],shape,rk,cap).dimacs(),end="")
