"""Turn a graph-solver tape into a pure CNF and check an LRAT proof."""
from pathlib import Path
import subprocess as S

p=Path(__file__).resolve().parents[1]
d=p/'trials'/'h1-degree14-t4-last'
base=d/'survivor.cnf'
poly=d/'survivor-augmented.cnf'
lines=base.read_text().splitlines()
a,b,n,total=lines[0].split()
assert (a,b)==('p','cnf') and len(lines)-1==int(total)
def var(u,v):
 u,v=sorted((u,v))
 assert 0<=u<v<41
 return u*(81-u)//2+v-u
cuts=set()
for line in (d/'survivor.cycles').read_text().splitlines():
 v=list(map(int,line.split()))
 assert len(v) in (4,8,16,32) and len(v)==len(set(v)) and all(0<=x<41 for x in v)
 row=tuple(sorted(-var(u,w) for u,w in zip(v,v[1:]+v[:1])))
 assert len(set(row))==len(v)
 cuts.add(row)
with poly.open('w') as f:
 f.write(f'p cnf {n} {int(total)+len(cuts)}\n')
 for row in lines[1:]:f.write(row+'\n')
 for row in sorted(cuts):f.write(' '.join(map(str,row))+' 0\n')
proof=d/'survivor.lrat'
S.run(['python3',str(p/'trials/audit_eg41_augmented_2111.py'),str(base),str(poly)],check=True)
with (d/'cadical.log').open('w') as f:
 r=S.run([str(p/'cert-deps/plain-cadical'),'--lrat',str(poly),str(proof)],stdout=f,stderr=S.STDOUT,timeout=35)
assert r.returncode==20
with (d/'lrat.check').open('w') as f:
 r=S.run([str(p/'trials/lrat-trim'),str(poly),str(proof)],stdout=f,stderr=S.STDOUT,timeout=40)
assert r.returncode==20 and 's VERIFIED' in (d/'lrat.check').read_text()
print('LRAT verified against the augmented CNF;',len(cuts),'literal cycle clauses')
