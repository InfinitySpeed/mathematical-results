from random import Random
import json,itertools
from pathlib import Path
G6=[
'W??G?C??KCCBa?OCgO@O@C??O?IG??G?K`??CO?K@???C@@',
'WK?Y?CAGK?G`?G??_?O_@????@WOO@O?C@O??OOK??O??D@',
'W?GG?C??CO?FW?P?q??g@?_@A?GA??a?E?_??GAH?_??A?P',
'W?O@??O@COO@O_O?c?@?`c??P?GGG?W?C@@??o?G@@??E?@']
def unpack(s):
 n=ord(s[0])-63
 B=[(ord(c)-63)>>j&1 for c in s[1:] for j in range(5,-1,-1)]
 return [e for e,b in zip([(i,j) for j in range(n) for i in range(j)],B) if b]
def adj(n,E):
 A=[0]*n
 for u,v in E:A[u]|=1<<v;A[v]|=1<<u
 return A
def find(A,m,roots=None):
 n=len(A)
 if roots is None:roots=range(n-m+1);global_roots=True
 else:global_roots=False
 for s in roots:
  def dfs(u,free,d):
   if d==m:return [u] if A[u]>>s&1 else None
   cand=A[u]&free
   while cand:
    q=cand&-cand;cand^=q
    w=dfs(q.bit_length()-1,free^q,d+1)
    if w:return [u]+w
  alive=((1<<n)-1)^((1<<(s+1))-1 if global_roots else (1<<s))
  z=dfs(s,alive,1)
  if z:return z
 return None
