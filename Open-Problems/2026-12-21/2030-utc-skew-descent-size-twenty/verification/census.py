from scan import shapes
for n,r in [(20,4),(20,5),(20,6),(20,7),(21,4),(22,4),(23,4),(24,4)]:
 print(n,r,sum(a[0]>=r for a,b,k in shapes(n,r)),flush=True)
