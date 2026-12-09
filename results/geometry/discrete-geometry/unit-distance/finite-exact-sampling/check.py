"""Finite unit-distance bounds; all comparisons are exact integer arithmetic."""
from math import comb
from crossing import root,wedges,witness
from old import possibility
def solve(nmax):
 # Public u(24)=68; 25..28 follow published deletion and the earlier
 # low-degree block arguments archived alongside this note.
 u={24:68,25:73,26:79,27:84,28:89}
 for n in range(29,nmax+1):
  start=n*u[n-1]//(n-2)
  # If min degree <=2, deletion alone gives m <= u[n-1]+2.
  m=root(n,start,lambda m:m<=u[n-1]+2 or witness(n,m,True))
  # Remaining block tests are not assumed monotone in m.
  while not possibility(n,m,u)[0]:
   m-=1
  u[n]=m
 return u
if __name__=='__main__':
 U=solve(501)
 for n in (30,32,35,40,50,51,60,75,90,100,150,200,300,400,500):
  prop12=root(n,comb(n,2),lambda m: 4*m-12*n+24+wedges(n,m)<=n*(n-1))
  direct=root(n,prop12,lambda m:witness(n,m,False))
  sample=root(n,direct,lambda m:witness(n,m,True))
  assert U[n-1]+2<=sample
  print(n,prop12,direct,sample,U[n])
