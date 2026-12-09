import itertools,json,sys
m,n,e=map(int,sys.argv[1:4])
r=list(map(int,open(sys.argv[4]).read().split()))
assert len(r)==m and all(0<=x<1<<n for x in r)
assert sum(x.bit_count() for x in r)==e
row_triples=0
for a,b,c in itertools.combinations(r,3):
    assert (a&b&c).bit_count()<=2
    row_triples+=1
# Different orientation and formulation: column triples have support in at most two rows.
col_triples=0
for i,j,k in itertools.combinations(range(n),3):
    s=(1<<i)|(1<<j)|(1<<k)
    assert sum((x&s)==s for x in r)<=2
    col_triples+=1
print(json.dumps(dict(rows=m,columns=n,edges=e,row_triples=row_triples,col_triples=col_triples)))
