"""Replays rigorous q45 root caps at 170 minima using paper 247."""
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

P.M=170
m=170
K,p=31150961018190238869556,49373105075258054570781
lo,hi=P.lambda_interval(K,p)
root=((m*P.LOG_UNIT)//lo+1).bit_length()
for expected in (89,83,82):
 assert root==expected
 fl=P.floors(grid,K,p,root)
 cap=P.root_cap(fl,lo)
 print(root,cap,fl.count(None),fl[:10],flush=True)
 root=cap.bit_length()
assert fl.count(None)==0
assert cap==2878511785547064931873539
assert fl[:9]==[84,100,130,136,140,140,140,141,184]
print("Exact root data validated")
