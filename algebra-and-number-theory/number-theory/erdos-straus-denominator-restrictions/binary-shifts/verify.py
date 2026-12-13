from math import isqrt
from fractions import Fraction
N=10**7
pr=bytearray(b'\1')*(N+1)
pr[:2]=bytes(2)
for i in range(2,isqrt(N)+1):
 if pr[i]: pr[i*i::i]=bytes((N-i*i)//i+1)
trial=[i for i in range(2,isqrt(N)+1) if pr[i]]
def divs(x):
 values=[1]
 for q in trial:
  if q*q>x: break
  if x%q: continue
  v=list(values); k=0
  while x%q==0: k+=1; x//=q
  for e in range(1,2*k+1): values.extend(a*q**e for a in v)
 if x>1:
  v=list(values)
  values.extend(a*x for a in v); values.extend(a*x*x for a in v)
 return values
def evaluate(p,c):
 x=(p+c)//4;n=x*x
 flags=[False,False]
 for a in divs(x):
  if not flags[0] and (4*a+1)%c==0:
   d=n//a;y=(d+p*x)//c;z=(p*p*n//d+p*x)//c
   assert c*y==d+p*x and c*z==p*p*n//d+p*x and y%p and z%p==0
   assert Fraction(4,p)==sum(Fraction(1,q) for q in (x,y,z))
   flags[0]=True
  if not flags[1] and (a+x)%c==0:
   y=(a+x)//c;z=(n//a+x)//c
   assert c*y==a+x and c*z==n//a+x
   assert Fraction(4,p)==sum(Fraction(1,q) for q in (x,p*y,p*z))
   flags[1]=True
  if all(flags): break
 return flags[0]+2*flags[1]
def shifts(p):
 b=4
 while (p-1)%b==0:
  yield b-1
  b*=2
assert list(map(lambda c:evaluate(1129,c),shifts(1129)))==[0,0]
assert list(map(lambda c:evaluate(53089,c),shifts(53089)))==[0,0,0,3]
assert evaluate(51361,31)==1 and evaluate(43201,63)==1 and evaluate(306049,127)==2
assert Fraction(4,1129)==sum(Fraction(1,q) for q in (308,3388,956263))
ladder=[0]*4; terminal=[0]*4
for p in range(1009,N+1,24):
 if not pr[p] or p%840 not in (1,121,169,289,361,529): continue
 any_result=0
 for c in shifts(p):
  last=evaluate(p,c)
  any_result|=last
 ladder[any_result]+=1
 terminal[last]+=1
assert ladder==[5029,34,0,15450] and terminal==[12675,200,17,7621],(ladder,terminal)
print(ladder,terminal)
