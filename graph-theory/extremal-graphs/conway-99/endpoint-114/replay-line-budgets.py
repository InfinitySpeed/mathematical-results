"""Exact check of the degree/colour budget; no optimizer or nonstdlib package."""
from itertools import combinations_with_replacement
from verify import HERE, G, H, last, check, tree
import json

D = (1, 2, 3, 4, 6)
L = []
for degree in (0,) + D:
    for root in combinations_with_replacement((1,2) if degree==6 else (0,1,2), 3):
        for grid in combinations_with_replacement(range(4), degree):
            if sum(grid)==sum(root)-3*(degree==6):
                L.append((degree,root,grid))

def rows(b,c,k):
    V,U=last(b,c,k)
    U=[(a+[0]*len(L),r) for a,r in U]
    eq=[]
    for degree in (0,)+D:
        for colour in range(3):
            eq.append([p[2+degree]*(p[8]==colour) for p in V]+[0]*(len(G)+len(H))
                      +[-(d==degree)*root.count(colour) for d,root,g in L])
    for degree in D:
        for red in range(4):
            eq.append([0]*len(V)+[a.count(degree)*(s==red)+h.count(degree)*(r==red)
                                  for a,h,r,s,*_ in G]+[0]*len(H)
                      +[-(d==degree)*grid.count(red) for d,root,grid in L])
    U += [(a,0) for a in eq]+[([-x for x in a],0) for a in eq]
    E=[2*(p[8]==2)+(p[8]==0) for p in V]+[0]*(len(G)+len(H)+len(L))
    return U,E

def file(name):
    return json.loads((HERE/name).read_text())

all_cases={(b,c,k) for b in range(97,100) for c in range(2) for k in range(3)}
def verify_pack(name,expected,limit):
    pack=file(name)
    assert len(pack)==len(expected) and {(b,c,k) for b,c,k,p in pack}==expected
    for b,c,k,p in pack:
        U,E=rows(b,c,k)
        check(U+[([-t for t in E],-limit(k))],p)
    return len(pack)

n=verify_pack('budgetcert.json',all_cases,lambda k:24 if k==2 else 15)
n+=verify_pack('e21cert.json',all_cases-{(99,1,2)},lambda k:21)
U,E=rows(99,1,2)
t=tree(U+[([-x for x in E],-21),(E,21)],file('e21-tree.json'))
assert t==3
print(n,t,'exact line-budget certificates and integer leaves, respectively')
print('E < 21 in every branch, and E < 15 with at most one type-13 grid.')

# Independent readback of the concrete mismatch in the older count witness.
b,c,k,items=file('feasible97.json')
V,U=last(b,c,k)
slot=[0,0,0,0]
exceptional=0
for j,count in items:
    if j<len(V):
        exceptional+=V[j][4]*int(V[j][8]!=1)*count
    elif j<len(V)+len(G):
        a,b,r,s,*_=G[j-len(V)]
        slot[s]+=a.count(2)*count
        slot[r]+=b.count(2)*count
assert (slot[1],slot[2],exceptional)==(181,3,13)
assert slot[1]-slot[2]>2*exceptional
print('Old count profile rejected: 181 vs 3, with only 13 exceptional axes.')
