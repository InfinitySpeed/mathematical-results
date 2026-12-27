from pathlib import Path
from itertools import combinations
from collections import Counter
p=Path(__file__).with_name('code.txt')
words=[x.strip() for x in p.read_text().splitlines() if len(x.strip())==30 and set(x.strip())<={'0','1'}]
assert len(words)==len(set(words))==39
assert all(w.count('1')==12 for w in words)
d=Counter(sum(a!=b for a,b in zip(x,y)) for x,y in combinations(words,2))
assert sum(d.values())==741 and min(d)==14
print('Verified A(30,14,12) >= 39; distance distribution:', sorted(d.items()))
