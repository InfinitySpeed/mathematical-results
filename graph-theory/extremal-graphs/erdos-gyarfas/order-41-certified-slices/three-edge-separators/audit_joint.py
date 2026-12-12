"""Audit the fixed-shore solver's graph and symmetry clauses."""
import os,sys,json
from pathlib import Path
sys.path.insert(0,str(Path(os.environ["EG_GLOBAL_CODE"])))
from audit_checkpoint import valid_clauses
from audit_symmetry import clauses
p=Path(sys.argv[1])
V,C=valid_clauses(p,41)
S,t=clauses(p/'sym.json',41,[1]*11+[30])
print(json.dumps(dict(graph=sum(C.values()),graph_unique=len(V),
                      sym=t,sym_unique=len(S),by_type=dict(C)),sort_keys=True))
if '--emit' in sys.argv:
 with (p/'global.cnf').open() as a,(p/'all-audited.cnf').open('w') as b:
  w=a.readline().split();U=V|S
  print(*w[:3],int(w[3])+len(U),file=b)
  for line in a:b.write(line)
  for row in sorted(U):print(*row,0,file=b)
