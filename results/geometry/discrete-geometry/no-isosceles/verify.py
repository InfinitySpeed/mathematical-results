from itertools import combinations
from pathlib import Path
import json
pts=list(map(tuple,json.loads(Path('grid22.json').read_text())))
assert len(pts)==len(set(pts))==38 and all(0<=x<22 and 0<=y<22 for x,y in pts)
def d(a,b):return sum((x-y)**2 for x,y in zip(a,b))
for a,b,c in combinations(pts,3):
    assert len({d(a,b),d(a,c),d(b,c)})==3
print('38 valid points; all 8,436 unordered triples are scalene in squared distances, including collinear triples.')
