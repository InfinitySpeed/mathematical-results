"""Five-class obstruction: independently evaluate exact circular step sets."""
import hashlib
P=617
qr={i*i%P for i in range(1,P)}
s=[int(x!=0 and x not in qr) for x in range(P)]
rows=[]; critical=[[] for _ in s]
for d in range(1,(P+1)//2):
 for a in range(P):
  t=[(a+j*d)%P for j in range(7)]
  m=sum(s[x] for x in t)
  assert m not in (0,7)
  if m not in (1,6):continue
  x=next(x for x in t if s[x]==(m==1))
  critical[x].append(sorted(y for y in t if x!=y))
counts=[]
for x, ap in enumerate(critical):
 seen=set(); picked=[]
 for q in sorted(ap):
  if set(q)&seen:continue
  seen.update(q);picked.append(q)
 counts.append(len(picked))
print(f'checked {P*(P-1)//2} canonical cyclic APs; greedy packing range {min(counts)}..{max(counts)} across all residues')
print("zero",counts[0],"nonzero",min(counts[1:]),max(counts[1:]))
for x in range(1,P):
 assert counts[x]>=5
# Orientation: a rotation of any nonconstant-step progression can be written
# with step 1..308 after reversal. The lift with start residue a in [0,616]
# and three shifts by 617 ends no later than 616+6*308+3*617.
# Exactly what is needed: three disjoint lifts of each cyclic AP.
assert 616+6*308+2*617<3703
