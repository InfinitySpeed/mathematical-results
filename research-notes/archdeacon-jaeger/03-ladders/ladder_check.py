#!/usr/bin/env python3
from collections import Counter
from itertools import product, permutations

R={tuple((i==a)-(i==b) for i in range(5)) for a,b in permutations(range(5),2)}
def plus(a,b):return tuple(x+y for x,y in zip(a,b))
def minus(a,b):return tuple(x-y for x,y in zip(a,b))
def root(a):return a in R

states=list(product(sorted(R),repeat=2))
A=[{j for j,(r,s) in enumerate(states) if plus(p,q)==plus(r,s) and root(minus(p,r))}
  for p,q in states]
groups=Counter()
remaining=set(range(len(states)))
while remaining:
    hit=set()
    todo=[min(remaining)]
    while todo:
        i=todo.pop()
        if i not in hit:hit.add(i);todo.extend(A[i])
    groups[len(hit),tuple(sorted(Counter(len(A[i]) for i in hit).items()))]+=1
    remaining-=hit
assert groups=={(1,((0,1),)):20,(2,((1,2),)):60,(4,((2,4),)):30,
                (3,((2,3),)):40,(20,((6,20),)):1},groups
assert all(j in A[i] for j,U in enumerate(A) for i in U)
step=lambda a:[set().union(*(A[j] for j in v)) for v in a]
a=[{i} for i in range(len(A))]
roll=[]
for i in range(6):
    a=step(a);roll.append(a)
assert roll[4]==roll[2] and roll[5]==roll[3] # hence all later odd/even.
assert all(v<=w for v,w in zip(A,roll[2]))
assert all(v<=w for v,w in zip(roll[1],roll[3]))
assert all((i in roll[1][i])==(p!=q) for i,(p,q) in enumerate(states))
print('Labeled boundary tuples at lengths 1..6:',*[sum(map(len,a)) for a in roll])
print('All 400 states checked; recurrence closes exactly after lengths 3 and 4.')
