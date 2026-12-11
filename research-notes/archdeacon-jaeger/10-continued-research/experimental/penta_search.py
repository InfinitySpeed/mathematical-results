from disk_search import trial,wf,down
from collections import Counter
import random,json
def pairpar(N,u,v):
 C=set(N)- (set(range(5))-{u,v});P=set()
 def rec(path):
    j=path[-1]
    if j==v:
        P.add((len(path)-1)%2);return
    for t in (N[j]&C)-set(path):
        if not (N[t]&set(path[:-1])):rec(path+[t])
 rec([u]);return tuple(sorted(P))
def main():
 r=random.Random(938907)
 ans={}
 for want in range(6,19):
    F=[(i,(i+1)%5,5) for i in range(5)]
    while max(sum(F,()))+1<want:
      q=r.randrange(len(F));a,b,c=F.pop(q)
      w=1+max(max(a,b,c),max(sum(F,())))
      F.extend([(a,b,w),(b,c,w),(c,a,w)])
    masks=Counter();seen=set()
    for _ in range(3000):
      F=trial(F,r);E=wf(F)
      key=tuple(sorted(E))
      if down(F):continue
      if key in seen:continue
      seen.add(key)
      if any(a<5 and b<5 and (b-a)%5 not in (1,4) for a,b in E):continue
      N={}
      for a,b in E:
        N.setdefault(a,set()).add(b);N.setdefault(b,set()).add(a)
      if any(all(j in N[i] for j in range(5)) for i in N if i>=5):continue
      M=tuple(pairpar(N,j,(j+2)%5) for j in range(5))
      masks[M]+=1
      if all(x==(p,) for x in M for p in (M[0][0],)):
         if M not in ans:
           ans[M]=F
           print('exception',want,M,F,flush=True)
    print(want,sum(masks.values()),len(masks),flush=True)
 if ans:json.dump(list(ans.items()),open('penta-exception.json','w'))
if __name__=='__main__':main()
