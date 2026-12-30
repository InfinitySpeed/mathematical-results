from fiber_core import *
import sys
for n in ([10,12] if "--full" not in sys.argv else [10,12,14,16,20,24]):
    for k in [4,5,6,7]:
        if "--full" not in sys.argv and n==12 and k>=6:continue
        nt=20 if n<=16 else 5
        for it in range(min(nt,2) if "--smoke" in sys.argv else nt):
            roots=sorted(R.sample(range(n),k))
            p=[]
            for root in roots:
                # Small sparse factors, avoid enumerating many giant candidate domains here.
                if n>16:
                    # select up to 3 random edges without conflicts
                    m=0;inds=list(range(n));R.shuffle(inds);left=R.randrange(1,4)
                    for i in inds:
                        if not left:break
                        if root in (i,(i+1)%n) or (m>>((i-1)%n)&1) or (m>>((i+1)%n)&1):continue
                        m|=1<<i;left-=1
                else:
                    ms=matchings(n,root)
                    d=R.randrange(1,min(3,n//2-1)+1)
                    m=R.choice([m for m in ms if m.bit_count()==d])
                p.append(m)
            tot=[sum(m>>i&1 for m in p) for i in range(n)]
            sol,nodes=enum_fiber(n,roots,tot,4000)
            stats['nodes']+=nodes
            if sol is None:stats['capped']+=1;continue
            assert sol
            for c in sol:
                assert all(sum(m>>i&1 for m in c)==tot[i] for i in range(n))
                for root,m in zip(roots,c):
                    assert all(not ((m>>i&1) and (m>>((i+1)%n)&1)) for i in range(n))
                    if root>=0:assert not ((m>>root&1) or (m>>((root-1)%n)&1))
            C,J=components(sol,roots,4);assert C==1,(n,k,roots,tot,len(sol),C)
            C3,J3=components(sol,roots,3)
            stats['fibers']+=1;stats['colorings']+=len(sol);stats['postings4']+=J
            stats['beyond_known_fibers']+=1;stats['nontrivial']+=len(sol)>1
            stats['need4']+=C3>1;stats['maxfiber']=max(stats['maxfiber'],len(sol))
        print(n,k,dict(stats),flush=True)
