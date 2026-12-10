"""Checks the eight q41 windows using the independent chain implementation from 247."""
import json,sys
from fractions import Fraction as Q
from pathlib import Path
src=Path(sys.argv[1]).resolve()
sys.path.insert(0,str(src/'indep'))
import paper206 as P
P.M=169
d=src/'supplement'/'chain'
raw=json.loads((d/'T_V_tables.json').read_text())
rows={int(r):{int(n):x['B'] for n,x in v.items()} for r,v in raw.items()}
for rr,vals in json.loads((d/'T_V_cycle_only_rows.json').read_text())['rows'].items():
    r=int(rr)
    if r>7: continue
    for nn,b in vals.items():
        n=int(nn)
        rows.setdefault(r,{})[n]=min(b,rows.get(r,{}).get(n,b))
grid=P.Grid({r:v for r,v in rows.items() if r<=7})
m=169
K,period=77692117359936589403,123139092617126647266
lam=Q(P.lambda_interval(K,period)[0],P.LOG_UNIT)
F=2**71
def arc_marks(marks):
    window=sorted(marks)
    return sum(grid.arc((j-i)%m or m,b,c,period)
               for (i,b),(j,c) in zip(window,window[1:]+window[:1]))<K*P.CHAIN_UNIT
def floor(j,marks):
    # Every j considered here is outside the exact 2**80 cluster.
    if not arc_marks(marks+[(j,80)]): return 80
    lo,hi=80,4096
    while lo+1<hi:
        b=(lo+hi)//2
        if arc_marks(marks+[(j,b)]): lo=b
        else: hi=b
    assert arc_marks(marks+[(j,lo)])
    return lo
vals=[]
for i in range(8):
    S={k%m for k in range(-i,9-i)}
    u=8-i
    small=[(j,72) for j in S-{u}]
    # Derive the >= 2**75 floor, not the unsuccessful >= 2**76 one.
    assert arc_marks(small+[(u,75)])
    marks=small+[(u,80)] # exact cluster and prior second-level split
    outside=[floor(j,marks) for j in range(1,m) if j not in S]
    w=8*Q(1,F)+Q(1,2**75)+sum(Q(1,2**b) for b in outside)
    assert w>lam>=w-Q(1,32*F)
    vals.append(w*F)
    print(i,u,float(w*F),float((w-Q(1,32*F))*F),float(lam*F))
print('All eight exact inequality comparisons passed.')
