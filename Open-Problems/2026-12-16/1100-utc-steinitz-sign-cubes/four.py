import sys, json, time
from itertools import product
from pathlib import Path
import Py4ti2int64 as q
d=int(sys.argv[1]); z=int(sys.argv[2])
V=[v for v in product((-1,0,1) if z else (-1,1), repeat=d) if any(v)]
A=list(map(list,zip(*V)))
t=time.monotonic();ans=q.hilbert(mat=A,sign=[1]*len(V));Z=dict(zip(ans[::2],ans[1::2]))["zhom"];Y=json.loads(Path(f'hilbert-{d}-{z}.json').read_text())
assert len(Z)==len(Y) and {tuple(x) for x in Z}=={tuple(x) for x in Y}
print('independent agreement',d,z,len(Z),time.monotonic()-t,flush=True)

