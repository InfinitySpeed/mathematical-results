"""Replays rigorous root caps for q43 multiples with 169 minima using paper 247."""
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
K0,p0=205632218873398596256,325919355854421968365
F=2**71
for d in range(7,11):
    K,p=d*K0,d*p0
    lo,_=P.lambda_interval(K,p)
    assert lo>0
    root=((m*P.LOG_UNIT)//lo+1).bit_length()
    assert root==78
    while True:
        fl=P.floors(grid,K,p,root)
        cap=P.root_cap(fl,lo)
        print(d,root,fl.count(None),cap)
        if cap<F:break
        assert cap<2**72 and root>72
        root=72
print('All four q43 multiples excluded')
