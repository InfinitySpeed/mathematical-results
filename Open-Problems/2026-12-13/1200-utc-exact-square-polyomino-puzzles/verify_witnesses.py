import sys,json
from collections import Counter
from functools import lru_cache
from itertools import combinations

groups={'D':range(8),'C4':[0,3,5,6],'Vaxis':[0,2,4,6],'Vdiag':[0,1,6,7],'R':[0,6],'A':[0,2],'X':[0,1]}
def transform(n,i,g):
    r,c=divmod(i,n)
    if g&1:r,c=c,r
    return (n-1-r if g&2 else r)*n+(n-1-c if g&4 else c)

def puzzle(n,g,mask):
    cells=list(range(n*n))
    edges=[(i,j) for i in cells for j in (i+1,i+n) if j<n*n and (j!=i+1 or i//n==j//n or n==1)]
    # At n=1 there are no edges. Edge group ordering is first occurrence.
    if g=='D':
        os=[[] for _ in range((n//2)*((n+1)//2))]
        for i,j in edges:
            r,c=divmod(i,n)
            if j-i==n:r,c=c,r
            os[(n//2)*min(r,n-1-r)+min(c,n-2-c)].append((i,j))
    else:
        os=[]; seen=set()
        for i,j in edges:
            if (i,j) in seen:continue
            orbit={tuple(sorted((transform(n,i,g0),transform(n,j,g0)))) for g0 in groups[g]}
            seen|=orbit;os.append(sorted(orbit))
    assert mask>>len(os)==0
    comps={i:{i} for i in cells}
    for b,o in enumerate(os):
        if mask>>b&1:
            for i,j in o:
                q=comps[i]|comps[j]
                for x in q: comps[x]=q
    return {tuple(sorted(q)) for q in comps.values()}

def normalized(cells):
    r0=min(r for r,c in cells);c0=min(c for r,c in cells)
    return tuple(sorted((r-r0,c-c0) for r,c in cells))
def varieties(n,shape):
    return {normalized([divmod(transform(n,i,g),n) for i in shape]) for g in range(8)}
def hole_free(n,shape):
    occupied=set(map(lambda i:divmod(i,n),shape)); reached={(-1,-1)}; todo=[(-1,-1)]
    for r,c in todo:
        for i,j in ((r+1,c),(r-1,c),(r,c-1),(r,c+1)):
            if -1<=i<=n and -1<=j<=n and (i,j) not in occupied and (i,j) not in reached:
                reached.add((i,j));todo.append((i,j))
    return len(reached)+len(shape)==(n+2)**2

def count(n,shapes,limit):
    inventory=Counter(min(varieties(n,s)) for s in shapes)
    types=[s for s in inventory if len(s)>1]
    incid=[[] for _ in range(n*n)]
    for j,s in enumerate(types):
        # Generate the orientations directly on coordinate pairs.
        os=set()
        for transpose in (False,True):
            for sx in (-1,1):
                for sy in (-1,1):
                    os.add(normalized([(sx*(y if transpose else x),sy*(x if transpose else y)) for x,y in s]))
        seen=set()
        for o in os:
            for r in range(n-max(x for x,y in o)):
                for c in range(n-max(y for x,y in o)):
                    seen.add(sum(1<<((x+r)*n+y+c) for x,y in o))
        for p in seen:
            retain=p
            while retain:
                bit=retain&-retain;incid[bit.bit_length()-1].append((p,j));retain^=bit
    @lru_cache(maxsize=200000)
    def recurse(free,left,mono):
        if not any(left):return 1
        best=None
        bits=free
        while bits:
            bit=bits&-bits;bits^=bit;i=bit.bit_length()-1
            q=[(p,j) for p,j in incid[i] if left[j] and p&free==p]
            if mono:q.append((bit,-1))
            if best is None or len(q)<len(best):best=q
            if len(best)<=1:break
        z=0
        for p,j in best:
            if j==-1:z+=recurse(free^p,left,mono-1)
            else:z+=recurse(free^p,left[:j]+(left[j]-1,)+left[j+1:],mono)
            if z>=limit:return limit
        return z
    return recurse((1<<(n*n))-1,tuple(inventory[s] for s in types),inventory[((0,0),)])

def comb(n):
    return [frozenset((r*n+c,r*n+c+1,(r+1)*n+c,(r+1)*n+c+1)) for r in range(n-1) for c in range(n-1)]
def greedy(n,missing):
    free=set(range(n*n))-set(missing)
    while free:
        i=min(free);p={i,i+1,i+n,i+n+1}
        if i%n==n-1 or not p<=free:return False
        free-=p
    return True

def structural():
    # Exhaust all parity-possible four-hole sets; no adjacency rule built in.
    for s in range(1,13):
        n=2*s; result=0
        pairs=[(i,j) for i in range(0,n,2) for j in range(i+1,n,2)]
        for a,b in pairs:
            for x,y in pairs:
                result+=greedy(n,(a*n+x,a*n+y,b*n+x,b*n+y))
        assert result==s**3,(s,result)
    b={r*6+c for r in range(6) for c in range(6) if r in (2,3) or c in (2,3)}
    candidates=[f for f in comb(6) if f<=b]
    cross=[sum(len(set.union(*map(set,t)))==4*k for t in combinations(candidates,k)) for k in (4,5)]
    assert cross==[11,1],cross
    # Enumerate rod partitions directly for each offset; four outer tracks and two starts.
    for length in range(5,31):
        n=length-2
        for row in range(3):
          for col in range(3):
            block={(r,c) for r in range(row,row+n) for c in range(col,col+n)}
            tracks=[[(r,c) for c in range(length)] for r in range(length) if not row<=r<row+n]
            tracks += [[(r,c) for r in range(length)] for c in range(length) if not col<=c<col+n]
            result=0
            for mask in range(16):
                used=set().union(*(set(x[(mask>>i)&1:((mask>>i)&1)+length-1]) for i,x in enumerate(tracks)))
                result+=len(used)==4*(length-1) and not used&block
            assert result==(2 if row==col==1 else 0),(length,row,col,result)
    print("Structural replay: 12 cube boards, 1 cross, 234 ring/offset families",flush=True)

if __name__=='__main__':
    data=json.loads(sys.argv[1]) if len(sys.argv)>1 else json.load(open("certificates.json"))
    structural()
    seen={}
    for index,(mode,n,t,k,g,mask,*rest) in enumerate(data["witnesses"]):
        if index%25==0:print('Witness rows replayed:',index,flush=True)
        key=(n,g,mask)
        if key not in seen:
            shapes=puzzle(n,g,mask)
            seen[key]=(len(shapes),count(n,shapes,t+1),all(hole_free(n,s) for s in shapes))
        k0,t0,free=seen[key]
        assert (k,t)==(k0,t0) and (mode!="F" or free),(mode,n,t,k,g,mask,seen[key])
    print("Independent exact-cover replay:",len(data["witnesses"]),"assertions;",len(seen),"distinct witnesses")
