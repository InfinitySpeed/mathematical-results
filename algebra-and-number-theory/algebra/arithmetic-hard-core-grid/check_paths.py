from itertools import product
from math import prod
M=((1,1),(1,0))
for l in range(2,502):
    for a,b in product(range(2),repeat=2):
        f=[int(t==a) for t in range(2)]
        for j in range(1,l+1):
            w=(1,1) if j==l or (l==12 and j==6) else (1,-1)
            f=[w[y]*sum(f[x]*M[x][y] for x in range(2)) for y in range(2)]
        if l%6==4: assert f[b]==-M[a][b]
        if l==6: assert f[b]==((1 if a==0 else -1) if a==b else 0)
        if l==12: assert f[b]==int(a==b)
for a,b in product(range(2),repeat=2):
    assert M[a][b]*(1-M[a][1]*M[b][1])==int(a!=b)
for a,b,o in product(range(2),repeat=3):
    assert ((not a or not b or not o) and (a or o) and (b or o))== (o==int(not(a and b)))
print("All path, NEQ and NAND boundary cases passed.")
