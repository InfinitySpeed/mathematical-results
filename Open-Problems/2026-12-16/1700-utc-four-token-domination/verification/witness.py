from itertools import combinations
w=[263,523,51,1572,596,344,771,1155,15,1043,1091,1320,163,99,408,609,389,1553,30,195,209,660,326,201,1157,1050,54,305,673,105,169,226,1094,1074,1345,46,785,705,1410,1546,1285,801,778,538,525]
S=[frozenset(i for i in range(11) if x>>i&1) for x in w]
assert len(S)==len(set(S))==45 and all(len(x)==4 for x in S)
n=[0,0,0]
for x in map(frozenset,combinations(range(11),4)):
 assert any(x==y or len(x^y)==2 and len((x^y)&{0,1})==1 for y in S)
 n[len(x&{0,1})]+=1
print(n)