"""Weighted exact satisfiability encoding of red-degree necessities.
A fresh variable s[i,t] asserts prefix weight sum >= t. Standard Boolean
recurrence: S[i,t] = S[i-1,t] or (edge_i and S[i-1,t-weight_i]).
Constants and tautologies are simplified locally.
"""
import itertools,collections,sys
n,p,k=map(int,sys.argv[1:4])
f=sys.stdin
_,_,nv,nc=next(f).split()
base=int(nv)
nextvar=base
def cycle(v,j):
    return v//p*p+(v+j)%p if v<p*k else v
def pair(a,b):return tuple(sorted((a,b)))
rep={(a,b):min(pair(cycle(a,j),cycle(b,j)) for j in range(p))
     for a,b in itertools.combinations(range(n),2)}
var={e:i+1 for i,e in enumerate(sorted(set(rep.values())))}
edge=lambda a,b:var[rep[pair(a,b)]]
assert base==len(var)
def sign(x):
    return not x if isinstance(x,bool) else -x
extra=[]
def clause(*ls):
    if any(v is True for v in ls):return
    s=set(v for v in ls if v is not False)
    if any(-v in s for v in s):return
    extra.append(sorted(s))
def reqset(weights,L,U):
    global nextvar
    S=[True]+[False]*(U+1); weight_so_far=0
    for v,w in sorted(weights.items()):
        T=[True]+[False]*(U+1)
        weight_so_far+=w
        for t in range(1,min(U+1,weight_so_far)+1):
            a=S[t]; b=S[max(t-w,0)]
            nextvar+=1; q=nextvar
            # q iff (a or (v and b)).
            clause(sign(a),q)
            clause(-v,sign(b),q)
            clause(-q,a,v)
            clause(-q,a,b)
            T[t]=q
        S=T
    clause(S[L])
    clause(sign(S[U+1]))
for u in [i*p for i in range(k)]+list(range(k*p,n)):
    c=collections.Counter(edge(u,v) for v in range(n) if v!=u)
    reqset(c,n-25,17)
# R(4,6;39) also has e<=324, publicly certified by Pongracz.
# Degree sums across the three 13-cycles have parity and total <=49.
# This optional total has tighter propagation shared across weights.
if n==39 and p==13 and k==3 and len(sys.argv)>4 and sys.argv[4]=='--edgecap':
    c=collections.Counter(var[r] for r in rep.values())
    assert all(w%13==0 for w in c.values())
    reqset({v:w//13 for v,w in c.items()},0,324//13)
print('p cnf',nextvar,int(nc)+len(extra))
for l in f:sys.stdout.write(l)
for c in extra:print(*c,0)
