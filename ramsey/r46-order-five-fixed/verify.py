"""Independent finite lemma: three cyclic pentagons, K4-free, have alpha >= 4
if all their pair unions have alpha <= 3 (otherwise the claim is immediate)."""
from itertools import product,combinations
def C(d):
    return {(i,j) for i in range(5) for j in range(i+1,5) if (j-i)%5 in (d,-d%5)}
def link(mask):
    return {(i,j+5) for i in range(5) for j in range(5) if mask>>((j-i)%5)&1}
def add(E,s,t=None):
    if t is None:t=s
    return {(a+s,b+t) for a,b in E}
four10=[frozenset(combinations(t,2)) for t in combinations(range(10),4)]
inside=range(5)
four15=[frozenset(combinations(t,2)) for t in combinations(range(15),4)]
pairs={}
for a,b in product((1,2),repeat=2):
    pairs[a,b]=[]
    for mask in range(32):
        E=C(a)|add(C(b),5)|link(mask)
        if all(not e<=E and not e.isdisjoint(E) for e in four10):
            pairs[a,b].append(link(mask))
def run():
    tested=0;good=0
    for b,c in product((1,2),repeat=2):
        for p,q,r in product(pairs[1,b],pairs[1,c],pairs[b,c]):
            tested+=1
            E=C(1)|add(C(b),5)|add(C(c),10)|p|add(q,0,5)|add(r,5)
            if any(F<=E for F in four15):continue
            good+=1
            assert any(F.isdisjoint(E) for F in four15)
    print(tested,good,'all triangle-of-orbits cases checked')
    assert good>0
if __name__=='__main__':run()
