from itertools import permutations
import random
r=random.Random(3012303)
# wheel C4 with one spoke color i at rim vertex i. Require color assigned to each of four rim edges
# since total eight edges and max matching2, exactly one rim edge per color.
P=[p for p in permutations(range(4)) if all(p[i] not in [i,(i+1)%4] for i in range(4))]
assert len(P)==2
assert all(x!=y for x,y in zip(*P))
print('two projected assignments',P)
tests=0;edges=0
for n in range(4,1001,2):
    for _ in range(10):
        # random odd segment lengths summing n
        k=(n-4)//2; cuts=sorted([0,k]+[r.randrange(k+1) for _ in range(3)])
        lens=[2*(cuts[i+1]-cuts[i])+1 for i in range(4)]
        assert sum(lens)==n
        t=0;roots=[0]
        for l in lens[:-1]:t+=l;roots.append(t)
        for p in P:
            rim=[]
            for l,c in zip(lens,p):
                rim += [({c} if j%2==0 else set(range(4))-{c}) for j in range(l)]
            for i in range(n):
                assert not rim[i-1]&rim[i]
                if i in roots:
                    assert roots.index(i) not in rim[i-1]|rim[i]
                else: assert rim[i-1]|rim[i]==set(range(4))
                edges+=len(rim[i])
            q=[];t=0
            for l in lens:
                assert len(rim[t])==1 and rim[t]==rim[t+l-1]
                for j in range(t,t+l-1):assert rim[j+1]==set(range(4))-rim[j]
                q.append(next(iter(rim[t])));t+=l
            assert tuple(q)==p
            tests+=1
print('lift checks',tests,'total rim copy checks',edges)
