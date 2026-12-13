"""Independent readback: python3 check.py. Needs a C++17 compiler; uses only CPUs."""
from itertools import combinations
from pathlib import Path
import json
import subprocess as sp
import tempfile

root=Path(__file__).resolve().parent
c=json.loads((root/'certificate.json').read_text())
U=set(range(2,33))
def collision_periods(w):
    return {h for h in range(2,len(w)//2+1)
            if any(sorted(w[i:i+h])==sorted(w[i+h:i+2*h])
                   for i in range(len(w)-2*h+1))}
def literal(w,forbidden):
    assert set(w)<=set('012') and all(x not in w for x in forbidden)
    return collision_periods(w)
def witnessed(pairs):
    out=[]
    for w,h in pairs:
        assert len(w)==64 and literal(w,['00'])==set(h)
        out.append(frozenset(h))
    return out
for x in c['pilot_single_forbidden']+c['pilot_multiple_forbidden']:
    assert len(x['best'])==x['longest'] and not literal(x['best'],x['forbid'])
for row in c['bounded_other_experiments']['structural.log']:
    f,z=row.split(' | '); zz=z.split(); w=zz[6]
    assert len(w)==int(zz[3]) and not literal(w,f.split())
for cap in (1,2):
    row=c['bounded_other_experiments'][f'capped-{cap}.log'].split()
    w=row[6]
    assert len(w)==int(row[3]) and not literal(w,[])
    assert sum(w[i:i+2]=='00' for i in range(len(w)-1))<=cap
assert all(len({w[i:i+2] for i in range(len(w)-1)})==7
           for w in c['full_word_cases']['01-12']['extremizers'])
E=set(c['mandatory'])
assert set().union(*witnessed(c['singleton_witnesses']))==E
assert all(len(p[1])==1 for p in c['singleton_witnesses'])
small=witnessed(c['additional_witnesses'])
nsmall=0
for S in combinations(sorted(U-E),15-len(E)):
    nsmall+=1
    assert any(set(S).isdisjoint(H) for H in small)
assert nsmall==4845
rest=witnessed(c['classification_witnesses'])
claimed={frozenset(x['key']) for x in c['all_minimum_masks']}
assert len(claimed)==10 and frozenset(c['selected']) in claimed
actual=set()
for S in combinations(sorted(U-E),16-len(E)):
    if all(not set(S).isdisjoint(H) for H in rest):
        actual.add(frozenset(E|set(S)))
assert actual==claimed
print('Lower bound certified:',nsmall,'size-15 masks; exactly',len(claimed),'size-16 masks left.')

def msk(S):return sum(1<<p for p in S)
with tempfile.TemporaryDirectory() as tmp:
    D,B=(Path(tmp)/v for v in ('D','B'))
    for src,dst in [('depth.cpp',D),('breadth.cpp',B)]:
        sp.run(['g++','-std=c++17','-O3',str(root/src),'-o',str(dst)],check=True)
    for name,q in sorted(c['full_word_cases'].items()):
        bad=name.split('-')
        n=q['maximum']; h=(n+1)//2
        # The breadth routine checks until empty with separate count vectors;
        # the depth routine uses independent radix sums with a length limit.
        bl=sp.check_output([B,str(h),*bad],text=True).splitlines()
        dl=sp.check_output([D,str(h),str(n+1),'20000000',str(msk(range(2,h+1))),*bad],text=True).splitlines()
        _,_,dn,dm,dc,cut,_=dl[0].split()
        assert bl[0]==f"COMPLETE {n} {len(q['extremizers'])} {q['nodes']}"
        assert set(bl[1:])==set(q['extremizers'])
        assert (int(dn),int(dm),int(dc),int(cut))==(q['nodes'],n,len(bl)-1,0)
        assert all(len(w)==n and not literal(w,bad) for w in bl[1:])
        if 'minimum_kmax' in q:
            k=q['minimum_kmax']; w=q['preceding_witness']
            assert len(w)==n+1 and min(literal(w,bad))==k
            upper=sp.check_output([B,str(k),*bad],text=True).splitlines()[0].split()
            assert upper[:2]==['COMPLETE',str(n)]
        print(name,n,len(bl)-1,q['nodes'],q.get('minimum_kmax','-'))
    for row in c['all_minimum_masks']:
        K=row['key']; mask=str(msk(K)); n=row['depth']
        bl=sp.check_output([B,'32','mask='+mask,'00'],text=True).splitlines()
        dl=sp.check_output([D,'32','64','6000000',mask,'00'],text=True).splitlines()
        assert bl[0]==f"COMPLETE {n} {row['cnt']} {row['nodes']}"
        assert dl[0].split()[2:6]==list(map(str,[row['nodes'],n,row['cnt'],0]))
    print('All ten upper certificates passed by both engines.')
