from itertools import combinations
s18 = [[1,2,3,4,5,6,7,8,9,10],[7,8,9,10,11,12,13,14,15,16],
[1,2,3,4,5,12,13,14,15,16],[1,2,3,4,5,6,7,8,17,18],
[9,10,11,12,13,14,15,16,17,18]]
s20 = [ls+[19 if i<3 else 20] for i,ls in enumerate(s18)]
s22 = [[1,2,3,5,6,8,10,12,14,16,21,22],
[1,3,4,9,10,11,14,15,16,17,19,22],
[1,3,7,9,10,13,14,15,16,18,19,20],
[2,3,5,6,8,9,12,15,18,19,21,22],
[2,4,5,6,7,8,11,12,13,17,20,21]]
s23 = [list(range(1,14))]+[ls+list(range(14,24)) for ls in
    ([3,4,7],[5,6,7],[8,9,10],[11,12,13])]
for v,k,w in [(18,10,s18),(20,11,s20),(22,12,s22),(23,13,s23)]:
    w=[set(x) for x in w]
    assert all(len(x)==k and min(x)>=1 and max(x)<=v for x in w)
    count=0
    for ds in combinations(range(1,v+1),8):
        d=set(ds)
        assert any(len(d&b)>=5 for b in w), (v,d)
        count+=1
    print(v,k,count)
