from math import isqrt
from fractions import Fraction
P=78773209
assert P%840 in (1,121,169,289,361,529)
assert all(P%q for q in range(2,isqrt(P)+1))
def literal(n):
 lo=[j for j in range(1,isqrt(n)+1) if n%j==0]
 return sorted(set(lo+[n//j for j in lo]))
def divisors_square(x):
 n=x; d=[1]; q=2
 while q*q<=n:
  if n%q==0:
   e=0
   while n%q==0:n//=q;e+=1
   d=[v*q**i for v in d for i in range(2*e+1)]
  q+=1
 if n>1:d=[v*n**i for v in d for i in range(3)]
 return d
def solution(c):
 x=(P+c)//4;n=x*x
 for d in divisors_square(x):
  if (d+P*x)%c==0:
   a,b=(d+P*x)//c,(P*P*(n//d)+P*x)//c
  elif (d+x)%c==0:
   a,b=P*((d+x)//c),P*((n//d+x)//c)
  else:continue
  assert Fraction(4,P)==sum(Fraction(1,k) for k in (x,a,b))
  return x,a,b
def shifts(A):
 return sorted({(s+e)//A for e in (-1,1) for s in literal(P*A+e) if (s+e)%(4*A)==3*A and (s+e)//A<P})
b=4; binary=[]
while (P-1)%b==0:
 binary.append(b-1);b*=2
assert all(solution(c) is None for c in binary)
print('binary',binary)
for A in range(1,8):
 cs=shifts(A)
 print(A,len(cs),cs)
 assert all(solution(c) is None for c in cs)
assert 31 in shifts(8)
print('A=8 witness',solution(31))
assert solution(31)
assert all(solution(c) is None for c in (3,7,11))
print('first shift 15',solution(15))
assert solution(15)
print('distinct candidates incl binary',len(set(binary).union(*(shifts(a) for a in range(1,8)))))
