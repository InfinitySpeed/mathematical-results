"""Replay the remaining zero-red packing and rounding certificates."""
from pathlib import Path
from itertools import product
from runpy import run_path
import json

P=Path(__file__).resolve().parent
def read(n):
    return json.loads((P/n).read_text())

def cases():
    for b,c,k,R,n2 in product(range(97,100),range(2),range(3),range(30,37),range(10)):
        Z=99+n2-3*R
        if not 0<=Z<=11 or 2*n2+Z>(18 if k==2 else 12):
            continue
        if c==0 and n2>3 or c==1 and n2<2:
            continue
        if k==1 and (Z<10 or n2<3):
            continue
        if k==2 and n2<6:
            continue
        yield b,c,k,R,n2

def geometrically_excluded(case):
    b,c,k,R,n2=case
    Z=99+n2-3*R
    for u,v,w in product(range(10),repeat=3):
        if u+2*v+3*w!=n2 or (c==0)!=(u+v+w<=1):
            continue
        if (k==2)!=(w>=2) or k==1 and w!=1:
            continue
        if u and Z<4 or v and Z<2:
            continue
        if Z<=5 and 4*u+2*v>Z:
            continue
        if 6<=Z<=7 and u>1:
            continue
        if 6<=Z<=7 and u==0 and 2*v>Z:
            continue
        S=max(0,99-b-n2+2*v+3*w*(k==0))
        need=0 if S==0 else 5 if S==1 else 10 if v==1 else 8
        if need>Z:
            continue
        return False
    return True

def combine(rows,rhs,n,cert,target,den,upper):
    assert isinstance(den,int) and den>0
    assert cert and len({i for i,w in cert})==len(cert)
    sums=[0]*n
    value=0
    for i,w in cert:
        assert type(i) is int and 0<=i<len(rows) and type(w) is int and w>0
        value+=w*rhs[i]
        for j,q in rows[i].items():
            sums[j]+=w*q
    assert all(v>=den*target.get(j,0) for j,v in enumerate(sums))
    assert value<den*(upper+1)

def check_pack(covered,all_cases,model,artifact):
    pack=read(artifact)
    for k,cuts,F in pack:
        k=tuple(k)
        if artifact=="closing-mcr.json":
            assert k[0]>=98
        assert k in all_cases and k not in covered
        n,A,B=model(*k)
        for js,sign,upper,den,C in cuts:
            assert len(set(js))==len(js) and js
            assert type(sign) is int and sign in (-1,1) and type(upper) is int
            assert all(type(j) is int and 0<=j<n for j in js)
            target={j:sign for j in js}
            combine(A,B,n,C,target,den,upper)
            A.append(target)
            B.append(upper)
        combine(A,B,n,F,{},1,-1)
        covered.add(k)
    return len(pack)

if __name__=='__main__':
    all_cases=set(cases())
    assert len(all_cases)==93
    covered={tuple(k) for path in ('joint-count-certificates.json','joint-integer-trees.json') for k,_ in read(path)}
    assert len(covered)==51 and covered<=all_cases
    c={k for k in all_cases-covered if geometrically_excluded(k)}
    assert len(c)==19
    covered|=c
    one=check_pack(covered,all_cases,run_path(str(P/'verify-score-rounding.py'))['system'],'closing-cr.json')
    two=check_pack(covered,all_cases,run_path(str(P/'verify-exact-moment.py'))['system'],'closing-mcr.json')
    assert all(k[3]<=34 and k[0]>=98 for k in all_cases-covered)
    print(one,two,'additional exact score and moment exclusions')
    print('Total excluded:',len(covered),'Remaining:',len(all_cases-covered))
    for k in sorted(all_cases-covered):
        print(*k)
