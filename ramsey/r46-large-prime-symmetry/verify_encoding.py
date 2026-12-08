"""Independent orbit CNF generator/checker for simple undirected Ramsey graphs."""
import gzip, itertools, re, sys, pathlib
def pairs(xs):
    return itertools.combinations(xs, 2)
def expected(n,p,k):
    orbit = lambda u,d: ((u//p)*p+((u+d)%p)) if u<p*k else u
    canon = lambda u,v: min(tuple(sorted((orbit(u,d),orbit(v,d)))) for d in range(p))
    images = {(u,v):canon(u,v) for u,v in pairs(range(n))}
    ids={e:i+1 for i,e in enumerate(sorted(set(images.values())))}
    vals={e:ids[c] for e,c in images.items()}
    negatives={tuple(sorted({-vals[(u,v)] for u,v in pairs(xs)})) for xs in itertools.combinations(range(n),4)}
    positives={tuple(sorted({vals[(u,v)] for u,v in pairs(xs)})) for xs in itertools.combinations(range(n),6)}
    print('independent verified',n,p,k,len(ids),len(negatives),len(positives),flush=True)
    return len(ids), negatives | positives, vals
for s in sys.argv[1:]:
    m=re.match(r"n([0-9]+)p",pathlib.Path(s).name)
    n=int(m.group(1)) if m else 36
    p,k=map(int,re.search(r'p(\d+)k(\d+)',pathlib.Path(s).name).groups())
    with gzip.open(s,'rt') if s.endswith('.gz') else open(s) as f:
        p_,cnf,nv,nc=next(f).split(); seen={tuple(sorted(set(map(int,row.split()[:-1])))) for row in f}
    v,c,vals=expected(n,p,k)
    assert v==int(nv) and len(seen)==int(nc) and c <= seen
    if seen-c:
        assert 'degrees' in s
        from collections import Counter
        degrees=[Counter(vals[tuple(sorted((u,v)))] for v in range(n) if v!=u)
                 for u in range(p*k,n)]
        def impossible_at_fixed(cl):
            assigns={abs(x): x<0 for x in cl}
            for w in degrees:
                if not assigns.keys() <= w.keys(): continue
                least=sum(w[x] for x,red in assigns.items() if red)
                most=35-sum(w[x] for x,red in assigns.items() if not red)
                if least>17 or most<n-25: return True
            return False
        assert all(impossible_at_fixed(cl) for cl in seen-c)
        print('independently verified degree-derived clauses', len(seen-c), flush=True)
