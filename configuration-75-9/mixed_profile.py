from functools import lru_cache
from itertools import product,combinations
P=range(8);I=range(9);BASE=range(3);FULL=tuple(I);OMIT=(1,2,4,5,7,8)
def support(r):return sum(x>0 for x in r)
def compatible(a,b,c):return sum(x*y for x,y in zip(a,b))==(6 if c else 9) and (not c or all(x*y!=4 for x,y in zip(a,b)))
def matrices():
    opts=[[] for i in P];opts[0]=[(0,1,2,0,1,1,1,2),(1,1,1,0,0,1,2,2)]
    for x in product(range(3),repeat=8):
        if sum(x[:3])!=3 or support(x)!=6:continue
        if sum(x)==8:
            for i in (1,2):opts[i].append(x)
        if sum(x)==9:
            for i in range(3,8):
                if x[i]==2:opts[i].append(x)
    for i in range(3,8):
        for j in range(3,8):
            if i!=j:opts[i].append(tuple(3 if h==i else 0 if h==j else 1 for h in P))
    def add(rows,sums,counts):
        i=len(rows)
        if i==8:
            cols=list(zip(*rows))
            if any(sum(c)!=(8 if j<3 else 9) or support(c)!=(7 if j>=3 and c[j]==3 else 6) for j,c in enumerate(cols)):return
            if all(compatible(cols[j],cols[h],h<3) for j,h in combinations(P,2)):yield rows
            return
        for r in opts[i]:
            if i==2 and r<rows[1]:continue
            if not all(compatible(r,x,i<3) for x in rows):continue
            s=tuple(sums[j]+r[j] for j in P);c=tuple(counts[j]+int(r[j]>0) for j in P)
            if any(s[j]>(8 if j<3 else 9) or s[j]+3*(7-i)<(8 if j<3 else 9) or c[j]>(6 if j<3 else 7) or c[j]+(7-i)<6 for j in P):continue
            if i<3 and any(x>3 or x+2*(2-i)<3 for x in s):continue
            yield from add(rows+(r,),s,c)
    yield from add((),(0,)*8,(0,)*8)
def shape_assignments(W):
    left={(i,j) for i in P for j in P if W[i][j]==2 and not i==j>=3}
    adj={x:{y for y in left if x!=y and (x[0]==y[0] or x[1]==y[1])} for x in left}
    assert all(len(n)==2 for n in adj.values())
    comps=[]
    while left:
        x=min(left);seen={x:0};todo=[x];left.remove(x)
        while todo:
            x=todo.pop()
            for y in adj[x]:
                if y in seen:assert seen[y]!=seen[x]
                else:seen[y]=1-seen[x];todo.append(y);left.remove(y)
        comps.append(seen)
    trials=[i for i in range(3,8) if W[i][i]==3]
    triples=sorted({min(tuple(sorted((x-t)%9 for x in (0,b,c))) for t in (0,b,c)) for b,c in combinations(range(1,9),2) if {(x-y)%9 for x,y in product((0,b,c),repeat=2) if x!=y}=={2,3,4,5,6,7}})
    assert triples==[(0,2,5),(0,2,6)]
    for bits in product(range(2),repeat=len(comps)+len(trials)):
        D=[list(map({0:(),1:(0,),2:(0,3),3:None}.get,r)) for r in W]
        for c,bit in zip(comps,bits):
            for (i,j),v in c.items():D[i][j]=(0,2+2*(v^bit))
        for i,b in zip(trials,bits[len(comps):]):D[i][i]=triples[b]
        yield D
@lru_cache(None)
def partition(shapes,T):
    target=sum(1<<x for x in T);pool={0}
    for v in shapes:
        poss={sum(1<<((x+t)%9) for x in v) for t in I}
        pool={p|m for p in pool for m in poss if not (p&m) and not (m&~target)}
        if not pool:return False
    return target in pool
def local(D):
    for Z in (D,list(zip(*D))):
        for i,h in combinations(P,2):
            shapes=[]
            for a,b in zip(Z[i],Z[h]):
                if a and b:
                    v=tuple(sorted((x-y)%9 for x in a for y in b))
                    if len(set(v))!=len(v):return False
                    shapes.append(v)
            if not partition(tuple(sorted(shapes)),OMIT if h<3 else FULL):return False
    return True
def passes_first_moments(D):
    V=[(i,j) for i in P for j in P if D[i][j]];N=len(V);ind={v:i for i,v in enumerate(V)};rows=[]
    for tr in (False,True):
        def index(i,j):return (j,i) if tr else (i,j)
        def value(i,j):
            x,y=index(i,j);return D[x][y]
        for i,h in combinations(P,2):
            a=[0]*(N+1)
            for j in P:
                u,v=value(i,j),value(h,j)
                if u and v:
                    a[ind[index(i,j)]]=len(u)*len(v);a[ind[index(h,j)]]=-len(u)*len(v)
                    a[-1]+=len(u)*sum(v)-len(v)*sum(u)
            rows.append([x%9 for x in a])
        for i in P:
            a=[0]*(N+1)
            for j in BASE:
                u=value(i,j)
                if u:a[ind[index(i,j)]]=3*len(u);a[-1]-=3*sum(u)
            rows.append([x%9 for x in a])
    r=0
    for j in range(N):
        p=next((k for k in range(r,len(rows)) if rows[k][j]%3),None)
        if p is None:continue
        rows[p],rows[r]=rows[r],rows[p];u=pow(rows[r][j],-1,9);rows[r]=[u*x%9 for x in rows[r]]
        for k in range(len(rows)):
            if k!=r and rows[k][j]:
                u=rows[k][j];rows[k]=[(x-u*y)%9 for x,y in zip(rows[k],rows[r])]
        r+=1
    assert all(all(x%3==0 for x in a[:-1]) for a in rows[r:])
    return all(a[-1]%3==0 for a in rows[r:])
mn=sn=ln=fn=0
for W in matrices():
    mn+=1
    for D in shape_assignments(W):
        sn+=1
        if local(D):
            ln+=1
            if passes_first_moments(D):fn+=1
print(mn,sn,ln,fn)
assert (mn,sn,ln,fn)==(288,720,36,0)
