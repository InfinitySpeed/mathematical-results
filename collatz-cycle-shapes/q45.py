from fractions import Fraction as Q

def logi(n,P=200):
 z=Q(n-1,n+1);p=z;S=Q(0)
 for j in range(P):
  S+=2*p/(2*j+1);p*=z*z
 return S,S+2*p/((2*P+1)*(1-z*z))
a,b=logi(2);c,d=logi(3)
K,P=31150961018190238869556,49373105075258054570781
Dlo,Dhi=P*a-K*d,P*b-K*c
assert 0<Dlo<Dhi<1
U=2505634374454258582968792
L0=(1-Q(2,3)**1000)*(1-Dhi)/Dhi
L=L0.numerator//L0.denominator+1
assert L==2505629421834653605942532
rows=[]
for k in range(1,(U+1).bit_length()):
 top=(U+1)*(1-Q(2,3)**k)
 hi=min(U,(top.numerator-1)//top.denominator)
 if L>hi:continue
 for ell in range(1,2*(U+1).bit_length()):
  a,b,C=3**k,2**(k+ell),3**k-2**k
  lo=max(L,-(-(b*2**100-C)//a))
  if lo>hi:continue
  r=((b-C)*pow(a,-1,2*b))%(2*b)
  start=lo+(r-lo)%(2*b);stop=hi-(hi-r)%(2*b)
  if start<=stop:rows.append((start,stop,2*b))
assert len(rows)==154 and sum((v-u)//b+1 for u,v,b in rows)==70606059
for r in rows: print(*r)
