from pathlib import Path
import numpy as np
for path in sorted(Path('../inputs').glob('*.npz')):
 z=np.load(path);H=z['H'];S=z['supports'];out=Path(path.stem+'.txt')
 with out.open('w') as f:
  print(len(H),file=f);np.savetxt(f,H,fmt='%d')
  print(len(S),file=f);np.savetxt(f,S,fmt='%d')
