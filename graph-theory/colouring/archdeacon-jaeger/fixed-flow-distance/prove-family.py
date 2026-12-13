"""Small independent checker for the degree-six family proof."""
from itertools import permutations, product, combinations

E=list(combinations(range(4),2));N=[tuple(v for v in range(4) if v!=u) for u in range(4)]
P=[tuple(sorted((u,v))) for u in range(4) for v in N[u]]
port_pos={e:i+4 for i,e in enumerate(E)}
L=[(u,port_pos[tuple(sorted((u,v)))]) for u in range(4) for v in N[u]]
R=[(a,b) for a,b in permutations(range(5),2)]
tr={f:[] for f in product(range(1,5),repeat=3)}
for r in product(R,repeat=3):
    K=[0]*5
    for a,b in r:K[a]+=1;K[b]-=1
    if not any(K):tr[tuple((a-b)%5 for a,b in r)].append(r)

# Direct root-based check, independent of the midpoint/affine search.
def solve(f):
    A=[tr[tuple(f[3*i:3*i+3])] for i in range(4)]
    assert all(len(q)==10 for q in A)
    A[0]=[q for q in A[0] if q[0][0]==0]
    assert len(A[0])==2  # Any solution has a simultaneous translation with this first label.
    for q in product(*A): # Exactly 2,000 assignments.
        B=[]
        for i,j in E:
            a,b=q[i][N[i].index(j)]
            c,d=q[j][N[j].index(i)]
            if b==c and a!=d:z=(a,d)
            elif d==a and c!=b:z=(c,b)
            else:break
            B.append(z)
        else:return q,B
    return None

def boundary(f):
    return tuple((f[3*i+N[i].index(j)]+f[3*j+N[j].index(i)])%5 for i,j in E)
def near(f,b):
    b01,b02,b03,b12,b13,b23=b
    for a01,a02,a12 in product(range(1,5),repeat=3):
        a03=-(a01+a02)%5
        a13=-((b01-a01)+a12)%5
        a23=-((b02-a02)+(b12-a12))%5
        h=[a01,a02,a03,(b01-a01)%5,a12,a13,(b02-a02)%5,(b12-a12)%5,a23,(b03-a03)%5,(b13-a13)%5,(b23-a23)%5]
        if all(h):
            assert all(sum(h[i:i+3])%5==0 for i in range(0,12,3))
            assert boundary(h)==b
            yield h

def certify_cut():
    mins=[99]*7
    def cyclic(U):
        while U:
           new={v for v in U if sum(v in e and set(e)<=U for e in L)>=2}
           if new==U:return True
           U=new
        return False
    for s in range(1024):
        U={v for v in range(10) if s>>v&1}
        k=len(U-{0,1,2,3})
        t=sum((u in U)!=(v in U) for u,v in L)
        mins[k]=min(mins[k],t)
        assert t>=min(k,6-k)
        if k in (2,3):assert t>=3
        if k<=3 and cyclic(U):assert t+k>=6
    assert mins==[0,2,3,3,3,2,0]
    print('All 1,024 local cuts verified:',mins)

f=[1,1,3, 1,3,1, 1,3,1, 3,1,1]
b=boundary(f)
assert b==(2,2,1,1,2,2) and sum(b)%5==0 and solve(f) is None
g=[1,1,3, 1,3,1, 1,3,1, 1,3,1]
q,B=solve(g)
assert tuple((x-y)%5 for x,y in B)==boundary(g)
assert sum(x!=y for x,y in zip(f,g))==2
assert sum(x!=y for x,y in zip(b,boundary(g)))==2
print('Nonliftability exact. Nearest local lift witness:',q,B)
F=list(near(f,b))
assert len(F)==7 and sum(solve(h)!=None for h in F)==6
print('Fixed seam values: exactly 7 local nonzero flows, 6 locally liftable.')
certify_cut()
