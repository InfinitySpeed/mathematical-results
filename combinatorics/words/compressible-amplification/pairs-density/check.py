from itertools import combinations
def check_tiling(r):
    s=r//2
    P=[(j,b) for b in range(s+1) for w in [r+1-abs(2*b-s)] for j in range(-(w//2),-(w//2)+w)]
    A=(s+1)*(r+1)-(s+1)**2//2
    assert len(P)==A
    if s%2:
        h=(s+1)//2; a=2*(r+1-h)
        Q={(b%h,(j-(a//2)*(b//h))%a) for j,b in P}
        assert a*h==A
    else:
        Q={(j+(2*r-s+1)*b)%A for j,b in P}
    assert len(Q)==A
    if r<30:
        assert all(max(2*abs(b-c),abs(j-k)+abs(b-c))<=r
                   for (j,b),(k,c) in combinations(P,2))

def check_large(n):
    P=[(a,n-a-t,t) for t in range(2,n+1,2) for a in range(n-t+1)]+[(n,0,0),(0,n,0)]
    T=2*n//3-(n%6 in (3,5))
    def d(x,y): return max(abs(a-b) for a,b in zip(x,y))
    third=(n%2,0,n-n%2)
    assert min(d(x,y) for x,y in combinations(((n,0,0),(0,n,0),third),2))>=T
    assert max(min(d(x,y) for y in ((n,0,0),(0,n,0),third)) for x in P)==T
    for large in (False,True):
        groups=[[] for _ in range(4)]
        for x in P:
            v=(x[0],x[1],x[2]+n%2)
            j=v.index(max(v)) if large else next((i for i,a in enumerate(x) if 2*a>=n),3)
            groups[j].append(x)
        assert not large or not groups[3]
        for group in groups:
            if group:
                assert max(max(v)-min(v) for v in zip(*group))<=(T if large else n//2)
if __name__=='__main__':
    for r in range(301):check_tiling(r)
    for n in range(4,151):check_large(n)
    print("PASS: 301 exact lattice-transversal checks; 147 exact high-tolerance certificates.")
