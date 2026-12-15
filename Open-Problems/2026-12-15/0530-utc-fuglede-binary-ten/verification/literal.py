import itertools as I, json
from pathlib import Path
p=Path(__file__).parent
d=json.loads((p/'colle.json').read_text())
s=json.loads((p/'slice-spectra.json').read_text())
f=json.loads((p/'fold-witnesses.json').read_text())
B,C=d['B'],d['C']
assert {z for z in range(1,256) if all((x^z) not in B for x in B)}=={r['z'] for r in f}
for r in f:
    z=r['z']; h=z.bit_length()-1
    def proj(x):
        if (x>>h)&1: x^=z
        return (x&((1<<h)-1))|((x>>(h+1))<<h)
    b=r['B']; W=r['W']
    assert sorted(proj(x) for x in B)==sorted(b) and len(set(b))==16
    assert len(set(W))==8 and all(0<=w<128 for w in W)
    assert all(sum(1-2*((a&(u^v)).bit_count()%2) for a in b)!=0 for u,v in I.combinations(W,2))
assert [tuple(r['ix']) for r in s]==list(I.combinations(range(8),4))
n=0
for r in s:
    E=[x+256*i for i,j in enumerate(r['ix']) for x in C[j]]
    assert sorted(x^b for x in E for b in B)==list(range(1024))
    S=[v+256*j for j in range(4) for v in r['v']]
    assert len(set(S))==64 and all(0<=u<1024 for u in S)
    for u,v in I.combinations(S,2):
        assert sum(1-2*((x&(u^v)).bit_count()%2) for x in E)==0
        n+=1
print(f'{n} literal distinct character pairs in {len(s)} slices; {len(f)} projected partner cliques')
