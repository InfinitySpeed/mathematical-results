from itertools import product

def patt(r,possible_pairs,already_given,max_other_fixed):
 out=[]
 for ab in product(range(r+1),repeat=3):
  if sum(ab)>r or (r-sum(ab))%2 or sum(x*y for x,y in zip(ab,(1,3,5)))!=possible_pairs:continue
  q=tuple(x-int(j==already_given) for j,x in zip((2,4,6),ab))
  if min(q)<0 or any(x>0 and j>max_other_fixed for j,x in zip((2,4,6),q)):continue
  out.append(q)
 return out
print('fixed_points,fixed_star_leaves,extra_two_fixed_blocks,extra_four_fixed_blocks,extra_six_fixed_blocks,extra_pure_moving_blocks')
for s in (0,2,4,6):
 for f in range(1+s,37,2):
  e=f-1-s;t=(37-f)//2;L=(6-s)//2
  N=e//2+1
  X={(0,0,0)}
  for count, options in [(1,patt(6,e,0,N)),(s,patt(7,f-2,s,N)),(e,patt(7,f-2,0,N))]:
   for _ in range(count):
    X={tuple(a+b for a,b in zip(u,v)) for u in X for v in options}
  for A,B,C in sorted(X):
   if A%2 or B%4 or C%6:continue
   x,y,z=A//2,B//4,C//6
   if x+y+z>42:continue
   for h in range(t//3+1):
    used=L+2*x+y+3*h
    H=1+x+y+z+h
    if used>t or (used-L)%2 or (43-H)%2:continue
    special=(6+7*(f-1)-s-A-B-C)//2
    if special>(43-H)//2:continue
    print(f'{f},{s},{x},{y},{z},{h}')
