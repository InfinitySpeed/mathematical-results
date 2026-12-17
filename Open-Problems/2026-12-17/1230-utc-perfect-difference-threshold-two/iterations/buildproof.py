from native import *
from verify import check
from pathlib import Path
import json
good={}
for name in ['fast.jsonl','more.jsonl','narrow.jsonl']:
 p=Path(name)
 if not p.exists():continue
 for l in p.read_text().splitlines():
  z=json.loads(l)
  if z.get('m') and z['status']=='found':good[z['m']]=[[k for _,k in b] for b in z['blocks']]
P={}
for name in ['pdm.json','pdm-transfer.json']:
 if Path(name).exists():P.update(json.loads(Path(name).read_text()))
out={}
for c in (1,3):
 d={}
 for m in ([1,4,5,6,7,8] if c==1 else [5,6,7,8,9,10,11,12]):
  z=execute([(0,j) for j in range(c,c+6*m)],None,[3,7,11,17],450000)
  if z['blocks'] is not None:
   d[m]=[[k for _,k in b] for b in z['blocks']];check(c,d[m])
 out[f'inner{c}']=d
Path('certificates.json').write_text(json.dumps({'seeds':good,'pdm':P,**out},sort_keys=True,indent=1)+'\n')
