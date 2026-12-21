from fractions import Fraction as F
import sys
n=int(sys.argv[1]) if len(sys.argv)>1 else 128
Q=10**14
def atan(q):
 a=sum((F((-1)**i,(2*i+1)*q**(2*i+1)) for i in range(50)),F(0))
 return a,a+F(1,101*q**101)
al,ah=atan(5); bl,bh=atan(239)
lo=16*al-4*bh; hi=16*ah-4*bl
x=int(lo*10**25)
assert F(x,10**25)<=lo<=hi<=F(x+1,10**25)
def series(v,kind):
 term=F(1) if kind==0 else v
 s=term
 for k in range(1,32):
  term=-term*v*v/((2*k+kind)*(2*k+kind-1))
  s+=term
 t=abs(term*v*v/((64+kind)*(63+kind)))
 return s-t,s+t
for j in range(n):
 t=F(j*x,n*10**25)
 row=[]
 for kind in (0,1):
  a,b=series(t,kind); a-=F(1,10**25);b+=F(1,10**25)
  m=(a*Q).__floor__()
  assert a*Q>=m and b*Q<m+2
  row.append(m)
 print(*row)
