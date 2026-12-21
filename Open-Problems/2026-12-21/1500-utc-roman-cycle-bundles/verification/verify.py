from itertools import product,combinations
import csv
L=[]
def record(round,key,statement,observed): L.append((round,key,statement,observed))
p=[[(2,1),(1,2)],[(-1,2),(-2,1)],[(-2,-1),(-1,-2)],[(1,-2),(2,-1)]]
ok=[]
for bits in product(range(2),repeat=4):
    a=[t[i] for t,i in zip(p,bits)]
    possible=all(abs(x-u)+abs(y-v)>=3 for (x,y),(u,v) in combinations(a,2))
    if possible:ok.append(bits)
    record('local',''.join(map(str,bits)),'Four chosen centers can coexist locally',str(possible))
assert len(ok)==2

def closed(n,m,d,e):
    w=[set() for _ in range(n*m)]
    for i,j in product(range(n),range(m)):
        u=i*m+j
        for v in [i*m+(j+1)%m, (i+1)*m+j if i+1<n else (d*j+e)%m]:
            w[u].add(v);w[v].add(u)
    assert all(len(a)==4 for a in w)
    return [sum(1<<j for j in a|{i}) for i,a in enumerate(w)]

def exact(n,m,d,e):
    B=closed(n,m,d,e);N=n*m
    def dfs(U):
        if not U: return 1
        T=U; best=None
        while T:
            x=(T&-T).bit_length()-1;T&=T-1
            q=B[x];cs=[]
            while q:
                i=(q&-q).bit_length()-1;q&=q-1
                if U&B[i]==B[i]:cs.append(i)
            if not cs:return 0
            if best is None or len(cs)<len(best):best=cs
            if len(best)==1:break
        return sum(dfs(U^B[i]) for i in best)
    return dfs((1<<N)-1)

def pred(n,m,d,e):
 return 0 if d!=1 or m%5 else 5*sum((e+s*n)%5==0 for s in (-2,2))
for n,e in product(range(5,10),range(5)):
    m=10;x=exact(n,m,1,e);assert x==pred(n,m,1,e)
    record('rotation',str((n,m,e)),'Exact fibre count, compare the phase formula',str(x))
for n,m,e in [(5,6,0),(5,7,0),(5,8,0),(5,9,0),(3,5,1)]:
    x=exact(n,m,1,e);assert x==pred(n,m,1,e)
    record('boundary',str((n,m,e)),'Exact fibre count with width obstruction or small circumference',str(x))
for n,m,e in [(5,5,0),(6,5,0),(6,10,0),(6,10,1)]:
    x=exact(n,m,-1,e);assert x==0
    record('reflection',str((n,m,e)),'Reflected seam preserves no perfect phase',str(x))
assert len(L)==50
with open('hypotheses.csv','w',newline='') as f:
 w=csv.writer(f);w.writerow(['round','parameter or local choice','tested assertion','outcome']);w.writerows(L)

def near(n,m,d,e):
    B=closed(n,m,d,e);N=n*m;row=[i//m for i in range(N)]
    C=[[i for i in range(N) if q>>i&1] for q in B]
    # Given the analytic row-defect lemma, enumerate pairs in row zero and force the row count.
    nodes=0
    for hole,over in product(range(m),repeat=2):
        if hole==over:continue
        quota=[m//5]*n;target=[1]*N;target[hole]=0;target[over]=2
        chosen=set()
        def f():
            nonlocal nodes
            nodes+=1
            if nodes>1600000:raise RuntimeError('node cap')
            best=None
            for u,need in enumerate(target):
                if not need:continue
                q=[v for v in C[u] if v not in chosen and quota[row[v]] and all(target[w] for w in C[v])]
                if len(q)<need:return False
                if best is None or len(q)<len(best):best=q
            if best is None:return True
            for v in best:
                chosen.add(v);quota[row[v]]-=1
                for w in C[v]:target[w]-=1
                if f():return True
                chosen.remove(v);quota[row[v]]+=1
                for w in C[v]:target[w]+=1
            return False
        if f():return True,nodes
    return False,nodes
for n,m,d,e in [(8,10,1,1),(8,10,-1,0),(8,10,-1,1),(8,10,1,2),(9,10,1,1),(8,5,-1,0)]:
    if pred(n,m,d,e):continue
    print('near',n,m,d,e,near(n,m,d,e),flush=True)
print('50 checks; perfect cases',sum(int(r[3])>0 for r in L[16:]),flush=True)
