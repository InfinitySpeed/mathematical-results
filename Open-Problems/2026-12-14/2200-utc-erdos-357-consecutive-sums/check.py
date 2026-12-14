from fractions import Fraction as Q
s=Q(387,1000)
w=lambda x: 1/s-1/x
# Exact Darboux lower sums, rounded down separately on a fixed grid.
def lower(f,a,b,increasing,N=2000):
    d=(b-a)/N
    scale=10**9
    return d*sum((f(a+d*(i if increasing else i+1))*scale)//1 for i in range(N))/scale
v=lower(lambda x:1/x,s,Q(1),False)+lower(w,s,Q(1,2),True)/2+lower(lambda x:min(1,w(x)),Q(1,2),Q(2,3),True)/4
assert v>Q(1002,1000)
# Separate proof of constant: integrate via positive geometric-series lower
# bounds for 1/x and for 1/a-1/x on compact intervals.
def log_bounds(z,K=32):
    t=(z-1)/(z+1)
    lo=2*sum(t**(2*i+1)/Q(2*i+1) for i in range(K))
    hi=lo+2*t**(2*K+1)/(Q(2*K+1)*(1-t*t))
    return lo,hi
r=1/(1/s-1)
analytic=log_bounds(1/s)[0]+((Q(1,2)-s)/s-log_bounds(Q(1,2)/s)[1])/2+((r-Q(1,2))/s-log_bounds(2*r)[1]+Q(2,3)-r)/4
assert analytic>Q(10026,10000)
patterns=0
for n in [*range(101,301),999,1000,1001,5000,10001]:
    costs={}
    def add(vertices,cost):
        global patterns
        patterns+=1
        for z in vertices:
            costs[z]=costs.get(z,0)+cost
    for x in range(2,n//2+1,2):
        if x>=s*n and 2*x+1<=n:
            add((x,x+1,2*x+1),w(Q(x,n)))
    for y in range(4,n,4):
        x=(3*y+2)//2
        if n<2*y and x+1<=n:
            add((y,y+1,y+2,x,x+1),min(1,w(Q(y,n))))
    assert all(v<=w(Q(a,n)) for a,v in costs.items())
small=0
for n in range(1,13):
    for mask in range(1<<n):
        a=[i for i in range(1,n+1) if mask>>(i-1)&1]
        literal={sum(a[i:j]) for i in range(len(a)) for j in range(i+1,len(a)+1)}
        prefix=[0]
        for x in a: prefix.append(prefix[-1]+x)
        delta={b-c for i,b in enumerate(prefix) for c in prefix[:i]}
        assert literal==delta
        if len(delta)!=len(a)*(len(a)+1)//2: continue
        for T in (n,2*n,3*n):
            assert sum(min(j,T//x) for j,x in enumerate(a,1))<=sum(x<=T for x in delta)<=T
        small+=1
print(f'PASS: exact lower sums={float(v):.9f}, logarithm certificate={float(analytic):.9f}, {patterns} weighted edges, {small} valid finite sequences')
