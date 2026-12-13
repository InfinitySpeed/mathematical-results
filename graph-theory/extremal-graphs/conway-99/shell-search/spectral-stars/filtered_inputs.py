from pathlib import Path
import numpy as np
dest=Path('inputs');dest.mkdir(exist_ok=True)
for path in sorted(Path('../inputs').glob('*.npz')):
    src=np.load(path)
    np.savez(dest/path.name,H=src['H'],supports=src['supports'][np.load(path.stem+'.allowed.npy')])
