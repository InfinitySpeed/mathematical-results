import sys,json
from collections import Counter
d=json.load(open(sys.argv[1]))
ANS={}
for n,items in d['buckets'].items():
 c=Counter()
 for deficit,A in items:
  m=len(A); full=(1<<m)-1; v_cost=[0]*(full+1); e_cost=[0]*(full+1)
  both=[(0,0)]*(full+1)
  for S in range(1,full+1):
   rem=S
   best_v=m+1; best_e=m*m
   vfront=efront=0
   while rem:
    bit=rem&-rem
    prev=S^bit; i=bit.bit_length()-1
    deg=(A[i] & (full ^ S)).bit_count()
    vfront+=bool(deg); efront+=deg
    bv,be=both[prev]
    if bv<best_v:best_v=bv
    if be<best_e:best_e=be
    rem^=bit
   both[S]=max(vfront,best_v),max(efront,best_e)
  c[':'.join(map(str,both[-1]))]+=1
 ANS[n]=c
print(json.dumps(ANS,sort_keys=True))
