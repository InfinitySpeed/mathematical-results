from transport5_full import *
T=any_spec(next(t for nm,t,n in caps() if nm=='k5 free'),5)
P=[(p,{can(tuple(s[j] for j in p)) for s in T}) for p in permutations(range(5))]
U={}
for name,Qa in L.items():
 v=next((p for p,S in P if S<=Qa),None)
 U[name]=v
print('tree subsets',sum(x is not None for x in U.values()),len(U))
for key,val in U.items():
 if key.startswith("open") or key=="wheel":print(key,val)
