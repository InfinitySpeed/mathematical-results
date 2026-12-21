from experiment import *
from fractions import Fraction
H=(33,-69,-33)
w=cross(U,V);D=max(label(U,V));P=cross(H,V);Q=cross(U,H)
mt=[];nt=[]
for i,j in ((0,1),(0,2),(1,2)):
 det=abs(P[i]*Q[j]-P[j]*Q[i])
 mt.append(Fraction((D+abs(w[i]))*abs(Q[j])+(D+abs(w[j]))*abs(Q[i]),det))
 nt.append(Fraction((D+abs(w[i]))*abs(P[j])+(D+abs(w[j]))*abs(P[i]),det))
mx,nx=int(min(mt)),int(min(nt))
T={(m,n):(-sum(z),*z) for m,n in product((-1,0,1),repeat=2) if (m or n) 
   for z in [plus(U,V,m,n)]}
W=catalogs(set(T.values()))
un={}
for p in W.values():un.update(p)
print('catalog ready',len(un),flush=True)
found,_=fwd({k:0 for k in un})
bad={}
for mn,z in T.items():
 bad[mn]={r for r in range(11)
          if any(v&found.get((k[0],k[1],k[2],(k[3]+r)%11),0) for k,v in W[z].items())}
print('BAD',bad,flush=True)
valid={(a,b) for a,b in product(range(11),repeat=2)
       if all((m*a+n*b)%11 not in bset for (m,n),bset in bad.items())}
assert (0,0) in valid
print('valid residues',sorted(valid),'exact coefficient box',mx,nx,flush=True)
hits=[]
for x,y in product(range(-mx,mx+1),range(-nx,nx+1)):
 if (x%11,y%11) not in valid: continue
 u,v=plus(U,H,1,x),plus(V,H,1,y)
 if targets(u,v) is None:continue
 D1=max(label(u,v))
 if D1<=D: hits.append((D1,x,y,label(u,v),u,v))
print('best',sorted(hits)[:15],flush=True)
