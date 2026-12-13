from pathlib import Path
import numpy as np
from exact_diag import C
for p in sorted(Path('../inputs').glob('*.npz')):
 Z=np.load(p); H,S=Z['H'],Z['supports'];s=S[np.load(p.stem+'.allowed.npy')]
 T=12*np.eye(36,dtype=np.int64)-H-H@H+2-C@C.T
 hits=np.zeros_like(T)
 for i in range(6):
  for j in range(i+1,6):
   np.add.at(hits,(s[:,i],s[:,j]),1)
 u,v=np.triu_indices(36,1)
 counts=hits[u,v];demand=T[u,v];q=(demand>0)
 print(p.stem,'retained',len(s),'uncovered',sum((counts<demand)&q),'min_available',counts[q].min(),flush=True)
