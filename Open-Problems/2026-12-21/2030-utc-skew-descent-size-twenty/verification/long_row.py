from math import comb,factorial
from scan import coeff,check
from validate import tableaux
def formula(a,L,b):
 F=[factorial(i) for i in range(a+L+b+1)]
 M=[]
 for r in range(min(a,b)+1):
  M.append(sum(F[x+y+r+L-2]//(F[x]*F[y]*F[r]*F[L-2])
               for x in range(a-r+1) for y in range(b-r+1)))
 W=[0]*(a+L+b)
 for r,v in enumerate(M):
  for j in range(r+1):W[a+b-j]+=(-1)**(r-j)*comb(r,j)*v
 return W
def diagram(a,L,b):
 return (L,)*(a+1)+(1,)*b,(L-1,)*a+(0,)*(b+1)
if __name__=='__main__':
 tests=roots=0
 for n in range(2,31):
  for L in range(2,n+1):
   for a in range(n-L+1):
    b=n-L-a;W=formula(a,L,b)
    if n<=20:
     lm=diagram(a,L,b)
     assert W==coeff(*lm);tests+=1
     if n<=10:assert W==tableaux(*lm)
    roots+=1
    if not check(W):print('FAIL',a,L,b,W,flush=True)
 assert tests==1330 and roots==4495
 print('formula',tests,'root checks',roots,flush=True)
