from itertools import combinations
import json
s=6;q=11
rt=[[[q*i+(i*a+b)%q for i in range(s)] for b in range(q)] for a in range(q)]
weeks=rt[:-1]
for start in (0,s-1):
    blocks=rt[-1][start:start+s-1]
    used={u for B in blocks for u in B}
    weeks.append(blocks+[[x for x in range(i*q,(i+1)*q) if x not in used] for i in range(s)])
assert len(weeks)==12
P=set()
for week in weeks:
    assert len(week)==q and all(len(B)==s for B in week)
    assert sorted(u for B in week for u in B)==list(range(s*q))
    for B in week:
        for p in combinations(sorted(B),2):
            assert p not in P
            P.add(p)
assert len(P)==1980
print('EXACT: 12 rounds of 11 groups of 6; 1,980 distinct unordered pairs.')
with open('schedule66.json','w') as f:json.dump(weeks,f,indent=2)
