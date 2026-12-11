import itertools,json
from collections import Counter
def invert(S):return tuple((b,a) for a,b in S)
def sig(C):return tuple(zip(C,C[1:]+C[:1]))
def colors(n):
  for C in itertools.product(range(5),repeat=n):
    if C[0] or any(C[i]==C[(i+1)%n] for i in range(n)):continue
    D={}
    for c in C:D.setdefault(c,len(D))
    if tuple(D[c] for c in C)!=C:continue
    yield C
def universally_safe(C):
 n=len(C)
 if n==4:return True
 if n==5:return len(set(C))<=4
 masks=[set(C[(i+j)%n] for j in range(5)) for i in range(n)]
 if any(len(s)==5 for s in masks):return False
 for i in range(n):
    a=set(C[(i+j)%n] for j in range(4))
    b=set(C[(i+3+j)%n] for j in range(4))
    if len(a)==4 and a==b:return False
 for i in range(2):
    a,b,c=[set(C[(i+j+k)%n] for k in range(3)) for j in [0,2,4]]
    if len(a)==3 and a==b==c:return False
 return True
def all_solutions(n):
 valid=[C for C in colors(n) if universally_safe(C)]
 S={sig(tuple(p[i] for i in C)):C for C in valid for p in itertools.permutations(range(5))}
 A={};M=0;total=[]
 for p0 in itertools.permutations(range(1,n)):
    p=(0,)+p0
    opts=[(c,S[s]) for c in valid if (s:=tuple(invert(sig(c))[i] for i in p)) in S]
    if opts:
      A[p]=opts[0]
    else:total.append(p)
 print(n,'patterns',len(valid),'labelled',len(S),'permutations',len(A),'+ fail',len(total),total[:20])
 return A,total
if __name__=='__main__':
 for n in range(4,7):all_solutions(n)
