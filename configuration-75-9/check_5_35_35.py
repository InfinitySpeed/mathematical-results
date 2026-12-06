from itertools import product,combinations
L=(5,35,35)
rows=[]
for a in L:
    keep=[]
    for v in product(range(10),repeat=3):
        if any((b*t)%a for b,t in zip(L,v)):continue
        if sum(b*t for b,t in zip(L,v))!=9*a:continue
        if sum(b*t*t for b,t in zip(L,v))!=a*(a+6):continue
        keep.append(v)
    rows.append(keep)
valid=[]
for A in product([(2,1,0)],rows[1],rows[2]):
    if any(sum(row[j] for row in A)!=9 for j in range(3)):continue
    if any(sum(b*A[i][j]*A[h][j] for j,b in enumerate(L))!=L[i]*L[h] for i,h in combinations(range(3),2)):continue
    At=[[A[i][j]*L[j]//L[i] for i in range(3)] for j in range(3)]
    if any(sum(t*t*b for t,b in zip(v,L))!=a*(a+6) for a,v in zip(L,At)):continue
    if any(sum(b*At[i][j]*At[h][j] for j,b in enumerate(L))!=L[i]*L[h] for i,h in combinations(range(3),2)):continue
    valid.append(A)
assert set(valid)=={((2,1,0),(7,3,5),(0,5,4)),((2,1,0),(0,5,4),(7,3,5))}
print('Unique block margins after relabeling:',valid[0])
target=[0]*5
for d in range(2,34+0): target[d%5]+=1 # nonzero differences except 1 and 34 in Z_35
assert target==[6,6,7,7,6]
uds=[target[i]-5 for i in range(1,5)]
assert uds==[1,2,2,1]
for a,b in product(range(5),repeat=2):
    if a==b:continue
    v=[a,a,a,b]
    ct=[sum((x-y)%5==r for i,x in enumerate(v) for j,y in enumerate(v) if i!=j) for r in range(5)]
    assert ct[0]==6 and ct[1:]!=uds
print('No admissible same-residue or nonzero-residue counts in the 4-set.')
