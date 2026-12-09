from itertools import product
from pathlib import Path
import sys
W=Path(sys.argv[1] if len(sys.argv)>1 else 'blocker74.txt').read_text().split()
assert len(set(W))==len(W)
assert all(len(w)==4 and set(w)<=set('0123') for w in W)
S=set(W); n=0
for row in product('0123*',repeat=4):
    p=''.join(row)
    if '*' not in p: continue
    n+=1
    assert any(p.replace('*',t) in S for t in '0123'), p
assert n==369
print(f'Verified every line has a blocker: {len(S)} blockers, {256-len(S)} line-free points.')
