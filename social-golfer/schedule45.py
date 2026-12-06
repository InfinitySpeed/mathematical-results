from itertools import combinations
import json
def add(x,y):
    return (x%3+y%3)%3+3*((x//3+y//3)%3)
def mul(x,y):
    a,b=x%3,x//3
    c,d=y%3,y//3
    return (a*c-b*d)%3+3*((a*d+b*c)%3)
teams = [
    [[9*hole+add(mul(slope,hole),intercept) for hole in range(5)]
      for intercept in range(9)]
    for slope in range(9)
]
schedule = teams[:8]
for start in (0,4):
    selected = teams[8][start:start+4]
    used = {u for g in selected for u in g}
    remaining = [[u for u in range(9*h,9*h+9) if u not in used]
                 for h in range(5)]
    schedule.append(selected+remaining)
assert len(schedule)==10
seen = set()
for i,week in enumerate(schedule,1):
    assert len(week)==9 and all(len(group)==5 for group in week)
    assert sorted(u for group in week for u in group)==list(range(45))
    for group in week:
        for a,b in combinations(sorted(group),2):
            assert (a,b) not in seen,(i,a,b)
            seen.add((a,b))
assert len(seen)==900
print('EXACT: 10 rounds of 9 groups of 5; 900 pairs used without repetition.')
with open('schedule45.json','w') as f:json.dump(schedule,f,indent=2)
with open('schedule45.txt','w') as f:
    for i,week in enumerate(schedule,1):
        print('Week',i,file=f)
        for group in week:print(*[u+1 for u in group],file=f)
