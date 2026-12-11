from reduce import lift
from fourpole import R,inverse
from search import graph,verify
import json
from pathlib import Path
for f in sorted(Path('out').glob('*.reduction.json')):
 name=f.name.removesuffix('.reduction.json')
 d=json.loads(f.read_text());w=json.load(open(f'out/{name}-reduced.witness.json'))
 U=d['vertices'];x={(U[a],U[b]):R[tuple(c)] for (a,b),c in zip(w['edges'],w['colors'],strict=True)}
 for I,O,j,k in d['steps'][::-1]:lift(x,I,O,j,k)
 n,E=graph(f'data/{name}.json');assert sorted(x)==E
 C=[inverse[x[e]] for e in E];verify(n,E,C,5)
 json.dump({'source':name,'n':n,'edges':E,'colors':C},open(f'out/{name}-lifted.witness.json','w'))
 print(name,'lifted and verified',len(d['steps']),'expansions')
