from compression import *
from validate import literal
def direct_minimum_support(q,k,n):
    v=q**(k-1);e=q*v
    anc=[j*((e-1)//(q-1)) for j in range(q)]
    edges=[(j,j//q,j%v) for j in range(e) if j not in anc]
    adj=[[] for _ in range(v)]
    for i,(_,a,b) in enumerate(edges):adj[a].append((i,b))
    cyc={}
    def dfs(root,u,seen,mask,length):
        for i,vv in adj[u]:
            if vv==root:cyc[mask|(1<<i)]=length+1
            elif vv>root and not (seen>>vv&1):dfs(root,vv,seen|(1<<vv),mask|(1<<i),length+1)
    for a in range(v):dfs(a,a,1<<a,0,0)
    N=1<<len(edges); good=bytearray(N)
    for s in range(1,N):
        R=[1<<z for z in range(v)];active=0
        for i in bits(s):
            _,a,b=edges[i];R[a]|=1<<b;active|=(1<<a)|(1<<b)
        for t in bits(active):
            for a in bits(active):
                if R[a]>>t&1:R[a]|=R[t]
        if any(R[a]!=active for a in bits(active)):continue
        g=0
        for x,y in cyc.items():
            if x&s==x:g=math.gcd(g,y)
        good[s]=bool(g and n%g==0)
    reachable=good[:]
    for i in range(len(edges)):
        for mask in range(N):
            if mask>>i&1:reachable[mask]|=reachable[mask^(1<<i)]
    P={tuple(int(j==a) for j in range(e)) for a in anc}
    for s in range(1,N):
        if good[s] and not any(reachable[s^(1<<i)] for i in bits(s)):
            J={edges[i][0] for i in bits(s)};P.add(tuple(int(j in J) for j in range(e)))
    return P,N-1

def main():
    explicit=0;supports=0;closed=0
    for q,k,n in [(2,1,7),(2,2,9),(2,3,9),(2,4,10),(2,5,9),(2,6,9),(3,2,7),(3,3,7),(4,2,6),(5,2,5)]:
        P=literal(q,k,n)
        for d in [1,2,n]:
            assert necklaces(q,k,n,d,12000,Budget())=={capof(x,d) for x in P};explicit+=1
    for q,k in [(2,2),(2,3),(3,2),(2,4),(4,2)]:
        v=q**(k-1);n=v*q*v+v*(v-1)+1
        for m in [n,n+1,n+2]:
            P,z=minimal_supports(q,k,m,4000,Budget())
            Q,N=direct_minimum_support(q,k,m)
            assert P==Q,(q,k,m,len(P),len(Q));supports+=N;closed+=1
    print(json.dumps(dict(literal_necklace_tests=explicit,support_cases=closed,alternate_support_checks=supports)))
if __name__=='__main__':main()
