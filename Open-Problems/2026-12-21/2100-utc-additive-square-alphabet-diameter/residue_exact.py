from math import gcd
from itertools import product
U=(-749,-16986,16990); V=(14419,4753,-4734); h=(11,-23,-11)
w=(-341746,241433044,241361137)
P=(161165,-106535,383920); Q=(577616,178651,204073)
# P and Q computed independently from the area determinants.
def cross(a,b):return tuple(a[(i+1)%3]*b[(i+2)%3]-a[(i+2)%3]*b[(i+1)%3] for i in range(3))
assert cross(h,V)==P and cross(U,h)==Q and cross(U,V)==w
D=241774790
def spread(w):return max(0,*w)-min(0,*w)
# Two different exact scans of the proved box; the second does not use a
# width/cap filter and calculates a 3D cross product directly.
l=[];r=[]; non=[]
for i in range(-1739,1740):
 for j in range(-904,905):
  K=tuple(a+i*b+j*c for a,b,c in zip(w,P,Q))
  if spread(K)<=D:
   if len(set((0,*K)))==4:
    if gcd(*K)==1:l.append((i,j,K))
    else:non.append((i,j,gcd(*K),K))
for i in range(-1739,1740):
 for j in range(-904,905):
  # Pairwise distance equivalently bounds all six differences.
  T=(0,)+cross(tuple(a+i*b for a,b in zip(U,h)),tuple(a+j*b for a,b in zip(V,h)))
  if all(0<abs(a-b)<=D for k,a in enumerate(T) for b in T[:k]) and gcd(*T)==1:r.append((i,j,T[1:]))
assert l==r==[(0,0,w)]
print('primitive box checks',3479*1809,'nonprimitive spread-at-most-D',non,'primitive survivors',r)
# An explicitly certified strictly nonaffine primitive normal from the
# residue-0 family, by direct integer checks.
for j in range(33,3300,33):
 K=tuple(a+j*c for a,c in zip(w,Q))
 if gcd(*K)==1 and len(set((0,*K)))==4:
  print('nonaffine example',j,tuple(a-min(0,*K) for a in (0,*K)),spread(K))
  break
