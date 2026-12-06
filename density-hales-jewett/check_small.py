from itertools import permutations, product
q=tuple(range(4)); pp=list(permutations(q))
reduced=[(q,a,b,c) for a,b,c in product(*(tuple(p for p in pp if p[0]==i) for i in (1,2,3))) if all(len({q[j],a[j],b[j],c[j]})==4 for j in q)]
good=[M for M in reduced if any(len({M[i][p[i]] for i in q})==4 for p in pp)]
assert len(reduced)==4 and good==[tuple(tuple(i^j for j in q) for i in q)]
slopes=[(0,a,b,a^b) for a,b in product(q,repeat=2) if a and b and a!=b]
assert [L for L in slopes if len({x^y for x,y in zip(q,L)})==4]==[(0,2,3,1),(0,3,1,2)]
print('Verified all four reduced Latin squares and all six invertible binary 2x2 matrices.')
