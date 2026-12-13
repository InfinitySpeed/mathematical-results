"""2×2 Schur tests on all locally eligible directed edges at 200 sample roots."""
from pathlib import Path
import numpy as np
from exact_diag import items
for p in sorted(Path('../inputs').glob('*.npz')):
 Z=np.load(p);H,S=Z['H'],Z['supports'];D,n,g,s,o,Y,U,v=items(H,S,3)
 B=np.zeros((len(S),36),dtype=np.int16);B[np.arange(len(S))[:,None],S]=1
 d=2-B@(H+np.eye(36,dtype=np.int16)); supp=(B.astype(np.uint64)@(1<<np.arange(36,dtype=np.uint64)))
 cap=(d.astype(bool).astype(np.uint64)@(1<<np.arange(36,dtype=np.uint64)))
 roots=before=after=dead=0
 for i in range(200):
  if v[i]<0:continue
  # Testing each endpoint independently is not enough: two columns sharing
  # an edge of K must satisfy the 2-by-2 principal minor too.
  M=((supp&~cap[i])==0)&((supp[i]&~cap)==0)&((B@B[i])<=1)&(v>=0)
  ids=np.flatnonzero(M)
  z=(U[ids]@Y[i]).astype(object)
  t=int(v[i]); r=n*(s+o)-z
  acc=ids[r*r<=t*v[ids].astype(object)]
  before+=len(ids);after+=len(acc);roots+=1
  if len(acc)<8 or np.any(B[acc].sum(axis=0)<d[i]):dead+=1
 print(p.stem,'roots',roots,'eligible',before,'after',after,'pruned',before-after,'dead',dead,flush=True)
