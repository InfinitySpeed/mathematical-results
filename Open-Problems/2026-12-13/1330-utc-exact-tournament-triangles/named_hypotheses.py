import json
from itertools import combinations
from tournament import components

def path(n):return [(i-1,i) for i in range(1,n)]
def cycle(n):return path(n)+[(n-1,0)]
def star(n):return [(0,i) for i in range(1,n)]
def formula(n,E):
    adj=[set() for _ in range(n)]
    for u,v in E:adj[u].add(v);adj[v].add(u)
    answer={0}
    def bip(S):
        side={}
        for u in S:
            if u in side:continue
            Q=[u];side[u]=0
            for v in Q:
                for w in adj[v]&S:
                    if w not in side:side[w]=1-side[v];Q.append(w)
                    elif side[w]==side[v]:return False
        return True
    for C0 in components(n,E):
        C=set(C0);s=len(C)
        if s==1:curr={1}
        elif all(len(adj[u])==2 for u in C):curr=set(range(0,s+1,2))
        else:
            lo=sum(len(adj[u])==1 for u in C)
            if bip(C):
                hi=s;is_cut=False
                for v in C:
                    other=C-{v};w=next(iter(other));Q=[w];seen={w}
                    for u in Q:
                        for z in (adj[u]&other)-seen:
                            Q.append(z);seen.add(z)
                    if len(seen)!=len(other):is_cut=True;break
                curr=set(range(lo,hi+1))
                if not is_cut:curr.discard(s-1)
            else:
                hi=next(k for k in range(s-1,-1,-1) if any(bip(set(q)) for q in combinations(C,k)))
                curr=set(range(lo,hi+1))
        answer={x+y for x in answer for y in curr}
    return sorted(answer)

def gray(n,E):
    deg=[0]*n;out=[0]*n
    for u,v in E:deg[u]+=1;deg[v]+=1;out[u]+=1
    def pure(v):return out[v] in (0,deg[v])
    k=sum(map(pure,range(n)));R={k};old=0
    for i in range(1,1<<len(E)):
        a=i^(i>>1);j=(old^a).bit_length()-1;u,v=E[j]
        k-=pure(u)+pure(v)
        if a>>j&1:out[u]-=1;out[v]+=1
        else:out[u]+=1;out[v]-=1
        k+=pure(u)+pure(v);R.add(k);old=a
    return sorted(R)

def cases():
    for n in range(2,10):yield "path "+str(n),n,path(n)
    for n in range(3,11):yield "cycle "+str(n),n,cycle(n)
    for n in range(4,11):yield "star "+str(n),n,star(n)
    for c in (3,4,5):
        for k in (1,2,3):yield f"cycle {c} with a {k}-edge tail",c+k,cycle(c)+[(0 if j==0 else c+j-1,c+j) for j in range(k)]
    for a,b in ((3,3),(3,4),(3,5),(4,4),(4,5),(4,6)):
        f=lambda u:0 if u==0 else u+a-1
        yield f"cycles {a} and {b} sharing one vertex",a+b-1,cycle(a)+[(f(u),f(v)) for u,v in cycle(b)]
    for a,b in ((2,3),(2,4),(2,5),(3,3),(3,4)):
        yield f"complete bipartite {a}+{b}",a+b,[(i,a+j) for i in range(a) for j in range(b)]
    for n in range(4,7):yield "clique "+str(n),n,list(combinations(range(n),2))
    for n in range(5,10):yield "wheel "+str(n),n,cycle(n-1)+[(i,n-1) for i in range(n-1)]
    for a,b in ((3,4),(3,5),(4,4),(4,5),(4,6),(5,5)):
        yield f"disjoint cycles {a}+{b}",a+b,cycle(a)+[(u+a,v+a) for u,v in cycle(b)]
    # Connected bipartite with two cycles and bridges, one long degree-two route.
    for a,b in ((4,4),(4,6),(6,6)):
        yield f"two cycles {a}+{b} with one bridge",a+b,cycle(a)+[(u+a,v+a) for u,v in cycle(b)]+[(0,a)]
def main():
    H=[]
    for name,n,E in cases():
        F=formula(n,E);G=gray(n,E)
        assert G==F,(name,n,E,F,G)
        H.append({"label":name,"vertices":n,"edges":len(E),"spectrum":G})
    print(json.dumps(H,separators=(",",":")))
if __name__=="__main__":main()
