from pathlib import Path
from collections import defaultdict, Counter
import hashlib,sys
D=Path(__file__).absolute().parent
def read(p=D/'supportcase30.mps'):
 v=defaultdict(dict); rhs={}; rows={}; us={}; section=o=None
 for line in p.read_text().splitlines():
  if line.startswith('*'):continue
  t=line.split()
  if not t:continue
  a,*b=t
  if not line[0].isspace():section=a;continue
  if a.startswith('MARK'):continue
  if section=='COLUMNS':
   for k,i in zip(b[0::2],b[1::2]):
    assert a not in v[k];v[k][a]=int(i)
  elif section=='RHS':
   for k,i in zip(b[0::2],b[1::2]):
    assert k not in rhs;rhs[k]=int(i)
  elif section=='ROWS':rows[b[0]]=a
  elif section=='BOUNDS':
   assert a=='UP' and len(b)==3
   us[b[1]]=int(b[2])
 assert set(us)=={f'x{i}'for i in range(1,1025)} and set(us.values())=={1}
 assert rows.pop('obj')=='N';assert not v.get('obj')
 cs={i:{x for x,c in v[f'c{i+1}'].items()}for i in range(1024)}
 assert len(rows)==len(rhs)==1028
 assert all(rows[f'c{i+1}']=='L' and rhs[f'c{i+1}']==-1 and set(v[f'c{i+1}'].values())=={-1} for i in range(1024))
 cols=defaultdict(set)
 for i,c in cs.items():
  for x in c:cols[x].add(i)
 center={}
 for y in range(1024):
  s={y}|{y^(1<<j)for j in range(10)}
  cand=[x for x in cs[y] if cols[x]==s]
  assert len(cand)==1
  center[y]=cand.pop()
 assert len(set(center.values()))==1024
 quotas={}
 for q in range(1024,1028):
  key=f'c{q+1}'
  assert rows[key]=='E' and set(v[key].values())=={1}
  slab={y>>8 for y,x in center.items() if x in v[key]}
  assert len(slab)==1 and len(v[key])==256
  quotas[slab.pop()]=rhs[key]
 assert sorted(quotas.values())==[24,30,30,30]
 return center,cs,quotas
if __name__=='__main__':
 center,cs,quotas=read()
 print('MPS digest',hashlib.sha256((D/'supportcase30.mps').read_bytes()).hexdigest(),'quotas',quotas)
 if len(sys.argv)>1:
  w={int(x)for x in Path(sys.argv[1]).read_text().split()}
  assert len(w)==114 and Counter(x>>8 for x in w)==quotas
  selected={center[i]for i in w}
  uncovered=sorted(i for i,s in cs.items() if not (s&selected))
  print('verified',1024-len(uncovered),'/1024, uncovered',uncovered)
