import sys
n=int(sys.argv[1])
a=0
for ln in sys.stdin:
 ln=ln.strip()
 E=[set() for _ in range(n)]
 k=0
 for j in range(1,n):
  for i in range(j):
   if (ord(ln[1+k//6])-63)>>(5-k%6)&1:E[i].add(j);E[j].add(i)
   k+=1
 R=set(range(n))
 while R:
  z=next((x for x in R if len(E[x]&R)<=2),None)
  if z is None:break
  R.remove(z)
 if R:continue
 D=[x for x in range(n) if len(E[x])==2]
 def path(i,j,k,R):
  if k==0:return i==j
  return any(path(b,j,k-1,R|{b}) for b in E[i]-R)
 if any(path(i,j,k,{i}) for t,i in enumerate(D) for j in D[t+1:] for k in (1,2,3,6,7)):continue
 if any(path(i,j,7,{i}) for i in range(n) for j in E[i]):continue
 a+=1
 if a==1: print('first',ln,D)
print('n',n,'count',a)

