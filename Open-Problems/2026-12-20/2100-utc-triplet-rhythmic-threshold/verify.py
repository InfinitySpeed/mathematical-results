import csv, json
from pathlib import Path
p=Path(__file__).parent
def read(name):
    with (p/name).open() as f:
        for r in csv.DictReader(f):
            yield int(r['n']), int(r['max_difference']), [tuple(map(int,t.split(':'))) for t in r['starts_and_differences'].split()]
def verify(name, ns, optimal):
    pairs=0
    rows=[row for f in name.split(',') for row in read(f)]
    assert {n for n,_,_ in rows}==ns and len(rows)==len(ns)
    for n,M,ap in rows:
        d=[d for _,d in ap]
        vals=[a+j*d for a,d in ap for j in range(3)]
        assert len(ap)==n and len(set(d))==n and min(d)>0 and max(d)==M
        assert sorted(vals)==list(range(3*n))
        assert sum(d0%3==0 for d0 in d)%3==0
        if optimal:
            assert M==n+[0,0,0,1,1,2,2,2,1][n%9]
            for m in range(n,M):
                assert not any(z%3==0 for z in range(max(0,n-(m-m//3)),min(n,m//3)+1))
        pairs+=n
    print(name,len(rows),'witnesses,',pairs,'triples verified')
verify('witnesses-1.csv,witnesses-2.csv,witnesses-3.csv,witnesses-4.csv,witnesses-5.csv,witnesses-6.csv,witnesses-7.csv', set(range(7,276))|{1,5}, False)
verify('optimal.csv', set(range(7,57))|{5}, True)
