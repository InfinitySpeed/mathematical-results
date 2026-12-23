from pathlib import Path
from itertools import combinations
from collections import Counter
import hashlib
data=Path(__file__).with_name('A5-11-9-size27.txt').read_bytes()
W=data.decode().splitlines()
assert hashlib.sha256(data).hexdigest()=='6233ea9059de548aeffa454b71ea0b25daa2fd07b8db0a1f37628b14f87b5dd5'
assert len(W)==len(set(W))==27 and all(len(w)==11 and all(c in '01234' for c in w) for w in W)
h=Counter(sum(x!=y for x,y in zip(a,b)) for a,b in combinations(W,2))
assert h=={9:310,10:40,11:1}
print('27 words, minimum Hamming distance 9; all 351 pairs verified:',dict(h))
