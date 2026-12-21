from itertools import combinations
def decode(g):
 n=ord(g[0])-63
 return n, {(i,j) for k,(i,j) in enumerate((i,j) for j in range(1,n) for i in range(j)) if (ord(g[1+k//6])-63)>>(5-k%6)&1}
def audit(n,E):
 A=[set() for _ in range(n)]
 for a,b in E:A[a].add(b);A[b].add(a)
 def walk(x,remaining,seen):
  if not remaining:
   yield x;return
  for y in A[x]-seen: yield from walk(y,remaining-1,seen|{y})
 for i in range(n):
  T=set(walk(i,5,{i}))
  if T&A[i] or len(T|A[i]|{i})!=n:return False
 return True
def ear(n,E,x,y,k):
 E=set(E)
 for i in range(k):
  a,b,c=range(n+3*i,n+3*i+3)
  E|={(x,a),(a,b),(b,c),(y,c)}
 return n+3*k,E
def clique_tree(blocks):
 E={tuple(sorted(e)) for B in blocks for e in combinations(B,2)}
 return 1+max(max(B) for B in blocks),E
def sharp(k):
 blocks=[(0,1,2)];i=3
 for r in range(k):
  blocks.append((0,i,i+1,i+2))
  for j in range(3):blocks.append((i+j,i+3+2*j,i+4+2*j))
  i+=9
 return clique_tree(blocks)
if __name__=='__main__':
 for m in (8,9,10,11,12,13,14,15,16):
  try: rows=[l.split() for l in open(f'n{m}.log') if l.startswith('first ')]
  except FileNotFoundError:continue
  for _,n,e,g in rows:
   n,E=decode(g)
   assert audit(n,E) and len(E)==int(e)
   one=[];two=[]
   for x,y in combinations(range(n),2):
    if audit(*ear(n,E,x,y,1)):
     one.append((x,y))
     if audit(*ear(n,E,x,y,2)):two.append((x,y))
   for x,y in two:assert audit(*ear(n,E,x,y,7))
   print(n,e,g,'one',one,'two',two,flush=True)
 for k in range(1,9):
  n,E=sharp(k);assert audit(n,E) and 3*len(E)==5*(n-1)-1
 print('sharp verified 8 sizes')
